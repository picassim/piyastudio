import React, { useEffect, useRef, useState } from 'react';

interface DepthParallaxCanvasProps {
  imageSrc: string;
  depthSrc: string;
  /** Shared smoothed camera target ref: x, y in [-1, 1] */
  cameraRef: React.MutableRefObject<{ x: number; y: number }>;
  /** Gentle distortion-free 3D parallax displacement strength */
  strength?: number;
  /** Multiplier for the 3-tier depth blur (far sky/mountains -> trees -> house/grandma) */
  blurScale?: number;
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
uniform float uBlurScale;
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
  // Slight 7% inward zoom so smooth 3D parallax never exposes edges
  scale *= 0.93;
  return (uv - 0.5) * scale + 0.5;
}

void main() {
  vec2 baseUv = coverUv(vUv);

  // Clean, smooth 3-step depth parallax (zero warping or silhouette tearing!)
  float midDepth = 0.52;
  vec2 pUv = baseUv;
  float depth = texture2D(uDepth, pUv).r;
  for (int i = 0; i < 3; i++) {
    pUv = clamp(baseUv - uOffset * (depth - midDepth), 0.002, 0.998);
    depth = texture2D(uDepth, pUv).r;
  }

  // Smooth, silky, monotonic 3-tier depth-of-field blur (NO harsh sharpening, NO hard edges!):
  // - Far sky & distant mountains (depth ~0.00..0.22): ~7.6px (çok flu)
  // - Background trees (depth ~0.25..0.44):           ~4.8px (daha az flu)
  // - Stone house, grandma & cat (depth ~0.50..0.75): ~2.5px (hafif flu — ev ve nene de flu!)
  // - Closest snow/bushes (depth ~0.85..1.00):        ~2.0px (hafif flu)
  float blurPx = mix(7.6, 2.0, smoothstep(0.05, 0.85, depth)) * uBlurScale;
  vec2 texel = blurPx / max(uResolution, vec2(1.0));

  // Pure smooth 2-ring Gaussian-weighted blur (creamy, clean, zero artifacts!)
  vec3 col = texture2D(uImage, pUv).rgb * 0.14;

  // Inner ring (radius 0.48, 8 taps, total weight 0.44)
  vec2 r1 = texel * 0.48;
  col += texture2D(uImage, clamp(pUv + r1 * vec2( 1.000,  0.000), 0.001, 0.999)).rgb * 0.055;
  col += texture2D(uImage, clamp(pUv + r1 * vec2(-1.000,  0.000), 0.001, 0.999)).rgb * 0.055;
  col += texture2D(uImage, clamp(pUv + r1 * vec2( 0.000,  1.000), 0.001, 0.999)).rgb * 0.055;
  col += texture2D(uImage, clamp(pUv + r1 * vec2( 0.000, -1.000), 0.001, 0.999)).rgb * 0.055;
  col += texture2D(uImage, clamp(pUv + r1 * vec2( 0.707,  0.707), 0.001, 0.999)).rgb * 0.055;
  col += texture2D(uImage, clamp(pUv + r1 * vec2(-0.707,  0.707), 0.001, 0.999)).rgb * 0.055;
  col += texture2D(uImage, clamp(pUv + r1 * vec2( 0.707, -0.707), 0.001, 0.999)).rgb * 0.055;
  col += texture2D(uImage, clamp(pUv + r1 * vec2(-0.707, -0.707), 0.001, 0.999)).rgb * 0.055;

  // Outer ring (radius 1.0, 12 taps, total weight 0.42)
  col += texture2D(uImage, clamp(pUv + texel * vec2( 1.000,  0.000), 0.001, 0.999)).rgb * 0.035;
  col += texture2D(uImage, clamp(pUv + texel * vec2( 0.866,  0.500), 0.001, 0.999)).rgb * 0.035;
  col += texture2D(uImage, clamp(pUv + texel * vec2( 0.500,  0.866), 0.001, 0.999)).rgb * 0.035;
  col += texture2D(uImage, clamp(pUv + texel * vec2( 0.000,  1.000), 0.001, 0.999)).rgb * 0.035;
  col += texture2D(uImage, clamp(pUv + texel * vec2(-0.500,  0.866), 0.001, 0.999)).rgb * 0.035;
  col += texture2D(uImage, clamp(pUv + texel * vec2(-0.866,  0.500), 0.001, 0.999)).rgb * 0.035;
  col += texture2D(uImage, clamp(pUv + texel * vec2(-1.000,  0.000), 0.001, 0.999)).rgb * 0.035;
  col += texture2D(uImage, clamp(pUv + texel * vec2(-0.866, -0.500), 0.001, 0.999)).rgb * 0.035;
  col += texture2D(uImage, clamp(pUv + texel * vec2(-0.500, -0.866), 0.001, 0.999)).rgb * 0.035;
  col += texture2D(uImage, clamp(pUv + texel * vec2( 0.000, -1.000), 0.001, 0.999)).rgb * 0.035;
  col += texture2D(uImage, clamp(pUv + texel * vec2( 0.500, -0.866), 0.001, 0.999)).rgb * 0.035;
  col += texture2D(uImage, clamp(pUv + texel * vec2( 0.866, -0.500), 0.001, 0.999)).rgb * 0.035;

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
  strength = 0.028,
  blurScale = 1.0,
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
    const uBlurScale = gl.getUniformLocation(prog, 'uBlurScale');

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
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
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

    const draw = () => {
      if (!visible || disposed) {
        rafId = null;
        return;
      }
      if (imgLoaded && depthLoaded) {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        gl.uniform2f(uOffset, cameraRef.current.x * strength, cameraRef.current.y * strength * 0.55);
        gl.uniform2f(uResolution, canvas.width, canvas.height);
        gl.uniform2f(uImageSize, imgW, imgH);
        gl.uniform1f(uBlurScale, blurScale * dpr);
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
  }, [imageSrc, depthSrc, cameraRef, strength, blurScale]);

  if (fallbackMode) {
    return (
      <img
        src={imageSrc}
        alt="Piya Studio Kış Sahnesi"
        className={`w-full h-full object-cover block scale-105 ${className}`}
        style={{ filter: 'blur(2.5px)' }}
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
