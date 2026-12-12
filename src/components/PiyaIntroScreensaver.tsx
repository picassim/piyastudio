import React, { useEffect, useState, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

interface PiyaIntroScreensaverProps {
  /** Skip intro automatically when deep-linking directly to the game */
  disabled?: boolean;
}

const AUTO_FADE_DELAY_MS = 5000;

export const PiyaIntroScreensaver: React.FC<PiyaIntroScreensaverProps> = ({
  disabled = false,
}) => {
  const [visible, setVisible] = useState<boolean>(() => {
    if (disabled || typeof window === 'undefined') return false;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    return true;
  });
  const [dismissReason, setDismissReason] = useState<'click' | 'auto' | null>(null);
  const [isPortrait, setIsPortrait] = useState(() =>
    typeof window !== 'undefined' ? window.innerHeight > window.innerWidth : false
  );

  const dismissByClick = useCallback(() => {
    setDismissReason((prev) => prev ?? 'click');
    setVisible(false);
  }, []);

  useEffect(() => {
    if (!visible) return;

    const onResize = () => setIsPortrait(window.innerHeight > window.innerWidth);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === ' ' || e.key === 'Enter') {
        dismissByClick();
      }
    };

    onResize();
    window.addEventListener('resize', onResize);
    window.addEventListener('keydown', onKeyDown);

    // After 5 seconds without interaction, begin a slow, silky dissolve
    const timer = window.setTimeout(() => {
      setDismissReason((prev) => prev ?? 'auto');
      setVisible(false);
    }, AUTO_FADE_DELAY_MS);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [visible, dismissByClick]);

  const videoSrc = isPortrait
    ? '/media/piya-screensaver-portrait.mp4'
    : '/media/piya-screensaver-landscape.mp4';
  const posterSrc = isPortrait
    ? '/media/piya-screensaver-portrait-poster.jpg'
    : '/media/piya-screensaver-landscape-poster.jpg';

  return (
    <AnimatePresence custom={dismissReason}>
      {visible && (
        <motion.div
          key="piya-intro-screensaver"
          custom={dismissReason}
          initial={{ opacity: 1, scale: 1 }}
          animate={{ opacity: 1, scale: 1 }}
          variants={{
            exit: (reason: 'click' | 'auto' | null) => ({
              opacity: 0,
              scale: 1.035,
              filter: 'blur(4px)',
              pointerEvents: 'none' as const,
              transition: {
                duration: reason === 'click' ? 0.75 : 1.65,
                ease: [0.22, 1, 0.36, 1],
              },
            }),
          }}
          exit="exit"
          onClick={dismissByClick}
          role="button"
          tabIndex={0}
          aria-label="Piya Studio açılış ekran koruyucu — geçmek için tıkla"
          className="fixed inset-0 z-[90] bg-black flex items-center justify-center overflow-hidden cursor-pointer select-none"
        >
          <video
            key={videoSrc}
            src={videoSrc}
            poster={posterSrc}
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover block"
          />

          {/* Subtle bottom skip hint with 5s hairline progress bar */}
          <div className="fixed bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 pointer-events-none">
            <div className="px-4 py-1.5 rounded-full bg-black/50 backdrop-blur-md border border-white/15 text-[11.5px] font-medium tracking-wide text-white/85 shadow-lg">
              Geçmek için tıkla
            </div>
            <div className="w-28 h-[2px] rounded-full bg-white/20 overflow-hidden">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: AUTO_FADE_DELAY_MS / 1000, ease: 'linear' }}
                style={{ transformOrigin: 'left center' }}
                className="w-full h-full bg-gradient-to-r from-cyan-400 to-amber-400"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
