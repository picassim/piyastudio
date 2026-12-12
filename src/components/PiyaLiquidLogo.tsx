import React, { useEffect, useId, useMemo, useRef } from 'react';

export interface PiyaLiquidLogoProps {
  /** 'full' = feather + wordmark, 'feather' = feather + pixel stream only, 'icon' = compact navbar/footer feather */
  variant?: 'full' | 'feather' | 'icon';
  isLightMode?: boolean;
  /** Subtle speed/energy boost on hover */
  boosted?: boolean;
  /** Lightweight mode for tiny navbar/footer icons (skips micro particles for razor clarity at 38px) */
  compact?: boolean;
  className?: string;
  style?: React.CSSProperties;
  ariaLabel?: string;
}

const DURATION = 6.0;
const TWO_PI = Math.PI * 2;
const TEAR_PHASE = 0.5;

const LIGHT_STOPS = ['#033071', '#023373', '#025379', '#027880', '#028F90', '#01AB98', '#02B5A2'];
const DARK_STOPS = ['#0748B5', '#055AC8', '#027CD0', '#029DC8', '#02B9BA', '#02D5B6', '#06E9C6'];

interface BandSpec {
  y: number;
  peakLeft: number;
  restLeft: number;
  rightAnchor: number;
  recoilDepth: number;
  cycles: number;
  phaseOffset: number;
  lightTone: string;
  darkTone: string;
  colors: string[];
}

const BANDS: BandSpec[] = [
  { y: 138.1, peakLeft: 486, restLeft: 532, rightAnchor: 583, recoilDepth: 16, cycles: 2, phaseOffset: 0.06, lightTone: '#02B09E', darkTone: '#04DEB9', colors: ['#FDA517', '#03F4CF'] },
  { y: 191.0, peakLeft: 368, restLeft: 428, rightAnchor: 528, recoilDepth: 22, cycles: 3, phaseOffset: 0.22, lightTone: '#029D94', darkTone: '#02C5B8', colors: ['#03B4FC', '#36C345', '#03F4CF'] },
  { y: 243.9, peakLeft: 316, restLeft: 378, rightAnchor: 492, recoilDepth: 26, cycles: 3, phaseOffset: 0.48, lightTone: '#02878B', darkTone: '#02A9C2', colors: ['#FD8A07', '#7D24BC', '#03B4FC'] },
  { y: 296.8, peakLeft: 318, restLeft: 376, rightAnchor: 480, recoilDepth: 24, cycles: 3, phaseOffset: 0.74, lightTone: '#02747F', darkTone: '#028FC9', colors: ['#03F4CF', '#FD8A07', '#36C345'] },
  { y: 349.7, peakLeft: 286, restLeft: 356, rightAnchor: 484, recoilDepth: 30, cycles: 3, phaseOffset: 0.14, lightTone: '#025D7B', darkTone: '#0372CE', colors: ['#03B4FC', '#FDA416', '#03F4CF'] },
  { y: 402.6, peakLeft: 348, restLeft: 406, rightAnchor: 494, recoilDepth: 22, cycles: 3, phaseOffset: 0.86, lightTone: '#024776', darkTone: '#055AC8', colors: ['#03F4CF', '#9B4CE0', '#FDA416'] },
  { y: 455.5, peakLeft: 346, restLeft: 404, rightAnchor: 486, recoilDepth: 20, cycles: 2, phaseOffset: 0.58, lightTone: '#033573', darkTone: '#074AB8', colors: ['#9B4CE0', '#03B4FC'] },
];

interface ParticleSpec {
  tier: 'hero' | 'micro';
  lightTone: string;
  darkTone: string;
  spawnX: number;
  spawnY: number;
  launchKick: number;
  driftX: number;
  driftY: number;
  size: number;
  rx: number;
  color: string;
  spawnU: number;
  preBudU: number;
  lifeU: number;
  waveAmp: number;
  waveFreq: number;
  salt: number;
}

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

function wrap01(v: number) {
  return ((v % 1) + 1) % 1;
}

function smoothstep(e0: number, e1: number, x: number) {
  const t = Math.max(0, Math.min(1, (x - e0) / (e1 - e0)));
  return t * t * (3 - 2 * t);
}

function periodicGlitchTick(u: number, steps: number, salt: number) {
  const idx = Math.floor(wrap01(u) * steps) % steps;
  let h = (idx * 374761393 + salt * 668265263) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

function hexToRgb(hex: string): [number, number, number] {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function lerpColor(hexA: string, hexB: string, t: number) {
  const a = hexToRgb(hexA);
  const b = hexToRgb(hexB);
  const k = Math.max(0, Math.min(1, t));
  return `rgb(${Math.round(a[0] + (b[0] - a[0]) * k)},${Math.round(a[1] + (b[1] - a[1]) * k)},${Math.round(a[2] + (b[2] - a[2]) * k)})`;
}

function bandPhysics(s: number) {
  if (s < TEAR_PHASE) {
    const p = s / TEAR_PHASE;
    const reach = 1 - Math.pow(1 - p, 2.0);
    const neckThin = p > 0.76 ? smoothstep(0.76, 1.0, p) * 2.8 : 0;
    return { reach, heightDelta: -neckThin };
  }
  const uPost = (s - TEAR_PHASE) / (1 - TEAR_PHASE);
  const decay = Math.exp(-5.0 * uPost);
  const endFade = 1 - smoothstep(0.82, 1.0, uPost);
  const spring = (0.55 * Math.exp(-16 * uPost) - 0.98 * Math.sin(uPost * Math.PI * 2.9) * decay) * endFade;
  const squashEnv = Math.exp(-Math.pow((uPost - 0.16) / 0.1, 2));
  return { reach: spring, heightDelta: squashEnv * 4.2 };
}

function buildParticles(compact: boolean): ParticleSpec[] {
  const rand = mulberry32(20261212);
  const list: ParticleSpec[] = [];

  BANDS.forEach((band, bIdx) => {
    for (let k = 0; k < band.cycles; k++) {
      const tearU = wrap01((k + TEAR_PHASE - band.phaseOffset) / band.cycles);
      const color = band.colors[k % band.colors.length];

      list.push({
        tier: 'hero',
        lightTone: band.lightTone,
        darkTone: band.darkTone,
        spawnX: band.peakLeft + 6,
        spawnY: band.y + (rand() * 2.5 - 1.25),
        launchKick: -(56 + rand() * 22),
        driftX: -(compact ? 110 + rand() * 65 : 170 + rand() * 110),
        driftY: (bIdx - 3) * 6.5 + (rand() - 0.5) * 22,
        size: 28.0 + rand() * 3.0,
        rx: 5.8,
        color,
        spawnU: tearU,
        preBudU: 0.024,
        lifeU: compact ? 0.34 + rand() * 0.06 : 0.42 + rand() * 0.08,
        waveAmp: 4.0 + rand() * 3.5,
        waveFreq: 2 + (k % 2),
        salt: 100 + bIdx * 41 + k * 13,
      });

      const microSpawnX = band.peakLeft + 16 + rand() * 8;
      const microSpawnY = band.y + 7 + rand() * 14;
      const microKick = -(34 + rand() * 22);
      const microDriftX = -(130 + rand() * 145);
      const microDriftY = (bIdx - 3) * 8.5 + (rand() - 0.5) * 34;
      const microSize = 8.5 + rand() * 5.0;
      const microSpawnU = wrap01(tearU + 0.012 + rand() * 0.012);
      const microLifeU = 0.26 + rand() * 0.1;
      const microWaveAmp = 3.5 + rand() * 4.0;

      if (!compact) {
        list.push({
          tier: 'micro',
          lightTone: band.lightTone,
          darkTone: band.darkTone,
          spawnX: microSpawnX,
          spawnY: microSpawnY,
          launchKick: microKick,
          driftX: microDriftX,
          driftY: microDriftY,
          size: microSize,
          rx: 2.5,
          color: band.colors[(k + 1) % band.colors.length],
          spawnU: microSpawnU,
          preBudU: 0.012,
          lifeU: microLifeU,
          waveAmp: microWaveAmp,
          waveFreq: 3,
          salt: 600 + bIdx * 53 + k * 19,
        });
      }
    }
  });

  return list;
}

const VIEWBOX_BY_VARIANT: Record<NonNullable<PiyaLiquidLogoProps['variant']>, string> = {
  full: '-50 35 960 855',
  feather: '30 35 730 670',
  icon: '140 50 610 660',
};

export const PiyaLiquidLogo: React.FC<PiyaLiquidLogoProps> = ({
  variant = 'full',
  isLightMode = false,
  boosted = false,
  compact = false,
  className = '',
  style,
  ariaLabel = 'Piya Studio Animated Logo',
}) => {
  const rawId = useId();
  const uid = useMemo(() => `piya-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`, [rawId]);

  const svgRef = useRef<SVGSVGElement>(null);
  const featherAssemblyRef = useRef<SVGGElement>(null);
  const eyeSheenRef = useRef<SVGRectElement>(null);
  const bandRefs = useRef<(SVGRectElement | null)[]>([]);
  const dropRefs = useRef<(SVGRectElement | null)[]>([]);
  const pixelGroupRefs = useRef<(SVGGElement | null)[]>([]);
  const pixelRectRefs = useRef<(SVGRectElement | null)[]>([]);
  const pixelGhostRefs = useRef<(SVGRectElement | null)[]>([]);

  const isLightRef = useRef(isLightMode);
  const boostedRef = useRef(boosted);
  isLightRef.current = isLightMode;
  boostedRef.current = boosted;

  const particles = useMemo(() => buildParticles(compact), [compact]);

  useEffect(() => {
    const svgEl = svgRef.current;
    if (!svgEl) return;

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId: number | null = null;
    let visible = true;
    let lastTs = 0;
    let simTime = 1.25; // Start at an already-lively dynamic moment

    const renderFrame = (timeSec: number) => {
      const u = wrap01(timeSec / DURATION);
      const angle = TWO_PI * u;
      const light = isLightRef.current;
      const glitchMult = boostedRef.current ? 1.35 : 1.0;

      // 1. Subtle living feather sway anchored at stem tip (490, 690)
      if (featherAssemblyRef.current) {
        const swayDeg = Math.sin(angle) * 0.85 + Math.sin(angle * 2 + 0.7) * 0.2;
        const floatY = Math.sin(angle - 0.5) * 2.4;
        featherAssemblyRef.current.setAttribute(
          'transform',
          `translate(0, ${floatY.toFixed(2)}) rotate(${swayDeg.toFixed(3)}, 490, 690)`
        );
      }

      if (eyeSheenRef.current) {
        eyeSheenRef.current.setAttribute('x', (410 + Math.sin(angle) * 130).toFixed(1));
        eyeSheenRef.current.setAttribute('opacity', (0.42 + 0.22 * Math.cos(angle)).toFixed(3));
      }

      // 2. Smooth fluid tongues extending & elastically recoiling back into the feather
      for (let idx = 0; idx < BANDS.length; idx++) {
        const el = bandRefs.current[idx];
        if (!el) continue;
        const band = BANDS[idx];
        const s = wrap01(u * band.cycles + band.phaseOffset);
        const phys = bandPhysics(s);

        let leftX: number;
        if (phys.reach >= 0) {
          leftX = band.restLeft - phys.reach * (band.restLeft - band.peakLeft);
        } else {
          leftX = band.restLeft - phys.reach * band.recoilDepth;
        }
        leftX = Math.max(band.peakLeft, leftX);
        const width = Math.max(30, band.rightAnchor - leftX);
        const h = 29.0 + phys.heightDelta;
        const y = band.y - phys.heightDelta * 0.5;
        const rx = h * 0.5;

        el.setAttribute('x', leftX.toFixed(1));
        el.setAttribute('y', y.toFixed(2));
        el.setAttribute('width', width.toFixed(1));
        el.setAttribute('height', h.toFixed(2));
        el.setAttribute('rx', rx.toFixed(2));
      }

      // 3. Liquid droplet meniscus pinch-off -> launching vibrant pixel squares
      for (let idx = 0; idx < particles.length; idx++) {
        const p = particles[idx];
        const drop = dropRefs.current[idx];
        const g = pixelGroupRefs.current[idx];
        const rect = pixelRectRefs.current[idx];
        const ghost = pixelGhostRefs.current[idx];
        if (!drop || !g || !rect || !ghost) continue;

        let dt = wrap01(u - p.spawnU);
        if (dt > 0.5) dt -= 1;

        if (dt >= -p.preBudU && dt < 0) {
          const budT = (dt + p.preBudU) / p.preBudU;
          const bx = p.spawnX + 18 * (1 - budT);
          const bw = p.size * (0.72 + 0.38 * budT);
          const bh = p.size * (0.94 - 0.1 * budT);
          drop.setAttribute('x', bx.toFixed(1));
          drop.setAttribute('y', (p.spawnY + (p.size - bh) * 0.5).toFixed(1));
          drop.setAttribute('width', bw.toFixed(1));
          drop.setAttribute('height', bh.toFixed(1));
          drop.setAttribute('rx', (bh * 0.5).toFixed(1));
          drop.setAttribute('opacity', smoothstep(0, 0.4, budT).toFixed(3));
          g.setAttribute('opacity', '0');
          continue;
        }

        if (dt < 0 || dt >= p.lifeU) {
          drop.setAttribute('opacity', '0');
          g.setAttribute('opacity', '0');
          continue;
        }

        const prog = dt / p.lifeU;
        const kickEase = 1 - Math.exp(-10.0 * prog);
        const driftEase = 1 - Math.pow(1 - prog, 1.55);
        let x = p.spawnX + p.launchKick * kickEase + p.driftX * driftEase;
        let y = p.spawnY + p.driftY * driftEase;
        y += Math.sin(prog * TWO_PI * p.waveFreq) * p.waveAmp * Math.sin(prog * Math.PI);

        const gTick = periodicGlitchTick(u, 90, p.salt);
        const isGlitching = !compact && prog > 0.14 && prog < 0.88 && gTick > 0.86;
        const glitchOffsetX = isGlitching ? ((gTick - 0.86) / 0.14 - 0.5) * 16 * glitchMult : 0;
        x += glitchOffsetX;
        y += isGlitching ? (idx % 2 === 0 ? 2.2 : -2.2) * glitchMult : 0;

        let scaleX = 1;
        let scaleY = 1;
        if (prog < 0.16) {
          const lp = prog / 0.16;
          const osc = Math.sin(lp * Math.PI * 1.6) * Math.exp(-3.2 * lp);
          scaleX = 1 + 0.24 * (1 - lp) - 0.12 * osc;
          scaleY = 1 - 0.14 * (1 - lp) + 0.1 * osc;
        } else if (prog > 0.56) {
          const s = Math.max(0.06, 1 - Math.pow((prog - 0.56) / 0.44, 1.35) * 0.94);
          scaleX = s;
          scaleY = s;
        }
        if (isGlitching) scaleX *= 1.12;

        const w = p.size * scaleX;
        const h = p.size * scaleY;
        const drawX = x + (p.size - w) * 0.5;
        const drawY = y + (p.size - h) * 0.5;

        if (prog < 0.07) {
          const dropFade = 1 - smoothstep(0.02, 0.065, prog);
          drop.setAttribute('x', drawX.toFixed(1));
          drop.setAttribute('y', drawY.toFixed(1));
          drop.setAttribute('width', w.toFixed(1));
          drop.setAttribute('height', h.toFixed(1));
          drop.setAttribute('rx', Math.min(w * 0.5, h * 0.5).toFixed(1));
          drop.setAttribute('opacity', dropFade.toFixed(3));
        } else {
          drop.setAttribute('opacity', '0');
        }

        let alpha = smoothstep(0.015, 0.055, prog);
        if (prog > 0.62) {
          alpha *= Math.pow(1 - (prog - 0.62) / 0.38, 1.35);
          if (!compact && prog > 0.78 && periodicGlitchTick(u, 90, p.salt + 9) > 0.62) {
            alpha *= 0.22;
          }
        }
        if (p.tier === 'micro') alpha *= 0.86;

        const colorMix = smoothstep(0.04, 0.16, prog);
        const baseTone = light ? p.lightTone : p.darkTone;
        rect.setAttribute('fill', colorMix >= 0.99 ? p.color : lerpColor(baseTone, p.color, colorMix));

        const pillRx = Math.min(w * 0.5, h * 0.5);
        const targetRx = p.tier === 'hero' ? 5.8 + (1 - colorMix) * Math.max(0, pillRx - 5.8) : p.rx;
        const clampedRx = Math.min(targetRx, w * 0.48, h * 0.48);

        g.setAttribute('opacity', alpha.toFixed(3));
        rect.setAttribute('x', drawX.toFixed(1));
        rect.setAttribute('y', drawY.toFixed(1));
        rect.setAttribute('width', w.toFixed(1));
        rect.setAttribute('height', h.toFixed(1));
        rect.setAttribute('rx', clampedRx.toFixed(1));

        if (isGlitching && alpha > 0.35) {
          const shift = glitchOffsetX > 0 ? -5.5 : 5.5;
          ghost.setAttribute('x', (drawX + shift).toFixed(1));
          ghost.setAttribute('y', drawY.toFixed(1));
          ghost.setAttribute('width', w.toFixed(1));
          ghost.setAttribute('height', h.toFixed(1));
          ghost.setAttribute('rx', clampedRx.toFixed(1));
          ghost.setAttribute('fill', idx % 2 === 0 ? '#03F4CF' : '#FD8A07');
          ghost.setAttribute('opacity', '0.40');
        } else {
          ghost.setAttribute('opacity', '0');
        }
      }
    };

    renderFrame(simTime);
    if (reducedMotion) return;

    const tick = (now: number) => {
      if (!visible) {
        rafId = null;
        lastTs = 0;
        return;
      }
      if (lastTs === 0) lastTs = now;
      const dtSec = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      const speed = boostedRef.current ? 1.28 : compact ? 0.72 : 1.0;
      simTime = (simTime + dtSec * speed) % DURATION;
      renderFrame(simTime);
      rafId = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        visible = entry ? entry.isIntersecting : true;
        if (visible && rafId === null) {
          lastTs = 0;
          rafId = requestAnimationFrame(tick);
        }
      },
      { threshold: 0.02 }
    );
    observer.observe(svgEl);
    rafId = requestAnimationFrame(tick);

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [particles, compact]);

  const stops = isLightMode ? LIGHT_STOPS : DARK_STOPS;
  const gradId = `${uid}-fgrad`;
  const goldId = `${uid}-egold`;
  const sheenId = `${uid}-esheen`;
  const rightClipId = `${uid}-rclip`;
  const gooId = `${uid}-goo`;
  const slitId = `${uid}-slit`;
  const eyeClipId = `${uid}-eclip`;

  return (
    <svg
      ref={svgRef}
      xmlns="http://www.w3.org/2000/svg"
      viewBox={VIEWBOX_BY_VARIANT[variant]}
      className={`overflow-visible select-none ${className}`}
      style={style}
      role="img"
      aria-label={ariaLabel}
    >
      <defs>
        <linearGradient id={gradId} gradientUnits="userSpaceOnUse" x1="332.6331" y1="579.9231" x2="693.8864" y2="149.6978">
          <stop offset="0.071" stopColor={stops[0]} />
          <stop offset="0.214" stopColor={stops[1]} />
          <stop offset="0.357" stopColor={stops[2]} />
          <stop offset="0.5" stopColor={stops[3]} />
          <stop offset="0.643" stopColor={stops[4]} />
          <stop offset="0.786" stopColor={stops[5]} />
          <stop offset="0.929" stopColor={stops[6]} />
        </linearGradient>

        <linearGradient id={goldId} gradientUnits="userSpaceOnUse" x1="502.1721" y1="390.7217" x2="614.9722" y2="247.9217">
          <stop offset="0.071" stopColor="#F8A71D" />
          <stop offset="0.214" stopColor="#F9A71B" />
          <stop offset="0.357" stopColor="#FAAD1C" />
          <stop offset="0.5" stopColor="#FCB614" />
          <stop offset="0.643" stopColor="#FCC10D" />
          <stop offset="0.786" stopColor="#FDC708" />
          <stop offset="0.929" stopColor="#FDCC07" />
        </linearGradient>

        <linearGradient id={sheenId} gradientUnits="userSpaceOnUse" x1="460" y1="210" x2="660" y2="420">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="0.45" stopColor="#FFFFFF" stopOpacity="0.26" />
          <stop offset="0.55" stopColor="#03F4CF" stopOpacity="0.18" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>

        <clipPath id={rightClipId}>
          <path
            clipRule="evenodd"
            d="M-174-114h1254v1254H-174V-114z M-174,189.5h656V220v23.9h-14v29h-17v23.9h-2v29h-14v23.9h16v29v23.9h26v29h-8v23.9h-12V486h-631V189.5z"
          />
        </clipPath>

        <filter id={gooId} x="-25%" y="-15%" width="150%" height="130%" colorInterpolationFilters="sRGB">
          <feGaussianBlur in="SourceGraphic" stdDeviation="5.2" result="blur" />
          <feColorMatrix
            in="blur"
            mode="matrix"
            values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -8.2"
            result="goo"
          />
          <feComposite in="SourceGraphic" in2="goo" operator="atop" />
        </filter>

        <mask id={slitId} maskUnits="userSpaceOnUse" x="-300" y="0" width="1400" height="920">
          <rect x="-300" y="0" width="1400" height="920" fill="#FFFFFF" />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            fill="#000000"
            d="M477.5,494c0,0,4.933-13.867,7.9-21s6.648-17.055,10.07-24.363c14.436-30.832,29.555-60.111,33.47-67.753c7.694-15.019,16.54-34.42,24.08-47.866c5.66-10.094-1.144-7.798-3.602-4.228c-11.545,16.773-53.949,88.767-59.429,99.589c-5.087,10.045-16.923,36.488-21.09,46.921c-4.167,10.433-9.3,25.8-9.3,25.8L477.5,494z"
          />
        </mask>

        <clipPath id={eyeClipId}>
          <circle cx="560.88" cy="316.4" r="86.29" />
        </clipPath>
      </defs>

      <g ref={featherAssemblyRef}>
        <g mask={`url(#${slitId})`}>
          <g filter={`url(#${gooId})`}>
            <path
              fill={`url(#${gradId})`}
              d="M582,118 C562,144 532,168 492,186 C456,202 424,232 412,274 C402,310 404,354 416,396 C426,432 436,464 446,494 L558,448 L582,118 Z"
            />
            {BANDS.map((b, i) => (
              <rect
                key={i}
                ref={(el) => {
                  bandRefs.current[i] = el;
                }}
                x={b.restLeft}
                y={b.y}
                width={Math.max(30, b.rightAnchor - b.restLeft)}
                height={29}
                rx={14.5}
                fill={`url(#${gradId})`}
              />
            ))}
            <g>
              {particles.map((_, i) => (
                <rect
                  key={i}
                  ref={(el) => {
                    dropRefs.current[i] = el;
                  }}
                  fill={`url(#${gradId})`}
                  opacity="0"
                />
              ))}
            </g>
          </g>

          <path
            clipPath={`url(#${rightClipId})`}
            fill={`url(#${gradId})`}
            d="M715.5,254c-0.6-7.2-1.2-11.3-2.5-18.5c-1.4-7.1-3.8-17.5-5.6-24.3c-1.9-6.8-4.4-13.5-5.6-16.5c-1.1-3-1.993-1.943-3.533-1.733S695.8,191.9,695.2,195.7c-0.6,3.7-1.5,14.1-2.5,20.6c-1.1,6.4-2,11.4-3.8,18.2c-1.8,6.7-5.2,17.3-6.8,22.2c-1.6,4.9-2.1,5.9-2.8,7.2c-0.7,1.4-1.3,0.9-1.3,0.9s0.6-25.2,0.5-33.8c-0.2-8.6-0.7-12.1-1.3-17.7c-0.5-5.6-0.7-8.6-2.2-15.8s-4-18.3-6.8-27.2s-6.3-17.9-10-26s-8.8-16.6-12.3-22.7c-3.6-6.1-6.1-9.4-9.3-13.7c-3.1-4.3-6.4-8.3-9.7-12.2c-3.4-4-6.9-7.9-10.6-11.6c-3.6-3.7-7.3-7.1-11.3-10.6s-9.7-8.2-12.7-10.3c-3-2.1-6.263-2.19-7.733-1c-1.47,1.19-0.467,14.7-0.367,19.8c0.2,5.1,0,8.8-0.6,13.1c-0.5,4.4-1.5,9-2.7,13.3c-1.3,4.2-2.7,7.9-4.8,12.2c-2.2,4.4-5.1,9.5-8.1,13.9c-3,4.4-6.2,8.4-9.7,12.3c-3.5,4-7.1,7.9-11.3,11.7s-9.8,8.2-13.8,11.2s-6.7,4.7-10.2,6.8c-3.6,2.1-7.8,4.3-11.1,5.8c-3.3,1.5-5.2,2.2-8.8,3.3c-3.5,1.1-7.5,2.4-12.7,3.2c-5.1,0.9-5.5,1.6-18.4,1.95c-12.9,0.25-57.7,0-57.7,0c-7.898,0-14.3,6.402-14.3,14.3s6.402,14.3,14.3,14.3h33.3c6.186,0,11.2,5.014,11.2,11.2s-5.014,11.2-11.2,11.2H345.475c-8.008,0-14.5,6.492-14.5,14.5c0,8.008,6.492,14.5,14.5,14.5H412.5c7.069,0,12.8,5.731,12.8,12.8c0,7.069-5.731,12.8-12.8,12.8h-62.259c-8.05,0-14.575,6.525-14.575,14.575c0,8.05,6.525,14.575,14.575,14.575h46.484c6.945,0,12.575,5.63,12.575,12.575s-5.63,12.575-12.575,12.575H316.65c-7.967,0-14.425,6.458-14.425,14.425c0,7.967,6.458,14.425,14.425,14.425h95.745c6.476,0,11.725,5.249,11.725,11.725s-5.249,11.725-11.725,11.725H401.8c-7.732,0-14,6.268-14,14c0,7.732,6.268,14,14,14h37.45c6.71,0,12.15,5.44,12.15,12.15s-5.44,12.15-12.15,12.15H393.5c-7.732,0-14,6.268-14,14c0,7.732,6.268,14,14,14c0,0,26.6,0,33.5,0c6.9,0.55,4.6,0.15,5.1,3.85c0.5,3.7,1,13.9,1.9,19.4c0.8,5.5,1.8,9,3.2,13.7c1.5,4.8,4,11.1,5.5,14.6c1.4,3.6,2.4,5.4,3.2,6.8c0.8,1.4,1.6,1.5,1.6,1.5s0.5,1.8,1.5-1.6c0.9-3.4,2.5-12.1,4.3-18.8c1.7-6.7,3.7-13.7,6.3-21.6c2.6-7.9,5-15.3,9.3-25.8c4.2-10.4,10.68-25.732,15.88-36.832c3.121-6.721,9.964-22.812,11.166-25.272c0.889-1.819,3.469-3.515,3.954-4.696c2.2-5.5,0.5-1.6-1.5-3.4c-1.9-1.9-7.4-5.5-10.2-7.8c-2.8-2.4-3.8-3-6.5-6.5c-2.8-3.4-7.1-9.1-10-14.1c-2.8-4.9-5.4-11.3-7-15.8c-1.7-4.5-2.3-7.5-3.1-11c-0.8-3.5-1.5-5-1.8-10.1c-0.3-5.2-0.6-14.6-0.1-20.7c0.5-6.1,1.2-9.6,3-15.9c1.9-6.3,4.9-15.1,8.2-21.9c3.3-6.7,8.3-13.8,11.5-18.4c3.3-4.6,4.6-5.9,7.8-9.1c3.2-3.3,7.8-7.5,11.6-10.5c3.7-3.1,7.3-5.5,11-7.9c3.8-2.4,7.2-4.4,11.7-6.4c4.4-2.1,10.7-4.4,15.2-5.8c4.6-1.4,8.1-2.1,12.2-2.8c4-0.7,7.9-1,12.1-1.1c4.2-0.2,9.1-0.1,13,0.2s6.7,0.7,10.5,1.5s8.7,2.2,12.5,3.5c3.8,1.4,6.9,3,10.2,4.8c3.4,1.8,6.8,3.8,9.9,6.1c3.1,2.4,6.1,5,9,8c2.9,2.9,6.2,6.8,8.4,9.6s2.9,3.9,4.8,7.2c1.8,3.4,4.3,8.3,6,12.9c1.8,4.5,3.5,9.4,4.5,14.5c1.1,5,1.8,11.6,2.1,15.9c0.3,4.4,0.3,5.7,0,10c-0.4,4.3-1.1,10.9-2.1,15.9s-2.4,9.6-3.9,14c-1.4,4.4-3,8.2-4.8,12.2c-1.9,4-3.9,7.9-6.3,11.8c-2.4,3.9-5,7.6-8.3,11.7c-3.3,4-7.4,8.7-11.5,12.4c-4.1,3.8-8.3,7-12.9,10.1c-4.6,3-9.9,5.9-14.8,8.2c-4.9,2.3-9.3,4-14.5,5.5s-12,2.7-16.6,3.3c-4.6,0.7-6.4,0.8-11.2-0.1c-4.8,0.6-11.9,0-17.3,0c-5.4-1.7-12-4.1-15-4.5c-3.1-0.5-4.411,3.012-5.964,6.368c-1.552,3.356-11.96,24.201-15.036,30.832c-4.5,9.7-6.4,14.6-9.3,21.8c-2.8,7.1-4.8,11.9-7.9,21c-3,9.2-7.4,22.6-10.3,33.7c-2.9,11.1-5.4,24.2-7,33c-1.6,8.7-1.9,13.4-2.5,19.5c-0.5,6.1-0.9,10.1-0.9,16.9c0,6.8,0,15,0.8,23.9c0.9,8.9,2.4,20.3,4.4,29.5s4.4,17.1,7.5,25.5c3.2,8.3,8.4,18.5,11.5,24.5s5.5,9.2,7.3,11.7c1.9,2.5,5.025,3.575,7.125,2.875c2.1-0.7,3.975-0.975,2.775-4.775c-1.2-3.7-5-12.3-7.4-19.6c-2.3-7.3-4.9-16.5-6.5-24.4c-1.7-7.8-2.8-15.8-3.5-22.5c-0.6-6.8-0.5-12-0.4-17.8c0.1-5.8,0.5-11.7,1.2-17c0.6-5.2,1.4-9.4,2.6-14.4c1.2-4.9,2.9-10.3,4.7-15.3c1.8-5,3.3-9,6.2-14.7c3-5.7,7.9-14.2,11.4-19.6c3.5-5.3,6-8.3,9.6-12.4c3.5-4.1,6.9-7.9,11.7-12.3c4.8-4.4,11.7-10.1,17-14c5.3-3.9,9.6-6.4,14.7-9.3s4.5-3.4,15.8-8.2c11.2-4.8,39.6-15.5,51.5-20.5c12-5.1,14.8-6.9,20.1-9.8c5.4-3,8.2-5,12.2-7.9c4-2.9,8.3-6.4,11.7-9.3c3.4-3,5.7-5.3,8.6-8.4c2.9-3.1,5.5-5.8,8.8-10.3c3.2-4.4,10.483-17.687,9.433-19.367C696.583,401.553,679.9,413.6,673.5,418s-9.7,6.4-16.3,9.7c-6.5,3.3-16.3,7.8-22.7,10.3c-6.4,2.4-15.8,4.5-15.8,4.5s14.8-9.6,21.5-14.8c6.6-5.2,13-10.9,18.6-16.4c5.7-5.5,10.1-10.2,15.3-16.7c5.2-6.5,12.2-16.7,15.8-22.2c3.7-5.5,4.2-6.9,6.2-10.8c2-4,3.7-7,6-13c2.4-5.9,6-15.4,8.1-23c2.1-7.5,3.7-14.3,4.8-22.1s1.6-16.2,1.7-24.5C716.8,270.7,716.2,261.2,715.5,254z"
          />

          <path
            fill={`url(#${gradId})`}
            d="M560.88,199.63c-64.49,0-116.77,52.28-116.77,116.77c0,40.957,21.091,76.983,52.999,97.826c0.094-0.181,0.18-0.366,0.275-0.547c2.702-5.147,9.983-1.534,9.192,3.401c1.264,0.959,2.119,2.419,2.264,3.875c15.669,7.815,33.34,12.215,52.04,12.215c64.49,0,116.77-52.28,116.77-116.77S625.37,199.63,560.88,199.63z"
          />
        </g>

        <g mask={`url(#${slitId})`}>
          <circle fill="#FFFFFF" cx="560.8" cy="316.45" r="97.6" />
          <path
            fill={`url(#${goldId})`}
            d="M560.88,230.11c13.102,0,25.522,2.92,36.645,8.145c10.977,5.156,20.69,12.557,28.549,21.612c13.142,15.142,21.097,34.909,21.097,56.533c0,47.657-38.633,86.29-86.29,86.29s-86.29-38.633-86.29-86.29S513.223,230.11,560.88,230.11z"
          />
          <g clipPath={`url(#${eyeClipId})`}>
            <rect ref={eyeSheenRef} x="420" y="200" width="110" height="240" fill={`url(#${sheenId})`} opacity="0.65" />
          </g>
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            fill="#29A656"
            d="M618.293,200.605c-36.502-18.108-118.279-0.975-153.575,56.888c-0.015,0.024-0.03,0.049-0.045,0.073c-25.125,41.049-16.193,95.253,7.213,140.279c10.082,19.396,3.521,41.811,6.783,54.566c2.33,9.244,7.037,11.963,11.572,8.76c10.273-12.07,29.37-24.301,48.174-24.649c47.263-0.875,93.846-20.727,118.626-61.215c0.015-0.024,0.032-0.048,0.045-0.073C694.822,303.1,654.795,218.713,618.293,200.605zM642.583,366.365c-0.015,0.024-0.029,0.048-0.044,0.072c-27.615,45.111-86.571,59.295-131.682,31.68c-45.111-27.615-59.295-86.571-31.68-131.682c0.015-0.024,0.029-0.048,0.044-0.072c27.615-45.111,86.571-59.295,131.682-31.68C656.014,262.297,670.198,321.253,642.583,366.365z"
          />
          <ellipse fill="#7227B2" cx="555.14" cy="328.79" rx="59.67" ry="59.67" />
          <ellipse fill="#059AB6" cx="555.14" cy="328.79" rx="46.92" ry="46.92" />
          <path
            fill="#084AB2"
            d="M557.071,357.003c17.25-0.327,32.043-12.4,35.821-29.235c3.778-16.834-4.437-34.071-19.893-41.738s-34.15-3.78-45.268,9.413c-11.118,13.193-11.781,32.276-1.605,46.209c1.946,2.665,5.793,3.009,8.181,0.731l9.501-9.061c1.663-1.586,4.139-1.962,6.198-0.941c2.058,1.021,3.257,3.221,3.001,5.504l-1.467,13.047C551.17,354.211,553.771,357.066,557.071,357.003z"
          />
        </g>

        <g>
          {particles.map((p, i) => (
            <g
              key={i}
              ref={(el) => {
                pixelGroupRefs.current[i] = el;
              }}
              opacity="0"
            >
              <rect
                ref={(el) => {
                  pixelGhostRefs.current[i] = el;
                }}
                rx={p.rx}
                opacity="0"
              />
              <rect
                ref={(el) => {
                  pixelRectRefs.current[i] = el;
                }}
                rx={p.rx}
                fill={p.color}
              />
            </g>
          ))}
        </g>
      </g>

      {variant === 'full' && (
        <g>
          <path
            fill={isLightMode ? '#05316F' : '#FFFFFF'}
            d="M100.671,848.831C108.448,848.831 115.388,847.210 121.492,843.970C127.595,840.729 132.429,835.976 135.993,829.711C139.558,823.446 141.340,815.722 141.340,806.541C141.340,796.927 139.504,789.068 135.831,782.965C132.159,776.862 127.028,772.379 120.438,769.517C113.849,766.654 106.180,765.223 97.430,765.223C91.057,765.223 85.224,765.898 79.931,767.248C74.638,768.598 70.317,770.354 66.968,772.514C64.808,773.918 63.107,775.593 61.864,777.537C60.622,779.481 60.001,781.912 60.001,784.828L60.001,837.488L87.384,837.488L87.384,789.203C88.572,788.555 90.031,787.988 91.759,787.502C93.487,787.016 95.378,786.773 97.430,786.773C100.887,786.773 103.776,787.475 106.099,788.879C108.421,790.284 110.176,792.417 111.365,795.279C112.553,798.142 113.147,801.896 113.147,806.541C113.147,813.238 111.716,818.342 108.853,821.852C105.991,825.363 101.859,827.118 96.458,827.118C93.433,827.118 90.733,826.524 88.356,825.336C85.980,824.148 83.874,822.852 82.037,821.447L82.037,844.456C84.630,845.644 87.411,846.670 90.382,847.534C93.352,848.398 96.782,848.831 100.671,848.831ZM87.546,830.845L60.001,830.845L60.001,863.737C60.001,868.706 61.216,872.109 63.647,873.945C66.077,875.782 69.939,876.700 75.232,876.700C77.824,876.700 80.228,876.538 82.442,876.214C84.657,875.889 86.358,875.565 87.546,875.241ZM152.520,745.779C152.520,741.674 153.925,738.218 156.733,735.409C159.542,732.601 163.160,731.196 167.589,731.196C172.018,731.196 175.637,732.601 178.445,735.409C181.254,738.218 182.658,741.674 182.658,745.779C182.658,749.776 181.254,753.206 178.445,756.068C175.637,758.931 172.018,760.362 167.589,760.362C163.160,760.362 159.542,758.931 156.733,756.068C153.925,753.206 152.520,749.776 152.520,745.779ZM153.817,803.624L181.362,803.624L181.362,846.238C180.174,846.562 178.472,846.886 176.258,847.210C174.043,847.534 171.640,847.696 169.048,847.696C163.755,847.696 159.893,846.778 157.462,844.942C155.032,843.105 153.817,839.703 153.817,834.734ZM181.362,818.045L153.817,818.045L153.817,768.787C155.005,768.463 156.706,768.139 158.921,767.815C161.135,767.491 163.538,767.329 166.131,767.329C171.532,767.329 175.421,768.220 177.797,770.003C180.174,771.785 181.362,775.215 181.362,780.292ZM209.555,826.308C207.935,822.635 206.207,818.396 204.370,813.589C202.534,808.782 200.616,803.003 198.618,796.252C196.620,789.500 194.432,781.318 192.056,771.704C193.568,770.192 195.594,768.868 198.132,767.734C200.670,766.600 203.452,766.033 206.476,766.033C210.257,766.033 213.390,766.816 215.874,768.382C218.359,769.949 220.195,772.892 221.383,777.213C223.544,784.774 225.704,792.255 227.864,799.654C230.025,807.054 232.131,814.426 234.184,821.771L234.832,821.771C236.560,816.802 238.262,811.347 239.936,805.406C241.610,799.465 243.176,793.389 244.635,787.178C246.093,780.967 247.308,774.945 248.280,769.111C250.117,768.139 252.007,767.383 253.951,766.843C255.896,766.303 257.948,766.033 260.109,766.033C263.889,766.033 267.184,766.843 269.993,768.463C272.801,770.084 274.205,772.892 274.205,776.889C274.205,780.346 273.773,784.342 272.909,788.879C272.045,793.416 270.857,798.223 269.344,803.300C267.832,808.377 266.104,813.481 264.159,818.612C262.215,823.743 260.163,828.658 258.002,833.356C255.842,838.055 253.681,842.295 251.521,846.076C245.472,856.554 239.855,864.331 234.670,869.408C229.485,874.485 224.246,877.024 218.953,877.024C214.632,877.024 211.013,875.673 208.097,872.973C205.180,870.273 203.452,866.762 202.912,862.441C205.180,860.497 207.476,858.390 209.798,856.122C212.121,853.853 214.362,851.450 216.522,848.911C218.683,846.373 220.627,843.861 222.356,841.377C220.519,840.837 218.548,839.568 216.441,837.569C214.335,835.571 212.040,831.817 209.555,826.308ZM316.981,828.901C318.818,828.901 320.843,828.712 323.057,828.334C325.272,827.956 326.919,827.442 327.999,826.794L327.999,813.832L316.333,814.804C313.309,815.020 310.824,815.668 308.880,816.748C306.935,817.829 305.963,819.449 305.963,821.609C305.963,823.770 306.800,825.525 308.475,826.875C310.149,828.226 312.985,828.901 316.981,828.901ZM315.685,765.223C327.459,765.223 336.884,767.626 343.959,772.433C351.035,777.240 354.572,784.720 354.572,794.874L354.572,831.169C354.572,833.978 353.789,836.273 352.223,838.055C350.657,839.838 348.793,841.377 346.633,842.673C343.176,844.726 338.963,846.292 333.995,847.372C329.026,848.452 323.354,848.993 316.981,848.993C305.639,848.993 296.538,846.805 289.679,842.430C282.820,838.055 279.390,831.439 279.390,822.582C279.390,815.128 281.632,809.403 286.115,805.406C290.597,801.409 297.430,798.925 306.611,797.953L327.837,795.685L327.837,794.550C327.837,791.418 326.460,789.176 323.705,787.826C320.951,786.476 316.981,785.801 311.796,785.801C307.800,785.801 303.830,786.233 299.887,787.097C295.944,787.961 292.407,789.041 289.274,790.337C287.870,789.365 286.682,787.880 285.709,785.882C284.737,783.883 284.251,781.804 284.251,779.644C284.251,774.458 287.006,770.786 292.515,768.625C295.647,767.437 299.347,766.573 303.614,766.033C307.881,765.493 311.904,765.223 315.685,765.223Z"
          />
          <path
            fill="#FB8306"
            d="M467.022,822.906C467.022,831.115 463.916,837.542 457.705,842.187C451.494,846.832 442.447,849.154 430.565,849.154C421.383,849.154 413.849,847.831 407.961,845.185C402.074,842.538 399.131,838.407 399.131,832.789C399.131,830.197 399.671,827.982 400.751,826.146C401.831,824.310 403.127,822.852 404.640,821.771C407.772,823.500 411.364,825.039 415.415,826.389C419.466,827.740 424.137,828.415 429.430,828.415C436.344,828.415 439.800,826.632 439.800,823.068C439.800,821.555 439.152,820.367 437.856,819.503C436.560,818.639 434.399,817.937 431.375,817.397L426.514,816.424C417.224,814.588 410.257,811.672 405.612,807.675C400.967,803.678 398.645,798.061 398.645,790.824C398.645,782.722 401.939,776.403 408.529,771.866C415.118,767.329 423.705,765.061 434.291,765.061C439.584,765.061 444.418,765.574 448.793,766.600C453.168,767.626 456.651,769.246 459.244,771.461C461.837,773.675 463.133,776.511 463.133,779.967C463.133,782.344 462.674,784.450 461.755,786.287C460.837,788.123 459.676,789.635 458.272,790.824C457.084,790.067 455.220,789.311 452.682,788.555C450.143,787.799 447.416,787.151 444.499,786.611C441.583,786.071 438.990,785.801 436.722,785.801C433.157,785.801 430.403,786.206 428.458,787.016C426.514,787.826 425.542,789.095 425.542,790.824C425.542,792.012 426.082,792.984 427.162,793.740C428.242,794.496 430.295,795.198 433.319,795.846L438.342,796.981C448.712,799.357 456.084,802.625 460.459,806.784C464.834,810.942 467.022,816.316 467.022,822.906ZM479.012,803.624L506.233,803.624L506.233,819.341C506.233,822.041 507.124,824.013 508.906,825.255C510.689,826.497 513.200,827.118 516.441,827.118C518.061,827.118 519.735,826.983 521.464,826.713C523.192,826.443 524.704,826.092 526.001,825.660C526.973,826.740 527.810,828.036 528.512,829.549C529.214,831.061 529.565,832.843 529.565,834.896C529.565,838.893 528.026,842.214 524.947,844.861C521.869,847.507 516.441,848.831 508.663,848.831C499.158,848.831 491.839,846.670 486.708,842.349C481.577,838.028 479.012,831.007 479.012,821.285ZM496.835,790.500L496.835,769.436L527.459,769.436C528.107,770.516 528.728,771.974 529.322,773.810C529.916,775.647 530.213,777.645 530.213,779.805C530.213,783.586 529.376,786.314 527.702,787.988C526.028,789.662 523.786,790.500 520.978,790.500ZM506.233,807.513L479.012,807.513L479.012,749.344C480.200,749.020 481.901,748.669 484.116,748.291C486.330,747.913 488.680,747.724 491.164,747.724C496.457,747.724 500.292,748.642 502.668,750.478C505.045,752.314 506.233,755.717 506.233,760.686ZM541.394,815.128L541.394,804.434L568.939,804.434L568.939,815.128C568.939,819.449 570.046,822.582 572.260,824.526C574.475,826.470 577.580,827.442 581.577,827.442C584.062,827.442 586.114,827.226 587.734,826.794C589.355,826.362 590.543,825.930 591.299,825.498L591.299,804.434L618.844,804.434L618.844,829.549C618.844,832.249 618.277,834.599 617.143,836.597C616.009,838.596 614.307,840.297 612.039,841.701C608.258,844.078 603.748,845.887 598.509,847.129C593.270,848.371 587.572,848.993 581.415,848.993C573.638,848.993 566.724,847.831 560.675,845.509C554.626,843.186 549.900,839.541 546.497,834.572C543.095,829.603 541.394,823.122 541.394,815.128ZM618.844,811.401L591.299,811.401L591.299,767.977C592.487,767.653 594.188,767.329 596.403,767.005C598.617,766.681 601.021,766.519 603.613,766.519C609.014,766.519 612.903,767.410 615.279,769.192C617.656,770.975 618.844,774.404 618.844,779.481ZM568.939,811.401L541.394,811.401L541.394,767.977C542.582,767.653 544.283,767.329 546.497,767.005C548.712,766.681 551.115,766.519 553.708,766.519C559.109,766.519 562.997,767.410 565.374,769.192C567.750,770.975 568.939,774.404 568.939,779.481ZM684.466,825.174L684.466,778.185L711.850,778.185L711.850,829.063C711.850,831.763 711.282,834.086 710.148,836.030C709.014,837.974 707.205,839.703 704.720,841.215C701.588,843.267 697.537,845.077 692.568,846.643C687.599,848.209 681.928,848.993 675.555,848.993C666.157,848.993 658.109,847.426 651.412,844.294C644.715,841.161 639.584,836.489 636.019,830.278C632.455,824.067 630.672,816.424 630.672,807.351C630.672,797.845 632.509,789.986 636.181,783.775C639.854,777.564 644.850,772.919 651.169,769.841C657.488,766.762 664.537,765.223 672.314,765.223C676.095,765.223 679.389,765.601 682.198,766.357C685.006,767.113 687.329,767.977 689.165,768.949L689.165,791.310C687.761,790.229 685.952,789.203 683.737,788.231C681.523,787.259 679.011,786.773 676.203,786.773C672.530,786.773 669.370,787.529 666.724,789.041C664.077,790.553 662.052,792.822 660.648,795.846C659.244,798.871 658.542,802.706 658.542,807.351C658.542,814.156 660.027,819.179 662.997,822.419C665.968,825.660 670.100,827.280 675.393,827.280C677.337,827.280 679.119,827.037 680.740,826.551C682.360,826.065 683.602,825.606 684.466,825.174ZM711.850,783.370L684.304,783.370L684.304,740.756C685.492,740.432 687.194,740.108 689.408,739.784C691.623,739.460 694.026,739.298 696.619,739.298C702.020,739.298 705.908,740.189 708.285,741.971C710.661,743.754 711.850,747.183 711.850,752.260ZM726.756,745.779C726.756,741.674 728.160,738.218 730.969,735.409C733.778,732.601 737.396,731.196 741.825,731.196C746.254,731.196 749.873,732.601 752.681,735.409C755.490,738.218 756.894,741.674 756.894,745.779C756.894,749.776 755.490,753.206 752.681,756.068C749.873,758.931 746.254,760.362 741.825,760.362C737.396,760.362 733.778,758.931 730.969,756.068C728.160,753.206 726.756,749.776 726.756,745.779ZM728.053,803.624L755.598,803.624L755.598,846.238C754.409,846.562 752.708,846.886 750.494,847.210C748.279,847.534 745.876,847.696 743.283,847.696C737.990,847.696 734.129,846.778 731.698,844.942C729.268,843.105 728.053,839.703 728.053,834.734ZM755.598,818.045L728.053,818.045L728.053,768.787C729.241,768.463 730.942,768.139 733.157,767.815C735.371,767.491 737.774,767.329 740.367,767.329C745.768,767.329 749.657,768.220 752.033,770.003C754.409,771.785 755.598,775.215 755.598,780.292ZM852.978,807.027C852.978,815.668 851.232,823.117 847.741,829.373C844.250,835.629 839.325,840.463 832.967,843.875C826.609,847.286 819.129,848.993 810.526,848.993C801.989,848.993 794.535,847.318 788.163,843.970C781.792,840.621 776.851,835.814 773.340,829.549C769.829,823.284 768.074,815.776 768.074,807.027C768.074,798.441 769.856,791.028 773.421,784.789C776.986,778.550 781.955,773.729 788.328,770.327C794.701,766.924 802.121,765.223 810.587,765.223C819.053,765.223 826.461,766.948 832.810,770.400C839.160,773.852 844.109,778.713 847.656,784.983C851.204,791.253 852.978,798.601 852.978,807.027ZM810.488,786.773C806.085,786.773 802.614,788.528 800.075,792.039C797.537,795.549 796.267,800.545 796.267,807.027C796.267,813.724 797.520,818.801 800.027,822.257C802.533,825.714 806.033,827.442 810.526,827.442C815.063,827.442 818.573,825.687 821.058,822.176C823.543,818.666 824.785,813.616 824.785,807.027C824.785,800.653 823.519,795.685 820.988,792.120C818.457,788.555 814.957,786.773 810.488,786.773Z"
          />
        </g>
      )}
    </svg>
  );
};
