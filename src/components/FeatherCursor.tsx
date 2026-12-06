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

  // Feather physics state (anchored at quill stem base)
  const physicsRef = useRef({
    angle: -3,           // Current rotation angle in degrees
    angularVelocity: 0,  // Angular velocity
    scale: 1,            // Current scale (hover / press)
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

    // Desktop ONLY: Emit click particles from the feather's left contour
    const emitFeatherClickParticles = (x: number, y: number, count: number) => {
      const rad = (physicsRef.current.angle * Math.PI) / 180;
      const cosA = Math.cos(rad);
      const sinA = Math.sin(rad);

      for (let i = 0; i < count; i++) {
        const t = (i / Math.max(count - 1, 1)) * 0.9 + Math.random() * 0.1;
        const localY = -(12 + t * 23);
        const localX = -2.0 - Math.sin(t * Math.PI * 0.85) * 7.2 + (Math.random() - 0.5) * 2.5;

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

    // Desktop mouse movement handler: Very subtle, controlled sway left/right, no particles on move
    const onMouseMove = (e: MouseEvent) => {
      if (isMobileOrTablet()) {
        cursorEl.style.opacity = '0';
        return;
      }

      const { clientX: x, clientY: y } = e;

      cursorEl.style.transition = 'opacity 0.2s ease-out';
      cursorEl.style.transform = `translate3d(${x - 20}px, ${y - 36}px, 0px)`;
      cursorEl.style.opacity = '1';

      if (lastPosRef.current.x >= 0) {
        const dx = x - lastPosRef.current.x;
        const dy = y - lastPosRef.current.y;

        const horizontalImpulse = -dx * 0.085;
        const verticalImpulse = (dy * 0.02) * (physicsRef.current.angle >= 0 ? 1 : -1);
        physicsRef.current.angularVelocity += Math.max(-1.8, Math.min(1.8, horizontalImpulse + verticalImpulse));
      }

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

    // Desktop click handler: Emits 16 particles from feather ONLY on desktop
    const onMouseDown = (e: MouseEvent) => {
      if (isMobileOrTablet()) {
        cursorEl.style.opacity = '0';
        return;
      }

      physicsRef.current.isPressing = true;
      physicsRef.current.angularVelocity -= 1.6;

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

      // 1. Update Desktop Feather Subtle Sway Physics
      const phys = physicsRef.current;
      phys.tick += 1;

      const idleBreeze = Math.sin(phys.tick * 0.035) * 0.6;
      const restAngle = -3 + idleBreeze;

      const springStiffness = 0.08;
      const airDamping = 0.86;

      const restoringForce = (restAngle - phys.angle) * springStiffness;
      phys.angularVelocity = (phys.angularVelocity + restoringForce) * airDamping;
      phys.angle += phys.angularVelocity;

      if (phys.angle > 11) {
        phys.angle = 11;
        phys.angularVelocity *= -0.25;
      } else if (phys.angle < -11) {
        phys.angle = -11;
        phys.angularVelocity *= -0.25;
      }

      phys.targetScale = phys.isPressing ? 0.92 : phys.isHovering ? 1.08 : 1.0;
      phys.scale += (phys.targetScale - phys.scale) * 0.2;

      const flexSkew = Math.max(-1.8, Math.min(1.8, phys.angularVelocity * 0.3));
      featherInnerEl.style.transform = `rotate(${phys.angle.toFixed(2)}deg) skewX(${flexSkew.toFixed(2)}deg) scale(${phys.scale.toFixed(3)})`;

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
            transformOrigin: '53% 98%'
          }}
        >
          <img
            src={featherCleanImg}
            alt="Piya Studio Feather Cursor"
            className="w-[38px] h-[38px] object-contain drop-shadow-[0_2px_10px_rgba(0,242,254,0.7)] filter brightness-110"
            draggable={false}
          />
        </div>
      </div>
    </>
  );
};
