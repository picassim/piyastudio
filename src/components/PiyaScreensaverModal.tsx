import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Snowflake, Sparkles, X } from 'lucide-react';
import { PiyaLiquidLogo } from './PiyaLiquidLogo';

interface PiyaScreensaverModalProps {
  open: boolean;
  onClose: () => void;
  initialMode?: 'winter' | 'logo';
}

export const PiyaScreensaverModal: React.FC<PiyaScreensaverModalProps> = ({
  open,
  onClose,
  initialMode = 'winter',
}) => {
  const [mode, setMode] = useState<'winter' | 'logo'>(initialMode);
  const [isPortrait, setIsPortrait] = useState(() =>
    typeof window !== 'undefined' ? window.innerHeight > window.innerWidth : false
  );

  useEffect(() => {
    if (open) setMode(initialMode);
  }, [open, initialMode]);

  useEffect(() => {
    if (!open) return;
    const onResize = () => setIsPortrait(window.innerHeight > window.innerWidth);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    onResize();
    window.addEventListener('resize', onResize);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  const videoSrc = isPortrait
    ? '/media/piya-screensaver-portrait.mp4'
    : '/media/piya-screensaver-landscape.mp4';
  const posterSrc = isPortrait
    ? '/media/piya-screensaver-portrait-poster.jpg'
    : '/media/piya-screensaver-landscape-poster.jpg';

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[80] bg-black flex items-center justify-center overflow-hidden"
          onClick={onClose}
        >
          {/* Ambient Media Layer */}
          {mode === 'winter' ? (
            <video
              key={videoSrc}
              src={videoSrc}
              poster={posterSrc}
              autoPlay
              loop
              muted
              playsInline
              onClick={(e) => e.stopPropagation()}
              className="w-full h-full object-cover"
            />
          ) : (
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full h-full flex items-center justify-center p-8"
              style={{
                background:
                  'radial-gradient(circle at 52% 44%, #0c1932 0%, #050a14 55%, #000000 100%)',
              }}
            >
              <PiyaLiquidLogo
                variant="full"
                isLightMode={false}
                className="w-full max-w-[540px] h-auto"
                style={{
                  filter: 'drop-shadow(0 10px 32px rgba(6, 233, 198, 0.22))',
                }}
              />
            </div>
          )}

          {/* Minimal Floating Control Pill */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="fixed bottom-5 sm:bottom-7 left-1/2 -translate-x-1/2 z-10 flex items-center gap-1.5 px-2.5 py-2 rounded-full bg-black/65 backdrop-blur-xl border border-white/15 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setMode('winter')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                mode === 'winter'
                  ? 'bg-cyan-400 text-slate-950 shadow-[0_0_16px_rgba(34,211,238,0.45)]'
                  : 'text-slate-200 hover:bg-white/10'
              }`}
            >
              <Snowflake size={14} />
              <span>Kış Sahnesi</span>
            </button>

            <button
              type="button"
              onClick={() => setMode('logo')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                mode === 'logo'
                  ? 'bg-amber-400 text-slate-950 shadow-[0_0_16px_rgba(251,191,36,0.45)]'
                  : 'text-slate-200 hover:bg-white/10'
              }`}
            >
              <Sparkles size={14} />
              <span>Canlı Logo</span>
            </button>

            <span className="w-px h-5 bg-white/15 mx-1" aria-hidden="true" />

            <button
              type="button"
              onClick={onClose}
              aria-label="Ekran koruyucuyu kapat"
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold text-white/90 hover:bg-white/15 transition-colors"
            >
              <X size={14} />
              <span>Kapat</span>
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
