import React, { useRef, useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { PiyaLiquidLogo } from './PiyaLiquidLogo';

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
  featherCleanSrc?: string;
  textSrc: string;
  nativeParticles?: NativeParticle[];
  isLightMode?: boolean;
  onOpenScreensaver?: () => void;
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

const PIXEL_PALETTE = ['#00f2fe', '#ff9a44', '#a18cd1', '#f59e0b'];

export const HeroCinematicLogo: React.FC<HeroCinematicLogoProps> = ({
  textSrc,
  isLightMode = false,
  onOpenScreensaver,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isInView, setIsInView] = useState(true);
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

  // Ambient Neon Sine Wave + Subtle Distant Dust Canvas behind the dynamic liquid feather
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number | null = null;
    let visible = true;
    let mobileMode =
      window.matchMedia('(hover: none), (pointer: coarse)').matches || window.innerWidth <= 1024;

    let width = (canvas.width = mobileMode ? 420 : 680);
    let height = (canvas.height = mobileMode ? 290 : 460);

    const handleResize = () => {
      if (!canvas) return;
      mobileMode =
        window.matchMedia('(hover: none), (pointer: coarse)').matches || window.innerWidth <= 1024;
      setIsMobileOrTablet(mobileMode);
      const rect = canvas.getBoundingClientRect();
      const dpr = mobileMode ? 1 : Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.width = Math.max(Math.round(rect.width * dpr), mobileMode ? 380 : 680);
      height = canvas.height = Math.max(Math.round(rect.height * dpr), mobileMode ? 260 : 460);
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    const pixels: DigitalPixel[] = [];
    const count = mobileMode ? 5 : 11;

    const createPixel = (initialScatter = false): DigitalPixel => {
      const spawnX = width * 0.42 + (Math.random() * (width * 0.18) - width * 0.10);
      const spawnY = height * 0.28 + Math.random() * (height * 0.46);
      const maxLife = 95 + Math.random() * 105;
      const initialLife = initialScatter ? Math.random() * maxLife : 0;

      return {
        x: initialScatter ? spawnX - Math.random() * (width * 0.36) : spawnX,
        y: initialScatter ? spawnY - Math.random() * (height * 0.22) : spawnY,
        size: mobileMode ? 2.0 + Math.random() * 2.2 : 2.2 + Math.random() * 3.0,
        vx: -(0.45 + Math.random() * 0.72),
        vy: -(0.12 + Math.random() * 0.28),
        color: PIXEL_PALETTE[Math.floor(Math.random() * PIXEL_PALETTE.length)],
        alpha: 0,
        maxAlpha: mobileMode ? 0.22 + Math.random() * 0.25 : 0.26 + Math.random() * 0.30,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.025,
        life: initialLife,
        maxLife,
      };
    };

    for (let i = 0; i < count; i++) {
      pixels.push(createPixel(true));
    }

    let time = 0;
    let frameSkip = 0;

    const render = () => {
      if (!visible) {
        animationFrameId = null;
        return;
      }

      if (mobileMode) {
        frameSkip = (frameSkip + 1) % 2;
        if (frameSkip !== 0) {
          animationFrameId = requestAnimationFrame(render);
          return;
        }
      }

      const speedMult = mobileMode ? 2 : 1;
      time += 0.022 * speedMult;
      ctx.clearRect(0, 0, width, height);

      const waveCenterY = height * 0.48;
      const waves = mobileMode
        ? [
            { color: '#00f2fe', alpha: 0.26, freq: 0.014, speed: 1.1, amp: 10, lineWidth: 1.3 },
            { color: '#a18cd1', alpha: 0.2, freq: 0.02, speed: -0.9, amp: 13, lineWidth: 1.0 },
          ]
        : [
            { color: '#00f2fe', alpha: 0.32, freq: 0.012, speed: 1.1, amp: 14, lineWidth: 1.5 },
            { color: '#a18cd1', alpha: 0.24, freq: 0.018, speed: -0.9, amp: 17, lineWidth: 1.15 },
            { color: '#ff9a44', alpha: 0.2, freq: 0.009, speed: 1.4, amp: 11, lineWidth: 1.0 },
          ];

      const stepX = mobileMode ? 12 : 6;
      waves.forEach((w) => {
        ctx.save();
        ctx.beginPath();
        ctx.strokeStyle = w.color;
        ctx.lineWidth = w.lineWidth;
        ctx.globalAlpha = w.alpha;
        if (!mobileMode) {
          ctx.shadowBlur = 10;
          ctx.shadowColor = w.color;
        }

        for (let x = 0; x <= width; x += stepX) {
          const edgeFade = Math.sin((x / width) * Math.PI);
          const y = waveCenterY + Math.sin(x * w.freq + time * w.speed) * w.amp * edgeFade;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.restore();
      });

      for (let i = 0; i < pixels.length; i++) {
        const p = pixels[i];
        p.life += speedMult;
        p.x += p.vx * speedMult;
        p.y += p.vy * speedMult;

        const progress = p.life / p.maxLife;
        p.alpha =
          progress < 0.2
            ? (progress / 0.2) * p.maxAlpha
            : (1 - (progress - 0.2) / 0.8) * p.maxAlpha;

        if (mobileMode) {
          ctx.globalAlpha = Math.max(0, p.alpha);
          ctx.fillStyle = p.color;
          ctx.fillRect(p.x - p.size / 2, p.y - p.size / 2, p.size, p.size);
        } else {
          p.rotation += p.rotSpeed;
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.globalAlpha = Math.max(0, p.alpha);
          ctx.fillStyle = p.color;
          ctx.shadowBlur = 8;
          ctx.shadowColor = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
          ctx.restore();
        }

        if (p.life >= p.maxLife || p.x < width * 0.05 || p.y < height * 0.05) {
          pixels[i] = createPixel(false);
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        visible = entry ? entry.isIntersecting : true;
        setIsInView(visible);
        if (visible && animationFrameId === null) {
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

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={onOpenScreensaver}
      title={onOpenScreensaver ? 'Piya Studio Ekran Koruyucu' : undefined}
      className="relative isolate z-10 mb-1 sm:mb-4 lg:mb-6 flex flex-col items-center select-none cursor-pointer"
      style={isMobileOrTablet ? undefined : { perspective: 1100 }}
    >
      {/* Ambient Neon Sine Wave & Subtle Distant Pixels */}
      <div className="absolute inset-0 -top-8 flex items-center justify-center pointer-events-none -z-10 overflow-visible">
        <canvas
          ref={canvasRef}
          className="w-[380px] sm:w-[580px] lg:w-[760px] h-[270px] sm:h-[380px] lg:h-[460px] object-contain opacity-95"
        />
      </div>

      {/* 3D Floating & Interactive Tilt Container */}
      <motion.div
        animate={
          isInView
            ? { y: isMobileOrTablet ? [-4, 4, -4] : [-6, 6, -6] }
            : undefined
        }
        transition={{
          duration: 5.6,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        style={
          isMobileOrTablet
            ? undefined
            : {
                rotateX,
                rotateY,
                scale,
                transformStyle: 'preserve-3d',
              }
        }
        className="relative flex flex-col items-center transition-shadow duration-300"
      >
        {/* LIVE LIQUID-METABALL PEACOCK FEATHER + ELASTIC RECOIL + PIXEL STREAM */}
        <div className="relative w-56 sm:w-72 md:w-80">
          <PiyaLiquidLogo
            variant="feather"
            isLightMode={isLightMode}
            boosted={isHovered}
            className="w-full h-auto block"
            style={{
              filter: isLightMode
                ? 'drop-shadow(0 8px 20px rgba(15, 23, 42, 0.14))'
                : isHovered
                  ? 'drop-shadow(0 0 18px rgba(6, 233, 198, 0.34)) drop-shadow(0 6px 18px rgba(0, 0, 0, 0.65))'
                  : 'drop-shadow(0 0 12px rgba(56, 189, 248, 0.24)) drop-shadow(0 4px 14px rgba(0, 0, 0, 0.55))',
            }}
          />
        </div>

        {/* OFFICIAL WORDMARK WITH 3D PARALLAX DEPTH */}
        <div
          className="relative z-10 mt-2 sm:mt-4 md:mt-5"
          style={isMobileOrTablet ? undefined : { transform: 'translateZ(20px)' }}
        >
          <img
            src={textSrc}
            alt="piya studio"
            className="w-44 sm:w-56 md:w-68 h-auto object-contain transition-all duration-300"
            style={{
              filter: isLightMode
                ? 'drop-shadow(0 2px 8px rgba(15, 23, 42, 0.08))'
                : 'drop-shadow(0 4px 12px rgba(0, 0, 0, 0.5))',
            }}
          />
        </div>
      </motion.div>
    </div>
  );
};
