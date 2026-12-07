import { useMemo, useState } from 'react';
import { ArrowLeft, Check, Copy } from 'lucide-react';
import type { SectionConfig, WritingKind } from '../content/types';
import { WRITINGS } from '../content/writings';
import { RichParagraph } from '../components/RichParagraph';

interface WritingViewProps {
  section: SectionConfig;
  itemId: string | null;
  onNavigate: (section: string, itemId?: string | null) => void;
}

export function WritingView({ section, itemId, onNavigate }: WritingViewProps) {
  const [filter, setFilter] = useState<'tutto' | WritingKind>('tutto');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const sectionEntries = useMemo(
    () => WRITINGS.filter((w) => (w.section || 'testi') === section.slug),
    [section.slug]
  );

  const activeArticle = useMemo(
    () => (itemId ? sectionEntries.find((w) => w.id === itemId && w.kind === 'testo') : null),
    [itemId, sectionEntries]
  );

  const visibleEntries = useMemo(() => {
    if (filter === 'tutto') return sectionEntries;
    return sectionEntries.filter((e) => e.kind === filter);
  }, [filter, sectionEntries]);

  const handleCopyQuote = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  if (activeArticle) {
    const articlesOnly = sectionEntries.filter((w) => w.kind === 'testo');
    const currentIdx = articlesOnly.findIndex((a) => a.id === activeArticle.id);
    const prevArticle = currentIdx > 0 ? articlesOnly[currentIdx - 1] : null;
    const nextArticle =
      currentIdx >= 0 && currentIdx < articlesOnly.length - 1
        ? articlesOnly[currentIdx + 1]
        : null;

    return (
      <article className="mx-auto max-w-[700px] space-y-8 pt-2">
        <button
          type="button"
          onClick={() => onNavigate(section.slug)}
          className="inline-flex items-center gap-1.5 text-sm text-[#66666B] transition-colors hover:text-[#18181B] dark:text-[#A1A1AA] dark:hover:text-[#F4F4F5]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Torna a {section.label}</span>
        </button>

        <header className="space-y-3 border-b border-[#E5E5E2] pb-6 dark:border-[#27272A]">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs tabular-nums text-[#66666B] dark:text-[#A1A1AA]">
            <span>{activeArticle.date}</span>
            {activeArticle.readTime && (
              <>
                <span aria-hidden="true">·</span>
                <span>{activeArticle.readTime}</span>
              </>
            )}
          </div>
          <h1 className="text-2xl font-semibold tracking-tight text-[#18181B] sm:text-3xl dark:text-[#F4F4F5]">
            {activeArticle.title}
          </h1>
          {activeArticle.excerpt && (
            <p className="text-base leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
              {activeArticle.excerpt}
            </p>
          )}
        </header>

        <div className="space-y-5">
          {activeArticle.content.map((paragraph, idx) => (
            <RichParagraph
              key={idx}
              text={paragraph}
              className="text-[16px] leading-[1.75] text-[#27272A] dark:text-[#E4E4E7]"
            />
          ))}
        </div>

        {(prevArticle || nextArticle) && (
          <nav
            aria-label="Altri testi"
            className="grid grid-cols-1 gap-4 border-t border-[#E5E5E2] pt-8 sm:grid-cols-2 dark:border-[#27272A]"
          >
            {prevArticle ? (
              <button
                type="button"
                onClick={() => onNavigate(section.slug, prevArticle.id)}
                className="rounded-xl border border-[#E5E5E2] bg-[#FFFFFF] p-4 text-left transition-colors hover:border-[#D4D4CE] dark:border-[#27272A] dark:bg-[#18181B] dark:hover:border-[#3F3F46]"
              >
                <span className="font-mono text-xs text-[#66666B] dark:text-[#A1A1AA]">
                  Precedente
                </span>
                <p className="mt-1 text-sm font-medium text-[#18181B] dark:text-[#F4F4F5]">
                  {prevArticle.title}
                </p>
              </button>
            ) : (
              <div />
            )}
            {nextArticle && (
              <button
                type="button"
                onClick={() => onNavigate(section.slug, nextArticle.id)}
                className="rounded-xl border border-[#E5E5E2] bg-[#FFFFFF] p-4 text-left transition-colors hover:border-[#D4D4CE] sm:text-right dark:border-[#27272A] dark:bg-[#18181B] dark:hover:border-[#3F3F46]"
              >
                <span className="font-mono text-xs text-[#66666B] dark:text-[#A1A1AA]">
                  Successivo
                </span>
                <p className="mt-1 text-sm font-medium text-[#18181B] dark:text-[#F4F4F5]">
                  {nextArticle.title}
                </p>
              </button>
            )}
          </nav>
        )}
      </article>
    );
  }

  return (
    <div className="space-y-10 pt-2">
      <header className="flex flex-col gap-6 border-b border-[#E5E5E2] pb-8 sm:flex-row sm:items-end sm:justify-between dark:border-[#27272A]">
        <div className="space-y-2">
          <h1 className="text-3xl font-semibold tracking-tight text-[#18181B] dark:text-[#F4F4F5]">
            {section.title}
          </h1>
          <p className="max-w-[58ch] text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
            {section.description}
          </p>
        </div>

        {/* Interactive filter control */}
        <div
          role="tablist"
          aria-label="Filtra per tipo"
          className="inline-flex w-fit items-center gap-1 rounded-lg border border-[#E5E5E2] bg-[#EFEFEC] p-1 dark:border-[#27272A] dark:bg-[#18181B]"
        >
          {(
            [
              { id: 'tutto', label: 'Tutto' },
              { id: 'testo', label: 'Testi' },
              { id: 'frase', label: 'Frasi' },
            ] as const
          ).map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setFilter(tab.id)}
                className={`h-8 whitespace-nowrap rounded-md px-3 text-xs font-medium transition-colors duration-150 ${
                  active
                    ? 'bg-[#FFFFFF] text-[#18181B] shadow-xs dark:bg-[#27272A] dark:text-[#F4F4F5]'
                    : 'text-[#66666B] hover:text-[#18181B] dark:text-[#A1A1AA] dark:hover:text-[#F4F4F5]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </header>

      {visibleEntries.length === 0 ? (
        <p className="py-12 text-sm text-[#66666B] dark:text-[#A1A1AA]">
          Nessun elemento in questa categoria per ora.
        </p>
      ) : (
        <div className="space-y-4">
          {visibleEntries.map((entry) =>
            entry.kind === 'testo' ? (
              <button
                key={entry.id}
                type="button"
                onClick={() => onNavigate(section.slug, entry.id)}
                className="group block w-full rounded-xl border border-[#E5E5E2] bg-[#FFFFFF] p-5 text-left transition-colors duration-150 hover:border-[#D4D4CE] sm:p-6 dark:border-[#27272A] dark:bg-[#18181B] dark:hover:border-[#3F3F46]"
              >
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs tabular-nums text-[#66666B] dark:text-[#A1A1AA]">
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
                <h2 className="mt-2 text-lg font-medium text-[#18181B] group-hover:text-[#2563EB] dark:text-[#F4F4F5] dark:group-hover:text-[#60A5FA]">
                  {entry.title}
                </h2>
                {entry.excerpt && (
                  <p className="mt-1.5 max-w-[66ch] text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                    {entry.excerpt}
                  </p>
                )}
              </button>
            ) : (
              <div
                key={entry.id}
                className="flex flex-col justify-between gap-4 rounded-xl border border-[#E5E5E2] bg-[#FFFFFF] p-5 sm:flex-row sm:items-start sm:p-6 dark:border-[#27272A] dark:bg-[#18181B]"
              >
                <div className="max-w-[64ch] space-y-2">
                  <div className="flex items-center gap-2 font-mono text-xs tabular-nums text-[#66666B] dark:text-[#A1A1AA]">
                    <span>Frase</span>
                    <span aria-hidden="true">·</span>
                    <span>{entry.date}</span>
                    {entry.source && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>{entry.source}</span>
                      </>
                    )}
                  </div>
                  <p className="text-base leading-relaxed text-[#18181B] dark:text-[#F4F4F5]">
                    “{entry.content[0]}”
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleCopyQuote(entry.id, entry.content[0])}
                  className="inline-flex h-9 w-fit shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#E5E5E2] px-3 text-xs font-medium text-[#52525B] transition-colors hover:bg-[#F7F7F5] hover:text-[#18181B] dark:border-[#27272A] dark:text-[#A1A1AA] dark:hover:bg-[#222226] dark:hover:text-[#F4F4F5]"
                >
                  {copiedId === entry.id ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#2563EB] dark:text-[#60A5FA]" />
                      <span>Copiata</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copia</span>
                    </>
                  )}
                </button>
              </div>
            )
          )}
        </div>
      )}
    </div>
  );
}
