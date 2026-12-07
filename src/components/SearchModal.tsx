import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { PHOTO_ALBUMS, PHOTOS } from '../content/photos';
import { PROJECTS } from '../content/projects';
import { WRITINGS } from '../content/writings';
import type { LightboxImage } from './Lightbox';

interface SearchResult {
  id: string;
  category: string;
  title: string;
  subtitle: string;
  date: string;
  onSelect: () => void;
}

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (section: string, itemId?: string | null) => void;
  onOpenLightbox: (images: LightboxImage[], index: number) => void;
}

export function SearchModal({
  open,
  onClose,
  onNavigate,
  onOpenLightbox,
}: SearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) {
      setQuery('');
      return;
    }
    const timer = window.setTimeout(() => inputRef.current?.focus(), 30);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  const allItems = useMemo<SearchResult[]>(() => {
    const writingResults: SearchResult[] = WRITINGS.map((w) => ({
      id: `writing-${w.id}`,
      category: w.kind === 'frase' ? 'Frase' : 'Testo',
      title: w.title || w.content[0],
      subtitle: w.excerpt || w.source || w.content[0],
      date: w.date,
      onSelect: () => {
        onClose();
        onNavigate(w.section || 'testi', w.kind === 'testo' ? w.id : null);
      },
    }));

    const projectResults: SearchResult[] = PROJECTS.map((p) => ({
      id: `project-${p.id}`,
      category: 'Progetto',
      title: p.title,
      subtitle: `${p.summary} ${p.formats.join(' ')}`,
      date: p.year,
      onSelect: () => {
        onClose();
        onNavigate(p.section || 'progetti', p.id);
      },
    }));

    const lbPhotos: LightboxImage[] = PHOTOS.map((ph) => ({
      src: ph.src,
      alt: ph.alt,
      caption: ph.caption,
      meta: [ph.location, ph.date, ph.camera].filter(Boolean) as string[],
    }));

    const photoResults: SearchResult[] = PHOTOS.map((ph, idx) => {
      const albumLabel = PHOTO_ALBUMS.find((a) => a.id === ph.album)?.label || ph.album;
      return {
        id: `photo-${ph.id}`,
        category: 'Foto',
        title: ph.caption,
        subtitle: [albumLabel, ph.location, ph.camera].filter(Boolean).join(' · '),
        date: ph.date,
        onSelect: () => {
          onClose();
          onNavigate('foto');
          onOpenLightbox(lbPhotos, idx);
        },
      };
    });

    return [...projectResults, ...writingResults, ...photoResults];
  }, [onClose, onNavigate, onOpenLightbox]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allItems.slice(0, 8);
    return allItems.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.date.toLowerCase().includes(q)
    );
  }, [allItems, query]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Ricerca nello spazio personale"
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#111113]/45 px-4 pt-[12vh] backdrop-blur-[2px]"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-[600px] overflow-hidden rounded-xl border border-[#E5E5E2] bg-[#FFFFFF] shadow-xl dark:border-[#27272A] dark:bg-[#18181B]">
        <div className="flex items-center gap-3 border-b border-[#E5E5E2] px-4 py-3.5 dark:border-[#27272A]">
          <Search className="h-4 w-4 shrink-0 text-[#66666B] dark:text-[#A1A1AA]" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cerca testi, frasi, foto o progetti..."
            className="w-full bg-transparent text-sm text-[#18181B] placeholder:text-[#8E8E93] focus:outline-none dark:text-[#F4F4F5] dark:placeholder:text-[#71717A]"
          />
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-[#66666B] transition-colors hover:bg-[#F2F2EE] hover:text-[#18181B] dark:text-[#A1A1AA] dark:hover:bg-[#27272A] dark:hover:text-[#F4F4F5]"
            aria-label="Chiudi ricerca"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[55vh] overflow-y-auto divide-y divide-[#E5E5E2] dark:divide-[#27272A]">
          {filtered.length === 0 ? (
            <div className="px-5 py-10 text-center text-sm text-[#66666B] dark:text-[#A1A1AA]">
              Nessun risultato per “{query}”.
            </div>
          ) : (
            filtered.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={item.onSelect}
                className="group flex w-full items-center justify-between gap-4 px-5 py-3.5 text-left transition-colors duration-150 hover:bg-[#F7F7F5] dark:hover:bg-[#222226]"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2 font-mono text-[11px] tabular-nums text-[#66666B] dark:text-[#A1A1AA]">
                    <span>{item.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.date}</span>
                  </div>
                  <p className="mt-0.5 truncate text-sm font-medium text-[#18181B] group-hover:text-[#2563EB] dark:text-[#F4F4F5] dark:group-hover:text-[#60A5FA]">
                    {item.title}
                  </p>
                </div>
                <ArrowRight
                  className="h-4 w-4 shrink-0 text-[#A1A1AA] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[#2563EB] dark:group-hover:text-[#60A5FA]"
                  aria-hidden="true"
                />
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
