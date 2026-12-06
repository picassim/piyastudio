import React, { useEffect, useRef } from 'react';
import featherCleanImg from '../assets/PiyaFeatherClean.svg';

interface DotParticle {
  x: number;
  y: number;
  radius: number;
  vx: number;
  vy: number;
  color: string;
  alpha: number;
  life: number;
  maxLife: number;
  twinklePhase: number;
  twinkleSpeed: number;
}

// Authentic Piya Studio v5 logo pixel square colors
const DOT_COLORS = [
  '#FDA517', // Kare 10 - Golden Orange
  '#03F4CF', // Kare 9  - Bright Mint Cyan
  '#03B4FC', // Kare 8  - Sky Blue
  '#36C345', // Kare 7  - Vibrant Green
  '#FD8A07', // Kare 6  - Warm Orange
  '#3C289A', // Kare 5  - Deep Indigo
  '#03929D', // Kare 4  - Peacock Teal
  '#FDA416', // Kare 3  - Amber Gold
  '#037165', // Kare 2  - Deep Emerald
  '#7D24BC'  // Kare 1  - Royal Purple
];

export const FeatherCursor: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const featherInnerRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<DotParticle[]>([]);
  const lastPosRef = useRef({ x: -100, y: -100 });

  // Feather physics state:
  // Held from the bottom quill stem (transformOrigin: '53% 95%'), while the TOP TIP touches/clicks at (clientX, clientY).
  // At rest angle (-18deg) around stem pivot (20px, 36px), the top tip sits at (16px, 2px) inside the 38x38 box.
  const TIP_OFFSET_X = 16;
  const TIP_OFFSET_Y = 2;
  const BASE_POINTER_ANGLE = -18;

  const physicsRef = useRef({
    angle: BASE_POINTER_ANGLE, // Current rotation angle in degrees (pivoting from bottom stem)
    angularVelocity: 0,        // Angular velocity
    scale: 1,                  // Current scale (hover / press)
    targetScale: 1,
    isHovering: false,
    isPressing: false,
    tick: 0
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const canvas = canvasRef.current;
    const cursorEl = cursorRef.current;
    const featherInnerEl = featherInnerRef.current;
    if (!canvas || !cursorEl || !featherInnerEl) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number | null = null;
    let isTouchDeviceDetected = false;
    let canvasNeedsClear = false;

    // Detect Mobile (Phone) & Tablet — completely disabled on mobile/tablet
    const isMobileOrTablet = () => {
      return (
        isTouchDeviceDetected ||
        window.matchMedia('(hover: none), (pointer: coarse)').matches ||
        window.innerWidth <= 1024
      );
    };

    const handleResize = () => {
      if (isMobileOrTablet()) {
        cursorEl.style.opacity = '0';
        particlesRef.current = [];
        return;
      }
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    // Desktop ONLY: Emit click particles from the feather's top/left plume when tapping with the tip
    const emitFeatherClickParticles = (x: number, y: number, count: number) => {
      const rad = (physicsRef.current.angle * Math.PI) / 180;
      const cosA = Math.cos(rad);
      const sinA = Math.sin(rad);

      for (let i = 0; i < count; i++) {
        const t = (i / Math.max(count - 1, 1)) * 0.9 + Math.random() * 0.1;
        // Relative to the top tip at (x, y), the feather's left edge runs slightly down and left
        const localY = 2 + t * 20;
        const localX = -2.0 - Math.sin(t * Math.PI * 0.85) * 7.5 + (Math.random() - 0.5) * 2.5;

        const spawnX = x + (localX * cosA - localY * sinA);
        const spawnY = y + (localX * sinA + localY * cosA);

        const outwardSpeed = 0.65 + Math.random() * 1.45;
        const jitterAngle = (Math.random() - 0.5) * 1.35;
        const outDirX = -Math.cos(rad + jitterAngle);
        const outDirY = -Math.sin(rad + jitterAngle) - 0.2;

        particlesRef.current.push({
          x: spawnX,
          y: spawnY,
          radius: 1.25 + Math.random() * 1.5,
          vx: outDirX * outwardSpeed,
          vy: outDirY * outwardSpeed,
          color: DOT_COLORS[Math.floor(Math.random() * DOT_COLORS.length)],
          alpha: 0.98,
          life: 0,
          maxLife: 26 + Math.floor(Math.random() * 18),
          twinklePhase: Math.random() * Math.PI * 2,
          twinkleSpeed: 0.22 + Math.random() * 0.22
        });
      }
    };

    // Desktop mouse movement handler: Follows cursor steadily without swaying left/right on movement
    const onMouseMove = (e: MouseEvent) => {
      if (isMobileOrTablet()) {
        cursorEl.style.opacity = '0';
        return;
      }

      const { clientX: x, clientY: y } = e;

      cursorEl.style.transition = 'opacity 0.2s ease-out';
      cursorEl.style.transform = `translate3d(${x - TIP_OFFSET_X}px, ${y - TIP_OFFSET_Y}px, 0px)`;
      cursorEl.style.opacity = '1';

      lastPosRef.current = { x, y };

      const target = e.target as HTMLElement | null;
      if (target) {
        if (target.closest('iframe, [data-hide-feather-cursor]')) {
          cursorEl.style.opacity = '0';
          return;
        }
        const isInteractive = target.closest('a, button, input, textarea, select, [role="button"], .cursor-pointer') !== null;
        physicsRef.current.isHovering = isInteractive;
      }

      if (animId === null) {
        animId = requestAnimationFrame(render);
      }
    };

    // Desktop click handler: Tapping the tip gives a gentle click tap & particle burst
    const onMouseDown = (e: MouseEvent) => {
      if (isMobileOrTablet()) {
        cursorEl.style.opacity = '0';
        return;
      }

      physicsRef.current.isPressing = true;
      physicsRef.current.angularVelocity = -2.4;

      emitFeatherClickParticles(e.clientX, e.clientY, 16);
      if (animId === null) {
        animId = requestAnimationFrame(render);
      }
    };

    const onMouseUp = () => {
      physicsRef.current.isPressing = false;
    };

    const onMouseLeave = () => {
      cursorEl.style.opacity = '0';
    };

    // If a touch event occurs, immediately disable cursor & particles for mobile/tablet
    const onTouchStart = () => {
      isTouchDeviceDetected = true;
      cursorEl.style.opacity = '0';
      if (particlesRef.current.length > 0) {
        particlesRef.current = [];
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
      if (animId !== null) {
        cancelAnimationFrame(animId);
        animId = null;
      }
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    document.addEventListener('mouseleave', onMouseLeave);
    window.addEventListener('touchstart', onTouchStart, { passive: true });

    const render = () => {
      if (isMobileOrTablet()) {
        animId = null;
        return;
      }

      // 1. Update Desktop Feather Click Physics ONLY (completely steady while moving)
      const phys = physicsRef.current;
      phys.tick += 1;

      const restAngle = BASE_POINTER_ANGLE + (phys.isPressing ? -6 : 0);

      const springStiffness = 0.14;
      const airDamping = 0.78;

      const restoringForce = (restAngle - phys.angle) * springStiffness;
      phys.angularVelocity = (phys.angularVelocity + restoringForce) * airDamping;
      phys.angle += phys.angularVelocity;

      if (Math.abs(restAngle - phys.angle) < 0.02 && Math.abs(phys.angularVelocity) < 0.02) {
        phys.angle = restAngle;
        phys.angularVelocity = 0;
      }

      phys.targetScale = phys.isPressing ? 0.93 : 1.0;
      phys.scale += (phys.targetScale - phys.scale) * 0.25;

      featherInnerEl.style.transform = `rotate(${phys.angle.toFixed(2)}deg) scale(${phys.scale.toFixed(3)})`;

      // 2. Render Desktop Click Particles ONLY when active
      const particles = particlesRef.current;
      if (particles.length > 0) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        canvasNeedsClear = true;

        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i];
          p.life++;
          p.x += p.vx;
          p.y += p.vy;
          p.vx *= 0.93;
          p.vy *= 0.93;
          p.twinklePhase += p.twinkleSpeed;

          const lifeRatio = 1 - p.life / p.maxLife;
          const twinkle = 0.65 + 0.35 * Math.sin(p.twinklePhase);
          p.alpha = Math.max(0, lifeRatio * twinkle);

          ctx.save();
          ctx.globalAlpha = p.alpha;
          ctx.fillStyle = p.color;
          ctx.shadowBlur = 4;
          ctx.shadowColor = p.color;

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fill();

          if (twinkle > 0.85 && lifeRatio > 0.3) {
            ctx.fillStyle = '#ffffff';
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius * 0.45, 0, Math.PI * 2);
            ctx.fill();
          }

          ctx.restore();

          if (p.life >= p.maxLife) {
            particles.splice(i, 1);
          }
        }

        if (particles.length > 56) {
          particles.splice(0, particles.length - 56);
        }
      } else if (canvasNeedsClear) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        canvasNeedsClear = false;
      }

      animId = requestAnimationFrame(render);
    };

    if (!isMobileOrTablet()) {
      animId = requestAnimationFrame(render);
    }

    return () => {
      if (animId !== null) cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('mouseleave', onMouseLeave);
      window.removeEventListener('touchstart', onTouchStart);
    };
  }, []);

  return (
    <>
      {/* Hidden SVG Filter that creates an ultra-thin hairline contour around the feather cursor */}
      <svg className="fixed w-0 h-0 pointer-events-none" aria-hidden="true">
        <defs>
          <filter id="piya-cursor-outline" x="-25%" y="-25%" width="150%" height="150%">
            {/* 1. Ultra-thin white hairline contour (~0.45px) */}
            <feMorphology in="SourceAlpha" operator="dilate" radius="0.45" result="whiteDilate" />
            <feFlood floodColor="#FFFFFF" floodOpacity="0.88" result="whiteColor" />
            <feComposite in="whiteColor" in2="whiteDilate" operator="in" result="whiteOutline" />

            {/* 2. Micro dark hairline edge (~0.75px) for light surfaces */}
            <feMorphology in="SourceAlpha" operator="dilate" radius="0.75" result="darkDilate" />
            <feFlood floodColor="#0B1120" floodOpacity="0.55" result="darkColor" />
            <feComposite in="darkColor" in2="darkDilate" operator="in" result="darkOutline" />

            {/* 3. Soft subtle pointer shadow */}
            <feDropShadow in="darkOutline" dx="0" dy="1.2" stdDeviation="1.2" floodColor="#000000" floodOpacity="0.32" result="dropShadow" />

            <feMerge>
              <feMergeNode in="dropShadow" />
              <feMergeNode in="darkOutline" />
              <feMergeNode in="whiteOutline" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
      </svg>

      {/* Particle Canvas (Desktop Only - Hidden on Mobile & Tablet) */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none z-[9998] hidden lg:block"
      />

      {/* Piya Studio Feather Custom Cursor (Desktop Only - Hidden on Mobile & Tablet) */}
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 pointer-events-none z-[9999] select-none will-change-transform hidden lg:block"
        style={{
          transform: 'translate3d(-100px, -100px, 0px)',
          opacity: 0
        }}
      >
        <div
          ref={featherInnerRef}
          className="relative will-change-transform"
          style={{
            // Pivot at the bottom stem/quill (as if holding the feather by its tail), while the top tip clicks
            transformOrigin: '53% 95%'
          }}
        >
          <img
            src={featherCleanImg}
            alt="Piya Studio Feather Cursor"
            className="w-[38px] h-[38px] object-contain"
            style={{
              filter: 'url(#piya-cursor-outline) brightness(1.06)'
            }}
            draggable={false}
          />
        </div>
      </div>
    </>
  );
};
