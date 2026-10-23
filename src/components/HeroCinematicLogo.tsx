import React, { useRef, useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

export interface NativeParticle {
  id: number;
  x: number;
  y: number;
  width: number;
  height: number;
  color: string;
  rx: number;
  distanceX: number;
  duration: number;
  delay: number;
  wave1: number;
  wave2: number;
  wave3: number;
  glitchX: number;
  stretch: number;
}

interface HeroCinematicLogoProps {
  featherCleanSrc: string;
  textSrc: string;
  nativeParticles: NativeParticle[];
  isLightMode?: boolean;
}

interface DigitalPixel {
  x: number;
  y: number;
  size: number;
  vx: number;
  vy: number;
  color: string;
  alpha: number;
  maxAlpha: number;
  rotation: number;
  rotSpeed: number;
  life: number;
  maxLife: number;
}

const PIXEL_PALETTE = ['#00f2fe', '#4facfe', '#a18cd1', '#ff9a44'];

export const HeroCinematicLogo: React.FC<HeroCinematicLogoProps> = ({
  featherCleanSrc,
  textSrc,
  nativeParticles,
  isLightMode = false
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isMobileOrTablet, setIsMobileOrTablet] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(hover: none), (pointer: coarse)').matches || window.innerWidth <= 1024;
  });

  // 3D Tilt Spring Physics (Desktop Only)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 22, stiffness: 180, mass: 0.6 };
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [12, -12]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-14, 14]), springConfig);
  const scale = useSpring(useTransform(mouseX, [-0.5, 0.5], [1.02, 1.02]), springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isMobileOrTablet || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseEnter = () => {
    if (!isMobileOrTablet) setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  // Detect screen changes & run the extra background Canvas only on Desktop (paused when off-screen)
  useEffect(() => {
    const checkMobile = () =>
      window.matchMedia('(hover: none), (pointer: coarse)').matches || window.innerWidth <= 1024;

    const initialMobile = checkMobile();
    setIsMobileOrTablet(initialMobile);

    // On mobile & tablet, skip the extra background Canvas 60fps loop so the SVG feather particles run at locked 60fps without stutter
    if (initialMobile) {
      const onResizeMobile = () => setIsMobileOrTablet(checkMobile());
      window.addEventListener('resize', onResizeMobile);
      return () => window.removeEventListener('resize', onResizeMobile);
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number | null = null;
    let isVisible = true;
    let width = (canvas.width = 680);
    let height = (canvas.height = 460);

    const handleResize = () => {
      const mobileNow = checkMobile();
      setIsMobileOrTablet(mobileNow);
      if (mobileNow || !canvas) return;
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = canvas.width = Math.max(rect.width * dpr, 680);
      height = canvas.height = Math.max(rect.height * dpr, 460);
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    const pixels: DigitalPixel[] = [];
    const count = 26;

    const createPixel = (initialScatter = false): DigitalPixel => {
      const spawnX = (width * 0.44) + (Math.random() * (width * 0.22) - (width * 0.12));
      const spawnY = (height * 0.28) + Math.random() * (height * 0.48);

      const maxLife = 90 + Math.random() * 100;
      const initialLife = initialScatter ? Math.random() * maxLife : 0;

      return {
        x: initialScatter ? spawnX - Math.random() * (width * 0.35) : spawnX,
        y: initialScatter ? spawnY - Math.random() * (height * 0.25) : spawnY,
        size: 3 + Math.random() * 4,
        vx: -(0.45 + Math.random() * 0.75),
        vy: -(0.15 + Math.random() * 0.35),
        color: PIXEL_PALETTE[Math.floor(Math.random() * PIXEL_PALETTE.length)],
        alpha: 0,
        maxAlpha: 0.4 + Math.random() * 0.5,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.03,
        life: initialLife,
        maxLife
      };
    };

    for (let i = 0; i < count; i++) {
      pixels.push(createPixel(true));
    }

    let time = 0;

    const render = () => {
      if (!isVisible) {
        animationFrameId = null;
        return;
      }

      time += 0.022;
      ctx.clearRect(0, 0, width, height);

      // 1. NEON SINE WAVE (Desktop)
      const waveCenterY = height * 0.48;
      const waves = [
        { color: '#00f2fe', alpha: 0.34, freq: 0.012, speed: 1.1, amp: 14, lineWidth: 1.5 },
        { color: '#a18cd1', alpha: 0.26, freq: 0.018, speed: -0.9, amp: 18, lineWidth: 1.2 },
        { color: '#ff9a44', alpha: 0.2, freq: 0.009, speed: 1.4, amp: 11, lineWidth: 1.0 }
      ];

      waves.forEach((w) => {
        ctx.save();
        ctx.beginPath();
        ctx.strokeStyle = w.color;
        ctx.lineWidth = w.lineWidth;
        ctx.globalAlpha = w.alpha;

        for (let x = 0; x <= width; x += 8) {
          const edgeFade = Math.sin((x / width) * Math.PI);
          const y = waveCenterY + Math.sin(x * w.freq + time * w.speed) * w.amp * edgeFade;
          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        ctx.stroke();
        ctx.restore();
      });

      // 2. DIGITAL PIXEL STREAM (Desktop)
      for (let i = 0; i < pixels.length; i++) {
        const p = pixels[i];
        p.life++;
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.rotSpeed;

        const progress = p.life / p.maxLife;
        if (progress < 0.2) {
          p.alpha = (progress / 0.2) * p.maxAlpha;
        } else {
          p.alpha = (1 - (progress - 0.2) / 0.8) * p.maxAlpha;
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);

        ctx.fillStyle = '#ffffff';
        ctx.globalAlpha = Math.max(0, p.alpha * 0.65);
        ctx.fillRect(-p.size / 4, -p.size / 4, p.size / 2, p.size / 2);
        ctx.restore();

        if (p.life >= p.maxLife || p.x < width * 0.05 || p.y < height * 0.05) {
          pixels[i] = createPixel(false);
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    // Pause Canvas when Hero section is scrolled out of view
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isVisible = entry ? entry.isIntersecting : true;
        if (isVisible && animationFrameId === null) {
          animationFrameId = requestAnimationFrame(render);
        }
      },
      { threshold: 0.05 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    animationFrameId = requestAnimationFrame(render);

    return () => {
      if (animationFrameId !== null) cancelAnimationFrame(animationFrameId);
      observer.disconnect();
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // On mobile/tablet, use 16 well-distributed native particles (keeps the full wavy organic stream with half the DOM nodes)
  const activeParticles = isMobileOrTablet
    ? nativeParticles.filter((_, idx) => idx % 2 === 0 || idx < 3)
    : nativeParticles;

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="relative mb-6 sm:mb-9 lg:mb-12 flex flex-col items-center select-none cursor-pointer"
      style={isMobileOrTablet ? undefined : { perspective: 1100 }}
    >
      {/* ========================================================
          AMBIENT GLOW (Zero-Blur Static Radial Gradient on Mobile/Tablet, Breathing on Desktop)
      ======================================================== */}
      {isMobileOrTablet ? (
        <div
          className="absolute top-2 w-[300px] sm:w-[420px] h-[250px] sm:h-[340px] rounded-full pointer-events-none -z-10"
          style={{
            background: isLightMode
              ? 'radial-gradient(ellipse at center, rgba(6,182,212,0.16) 0%, rgba(161,140,209,0.09) 45%, transparent 72%)'
              : 'radial-gradient(ellipse at center, rgba(0,242,254,0.24) 0%, rgba(161,140,209,0.14) 45%, transparent 72%)'
          }}
        />
      ) : (
        <>
          <motion.div
            animate={{
              scale: [0.94, 1.08, 0.94],
              opacity: isHovered ? [0.85, 1, 0.85] : [0.65, 0.88, 0.65]
            }}
            transition={{
              duration: 5.2,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
            className="absolute top-4 w-[620px] h-[480px] rounded-full pointer-events-none blur-3xl -z-10"
            style={{
              background: isLightMode
                ? 'radial-gradient(ellipse at center, rgba(6,182,212,0.18) 0%, rgba(161,140,209,0.12) 42%, rgba(255,154,68,0.1) 68%, transparent 82%)'
                : 'radial-gradient(ellipse at center, rgba(0,242,254,0.32) 0%, rgba(161,140,209,0.22) 42%, rgba(255,154,68,0.18) 68%, transparent 82%)'
            }}
          />

          <motion.div
            animate={{
              scale: [1, 1.14, 1],
              opacity: [0.55, 0.82, 0.55]
            }}
            transition={{
              duration: 3.6,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
            className="absolute top-12 w-[320px] h-[320px] rounded-full pointer-events-none blur-2xl -z-10"
            style={{
              background: isLightMode
                ? 'radial-gradient(circle, rgba(6,182,212,0.25) 0%, rgba(79,172,254,0.18) 45%, rgba(161,140,209,0.12) 70%, transparent 85%)'
                : 'radial-gradient(circle, rgba(0,242,254,0.45) 0%, rgba(79,172,254,0.28) 45%, rgba(161,140,209,0.2) 70%, transparent 85%)'
            }}
          />
        </>
      )}

      {/* ========================================================
          CANVAS: DIGITAL PIXEL STREAM & NEON SINE SOUND WAVE (Desktop Only)
      ======================================================== */}
      {!isMobileOrTablet && (
        <div className="absolute inset-0 -top-8 flex items-center justify-center pointer-events-none -z-10 overflow-visible">
          <canvas
            ref={canvasRef}
            className="w-[760px] h-[460px] object-contain opacity-95"
          />
        </div>
      )}

      {/* ========================================================
          FLOATING & INTERACTIVE CONTAINER
      ======================================================== */}
      <motion.div
        animate={{
          y: isMobileOrTablet ? [-4, 4, -4] : [-7, 7, -7]
        }}
        transition={{
          duration: 5.6,
          repeat: Infinity,
          ease: 'easeInOut'
        }}
        style={
          isMobileOrTablet
            ? undefined
            : {
                rotateX,
                rotateY,
                scale,
                transformStyle: 'preserve-3d'
              }
        }
        className="relative flex flex-col items-center transition-shadow duration-300"
      >
        {/* Logo Presentation Container: Feather & Stream */}
        <div className="relative w-48 sm:w-60 md:w-72" style={isMobileOrTablet ? undefined : { transformStyle: 'preserve-3d' }}>
          {/* 1. THE PEACOCK FEATHER: Root stem anchored at base (53% 99%) */}
          <motion.div
            animate={
              isMobileOrTablet
                ? { rotate: [-1.3, 1.3, -1.3] }
                : {
                    rotate: [-1.8, 1.8, -1.8],
                    skewX: [-1.1, 1.1, -1.1],
                    scaleY: [1, 1.01, 1]
                  }
            }
            transition={{
              duration: 4.8,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
            style={{
              transformOrigin: '53% 99%'
            }}
            className="relative w-full h-auto"
          >
            <img
              src={featherCleanSrc}
              alt="Piya Studio Peacock Feather Animation"
              className={`w-full h-auto object-contain transition-all duration-300 ${
                isMobileOrTablet ? '' : 'animate-feather-glitch'
              }`}
              style={{
                transformOrigin: '53% 99%',
                filter: isMobileOrTablet
                  ? 'drop-shadow(0 0 12px rgba(6, 182, 212, 0.28))'
                  : isHovered
                    ? 'drop-shadow(0 0 22px rgba(255, 255, 255, 0.65)) drop-shadow(0 0 45px rgba(0, 242, 254, 0.45)) brightness(1.1)'
                    : 'drop-shadow(0 0 16px rgba(255, 255, 255, 0.42)) drop-shadow(0 0 32px rgba(6, 182, 212, 0.28))'
              }}
            />
          </motion.div>

          {/* 2. THE ORIGINAL NATIVE LOGO PARTICLES: Wavy & stretchy, GPU-friendly on mobile/tablet */}
          <svg
            viewBox="0 0 328 348"
            className="absolute inset-0 w-full h-full overflow-visible pointer-events-none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {!isMobileOrTablet && (
              <defs>
                <filter id="cyberGlitchGlow" x="-50%" y="-50%" width="200%" height="200%">
                  <feDropShadow dx="0" dy="0" stdDeviation="1.2" floodColor="#ffffff" floodOpacity="0.55" />
                  <feDropShadow dx="-1.2" dy="0" stdDeviation="0.4" floodColor="#06b6d4" floodOpacity="0.65" />
                  <feDropShadow dx="1.2" dy="0" stdDeviation="0.4" floodColor="#ec4899" floodOpacity="0.55" />
                </filter>
              </defs>
            )}

            {activeParticles.map((p) => (
              <motion.rect
                key={p.id}
                x={p.x}
                y={p.y}
                width={p.width}
                height={p.height}
                rx={p.rx}
                fill={p.color}
                filter={isMobileOrTablet ? undefined : 'url(#cyberGlitchGlow)'}
                initial={{ x: 0, y: 0, opacity: 0, scale: 0.9 }}
                animate={
                  isMobileOrTablet
                    ? {
                        x: [0, p.distanceX * 0.45, p.distanceX * 0.8, p.distanceX],
                        y: [0, p.wave1, p.wave2 * 0.8, 0],
                        opacity: [0.75, 1, 0.5, 0],
                        scaleX: [1, p.stretch, 0.5, 0],
                        scaleY: [1, 0.9, 0.45, 0]
                      }
                    : {
                        x: [
                          0,
                          p.distanceX * 0.2,
                          p.distanceX * 0.45 + p.glitchX,
                          p.distanceX * 0.72,
                          p.distanceX * 0.88,
                          p.distanceX
                        ],
                        y: [0, p.wave1, p.wave2, p.wave3, p.wave1 * 0.6, 0],
                        opacity: [0.7, 1, 0.9, 0.55, 0.2, 0],
                        scaleX: [1, p.stretch, 0.75, 0.42, 0.15, 0],
                        scaleY: [1, 0.92, 0.8, 0.52, 0.22, 0]
                      }
                }
                transition={{
                  duration: p.duration,
                  repeat: Infinity,
                  delay: p.delay,
                  ease: 'easeInOut'
                }}
                style={{
                  transformOrigin: `${p.x + p.width / 2}px ${p.y + p.height / 2}px`
                }}
              />
            ))}
          </svg>
        </div>

        {/* 3. THE TEXT 'PIYA STUDIO ANIMATION' */}
        <div className="relative z-10 mt-6 sm:mt-7 md:mt-8" style={isMobileOrTablet ? undefined : { transform: 'translateZ(20px)' }}>
          <img
            src={textSrc}
            alt="piya studio animation"
            className="w-48 sm:w-60 md:w-72 h-auto object-contain transition-all duration-300"
            style={{
              filter: isLightMode
                ? 'drop-shadow(0 2px 6px rgba(0,0,0,0.12))'
                : isMobileOrTablet
                  ? 'drop-shadow(0 2px 10px rgba(0,0,0,0.75))'
                  : isHovered
                    ? 'drop-shadow(0 0 24px rgba(255,255,255,0.5)) drop-shadow(0 4px 16px rgba(0,0,0,0.9))'
                    : 'drop-shadow(0 0 18px rgba(255,255,255,0.32)) drop-shadow(0 4px 16px rgba(0,0,0,0.9))'
            }}
          />
        </div>
      </motion.div>
    </div>
  );
};
