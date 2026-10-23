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

  // 3D Tilt Spring Physics
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 22, stiffness: 180, mass: 0.6 };
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [12, -12]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-14, 14]), springConfig);
  const scale = useSpring(useTransform(mouseX, [-0.5, 0.5], [1.02, 1.02]), springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  // High-performance 60FPS Canvas: Digital Pixel Stream + Neon Audio/Sine Waves
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = 680);
    let height = (canvas.height = 460);

    const handleResize = () => {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.width = Math.max(rect.width * dpr, 680);
      height = canvas.height = Math.max(rect.height * dpr, 460);
    };

    handleResize();

    // Spawn 42 digital floating cubes around and to the left of the logo
    const pixels: DigitalPixel[] = [];
    const count = 46;

    const createPixel = (initialScatter = false): DigitalPixel => {
      // Spawn around the feather body and its left dissolving region
      const spawnX = (width * 0.44) + (Math.random() * (width * 0.22) - (width * 0.12));
      const spawnY = (height * 0.28) + Math.random() * (height * 0.48);

      const maxLife = 90 + Math.random() * 110;
      const initialLife = initialScatter ? Math.random() * maxLife : 0;

      return {
        x: initialScatter ? spawnX - Math.random() * (width * 0.4) : spawnX,
        y: initialScatter ? spawnY - Math.random() * (height * 0.3) : spawnY,
        size: 3 + Math.random() * 4.5,
        vx: -(0.55 + Math.random() * 0.95), // Drift leftwards
        vy: -(0.2 + Math.random() * 0.45),  // Gentle upward ascension
        color: PIXEL_PALETTE[Math.floor(Math.random() * PIXEL_PALETTE.length)],
        alpha: 0,
        maxAlpha: 0.4 + Math.random() * 0.55,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.04,
        life: initialLife,
        maxLife
      };
    };

    for (let i = 0; i < count; i++) {
      pixels.push(createPixel(true));
    }

    let time = 0;

    const render = () => {
      time += 0.025;
      ctx.clearRect(0, 0, width, height);

      // ========================================================
      // 1. NEON SINE / AUDIO SOUND WAVE EFFECT (Yatay Çizgisel Dalga)
      // ========================================================
      const waveCenterY = height * 0.48;

      // Draw 3 harmonic neon sine waves in background
      const waves = [
        { color: '#00f2fe', alpha: 0.35, freq: 0.012, speed: 1.1, amp: 14, lineWidth: 1.6 },
        { color: '#a18cd1', alpha: 0.28, freq: 0.018, speed: -0.9, amp: 18, lineWidth: 1.2 },
        { color: '#ff9a44', alpha: 0.22, freq: 0.009, speed: 1.4, amp: 11, lineWidth: 1.0 }
      ];

      waves.forEach((w) => {
        ctx.save();
        ctx.beginPath();
        ctx.strokeStyle = w.color;
        ctx.lineWidth = w.lineWidth;
        ctx.globalAlpha = w.alpha;
        ctx.shadowBlur = 10;
        ctx.shadowColor = w.color;

        for (let x = 0; x <= width; x += 6) {
          // Fade wave amplitude at extreme edges for seamless blending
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

      // ========================================================
      // 2. DIGITAL PIXEL STREAM (Piksel Akışı: Kareler/Küpler)
      // ========================================================
      for (let i = 0; i < pixels.length; i++) {
        const p = pixels[i];
        p.life++;
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.rotSpeed;

        // Life cycle alpha: fade in then fade out smoothly
        const progress = p.life / p.maxLife;
        if (progress < 0.2) {
          p.alpha = (progress / 0.2) * p.maxAlpha;
        } else {
          p.alpha = (1 - (progress - 0.2) / 0.8) * p.maxAlpha;
        }

        // Draw glowing digital cube
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;
        ctx.shadowBlur = 8;
        ctx.shadowColor = p.color;

        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);

        // Core white highlight on particle center for cyber-radiance
        ctx.fillStyle = '#ffffff';
        ctx.globalAlpha = Math.max(0, p.alpha * 0.7);
        ctx.fillRect(-p.size / 4, -p.size / 4, p.size / 2, p.size / 2);

        ctx.restore();

        // Recycle if out of bounds or dead
        if (p.life >= p.maxLife || p.x < width * 0.05 || p.y < height * 0.05) {
          pixels[i] = createPixel(false);
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="relative mb-10 sm:mb-12 flex flex-col items-center select-none cursor-pointer"
      style={{ perspective: 1100 }}
    >
      {/* ========================================================
          BACKGROUND GLOW & BREATHING PULSE (Turkuaz, Mor, Sarı/Amber Haresi)
      ======================================================== */}
      {/* Outer Breathing Radial Halo */}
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
        className="absolute top-4 w-[480px] sm:w-[620px] h-[380px] sm:h-[480px] rounded-full pointer-events-none blur-3xl -z-10"
        style={{
          background: isLightMode
            ? 'radial-gradient(ellipse at center, rgba(6,182,212,0.18) 0%, rgba(161,140,209,0.12) 42%, rgba(255,154,68,0.1) 68%, transparent 82%)'
            : 'radial-gradient(ellipse at center, rgba(0,242,254,0.32) 0%, rgba(161,140,209,0.22) 42%, rgba(255,154,68,0.18) 68%, transparent 82%)'
        }}
      />

      {/* Core Intense Inner Backlight */}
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
        className="absolute top-12 w-[260px] sm:w-[320px] h-[260px] sm:h-[320px] rounded-full pointer-events-none blur-2xl -z-10"
        style={{
          background: isLightMode
            ? 'radial-gradient(circle, rgba(6,182,212,0.25) 0%, rgba(79,172,254,0.18) 45%, rgba(161,140,209,0.12) 70%, transparent 85%)'
            : 'radial-gradient(circle, rgba(0,242,254,0.45) 0%, rgba(79,172,254,0.28) 45%, rgba(161,140,209,0.2) 70%, transparent 85%)'
        }}
      />

      {/* ========================================================
          CANVAS: DIGITAL PIXEL STREAM & NEON SINE SOUND WAVE
      ======================================================== */}
      <div className="absolute inset-0 -top-8 flex items-center justify-center pointer-events-none -z-10 overflow-visible">
        <canvas
          ref={canvasRef}
          className="w-[560px] sm:w-[680px] md:w-[760px] h-[380px] sm:h-[460px] object-contain opacity-90"
        />
      </div>

      {/* ========================================================
          3D FLOATING & INTERACTIVE TILT CONTAINER
      ======================================================== */}
      <motion.div
        animate={{
          y: [-7, 7, -7]
        }}
        transition={{
          duration: 5.6,
          repeat: Infinity,
          ease: 'easeInOut'
        }}
        style={{
          rotateX,
          rotateY,
          scale,
          transformStyle: 'preserve-3d'
        }}
        className="relative flex flex-col items-center transition-shadow duration-300"
      >
        {/* Logo Presentation Container: Feather & Stream */}
        <div className="relative w-48 sm:w-60 md:w-72" style={{ transformStyle: 'preserve-3d' }}>
          {/* 1. THE PEACOCK FEATHER: Root stem 100% pinned/anchored at base (53% 99%), feather body sways gently */}
          <motion.div
            animate={{
              rotate: [-1.8, 1.8, -1.8],
              skewX: [-1.1, 1.1, -1.1],
              scaleY: [1, 1.01, 1]
            }}
            transition={{
              duration: 4.8,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
            style={{
              transformOrigin: '53% 99%'
            }}
            whileHover={{ scale: 1.03 }}
            className="relative w-full h-auto"
          >
            {/* Pure Clean Feather Graphic with subtle organic glow, white radiance and periodic cyber-glitch (anchored at stem root) */}
            <img
              src={featherCleanSrc}
              alt="Piya Studio Peacock Feather Animation"
              className="w-full h-auto object-contain animate-feather-glitch transition-all duration-300"
              style={{
                transformOrigin: '53% 99%',
                filter: isHovered
                  ? 'drop-shadow(0 0 22px rgba(255, 255, 255, 0.65)) drop-shadow(0 0 45px rgba(0, 242, 254, 0.45)) brightness(1.1)'
                  : 'drop-shadow(0 0 16px rgba(255, 255, 255, 0.42)) drop-shadow(0 0 32px rgba(6, 182, 212, 0.28))'
              }}
            />
          </motion.div>

          {/* 2. THE EXACT LOGO PARTICLES: STRICTLY PARALLEL TO GROUND WITH WHITE LUMINESCENCE */}
          <svg
            viewBox="0 0 328 348"
            className="absolute inset-0 w-full h-full overflow-visible pointer-events-none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              {/* Subtle White Glow & Cyberpunk RGB Glitch Filter for Particles */}
              <filter id="cyberGlitchGlow" x="-50%" y="-50%" width="200%" height="200%">
                <feDropShadow dx="0" dy="0" stdDeviation="1.2" floodColor="#ffffff" floodOpacity="0.55" />
                <feDropShadow dx="-1.2" dy="0" stdDeviation="0.4" floodColor="#06b6d4" floodOpacity="0.65" />
                <feDropShadow dx="1.2" dy="0" stdDeviation="0.4" floodColor="#ec4899" floodOpacity="0.55" />
              </filter>
            </defs>

            {nativeParticles.map((p) => (
              <motion.g
                key={p.id}
                initial={{ x: 0, opacity: 0 }}
                animate={{
                  x: [
                    0,
                    p.distanceX * 0.2,
                    p.distanceX * 0.45 + (p.id % 2 === 0 ? 1 : -1),
                    p.distanceX * 0.72,
                    p.distanceX * 0.88,
                    p.distanceX
                  ],
                  y: 0, // STRICTLY PARALLEL TO GROUND (NO VERTICAL BOBBING OR TILT)
                  opacity: [0.7, 1, 0.9, 0.55, 0.2, 0]
                }}
                transition={{
                  duration: p.duration,
                  repeat: Infinity,
                  delay: p.delay,
                  ease: 'easeInOut',
                  times: [0, 0.2, 0.45, 0.72, 0.88, 1]
                }}
              >
                <motion.rect
                  x={p.x}
                  y={p.y}
                  width={p.width}
                  height={p.height}
                  rx={p.rx}
                  fill={p.color}
                  filter="url(#cyberGlitchGlow)"
                  animate={{
                    scaleX: [1, 0.88, 0.62, 0.35, 0.12, 0],
                    scaleY: [1, 0.94, 0.78, 0.52, 0.22, 0]
                  }}
                  transition={{
                    duration: p.duration,
                    repeat: Infinity,
                    delay: p.delay,
                    ease: 'easeInOut',
                    times: [0, 0.2, 0.45, 0.72, 0.88, 1]
                  }}
                  style={{
                    transformOrigin: `${p.x + p.width / 2}px ${p.y + p.height / 2}px`
                  }}
                />
              </motion.g>
            ))}
          </svg>
        </div>

        {/* 2. THE TEXT 'PIYA STUDIO ANIMATION': WHITE 'PIYA STUDIO' + ORANGE 'ANIMATION' WITH ELEGANT RADIANCE */}
        <div className="relative z-10 mt-6 sm:mt-7 md:mt-8" style={{ transform: 'translateZ(20px)' }}>
          <img
            src={textSrc}
            alt="piya studio animation"
            className="w-48 sm:w-60 md:w-72 h-auto object-contain transition-all duration-300"
            style={{
              filter: isLightMode
                ? isHovered
                  ? 'drop-shadow(0 4px 12px rgba(6,182,212,0.35)) drop-shadow(0 2px 4px rgba(0,0,0,0.15))'
                  : 'drop-shadow(0 2px 6px rgba(0,0,0,0.12))'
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
