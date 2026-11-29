import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import type { Photo } from '../content/photos';

type LightboxProps = {
  photos: Photo[];
  index: number;
  open: boolean;
  onClose: () => void;
  onNavigate: (index: number) => void;
};

export function Lightbox({ photos, index, open, onClose, onNavigate }: LightboxProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const reduceMotion = useReducedMotion();
  const photo = photos[index];

  useEffect(() => {
    if (!open) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') onNavigate((index + 1) % photos.length);
      if (event.key === 'ArrowLeft') onNavigate((index - 1 + photos.length) % photos.length);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
      previouslyFocused?.focus();
    };
  }, [open, index, photos.length, onClose, onNavigate]);

  return createPortal(
    <AnimatePresence>
      {open && photo && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col text-paper-light"
          style={{ backgroundColor: '#0F221B' }}
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
          role="dialog"
          aria-modal="true"
          aria-label={`Full-screen photograph ${index + 1} of ${photos.length}`}
          onClick={onClose}
        >
          <div className="flex items-center justify-between gap-4 px-5 py-4 sm:px-8" onClick={(event) => event.stopPropagation()}>
            <p className="font-mono text-[0.62rem] uppercase tracking-widestplus text-paper/60">
              {String(index + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}
              {photo.category && <span className="ml-4 text-olive">{photo.category}</span>}
            </p>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              className="flex h-10 w-10 items-center justify-center border border-paper/30 text-xl leading-none transition-colors hover:border-clay hover:text-clay"
              aria-label="Close photograph preview"
            >
              ×
            </button>
          </div>

          <div
            className="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-4 sm:px-16"
            onClick={(event) => event.stopPropagation()}
          >
            <motion.img
              key={photo.id}
              src={photo.full}
              alt={photo.alt}
              initial={reduceMotion ? false : { opacity: 0, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="max-h-full max-w-full object-contain"
            />
            {photos.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => onNavigate((index - 1 + photos.length) % photos.length)}
                  className="absolute left-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-paper/25 text-lg transition-colors hover:border-clay hover:text-clay sm:left-5"
                  aria-label="Previous photograph"
                >
                  ←
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate((index + 1) % photos.length)}
                  className="absolute right-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-paper/25 text-lg transition-colors hover:border-clay hover:text-clay sm:right-5"
                  aria-label="Next photograph"
                >
                  →
                </button>
              </>
            )}
          </div>

          <div className="px-5 pb-6 pt-2 text-center sm:pb-8" onClick={(event) => event.stopPropagation()}>
            <p className="mx-auto max-w-2xl font-display text-xl italic text-paper/85 sm:text-2xl">
              {photo.caption ?? photo.alt}
            </p>
            <p className="mt-3 font-mono text-[0.55rem] uppercase tracking-widestplus text-paper/40">
              Use ← → to move · Esc to close
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
