import { useMemo, useState } from 'react';
import { PHOTO_ALBUMS, PHOTOS } from '../content/photos';
import type { SectionConfig } from '../content/types';
import type { LightboxImage } from '../components/Lightbox';
import { SafeImage } from '../components/SafeImage';

interface GalleryViewProps {
  section: SectionConfig;
  onOpenLightbox: (images: LightboxImage[], index: number) => void;
}

export function GalleryView({ section, onOpenLightbox }: GalleryViewProps) {
  const [activeAlbum, setActiveAlbum] = useState<string>('tutte');

  const visiblePhotos = useMemo(() => {
    if (activeAlbum === 'tutte') return PHOTOS;
    return PHOTOS.filter((p) => p.album === activeAlbum);
  }, [activeAlbum]);

  const activeAlbumObj = useMemo(
    () => PHOTO_ALBUMS.find((a) => a.id === activeAlbum) || null,
    [activeAlbum]
  );

  const lightboxImages = useMemo<LightboxImage[]>(
    () =>
      visiblePhotos.map((ph) => ({
        src: ph.src,
        alt: ph.alt,
        caption: ph.caption,
        meta: [ph.location, ph.date, ph.camera].filter(Boolean) as string[],
      })),
    [visiblePhotos]
  );

  return (
    <div className="space-y-10 pt-2">
      {/* Pixieset-inspired airy header & album selector */}
      <header className="space-y-6 border-b border-[#E5E5E2] pb-8 dark:border-[#27272A]">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2">
            <h1 className="text-3xl font-semibold tracking-tight text-[#18181B] dark:text-[#F4F4F5]">
              {section.title}
            </h1>
            <p className="max-w-[58ch] text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
              {activeAlbumObj?.description || section.description}
            </p>
          </div>
          <span className="font-mono text-xs tabular-nums text-[#66666B] dark:text-[#A1A1AA]">
            {visiblePhotos.length} {visiblePhotos.length === 1 ? 'scatto' : 'scatti'}
          </span>
        </div>

        {/* Clean interactive album switcher */}
        <div
          role="tablist"
          aria-label="Raccolte fotografiche"
          className="flex flex-wrap items-center gap-1.5"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeAlbum === 'tutte'}
            onClick={() => setActiveAlbum('tutte')}
            className={`h-9 whitespace-nowrap rounded-lg px-3.5 text-xs font-medium transition-colors duration-150 ${
              activeAlbum === 'tutte'
                ? 'bg-[#18181B] text-[#FFFFFF] dark:bg-[#F4F4F5] dark:text-[#111113]'
                : 'border border-[#E5E5E2] bg-[#FFFFFF] text-[#52525B] hover:border-[#D4D4CE] hover:text-[#18181B] dark:border-[#27272A] dark:bg-[#18181B] dark:text-[#A1A1AA] dark:hover:text-[#F4F4F5]'
            }`}
          >
            Tutte
          </button>
          {PHOTO_ALBUMS.map((album) => {
            const isSelected = activeAlbum === album.id;
            return (
              <button
                key={album.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveAlbum(album.id)}
                className={`h-9 whitespace-nowrap rounded-lg px-3.5 text-xs font-medium transition-colors duration-150 ${
                  isSelected
                    ? 'bg-[#18181B] text-[#FFFFFF] dark:bg-[#F4F4F5] dark:text-[#111113]'
                    : 'border border-[#E5E5E2] bg-[#FFFFFF] text-[#52525B] hover:border-[#D4D4CE] hover:text-[#18181B] dark:border-[#27272A] dark:bg-[#18181B] dark:text-[#A1A1AA] dark:hover:text-[#F4F4F5]'
                }`}
              >
                {album.label}
              </button>
            );
          })}
        </div>
      </header>

      {/* Airy Pixieset-like photography masonry columns */}
      {visiblePhotos.length === 0 ? (
        <p className="py-12 text-sm text-[#66666B] dark:text-[#A1A1AA]">
          Nessuna foto in questa raccolta.
        </p>
      ) : (
        <div className="columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3">
          {visiblePhotos.map((photo, idx) => (
            <figure key={photo.id} className="break-inside-avoid">
              <button
                type="button"
                onClick={() => onOpenLightbox(lightboxImages, idx)}
                className="group relative block w-full overflow-hidden rounded-xl bg-[#ECECE8] text-left focus-visible:ring-2 focus-visible:ring-[#2563EB] dark:bg-[#18181B]"
                aria-label={`Apri foto: ${photo.caption}`}
              >
                <SafeImage
                  src={photo.src}
                  alt={photo.alt}
                  className="w-full object-cover transition-transform duration-300 group-hover:scale-[1.015]"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent p-4 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                  <p className="text-sm font-medium text-white">{photo.caption}</p>
                  <p className="mt-0.5 font-mono text-[11px] tabular-nums text-white/80">
                    {[photo.location, photo.date].filter(Boolean).join(' · ')}
                  </p>
                </div>
              </button>
              <figcaption className="mt-2 flex items-baseline justify-between gap-3 px-0.5">
                <span className="text-xs text-[#3F3F46] dark:text-[#D4D4D8]">
                  {photo.caption}
                </span>
                <span className="shrink-0 font-mono text-[11px] tabular-nums text-[#66666B] dark:text-[#A1A1AA]">
                  {photo.date}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      )}
    </div>
  );
}
