import React, { useEffect, useRef, useState } from 'react';

interface DepthParallaxCanvasProps {
  imageSrc: string;
  depthSrc: string;
  /** Shared smoothed camera target ref: x, y in [-1, 1] */
  cameraRef: React.MutableRefObject<{ x: number; y: number }>;
  /** Parallax displacement strength (default ~0.056 for deep 3D diorama feel) */
  strength?: number;
  /** Cinema f/1.2 lens bokeh radius in CSS px for far trees/sky and closest foreground */
  bokehStrength?: number;
  className?: string;
}

const VERT_SRC = `
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  vUv.y = 1.0 - vUv.y;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

const FRAG_SRC = `
precision highp float;
uniform sampler2D uImage;
uniform sampler2D uDepth;
uniform vec2 uOffset;
uniform vec2 uResolution;
uniform vec2 uImageSize;
uniform float uBokeh;
uniform float uTime;
varying vec2 vUv;

vec2 coverUv(vec2 uv) {
  float canvasAspect = uResolution.x / max(uResolution.y, 1.0);
  float imageAspect = uImageSize.x / max(uImageSize.y, 1.0);
  vec2 scale = vec2(1.0);
  if (canvasAspect > imageAspect) {
    scale.y = imageAspect / canvasAspect;
  } else {
    scale.x = canvasAspect / imageAspect;
  }
  // 11.5% inward zoom so deep 3D parallax sweeps never expose edges
  scale *= 0.885;
  return (uv - 0.5) * scale + 0.5;
}

// Depth-aware bokeh tap so sharp cottage edges don't bleed weirdly into background bokeh
vec4 bokehTap(vec2 uv, float centerDepth, float isFar) {
  vec2 cUv = clamp(uv, 0.002, 0.998);
  vec3 c = texture2D(uImage, cUv).rgb;
  float d = texture2D(uDepth, cUv).r;
  // Slightly down-weight foreground cottage samples when blurring the background trees/sky
  float w = isFar > 0.5 ? (1.0 - smoothstep(centerDepth + 0.06, centerDepth + 0.22, d) * 0.72) : 1.0;
  // Gentle cinema bokeh highlight boost on snow dots & warm highlights
  float lum = dot(c, vec3(0.299, 0.587, 0.114));
  w *= 1.0 + smoothstep(0.68, 0.98, lum) * 0.35;
  return vec4(c * w, w);
}

void main() {
  vec2 baseUv = coverUv(vUv);

  // 6-step iterative 2.5D raymarch depth lookup (rock-solid silhouettes at deep 3D parallax)
  float focusDepth = 0.56;
  vec2 pUv = baseUv;
  float rawDepth = texture2D(uDepth, pUv).r;
  for (int i = 0; i < 6; i++) {
    float shaped = mix(rawDepth, pow(rawDepth, 1.35), 0.45);
    float disp = (shaped - focusDepth);
    pUv = clamp(baseUv - uOffset * disp, 0.002, 0.998);
    rawDepth = texture2D(uDepth, pUv).r;
  }

  // =========================================================================
  // CINEMA 85mm f/1.2 SHALLOW DEPTH-OF-FIELD PROFILE:
  // - Focal Plane (depth 0.49 .. 0.72): Stone house, balcony, grandma, cat -> 0px blur + razor clarity!
  // - Background Trees (depth 0.24 .. 0.48): Strongly creamy FLUUU bokeh!
  // - Distant Mountains & Sky (depth 0.00 .. 0.24): Deep dreamy cinema bokeh!
  // - Closest Edge Branches & Red-Berry Bushes (depth 0.78 .. 1.00): Soft foreground lens bokeh!
  // =========================================================================
  float farBokeh = smoothstep(0.49, 0.16, rawDepth);
  float deepFarBoost = smoothstep(0.32, 0.02, rawDepth) * 0.42;
  float nearBokeh = smoothstep(0.75, 0.97, rawDepth);

  float blurFactor = clamp(farBokeh * 1.15 + deepFarBoost + nearBokeh * 0.78, 0.0, 1.55);
  float blurPx = uBokeh * blurFactor;
  vec2 texel = blurPx / max(uResolution, vec2(1.0));

  vec3 center = texture2D(uImage, pUv).rgb;
  vec3 col = center;

  if (blurPx > 0.35) {
    float isFar = step(rawDepth, 0.50);
    vec4 acc = vec4(center * 1.0, 1.0);

    // Outer ring (12 taps — smooth creamy bokeh disc!)
    acc += bokehTap(pUv + texel * vec2( 1.000,  0.000), rawDepth, isFar);
    acc += bokehTap(pUv + texel * vec2( 0.866,  0.500), rawDepth, isFar);
    acc += bokehTap(pUv + texel * vec2( 0.500,  0.866), rawDepth, isFar);
    acc += bokehTap(pUv + texel * vec2( 0.000,  1.000), rawDepth, isFar);
    acc += bokehTap(pUv + texel * vec2(-0.500,  0.866), rawDepth, isFar);
    acc += bokehTap(pUv + texel * vec2(-0.866,  0.500), rawDepth, isFar);
    acc += bokehTap(pUv + texel * vec2(-1.000,  0.000), rawDepth, isFar);
    acc += bokehTap(pUv + texel * vec2(-0.866, -0.500), rawDepth, isFar);
    acc += bokehTap(pUv + texel * vec2(-0.500, -0.866), rawDepth, isFar);
    acc += bokehTap(pUv + texel * vec2( 0.000, -1.000), rawDepth, isFar);
    acc += bokehTap(pUv + texel * vec2( 0.500, -0.866), rawDepth, isFar);
    acc += bokehTap(pUv + texel * vec2( 0.866, -0.500), rawDepth, isFar);

    // Inner ring (8 taps at 0.52 radius — fills the disc seamlessly with zero ringing!)
    vec2 inner = texel * 0.52;
    acc += bokehTap(pUv + inner * vec2( 1.000,  0.000), rawDepth, isFar) * 1.15;
    acc += bokehTap(pUv + inner * vec2( 0.707,  0.707), rawDepth, isFar) * 1.15;
    acc += bokehTap(pUv + inner * vec2( 0.000,  1.000), rawDepth, isFar) * 1.15;
    acc += bokehTap(pUv + inner * vec2(-0.707,  0.707), rawDepth, isFar) * 1.15;
    acc += bokehTap(pUv + inner * vec2(-1.000,  0.000), rawDepth, isFar) * 1.15;
    acc += bokehTap(pUv + inner * vec2(-0.707, -0.707), rawDepth, isFar) * 1.15;
    acc += bokehTap(pUv + inner * vec2( 0.000, -1.000), rawDepth, isFar) * 1.15;
    acc += bokehTap(pUv + inner * vec2( 0.707, -0.707), rawDepth, isFar) * 1.15;

    col = acc.rgb / max(acc.a, 0.001);
  }

  // Razor-sharp unsharp clarity strictly on the focused cottage plane (stonework, balcony, grandma & cat!)
  float inFocus = 1.0 - smoothstep(0.05, 0.35, blurFactor);
  if (inFocus > 0.02) {
    vec2 sStep = 1.15 / max(uResolution, vec2(1.0));
    vec3 blur4 = (
      texture2D(uImage, clamp(pUv + vec2(sStep.x, 0.0), 0.001, 0.999)).rgb +
      texture2D(uImage, clamp(pUv - vec2(sStep.x, 0.0), 0.001, 0.999)).rgb +
      texture2D(uImage, clamp(pUv + vec2(0.0, sStep.y), 0.001, 0.999)).rgb +
      texture2D(uImage, clamp(pUv - vec2(0.0, sStep.y), 0.001, 0.999)).rgb
    ) * 0.25;
    vec3 sharpened = center + (center - blur4) * 0.85;
    col = mix(col, sharpened, inFocus);
  }

  // Living warm doorway hearth glow breathing
  float warmMask = smoothstep(0.55, 0.85, col.r) * smoothstep(0.35, 0.65, col.g) * smoothstep(0.55, 0.18, col.b);
  float hearthPulse = 0.045 + 0.035 * sin(uTime * 2.1) + 0.015 * sin(uTime * 5.3);
  col += vec3(1.0, 0.68, 0.26) * warmMask * hearthPulse;

  // Crisp contrast & rich cinematic saturation
  col = clamp((col - 0.5) * 1.06 + 0.5, 0.0, 1.0);
  gl_FragColor = vec4(col, 1.0);
}
`;

function compileShader(gl: WebGLRenderingContext, type: number, src: string) {
  const s = gl.createShader(type);
  if (!s) return null;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    gl.deleteShader(s);
    return null;
  }
  return s;
}

export const DepthParallaxCanvas: React.FC<DepthParallaxCanvasProps> = ({
  imageSrc,
  depthSrc,
  cameraRef,
  strength = 0.056,
  bokehStrength = 6.8,
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [fallbackMode, setFallbackMode] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl', {
      alpha: false,
      antialias: true,
      depth: false,
      powerPreference: 'high-performance',
    });

    if (!gl) {
      setFallbackMode(true);
      return;
    }

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
    if (!vs || !fs) {
      setFallbackMode(true);
      return;
    }

    const prog = gl.createProgram();
    if (!prog) {
      setFallbackMode(true);
      return;
    }
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      setFallbackMode(true);
      return;
    }

    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const aPos = gl.getAttribLocation(prog, 'aPos');
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uImage = gl.getUniformLocation(prog, 'uImage');
    const uDepth = gl.getUniformLocation(prog, 'uDepth');
    const uOffset = gl.getUniformLocation(prog, 'uOffset');
    const uResolution = gl.getUniformLocation(prog, 'uResolution');
    const uImageSize = gl.getUniformLocation(prog, 'uImageSize');
    const uBokeh = gl.getUniformLocation(prog, 'uBokeh');
    const uTime = gl.getUniformLocation(prog, 'uTime');

    gl.uniform1i(uImage, 0);
    gl.uniform1i(uDepth, 1);

    const createTex = (unit: number) => {
      const t = gl.createTexture();
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      return t;
    };

    const texImage = createTex(0);
    const texDepth = createTex(1);

    let imgLoaded = false;
    let depthLoaded = false;
    let imgW = 1920;
    let imgH = 1080;
    let disposed = false;

    const loadImg = (
      src: string,
      unit: number,
      tex: WebGLTexture | null,
      onDone: (w: number, h: number) => void
    ) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        if (disposed || !tex) return;
        gl.activeTexture(gl.TEXTURE0 + unit);
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
        onDone(img.naturalWidth || 1920, img.naturalHeight || 1080);
      };
      img.onerror = () => {
        if (!disposed) setFallbackMode(true);
      };
      img.src = src;
    };

    loadImg(imageSrc, 0, texImage, (w, h) => {
      imgW = w;
      imgH = h;
      imgLoaded = true;
    });
    loadImg(depthSrc, 1, texDepth, () => {
      depthLoaded = true;
    });

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
      const w = Math.max(Math.round(canvas.clientWidth * dpr), 2);
      const h = Math.max(Math.round(canvas.clientHeight * dpr), 2);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    let rafId: number | null = null;
    let visible = true;
    const startTs = performance.now();

    const draw = (now: number) => {
      if (!visible || disposed) {
        rafId = null;
        return;
      }
      if (imgLoaded && depthLoaded) {
        const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
        gl.uniform2f(uOffset, cameraRef.current.x * strength, cameraRef.current.y * strength * 0.65);
        gl.uniform2f(uResolution, canvas.width, canvas.height);
        gl.uniform2f(uImageSize, imgW, imgH);
        gl.uniform1f(uBokeh, bokehStrength * dpr);
        gl.uniform1f(uTime, (now - startTs) / 1000);
        gl.drawArrays(gl.TRIANGLES, 0, 6);
      }
      rafId = requestAnimationFrame(draw);
    };

    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        visible = entry ? entry.isIntersecting : true;
        if (visible && rafId === null) {
          rafId = requestAnimationFrame(draw);
        }
      },
      { threshold: 0.02 }
    );
    io.observe(canvas);
    rafId = requestAnimationFrame(draw);

    return () => {
      disposed = true;
      if (rafId !== null) cancelAnimationFrame(rafId);
      io.disconnect();
      ro.disconnect();
      gl.deleteTexture(texImage);
      gl.deleteTexture(texDepth);
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [imageSrc, depthSrc, cameraRef, strength, bokehStrength]);

  if (fallbackMode) {
    return (
      <img
        src={imageSrc}
        alt="Piya Studio Kış Sahnesi"
        className={`w-full h-full object-cover block scale-105 ${className}`}
        draggable={false}
      />
    );
  }

  return (
    <canvas
      ref={canvasRef}
      className={`w-full h-full block ${className}`}
      aria-label="Piya Studio 3D Kış Sahnesi"
    />
  );
};
