import React, { useEffect, useRef, useState } from 'react';
import { PiyaLiquidLogo } from './PiyaLiquidLogo';

interface PiyaWinterScreensaverProps {
  /** Force landscape even on narrow cards (e.g. story-art 16:10 card) */
  forceOrientation?: 'landscape' | 'portrait';
  /** Compact density for smaller embedded preview cards */
  compact?: boolean;
  className?: string;
}

interface Flake {
  kind: 'dot' | 'bokeh' | 'crystal';
  x: number;
  y: number;
  r: number;
  alpha: number;
  vy: number;
  vx: number;
  depthMul: number;
  swayAmp: number;
  swayFreq: number;
  swayPhase: number;
  rot: number;
  rotSpeed: number;
  twinkleFreq: number;
  twinklePhase: number;
}

const TWO_PI = Math.PI * 2;
const LAYER_OVERSCAN = 1.085;

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function drawCrystal(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  rot: number,
  alpha: number
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.strokeStyle = `rgba(250, 253, 255, ${alpha.toFixed(3)})`;
  ctx.lineWidth = Math.max(1.0, r * 0.115);
  ctx.lineCap = 'round';
  ctx.beginPath();
  for (let arm = 0; arm < 6; arm++) {
    const a = (arm * Math.PI) / 3;
    const ca = Math.cos(a);
    const sa = Math.sin(a);
    ctx.moveTo(0, 0);
    ctx.lineTo(ca * r, sa * r);
    const bx = ca * r * 0.56;
    const by = sa * r * 0.56;
    const bLen = r * 0.31;
    ctx.moveTo(bx, by);
    ctx.lineTo(bx + Math.cos(a + 0.65) * bLen, by + Math.sin(a + 0.65) * bLen);
    ctx.moveTo(bx, by);
    ctx.lineTo(bx + Math.cos(a - 0.65) * bLen, by + Math.sin(a - 0.65) * bLen);
  }
  ctx.stroke();
  ctx.restore();
}

export const PiyaWinterScreensaver: React.FC<PiyaWinterScreensaverProps> = ({
  forceOrientation,
  compact = false,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  // 4 true separated rigid multi-plane 3D image layers (zero rubber warping, classic Gaussian blur per depth tier)
  const farLayerRef = useRef<HTMLImageElement>(null);
  const treesLayerRef = useRef<HTMLImageElement>(null);
  const houseLayerRef = useRef<HTMLImageElement>(null);
  const fgLayerRef = useRef<HTMLImageElement>(null);

  const haloPlaneRef = useRef<HTMLDivElement>(null);
  const backCanvasRef = useRef<HTMLCanvasElement>(null);
  const frontCanvasRef = useRef<HTMLCanvasElement>(null);
  const logoInnerRef = useRef<HTMLDivElement>(null);

  const cameraRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  const [isPortrait, setIsPortrait] = useState<boolean>(() => {
    if (forceOrientation) return forceOrientation === 'portrait';
    if (typeof window !== 'undefined') return window.innerHeight > window.innerWidth;
    return false;
  });

  useEffect(() => {
    const el = containerRef.current;
    const backCanvas = backCanvasRef.current;
    const frontCanvas = frontCanvasRef.current;
    if (!el || !backCanvas || !frontCanvas) return;

    const ctxBack = backCanvas.getContext('2d');
    const ctxFront = frontCanvas.getContext('2d');
    if (!ctxBack || !ctxFront) return;

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let cssW = Math.max(el.clientWidth, 320);
    let cssH = Math.max(el.clientHeight, 200);
    let dpr = Math.min(window.devicePixelRatio || 1, 2.5);

    const pointerTarget = { x: 0, y: 0, active: false, lastMoveTs: 0 };

    const handlePointerMove = (e: PointerEvent) => {
      if (reducedMotion) return;
      const rect = el.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      pointerTarget.x = Math.max(-1, Math.min(1, nx));
      pointerTarget.y = Math.max(-1, Math.min(1, ny));
      pointerTarget.active = true;
      pointerTarget.lastMoveTs = performance.now();
    };

    const handlePointerLeave = () => {
      pointerTarget.active = false;
    };

    const targetNode: EventTarget = compact ? el : window;
    targetNode.addEventListener('pointermove', handlePointerMove as EventListener, { passive: true });
    if (compact) {
      el.addEventListener('pointerleave', handlePointerLeave);
    }

    let backFlakes: Flake[] = [];
    let frontFlakes: Flake[] = [];

    const seedFlakes = () => {
      const rand = mulberry32(compact ? 904211 : 90420261);
      const scale = Math.min(cssW, cssH) / 720;
      const density = compact ? 0.58 : 1.0;

      const make = (
        count: number,
        kind: Flake['kind'],
        rMin: number,
        rMax: number,
        aMin: number,
        aMax: number,
        vyMin: number,
        vyMax: number,
        swayMin: number,
        swayMax: number,
        depthMin: number,
        depthMax: number
      ): Flake[] => {
        const out: Flake[] = [];
        const n = Math.max(3, Math.round(count * density));
        for (let i = 0; i < n; i++) {
          out.push({
            kind,
            x: rand() * (cssW + 160) - 80,
            y: rand() * (cssH + 120) - 60,
            r: (rMin + rand() * (rMax - rMin)) * Math.max(0.65, scale),
            alpha: aMin + rand() * (aMax - aMin),
            vy: (vyMin + rand() * (vyMax - vyMin)) * Math.max(0.6, scale),
            vx: -(5 + rand() * 14) * Math.max(0.6, scale),
            depthMul: depthMin + rand() * (depthMax - depthMin),
            swayAmp: (swayMin + rand() * (swayMax - swayMin)) * Math.max(0.6, scale),
            swayFreq: 0.35 + rand() * 0.55,
            swayPhase: rand() * TWO_PI,
            rot: rand() * TWO_PI,
            rotSpeed: (rand() < 0.5 ? 1 : -1) * (0.28 + rand() * 0.65),
            twinkleFreq: 0.7 + rand() * 1.1,
            twinklePhase: rand() * TWO_PI,
          });
        }
        return out;
      };

      backFlakes = [
        ...make(72, 'dot', 1.3, 2.7, 0.42, 0.84, 22, 46, 10, 22, 16, 26),
        ...make(44, 'dot', 2.6, 4.4, 0.68, 0.94, 42, 74, 15, 30, 20, 32),
        ...make(12, 'bokeh', 7.0, 14.0, 0.14, 0.28, 30, 56, 14, 28, 18, 30),
        ...make(14, 'crystal', 7.0, 13.0, 0.58, 0.88, 32, 62, 16, 32, 20, 34),
      ];

      frontFlakes = [
        ...make(14, 'dot', 2.8, 5.0, 0.6, 0.92, 58, 98, 18, 36, 24, 42),
        ...make(9, 'bokeh', 13.0, 23.0, 0.14, 0.28, 52, 88, 20, 38, 32, 54),
        ...make(8, 'crystal', 9.0, 15.0, 0.55, 0.88, 52, 86, 20, 40, 28, 46),
      ];
    };

    const resize = () => {
      cssW = Math.max(el.clientWidth, 320);
      cssH = Math.max(el.clientHeight, 200);
      dpr = Math.min(window.devicePixelRatio || 1, 2.5);

      if (!forceOrientation) {
        setIsPortrait(cssH > cssW);
      }

      backCanvas.width = Math.round(cssW * dpr);
      backCanvas.height = Math.round(cssH * dpr);
      frontCanvas.width = Math.round(cssW * dpr);
      frontCanvas.height = Math.round(cssH * dpr);
      ctxBack.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctxFront.setTransform(dpr, 0, 0, dpr, 0, 0);
      seedFlakes();
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(el);

    let rafId: number | null = null;
    let visible = true;
    let lastTs = 0;
    let elapsed = 0;

    const renderLayer = (
      ctx: CanvasRenderingContext2D,
      list: Flake[],
      dt: number,
      camX: number,
      camY: number,
      parallaxDir: number
    ) => {
      ctx.clearRect(0, 0, cssW, cssH);
      const margin = 86;

      for (let i = 0; i < list.length; i++) {
        const f = list[i];
        if (!reducedMotion) {
          f.y += f.vy * dt;
          f.x += f.vx * dt;
          f.rot += f.rotSpeed * dt;
          if (f.y > cssH + margin) f.y = -margin;
          if (f.x < -margin) f.x = cssW + margin;
        }

        const scaleMul = compact ? 0.55 : 1.0;
        const pX = parallaxDir * camX * f.depthMul * scaleMul;
        const pY = parallaxDir * camY * f.depthMul * 0.55 * scaleMul;
        const drawX = f.x + Math.sin(elapsed * f.swayFreq + f.swayPhase) * f.swayAmp + pX;
        const drawY = f.y + pY;
        if (drawX < -42 || drawX > cssW + 42 || drawY < -42 || drawY > cssH + 42) continue;

        const twinkle = 0.86 + 0.14 * Math.sin(elapsed * f.twinkleFreq + f.twinklePhase);
        const a = f.alpha * twinkle;

        if (f.kind === 'dot') {
          const grad = ctx.createRadialGradient(drawX, drawY, 0, drawX, drawY, f.r);
          grad.addColorStop(0, `rgba(255, 255, 255, ${a.toFixed(3)})`);
          grad.addColorStop(0.6, `rgba(240, 248, 255, ${(a * 0.78).toFixed(3)})`);
          grad.addColorStop(1, 'rgba(240, 248, 255, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(drawX, drawY, f.r, 0, TWO_PI);
          ctx.fill();
        } else if (f.kind === 'bokeh') {
          const grad = ctx.createRadialGradient(drawX, drawY, f.r * 0.1, drawX, drawY, f.r);
          grad.addColorStop(0, `rgba(255, 255, 255, ${a.toFixed(3)})`);
          grad.addColorStop(0.55, `rgba(235, 246, 255, ${(a * 0.55).toFixed(3)})`);
          grad.addColorStop(1, 'rgba(235, 246, 255, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(drawX, drawY, f.r, 0, TWO_PI);
          ctx.fill();
        } else {
          drawCrystal(ctx, drawX, drawY, f.r, f.rot, a);
        }
      }
    };

    const applyPlaneTransforms = (camX: number, camY: number) => {
      // Scale parallax proportionally to container width so edges NEVER clip on narrow viewports
      const maxSafeX = cssW * ((LAYER_OVERSCAN - 1) * 0.45);
      const maxSafeY = cssH * ((LAYER_OVERSCAN - 1) * 0.42);
      const baseMul = compact ? 0.55 : 1.0;

      // 4 rigid separated multi-plane layers (Disney multi-plane camera):
      //   Far sky/mountains (most flu)  -> widest glide behind trees & house
      //   Mid-back snowy trees (mid flu) -> glides cleanly behind the stone house wall
      //   Stone house & grandma (soft flu) -> smooth depth glide behind the stationary logo
      //   Closest framing tree & bushes (fg bokeh) -> gentle foreground framing parallax
      //   Hero Piya Studio vector logo -> 100% STATIONARY (0px), 0px blur (razor-sharp)
      const farX = Math.max(-maxSafeX, Math.min(maxSafeX, -camX * 34 * baseMul));
      const farY = Math.max(-maxSafeY, Math.min(maxSafeY, -camY * 14 * baseMul));

      const treesX = Math.max(-maxSafeX, Math.min(maxSafeX, -camX * 22 * baseMul));
      const treesY = Math.max(-maxSafeY, Math.min(maxSafeY, -camY * 9.5 * baseMul));

      const houseX = Math.max(-maxSafeX, Math.min(maxSafeX, -camX * 11 * baseMul));
      const houseY = Math.max(-maxSafeY, Math.min(maxSafeY, -camY * 5 * baseMul));

      const fgX = Math.max(-maxSafeX, Math.min(maxSafeX, -camX * 3.5 * baseMul));
      const fgY = Math.max(-maxSafeY, Math.min(maxSafeY, -camY * 1.8 * baseMul));

      if (farLayerRef.current) {
        farLayerRef.current.style.transform = `translate3d(${farX.toFixed(2)}px, ${farY.toFixed(2)}px, 0) scale(${LAYER_OVERSCAN})`;
      }
      if (treesLayerRef.current) {
        treesLayerRef.current.style.transform = `translate3d(${treesX.toFixed(2)}px, ${treesY.toFixed(2)}px, 0) scale(${LAYER_OVERSCAN})`;
      }
      if (houseLayerRef.current) {
        houseLayerRef.current.style.transform = `translate3d(${houseX.toFixed(2)}px, ${houseY.toFixed(2)}px, 0) scale(${LAYER_OVERSCAN})`;
      }
      if (fgLayerRef.current) {
        fgLayerRef.current.style.transform = `translate3d(${fgX.toFixed(2)}px, ${fgY.toFixed(2)}px, 0) scale(${LAYER_OVERSCAN})`;
      }

      if (haloPlaneRef.current) {
        const hx = (-camX * 10 * baseMul).toFixed(2);
        const hy = (-camY * 5 * baseMul).toFixed(2);
        haloPlaneRef.current.style.transform = `translate3d(${hx}px, ${hy}px, 0)`;
      }

      // Stationary hero logo: subtle cast-shadow angle responds to light parallax while logo stays 100% locked
      if (logoInnerRef.current) {
        const sx = (-camX * 6).toFixed(1);
        const sy = (11 - camY * 3.5).toFixed(1);
        logoInnerRef.current.style.filter = `drop-shadow(${sx}px ${sy}px 24px rgba(3, 10, 28, 0.62)) drop-shadow(0 0 12px rgba(6, 233, 198, 0.16))`;
      }
    };

    const tick = (now: number) => {
      if (!visible) {
        rafId = null;
        lastTs = 0;
        return;
      }
      if (lastTs === 0) lastTs = now;
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      elapsed += dt;

      // Tasteful Steadicam idle sway + smooth mouse tracking (never exaggerated)
      const idleX = reducedMotion ? 0 : Math.sin(elapsed * 0.56) * 0.42;
      const idleY = reducedMotion ? 0 : Math.cos(elapsed * 0.38) * 0.18;
      const pointerFresh = pointerTarget.active && now - pointerTarget.lastMoveTs < 5500;
      const targetX = pointerFresh ? pointerTarget.x * 0.95 + idleX * 0.12 : idleX;
      const targetY = pointerFresh ? pointerTarget.y * 0.85 + idleY * 0.12 : idleY;

      const lerp = 1 - Math.exp(-5.4 * dt);
      cameraRef.current.x += (targetX - cameraRef.current.x) * lerp;
      cameraRef.current.y += (targetY - cameraRef.current.y) * lerp;

      const camX = cameraRef.current.x;
      const camY = cameraRef.current.y;

      applyPlaneTransforms(camX, camY);
      renderLayer(ctxBack, backFlakes, dt, camX, camY, -0.85);
      renderLayer(ctxFront, frontFlakes, dt, camX, camY, 0.42);
      rafId = requestAnimationFrame(tick);
    };

    applyPlaneTransforms(0, 0);
    renderLayer(ctxBack, backFlakes, 0, 0, 0, -0.85);
    renderLayer(ctxFront, frontFlakes, 0, 0, 0, 0.42);

    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        visible = entry ? entry.isIntersecting : true;
        if (visible && rafId === null && !reducedMotion) {
          lastTs = 0;
          rafId = requestAnimationFrame(tick);
        }
      },
      { threshold: 0.02 }
    );
    io.observe(el);

    if (!reducedMotion) {
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      io.disconnect();
      ro.disconnect();
      targetNode.removeEventListener('pointermove', handlePointerMove as EventListener);
      if (compact) {
        el.removeEventListener('pointerleave', handlePointerLeave);
      }
    };
  }, [compact, forceOrientation]);

  const orient = isPortrait ? 'portrait' : 'landscape';
  const farSrc = `/media/layer-${orient}-far.jpg`;
  const treesSrc = `/media/layer-${orient}-trees.png`;
  const houseSrc = `/media/layer-${orient}-house.png`;
  const fgSrc = `/media/layer-${orient}-fg.png`;

  const layerClass =
    'absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none will-change-transform';

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-full overflow-hidden bg-[#0c1730] select-none ${className}`}
    >
      {/* Layer 1: Far Sky, Sunset Clouds & Distant Snowy Mountains (Deep Classic Gaussian Blur) */}
      <img
        ref={farLayerRef}
        src={farSrc}
        alt=""
        aria-hidden="true"
        draggable={false}
        className={`${layerClass} z-[1]`}
        style={{ transform: `scale(${LAYER_OVERSCAN})` }}
      />

      {/* Layer 2: Mid-Back Snowy Winter Trees (Medium Classic Gaussian Blur, glides behind house) */}
      <img
        ref={treesLayerRef}
        src={treesSrc}
        alt=""
        aria-hidden="true"
        draggable={false}
        className={`${layerClass} z-[2]`}
        style={{ transform: `scale(${LAYER_OVERSCAN})` }}
      />

      {/* Layer 3: Mid-Depth 60fps Snowfall drifting between trees & stone cottage */}
      <canvas
        ref={backCanvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none z-[3]"
      />

      {/* Layer 4: Stone House, Balcony, Grandmother, White Cat & Snow Hill (Gentle Classic Blur) */}
      <img
        ref={houseLayerRef}
        src={houseSrc}
        alt=""
        aria-hidden="true"
        draggable={false}
        className={`${layerClass} z-[4]`}
        style={{ transform: `scale(${LAYER_OVERSCAN})` }}
      />

      {/* Layer 5: Closest Foreground Framing Tree & Corner Red-Berry Bushes (Soft Foreground Bokeh) */}
      <img
        ref={fgLayerRef}
        src={fgSrc}
        alt=""
        aria-hidden="true"
        draggable={false}
        className={`${layerClass} z-[5]`}
        style={{ transform: `scale(${LAYER_OVERSCAN})` }}
      />

      {/* Subtle atmospheric vignette */}
      <div
        className="absolute inset-0 pointer-events-none z-[5]"
        style={{
          background:
            'radial-gradient(ellipse at 50% 42%, rgba(6, 16, 38, 0.05) 0%, rgba(6, 16, 38, 0.02) 55%, rgba(4, 10, 26, 0.34) 100%)',
        }}
      />

      {/* Luminous Halo softly separating scene & stationary hero logo */}
      <div
        ref={haloPlaneRef}
        className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-[6] rounded-full will-change-transform"
        style={{
          top: isPortrait ? '35%' : '45%',
          width: isPortrait ? 'min(76vw, 400px)' : compact ? '52%' : 'min(42vw, 520px)',
          height: isPortrait ? '32%' : compact ? '54%' : '46%',
          background:
            'radial-gradient(ellipse at 52% 45%, rgba(6, 233, 198, 0.15) 0%, rgba(56, 189, 248, 0.06) 44%, rgba(6, 16, 38, 0) 74%)',
        }}
      />

      {/* Layer 6: 100% Stationary Razor-Sharp Retina Vector Piya Studio Logo (0px blur, 0px move) */}
      <div
        className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-[7] flex items-center justify-center"
        style={
          isPortrait
            ? {
                top: '35%',
                width: 'min(74vw, 390px)',
                maxHeight: '34%',
              }
            : {
                top: compact ? '44%' : '45%',
                height: compact ? '56%' : '48%',
                width: compact ? '54%' : 'min(44vw, 560px)',
              }
        }
      >
        <div
          ref={logoInnerRef}
          className="w-full h-full flex items-center justify-center"
          style={{
            filter:
              'drop-shadow(0 13px 28px rgba(3, 10, 28, 0.64)) drop-shadow(0 0 12px rgba(6, 233, 198, 0.16))',
          }}
        >
          <PiyaLiquidLogo
            variant="full"
            isLightMode={false}
            className="w-full h-full object-contain"
          />
        </div>
      </div>

      {/* Layer 7: Closest Foreground Native-DPR 60fps Snowfall + Soft Bokeh Flakes */}
      <canvas
        ref={frontCanvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none z-[8]"
      />
    </div>
  );
};
