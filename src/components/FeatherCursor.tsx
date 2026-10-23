import React, { useEffect, useRef } from 'react';
import featherCleanImg from '../assets/PiyaFeatherClean.png';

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

// Authentic Piya Studio logo particle colors (Orange, Emerald, Cyan, Sky, Violet/Purple)
const DOT_COLORS = [
  '#00f2fe', // Electric Cyan
  '#38bdf8', // Sky Blue
  '#10b981', // Emerald Mint
  '#22c55e', // Vibrant Green
  '#fbbf24', // Amber Gold
  '#f97316', // Logo Orange
  '#a855f7', // Logo Purple
  '#c084fc'  // Soft Violet
];

export const FeatherCursor: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const featherInnerRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<DotParticle[]>([]);
  const lastPosRef = useRef({ x: -100, y: -100 });

  // Feather physics state (anchored at quill stem base)
  const physicsRef = useRef({
    angle: -6,           // Current rotation angle in degrees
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

    let animId: number;
    let isTouchDeviceDetected = false;
    let isPointerDownOnMobile = false;
    let touchFadeTimeout: ReturnType<typeof setTimeout> | null = null;
    let magicBurstInterval: ReturnType<typeof setInterval> | null = null;

    // Detect Mobile (Phone) & Tablet (both real touch hardware and mobile/tablet viewport <= 1024px)
    const isMobileOrTablet = () => {
      return (
        isTouchDeviceDetected ||
        window.matchMedia('(hover: none), (pointer: coarse)').matches ||
        window.innerWidth <= 1024
      );
    };

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      // If switched into mobile/tablet size, hide persistent cursor immediately
      if (isMobileOrTablet() && !isPointerDownOnMobile) {
        cursorEl.style.opacity = '0';
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    // Emit sparkling particles strictly from the middle-to-top left contour of the feather
    // matching the exact emission zone in the Piya Studio logo
    const emitFeatherParticles = (
      x: number,
      y: number,
      dx: number,
      dy: number,
      count: number,
      magicSparkleBoost = false
    ) => {
      const rad = (physicsRef.current.angle * Math.PI) / 180;
      const cosA = Math.cos(rad);
      const sinA = Math.sin(rad);

      for (let i = 0; i < count; i++) {
        // t in [0, 1]: 0 = middle of feather (~14px above stem), 1 = top tip (~35px above stem)
        const t = Math.random();
        const localY = -(14 + t * 21);

        // Follow the left-side horizontal bars of the logo feather (wider at mid-upper, tapering near tip)
        const localX = -2.2 - Math.sin(t * Math.PI * 0.85) * 6.8 + (Math.random() - 0.5) * 2.0;

        // Rotate local feather coordinates around the held stem pivot (x, y)
        const spawnX = x + (localX * cosA - localY * sinA);
        const spawnY = y + (localX * sinA + localY * cosA);

        // Drift outward from the left edge of the feather (like the logo) + trail velocity
        const outwardSpeed = (magicSparkleBoost ? 0.55 : 0.4) + Math.random() * (magicSparkleBoost ? 1.35 : 0.95);
        const jitterAngle = (Math.random() - 0.5) * 1.25;
        const outDirX = -Math.cos(rad + jitterAngle);
        const outDirY = -Math.sin(rad + jitterAngle);

        particlesRef.current.push({
          x: spawnX,
          y: spawnY,
          radius: 1.15 + Math.random() * 1.5,
          vx: outDirX * outwardSpeed - (dx * 0.07),
          vy: outDirY * outwardSpeed - (dy * 0.07) + (Math.random() - 0.5) * 0.4,
          color: DOT_COLORS[Math.floor(Math.random() * DOT_COLORS.length)],
          alpha: 1,
          life: 0,
          maxLife: (magicSparkleBoost ? 30 : 24) + Math.floor(Math.random() * 24),
          twinklePhase: Math.random() * Math.PI * 2,
          twinkleSpeed: 0.22 + Math.random() * 0.28
        });
      }
    };

    // Start a magical appear + sparkle + fade-out sequence at (x, y) for Mobile & Tablet
    const showMobileMagicFeather = (x: number, y: number, isInitialTap: boolean) => {
      if (touchFadeTimeout) {
        clearTimeout(touchFadeTimeout);
        touchFadeTimeout = null;
      }
      if (magicBurstInterval) {
        clearInterval(magicBurstInterval);
        magicBurstInterval = null;
      }

      cursorEl.style.transition = 'opacity 0.14s ease-out';
      cursorEl.style.transform = `translate3d(${x - 20}px, ${y - 36}px, 0px)`;
      cursorEl.style.opacity = '1';

      if (isInitialTap) {
        // Magical pop-in scale & gentle feather swing on touch
        physicsRef.current.scale = 0.78;
        physicsRef.current.targetScale = 1.08;
        physicsRef.current.angularVelocity = -6.5;
        emitFeatherParticles(x, y, 0, 0, 12, true);

        // Continue sparkling from the feather for ~320ms so single taps shimmer like magic
        let burstCount = 0;
        magicBurstInterval = setInterval(() => {
          burstCount++;
          const currX = lastPosRef.current.x >= 0 ? lastPosRef.current.x : x;
          const currY = lastPosRef.current.y >= 0 ? lastPosRef.current.y : y;
          physicsRef.current.angularVelocity += (burstCount % 2 === 0 ? 3.2 : -2.8);
          emitFeatherParticles(currX, currY, 0, 0, 6, true);
          if (burstCount >= 4 && magicBurstInterval) {
            clearInterval(magicBurstInterval);
            magicBurstInterval = null;
          }
        }, 75);
      }
    };

    const scheduleMobileFadeOut = () => {
      if (touchFadeTimeout) {
        clearTimeout(touchFadeTimeout);
      }
      // Keep the feather visible briefly while sparkling, then smoothly vanish like magic
      touchFadeTimeout = setTimeout(() => {
        if (magicBurstInterval) {
          clearInterval(magicBurstInterval);
          magicBurstInterval = null;
        }
        physicsRef.current.targetScale = 0.85;
        cursorEl.style.transition = 'opacity 0.7s cubic-bezier(0.22, 1, 0.36, 1)';
        cursorEl.style.opacity = '0';
        lastPosRef.current = { x: -100, y: -100 };
      }, 380);
    };

    // Track desktop mouse movement & apply aerodynamic drag to feather head
    const onMouseMove = (e: MouseEvent) => {
      const { clientX: x, clientY: y } = e;

      // On mobile & tablet: NEVER show cursor on hover/mousemove unless actively dragging a press in emulator
      if (isMobileOrTablet()) {
        if (!isPointerDownOnMobile) return;

        cursorEl.style.transform = `translate3d(${x - 20}px, ${y - 36}px, 0px)`;
        if (lastPosRef.current.x >= 0) {
          const dx = x - lastPosRef.current.x;
          const dy = y - lastPosRef.current.y;
          const dist = Math.hypot(dx, dy);
          const horizontalImpulse = -dx * 0.36;
          const verticalImpulse = (dy * 0.08) * (physicsRef.current.angle >= 0 ? 1 : -1);
          physicsRef.current.angularVelocity += Math.max(-7, Math.min(7, horizontalImpulse + verticalImpulse));
          if (dist > 1.2) {
            emitFeatherParticles(x, y, dx, dy, Math.min(Math.floor(dist / 2.8) + 1, 6), true);
          }
        }
        lastPosRef.current = { x, y };
        return;
      }

      if (touchFadeTimeout) {
        clearTimeout(touchFadeTimeout);
        touchFadeTimeout = null;
      }

      // Desktop continuous feather cursor anchored at quill stem base (53% X, 98% Y)
      cursorEl.style.transition = 'opacity 0.2s ease-out';
      cursorEl.style.transform = `translate3d(${x - 20}px, ${y - 36}px, 0px)`;
      cursorEl.style.opacity = '1';

      if (lastPosRef.current.x >= 0) {
        const dx = x - lastPosRef.current.x;
        const dy = y - lastPosRef.current.y;
        const dist = Math.hypot(dx, dy);

        // Aerodynamic feather physics:
        // Pulling stem right (dx > 0) -> feather head lags/swings left (negative angle impulse)
        // Pulling stem left  (dx < 0) -> feather head lags/swings right (positive angle impulse)
        const horizontalImpulse = -dx * 0.36;
        const verticalImpulse = (dy * 0.08) * (physicsRef.current.angle >= 0 ? 1 : -1);
        physicsRef.current.angularVelocity += Math.max(-7, Math.min(7, horizontalImpulse + verticalImpulse));

        if (dist > 1.4) {
          const count = Math.min(Math.floor(dist / 3.0) + 1, 6);
          emitFeatherParticles(x, y, dx, dy, count, false);
        }
      }

      lastPosRef.current = { x, y };

      // Check for interactive targets on desktop
      const target = e.target as HTMLElement | null;
      if (target) {
        const isInteractive = target.closest('a, button, input, textarea, select, [role="button"], .cursor-pointer') !== null;
        physicsRef.current.isHovering = isInteractive;
      }
    };

    const onMouseDown = (e: MouseEvent) => {
      if (isTouchDeviceDetected) return;

      if (isMobileOrTablet()) {
        // Support testing mobile/tablet viewport in browser: appear on click/tap & sparkle
        isPointerDownOnMobile = true;
        lastPosRef.current = { x: e.clientX, y: e.clientY };
        showMobileMagicFeather(e.clientX, e.clientY, true);
        return;
      }

      physicsRef.current.isPressing = true;
      physicsRef.current.angularVelocity -= 4;
    };

    const onMouseUp = () => {
      if (isTouchDeviceDetected) return;

      if (isMobileOrTablet()) {
        isPointerDownOnMobile = false;
        scheduleMobileFadeOut();
        return;
      }

      physicsRef.current.isPressing = false;
    };

    const onMouseLeave = () => {
      cursorEl.style.transition = 'opacity 0.35s ease-out';
      cursorEl.style.opacity = '0';
    };

    // Real Mobile & Tablet touch handlers: appear ONLY on touch, sparkle from feather, then magically vanish
    const onTouchStart = (e: TouchEvent) => {
      isTouchDeviceDetected = true;
      isPointerDownOnMobile = true;
      if (e.touches.length === 0) return;

      const touch = e.touches[0];
      const x = touch.clientX;
      const y = touch.clientY;

      lastPosRef.current = { x, y };
      showMobileMagicFeather(x, y, true);
    };

    const onTouchMove = (e: TouchEvent) => {
      isTouchDeviceDetected = true;
      if (e.touches.length === 0) return;

      const touch = e.touches[0];
      const x = touch.clientX;
      const y = touch.clientY;

      showMobileMagicFeather(x, y, false);

      if (lastPosRef.current.x >= 0) {
        const dx = x - lastPosRef.current.x;
        const dy = y - lastPosRef.current.y;
        const dist = Math.hypot(dx, dy);

        const horizontalImpulse = -dx * 0.36;
        const verticalImpulse = (dy * 0.08) * (physicsRef.current.angle >= 0 ? 1 : -1);
        physicsRef.current.angularVelocity += Math.max(-7, Math.min(7, horizontalImpulse + verticalImpulse));

        if (dist > 1.2) {
          const count = Math.min(Math.floor(dist / 2.6) + 1, 7);
          emitFeatherParticles(x, y, dx, dy, count, true);
        }
      }

      lastPosRef.current = { x, y };
    };

    const onTouchEnd = () => {
      isTouchDeviceDetected = true;
      isPointerDownOnMobile = false;
      physicsRef.current.isPressing = false;
      scheduleMobileFadeOut();
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    document.addEventListener('mouseleave', onMouseLeave);
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    window.addEventListener('touchcancel', onTouchEnd, { passive: true });

    // 60FPS Feather Spring Oscillation + Sparkling Particle Simulation
    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // 1. Update Feather Spring-Damper Physics
      const phys = physicsRef.current;
      phys.tick += 1;

      // Subtle natural breeze oscillation even at rest
      const idleBreeze = Math.sin(phys.tick * 0.045) * 2.2;
      const restAngle = -5 + idleBreeze;

      // Hooke's Law spring force + air damping for realistic pendulum feather swing
      const springStiffness = 0.075;
      const airDamping = 0.87;

      const restoringForce = (restAngle - phys.angle) * springStiffness;
      phys.angularVelocity = (phys.angularVelocity + restoringForce) * airDamping;
      phys.angle += phys.angularVelocity;

      // Softly clamp extreme angles so feather stays natural
      if (phys.angle > 46) {
        phys.angle = 46;
        phys.angularVelocity *= -0.3;
      } else if (phys.angle < -46) {
        phys.angle = -46;
        phys.angularVelocity *= -0.3;
      }

      // Smooth scale interpolation
      if (!isMobileOrTablet()) {
        phys.targetScale = phys.isPressing ? 0.88 : phys.isHovering ? 1.14 : 1.0;
      }
      phys.scale += (phys.targetScale - phys.scale) * 0.2;

      // Subtle aerodynamic flex (skew) proportional to angular velocity
      const flexSkew = Math.max(-8, Math.min(8, phys.angularVelocity * 0.7));

      featherInnerEl.style.transform = `rotate(${phys.angle.toFixed(2)}deg) skewX(${flexSkew.toFixed(2)}deg) scale(${phys.scale.toFixed(3)})`;

      // 2. Render Sparkling Logo Particles
      const particles = particlesRef.current;
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life++;
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.94;
        p.vy *= 0.94;
        p.twinklePhase += p.twinkleSpeed;

        // Magical twinkle modulation (parıldama efekti)
        const lifeRatio = 1 - p.life / p.maxLife;
        const twinkle = 0.65 + 0.35 * Math.sin(p.twinklePhase);
        p.alpha = Math.max(0, lifeRatio * twinkle);

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.shadowBlur = 6;
        ctx.shadowColor = p.color;

        // Glowing circular particle
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();

        // Bright sparkle core when twinkling peaks
        if (twinkle > 0.88 && lifeRatio > 0.25) {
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

      if (particles.length > 130) {
        particles.splice(0, particles.length - 130);
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      if (touchFadeTimeout) clearTimeout(touchFadeTimeout);
      if (magicBurstInterval) clearInterval(magicBurstInterval);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('mouseleave', onMouseLeave);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('touchcancel', onTouchEnd);
    };
  }, []);

  return (
    <>
      {/* Particle Canvas */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none z-[9998]"
      />

      {/* Piya Studio Feather Custom Cursor / Mobile Touch Magic Emblem */}
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 pointer-events-none z-[9999] select-none will-change-transform"
        style={{
          transform: 'translate3d(-100px, -100px, 0px)',
          opacity: 0
        }}
      >
        <div
          ref={featherInnerRef}
          className="relative will-change-transform"
          style={{
            // Pivot strictly at the bottom quill stem (sap/kök kısmı)
            transformOrigin: '53% 98%'
          }}
        >
          {/* Original Piya Studio Feather from Logo */}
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
