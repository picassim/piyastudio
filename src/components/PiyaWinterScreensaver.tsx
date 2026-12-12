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
  swayAmp: number;
  swayFreq: number;
  swayPhase: number;
  rot: number;
  rotSpeed: number;
  twinkleFreq: number;
  twinklePhase: number;
}

const TWO_PI = Math.PI * 2;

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
  ctx.strokeStyle = `rgba(248, 252, 255, ${alpha.toFixed(3)})`;
  ctx.lineWidth = Math.max(0.95, r * 0.11);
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
    const bLen = r * 0.3;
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
  const backCanvasRef = useRef<HTMLCanvasElement>(null);
  const frontCanvasRef = useRef<HTMLCanvasElement>(null);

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
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    let backFlakes: Flake[] = [];
    let frontFlakes: Flake[] = [];

    const seedFlakes = () => {
      const rand = mulberry32(compact ? 904211 : 90420261);
      const scale = Math.min(cssW, cssH) / 720;
      const density = compact ? 0.55 : 1.0;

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
        swayMax: number
      ): Flake[] => {
        const out: Flake[] = [];
        const n = Math.max(3, Math.round(count * density));
        for (let i = 0; i < n; i++) {
          out.push({
            kind,
            x: rand() * (cssW + 80) - 40,
            y: rand() * (cssH + 80) - 40,
            r: (rMin + rand() * (rMax - rMin)) * Math.max(0.65, scale),
            alpha: aMin + rand() * (aMax - aMin),
            vy: (vyMin + rand() * (vyMax - vyMin)) * Math.max(0.6, scale),
            vx: -(4 + rand() * 14) * Math.max(0.6, scale),
            swayAmp: (swayMin + rand() * (swayMax - swayMin)) * Math.max(0.6, scale),
            swayFreq: 0.35 + rand() * 0.55,
            swayPhase: rand() * TWO_PI,
            rot: rand() * TWO_PI,
            rotSpeed: (rand() < 0.5 ? 1 : -1) * (0.25 + rand() * 0.65),
            twinkleFreq: 0.7 + rand() * 1.1,
            twinklePhase: rand() * TWO_PI,
          });
        }
        return out;
      };

      backFlakes = [
        ...make(78, 'dot', 1.3, 2.7, 0.42, 0.82, 22, 46, 10, 22),
        ...make(48, 'dot', 2.6, 4.4, 0.68, 0.95, 42, 74, 15, 30),
        ...make(12, 'bokeh', 7.0, 14.0, 0.14, 0.28, 30, 56, 14, 28),
        ...make(18, 'crystal', 7.0, 13.5, 0.58, 0.9, 32, 62, 16, 32),
      ];

      frontFlakes = [
        ...make(12, 'dot', 2.8, 4.8, 0.58, 0.9, 58, 96, 18, 36),
        ...make(8, 'bokeh', 11.0, 20.0, 0.12, 0.24, 52, 86, 20, 38),
        ...make(8, 'crystal', 8.5, 15.0, 0.54, 0.86, 52, 84, 20, 40),
      ];
    };

    const resize = () => {
      cssW = Math.max(el.clientWidth, 320);
      cssH = Math.max(el.clientHeight, 200);
      dpr = Math.min(window.devicePixelRatio || 1, 2);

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

    const renderLayer = (ctx: CanvasRenderingContext2D, list: Flake[], dt: number) => {
      ctx.clearRect(0, 0, cssW, cssH);
      const margin = 44;

      for (let i = 0; i < list.length; i++) {
        const f = list[i];
        if (!reducedMotion) {
          f.y += f.vy * dt;
          f.x += f.vx * dt;
          f.rot += f.rotSpeed * dt;
          if (f.y > cssH + margin) {
            f.y = -margin;
          }
          if (f.x < -margin) {
            f.x = cssW + margin;
          }
        }

        const drawX = f.x + Math.sin(elapsed * f.swayFreq + f.swayPhase) * f.swayAmp;
        const drawY = f.y;
        if (drawX < -32 || drawX > cssW + 32 || drawY < -32 || drawY > cssH + 32) continue;

        const twinkle = 0.85 + 0.15 * Math.sin(elapsed * f.twinkleFreq + f.twinklePhase);
        const a = f.alpha * twinkle;

        if (f.kind === 'dot') {
          const grad = ctx.createRadialGradient(drawX, drawY, 0, drawX, drawY, f.r);
          grad.addColorStop(0, `rgba(255, 255, 255, ${a.toFixed(3)})`);
          grad.addColorStop(0.6, `rgba(240, 248, 255, ${(a * 0.75).toFixed(3)})`);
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

      renderLayer(ctxBack, backFlakes, dt);
      renderLayer(ctxFront, frontFlakes, dt);
      rafId = requestAnimationFrame(tick);
    };

    renderLayer(ctxBack, backFlakes, 0);
    renderLayer(ctxFront, frontFlakes, 0);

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
    };
  }, [compact, forceOrientation]);

  const bgSrc = isPortrait
    ? '/media/winter-bg-portrait.jpg'
    : '/media/winter-bg-landscape.jpg';

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-full overflow-hidden bg-[#0c1730] select-none ${className}`}
    >
      {/* 1. Crisp Unblurred 1080p Storybook Winter Background Plate */}
      <img
        src={bgSrc}
        alt="Piya Studio Kış Sahnesi"
        className="absolute inset-0 w-full h-full object-cover block"
        draggable={false}
      />

      {/* Subtle atmospheric vignette so logo pops effortlessly */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 50% 42%, rgba(6, 16, 38, 0.14) 0%, rgba(6, 16, 38, 0.04) 55%, rgba(4, 10, 26, 0.28) 100%)',
        }}
      />

      {/* 2. Native-DPR 60fps Back Snowfall */}
      <canvas
        ref={backCanvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none z-[2]"
      />

      {/* 3. Razor-Sharp Retina Vector Animated Piya Studio Logo */}
      <div
        className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-[3] flex items-center justify-center"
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
        <PiyaLiquidLogo
          variant="full"
          isLightMode={false}
          className="w-full h-full object-contain"
          style={{
            filter: 'drop-shadow(0 8px 22px rgba(4, 14, 36, 0.56))',
          }}
        />
      </div>

      {/* 4. Native-DPR 60fps Foreground Snowfall (3D depth in front of logo) */}
      <canvas
        ref={frontCanvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none z-[4]"
      />
    </div>
  );
};
