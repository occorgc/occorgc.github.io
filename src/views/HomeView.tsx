import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PHOTOS } from '../content/photos';
import { PROJECTS } from '../content/projects';
import { SITE_PROFILE } from '../content/site';
import { WRITINGS } from '../content/writings';
import { buildHash } from '../lib/router';
import type { LightboxImage } from '../components/Lightbox';
import { SafeImage } from '../components/SafeImage';

interface HomeViewProps {
  onNavigate: (section: string, itemId?: string | null) => void;
  onOpenLightbox: (images: LightboxImage[], index: number) => void;
}

export function HomeView({ onNavigate, onOpenLightbox }: HomeViewProps) {
  const recentWritings = WRITINGS.slice(0, 4);
  const featuredPhotos = PHOTOS.filter((p) => p.featured).slice(0, 4);
  const recentProjects = PROJECTS.slice(0, 3);

  const lightboxSet: LightboxImage[] = featuredPhotos.map((ph) => ({
    src: ph.src,
    alt: ph.alt,
    caption: ph.caption,
    meta: [ph.location, ph.date, ph.camera].filter(Boolean) as string[],
  }));

  return (
    <div className="space-y-20">
      {/* Personal Opening & Mini-CV */}
      <section className="grid grid-cols-1 gap-10 pt-4 lg:grid-cols-12 lg:items-start">
        <div className="space-y-6 lg:col-span-7">
          <h1 className="max-w-[20ch] text-3xl font-semibold tracking-tight text-[#18181B] sm:text-4xl dark:text-[#F4F4F5]">
            {SITE_PROFILE.greeting}
          </h1>

          <p className="max-w-[58ch] text-base leading-relaxed text-[#3F3F46] dark:text-[#D4D4D8]">
            {SITE_PROFILE.tagline}
          </p>

          <div className="max-w-[60ch] space-y-3 text-[15px] leading-[1.7] text-[#52525B] dark:text-[#A1A1AA]">
            {SITE_PROFILE.bio.map((line, i) => (
              <p key={i}>{line}</p>
            ))}
          </div>

          {/* Direct clean links */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2">
            {SITE_PROFILE.links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="group inline-flex items-center gap-1.5 text-sm font-medium text-[#18181B] transition-colors duration-150 hover:text-[#2563EB] dark:text-[#F4F4F5] dark:hover:text-[#60A5FA]"
              >
                <span>{link.label}</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 text-[#71717A] transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#2563EB] dark:group-hover:text-[#60A5FA]"
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>
        </div>

        {/* Quiet Curriculum / Now card */}
        <aside className="rounded-xl border border-[#E5E5E2] bg-[#FFFFFF] p-6 lg:col-span-5 dark:border-[#27272A] dark:bg-[#18181B]">
          <h2 className="text-xs font-medium text-[#66666B] dark:text-[#A1A1AA]">
            In breve · Percorso e note attuali
          </h2>
          <div className="mt-5 divide-y divide-[#E5E5E2] dark:divide-[#27272A]">
            {SITE_PROFILE.now.map((item, idx) => (
              <div key={idx} className={idx === 0 ? 'pb-4' : 'pt-4'}>
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-sm font-semibold text-[#18181B] dark:text-[#F4F4F5]">
                    {item.title}
                  </h3>
                  <span className="shrink-0 font-mono text-xs tabular-nums text-[#66666B] dark:text-[#A1A1AA]">
                    {item.period}
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-[#66666B] dark:text-[#A1A1AA]">{item.context}</p>
                {item.detail && (
                  <p className="mt-2 text-sm leading-relaxed text-[#52525B] dark:text-[#D4D4D8]">
                    {item.detail}
                  </p>
                )}
              </div>
            ))}
          </div>
        </aside>
      </section>

      {/* Progetti Recenti */}
      <section className="space-y-5 border-t border-[#E5E5E2] pt-12 dark:border-[#27272A]">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="text-lg font-semibold tracking-tight text-[#18181B] dark:text-[#F4F4F5]">
            Progetti
          </h2>
          <a
            href={buildHash('progetti')}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('progetti');
            }}
            className="inline-flex items-center gap-1 text-sm text-[#66666B] transition-colors hover:text-[#2563EB] dark:text-[#A1A1AA] dark:hover:text-[#60A5FA]"
          >
            <span>Tutti i progetti</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="divide-y divide-[#E5E5E2] rounded-xl border border-[#E5E5E2] bg-[#FFFFFF] dark:divide-[#27272A] dark:border-[#27272A] dark:bg-[#18181B]">
          {recentProjects.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => onNavigate('progetti', project.id)}
              className="group flex w-full flex-col gap-2 px-5 py-4 text-left transition-colors duration-150 hover:bg-[#F7F7F5] sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-5 dark:hover:bg-[#222226]"
            >
              <div className="min-w-0 space-y-1">
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs tabular-nums text-[#66666B] dark:text-[#A1A1AA]">
                  <span>{project.year}</span>
                  {project.formats.map((fmt) => (
                    <span key={fmt} className="inline-flex items-center gap-2">
                      <span aria-hidden="true">·</span>
                      <span>{fmt}</span>
                    </span>
                  ))}
                </div>
                <h3 className="text-base font-medium text-[#18181B] group-hover:text-[#2563EB] dark:text-[#F4F4F5] dark:group-hover:text-[#60A5FA]">
                  {project.title}
                </h3>
                <p className="max-w-[66ch] text-sm text-[#52525B] dark:text-[#A1A1AA]">
                  {project.summary}
                </p>
              </div>
              <ArrowRight
                className="hidden h-4 w-4 shrink-0 text-[#A1A1AA] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[#2563EB] sm:block dark:group-hover:text-[#60A5FA]"
                aria-hidden="true"
              />
            </button>
          ))}
        </div>
      </section>

      {/* Striscia Foto (Pixieset preview) */}
      <section className="space-y-5 border-t border-[#E5E5E2] pt-12 dark:border-[#27272A]">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="text-lg font-semibold tracking-tight text-[#18181B] dark:text-[#F4F4F5]">
            Foto
          </h2>
          <a
            href={buildHash('foto')}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('foto');
            }}
            className="inline-flex items-center gap-1 text-sm text-[#66666B] transition-colors hover:text-[#2563EB] dark:text-[#A1A1AA] dark:hover:text-[#60A5FA]"
          >
            <span>Apri galleria</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {featuredPhotos.map((photo, idx) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => onOpenLightbox(lightboxSet, idx)}
              className="group relative overflow-hidden rounded-xl border border-[#E5E5E2] bg-[#FFFFFF] text-left dark:border-[#27272A] dark:bg-[#18181B]"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <SafeImage
                  src={photo.src}
                  alt={photo.alt}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <div className="px-3.5 py-2.5">
                <p className="truncate text-xs font-medium text-[#18181B] dark:text-[#F4F4F5]">
                  {photo.caption}
                </p>
                <p className="mt-0.5 font-mono text-[11px] tabular-nums text-[#66666B] dark:text-[#A1A1AA]">
                  {[photo.location, photo.date].filter(Boolean).join(' · ')}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Testi e frasi recenti */}
      <section className="space-y-5 border-t border-[#E5E5E2] pt-12 dark:border-[#27272A]">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="text-lg font-semibold tracking-tight text-[#18181B] dark:text-[#F4F4F5]">
            Testi e frasi
          </h2>
          <a
            href={buildHash('testi')}
            onClick={(e) => {
              e.preventDefault();
              onNavigate('testi');
            }}
            className="inline-flex items-center gap-1 text-sm text-[#66666B] transition-colors hover:text-[#2563EB] dark:text-[#A1A1AA] dark:hover:text-[#60A5FA]"
          >
            <span>Leggi tutto</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {recentWritings.map((entry) =>
            entry.kind === 'testo' ? (
              <button
                key={entry.id}
                type="button"
                onClick={() => onNavigate('testi', entry.id)}
                className="group flex flex-col justify-between rounded-xl border border-[#E5E5E2] bg-[#FFFFFF] p-5 text-left transition-colors duration-150 hover:border-[#D4D4CE] dark:border-[#27272A] dark:bg-[#18181B] dark:hover:border-[#3F3F46]"
              >
                <div>
                  <div className="flex items-center gap-2 font-mono text-xs tabular-nums text-[#66666B] dark:text-[#A1A1AA]">
                    <span>Testo</span>
                    <span aria-hidden="true">·</span>
                    <span>{entry.date}</span>
                    {entry.readTime && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>{entry.readTime}</span>
                      </>
                    )}
                  </div>
                  <h3 className="mt-2 text-base font-medium text-[#18181B] group-hover:text-[#2563EB] dark:text-[#F4F4F5] dark:group-hover:text-[#60A5FA]">
                    {entry.title}
                  </h3>
                  {entry.excerpt && (
                    <p className="mt-1.5 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                      {entry.excerpt}
                    </p>
                  )}
                </div>
              </button>
            ) : (
              <div
                key={entry.id}
                className="flex flex-col justify-between rounded-xl border border-[#E5E5E2] bg-[#FFFFFF] p-5 dark:border-[#27272A] dark:bg-[#18181B]"
              >
                <div>
                  <div className="flex items-center gap-2 font-mono text-xs tabular-nums text-[#66666B] dark:text-[#A1A1AA]">
                    <span>Frase</span>
                    <span aria-hidden="true">·</span>
                    <span>{entry.date}</span>
                  </div>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-[#18181B] dark:text-[#F4F4F5]">
                    “{entry.content[0]}”
                  </p>
                </div>
                {entry.source && (
                  <p className="mt-3 text-xs text-[#66666B] dark:text-[#A1A1AA]">
                    — {entry.source}
                  </p>
                )}
              </div>
            )
          )}
        </div>
      </section>
    </div>
  );
}
