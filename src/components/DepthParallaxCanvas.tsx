import React, { useEffect, useRef, useState } from 'react';

interface DepthParallaxCanvasProps {
  imageSrc: string;
  depthSrc: string;
  /** Shared smoothed camera target ref: x, y in [-1, 1] */
  cameraRef: React.MutableRefObject<{ x: number; y: number }>;
  /** Parallax displacement strength (default ~0.052 for rich 3D depth) */
  strength?: number;
  /** Soft cinematic depth-of-field blur strength in px on far/near planes */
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
  // 11% inward zoom so deep 3D parallax sweeps never expose edges
  scale *= 0.89;
  return (uv - 0.5) * scale + 0.5;
}

void main() {
  vec2 baseUv = coverUv(vUv);

  // 6-step iterative 2.5D raymarch depth lookup (clean silhouettes even at strong 3D parallax!)
  float focusDepth = 0.50;
  vec2 pUv = baseUv;
  float rawDepth = texture2D(uDepth, pUv).r;
  for (int i = 0; i < 6; i++) {
    // Non-linear depth curve pushes foreground trees & red-berry bushes dramatically forward in 3D!
    float shaped = mix(rawDepth, pow(rawDepth, 1.32), 0.45);
    float disp = (shaped - focusDepth);
    pUv = clamp(baseUv - uOffset * disp, 0.002, 0.998);
    rawDepth = texture2D(uDepth, pUv).r;
  }

  // Selective Cinema Depth-of-Field Bokeh:
  // - Midground stone house / grandma / cat (~depth 0.48..0.64): crisp & clear with subtle storybook softness
  // - Distant twilight sky & mountains (depth < 0.30): dreamy flu background bokeh
  // - Closest foreground snowy branches & berry bushes (depth > 0.78): genuine shallow-DOF foreground lens blur
  float farBokeh = smoothstep(0.46, 0.04, rawDepth);
  float nearBokeh = smoothstep(0.74, 0.98, rawDepth);
  float dofAmount = 0.22 + farBokeh * 1.15 + nearBokeh * 0.95;
  float blurPx = uBokeh * dofAmount;
  vec2 texel = blurPx / max(uResolution, vec2(1.0));

  vec3 center = texture2D(uImage, pUv).rgb;

  // 12-tap smooth circular bokeh disc (eliminates boxy blur artifacts)
  vec3 bokehCol = center * 0.16;
  bokehCol += texture2D(uImage, clamp(pUv + texel * vec2( 1.00,  0.00), 0.001, 0.999)).rgb * 0.085;
  bokehCol += texture2D(uImage, clamp(pUv + texel * vec2(-1.00,  0.00), 0.001, 0.999)).rgb * 0.085;
  bokehCol += texture2D(uImage, clamp(pUv + texel * vec2( 0.00,  1.00), 0.001, 0.999)).rgb * 0.085;
  bokehCol += texture2D(uImage, clamp(pUv + texel * vec2( 0.00, -1.00), 0.001, 0.999)).rgb * 0.085;
  bokehCol += texture2D(uImage, clamp(pUv + texel * vec2( 0.71,  0.71), 0.001, 0.999)).rgb * 0.075;
  bokehCol += texture2D(uImage, clamp(pUv + texel * vec2(-0.71,  0.71), 0.001, 0.999)).rgb * 0.075;
  bokehCol += texture2D(uImage, clamp(pUv + texel * vec2( 0.71, -0.71), 0.001, 0.999)).rgb * 0.075;
  bokehCol += texture2D(uImage, clamp(pUv + texel * vec2(-0.71, -0.71), 0.001, 0.999)).rgb * 0.075;
  bokehCol += texture2D(uImage, clamp(pUv + texel * vec2( 0.45,  0.22), 0.001, 0.999)).rgb * 0.05;
  bokehCol += texture2D(uImage, clamp(pUv + texel * vec2(-0.45, -0.22), 0.001, 0.999)).rgb * 0.05;
  bokehCol += texture2D(uImage, clamp(pUv + texel * vec2(-0.22,  0.45), 0.001, 0.999)).rgb * 0.05;
  bokehCol += texture2D(uImage, clamp(pUv + texel * vec2( 0.22, -0.45), 0.001, 0.999)).rgb * 0.05;

  // Micro-clarity unsharp lift specifically on the focused cottage plane (gives crisp 4K storybook pop!)
  vec2 sharpStep = 1.25 / max(uResolution, vec2(1.0));
  vec3 avgNear = (
    texture2D(uImage, clamp(pUv + vec2(sharpStep.x, 0.0), 0.001, 0.999)).rgb +
    texture2D(uImage, clamp(pUv - vec2(sharpStep.x, 0.0), 0.001, 0.999)).rgb +
    texture2D(uImage, clamp(pUv + vec2(0.0, sharpStep.y), 0.001, 0.999)).rgb +
    texture2D(uImage, clamp(pUv - vec2(0.0, sharpStep.y), 0.001, 0.999)).rgb
  ) * 0.25;
  float inFocusMask = 1.0 - clamp(farBokeh + nearBokeh, 0.0, 1.0);
  vec3 crispCol = center + (center - avgNear) * 0.42;
  vec3 col = mix(bokehCol, mix(bokehCol, crispCol, 0.62), inFocusMask);

  // Subtle living warm hearth glow breathing in the glowing cottage doorway & windows
  float warmMask = smoothstep(0.55, 0.85, col.r) * smoothstep(0.35, 0.65, col.g) * smoothstep(0.55, 0.18, col.b);
  float hearthPulse = 0.045 + 0.035 * sin(uTime * 2.1) + 0.015 * sin(uTime * 5.3);
  col += vec3(1.0, 0.68, 0.26) * warmMask * hearthPulse;

  // Subtle crisp contrast polish
  col = clamp((col - 0.5) * 1.04 + 0.5, 0.0, 1.0);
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
  strength = 0.052,
  bokehStrength = 2.6,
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
        style={{ filter: `blur(${bokehStrength}px)` }}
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
