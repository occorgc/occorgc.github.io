import { useMemo } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { PROJECTS } from '../content/projects';
import type { SectionConfig } from '../content/types';
import { BlockRenderer } from '../components/BlockRenderer';
import type { LightboxImage } from '../components/Lightbox';
import { SafeImage } from '../components/SafeImage';

interface ProjectsViewProps {
  section: SectionConfig;
  itemId: string | null;
  onNavigate: (section: string, itemId?: string | null) => void;
  onOpenLightbox: (images: LightboxImage[], index: number) => void;
}

export function ProjectsView({
  section,
  itemId,
  onNavigate,
  onOpenLightbox,
}: ProjectsViewProps) {
  const sectionProjects = useMemo(
    () => PROJECTS.filter((p) => (p.section || 'progetti') === section.slug),
    [section.slug]
  );

  const activeProject = useMemo(
    () => (itemId ? sectionProjects.find((p) => p.id === itemId) : null),
    [itemId, sectionProjects]
  );

  if (activeProject) {
    return (
      <article className="mx-auto max-w-[820px] space-y-10 pt-2">
        <button
          type="button"
          onClick={() => onNavigate(section.slug)}
          className="inline-flex items-center gap-1.5 text-sm text-[#66666B] transition-colors hover:text-[#18181B] dark:text-[#A1A1AA] dark:hover:text-[#F4F4F5]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Torna a {section.label}</span>
        </button>

        <header className="space-y-3 border-b border-[#E5E5E2] pb-8 dark:border-[#27272A]">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs tabular-nums text-[#66666B] dark:text-[#A1A1AA]">
            <span>{activeProject.year}</span>
            {activeProject.status && (
              <>
                <span aria-hidden="true">·</span>
                <span>{activeProject.status}</span>
              </>
            )}
            {activeProject.formats.map((fmt) => (
              <span key={fmt} className="inline-flex items-center gap-2">
                <span aria-hidden="true">·</span>
                <span>{fmt}</span>
              </span>
            ))}
          </div>

          <h1 className="text-2xl font-semibold tracking-tight text-[#18181B] sm:text-3xl dark:text-[#F4F4F5]">
            {activeProject.title}
          </h1>

          <p className="max-w-[64ch] text-base leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
            {activeProject.summary}
          </p>
        </header>

        <BlockRenderer blocks={activeProject.blocks} onOpenLightbox={onOpenLightbox} />
      </article>
    );
  }

  return (
    <div className="space-y-10 pt-2">
      <header className="space-y-2 border-b border-[#E5E5E2] pb-8 dark:border-[#27272A]">
        <h1 className="text-3xl font-semibold tracking-tight text-[#18181B] dark:text-[#F4F4F5]">
          {section.title}
        </h1>
        <p className="max-w-[62ch] text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
          {section.description}
        </p>
      </header>

      {sectionProjects.length === 0 ? (
        <p className="py-12 text-sm text-[#66666B] dark:text-[#A1A1AA]">
          Nessun progetto pubblicato in questa sezione.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {sectionProjects.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => onNavigate(section.slug, project.id)}
              className="group flex flex-col overflow-hidden rounded-xl border border-[#E5E5E2] bg-[#FFFFFF] text-left transition-colors duration-150 hover:border-[#D4D4CE] dark:border-[#27272A] dark:bg-[#18181B] dark:hover:border-[#3F3F46]"
            >
              {project.cover && (
                <div className="aspect-[16/9] w-full overflow-hidden border-b border-[#E5E5E2] bg-[#ECECE8] dark:border-[#27272A] dark:bg-[#111113]">
                  <SafeImage
                    src={project.cover}
                    alt={project.coverAlt || project.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>
              )}

              <div className="flex flex-1 flex-col justify-between gap-4 p-5 sm:p-6">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs tabular-nums text-[#66666B] dark:text-[#A1A1AA]">
                    <span>{project.year}</span>
                    {project.formats.map((fmt) => (
                      <span key={fmt} className="inline-flex items-center gap-2">
                        <span aria-hidden="true">·</span>
                        <span>{fmt}</span>
                      </span>
                    ))}
                  </div>
                  <h2 className="text-lg font-medium text-[#18181B] group-hover:text-[#2563EB] dark:text-[#F4F4F5] dark:group-hover:text-[#60A5FA]">
                    {project.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                    {project.summary}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-1 text-xs font-medium text-[#18181B] group-hover:text-[#2563EB] dark:text-[#F4F4F5] dark:group-hover:text-[#60A5FA]">
                  <span>Apri scheda</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
