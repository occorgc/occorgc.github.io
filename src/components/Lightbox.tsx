import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { SafeImage } from './SafeImage';

export interface LightboxImage {
  src: string;
  alt: string;
  caption?: string;
  meta?: string[];
}

interface LightboxProps {
  images: LightboxImage[];
  activeIndex: number;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export function Lightbox({ images, activeIndex, onClose, onChangeIndex }: LightboxProps) {
  const current = images[activeIndex];
  const hasMultiple = images.length > 1;

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight' && hasMultiple) {
        onChangeIndex((activeIndex + 1) % images.length);
      } else if (e.key === 'ArrowLeft' && hasMultiple) {
        onChangeIndex((activeIndex - 1 + images.length) % images.length);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, hasMultiple, images.length, onChangeIndex, onClose]);

  if (!current) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={current.caption || current.alt}
      className="fixed inset-0 z-50 flex flex-col bg-[#111113]/95 text-[#F4F4F5] backdrop-blur-sm"
    >
      {/* Top bar */}
      <div className="flex items-center justify-between px-5 py-4 sm:px-8">
        <div className="font-mono text-xs tabular-nums text-[#A1A1AA]">
          {activeIndex + 1} / {images.length}
        </div>
        <button
          type="button"
          onClick={onClose}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-[#F4F4F5] transition-colors duration-150 hover:bg-white/15"
          aria-label="Chiudi visualizzatore"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Main image stage */}
      <div
        className="relative flex flex-1 items-center justify-center overflow-hidden px-4 pb-4 sm:px-14"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        {hasMultiple && (
          <button
            type="button"
            onClick={() => onChangeIndex((activeIndex - 1 + images.length) % images.length)}
            className="absolute left-3 z-10 inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 bg-[#18181B]/80 text-[#F4F4F5] transition-colors duration-150 hover:bg-[#27272A] sm:left-6"
            aria-label="Foto precedente"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
        )}

        <SafeImage
          src={current.src}
          alt={current.alt}
          loading="eager"
          className="max-h-[76vh] max-w-full rounded-lg object-contain shadow-2xl"
        />

        {hasMultiple && (
          <button
            type="button"
            onClick={() => onChangeIndex((activeIndex + 1) % images.length)}
            className="absolute right-3 z-10 inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 bg-[#18181B]/80 text-[#F4F4F5] transition-colors duration-150 hover:bg-[#27272A] sm:right-6"
            aria-label="Foto successiva"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* Caption & unboxed metadata footer */}
      <div className="mx-auto flex w-full max-w-[900px] flex-col items-center gap-1 px-5 pb-6 text-center">
        {current.caption && (
          <p className="text-sm font-medium text-[#F4F4F5]">{current.caption}</p>
        )}
        {current.meta && current.meta.length > 0 && (
          <div className="flex flex-wrap items-center justify-center gap-2 font-mono text-xs tabular-nums text-[#A1A1AA]">
            {current.meta.map((item, idx) => (
              <span key={idx} className="inline-flex items-center gap-2">
                {idx > 0 && <span aria-hidden="true">·</span>}
                <span>{item}</span>
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
