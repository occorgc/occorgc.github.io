import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  FileText,
  Play,
} from 'lucide-react';
import type { ContentBlock } from '../content/types';
import { renderLatexSafe, resolveVideoUrl } from '../lib/mediaUtils';
import type { LightboxImage } from './Lightbox';
import { RichParagraph } from './RichParagraph';
import { SafeImage } from './SafeImage';

interface BlockRendererProps {
  blocks: ContentBlock[];
  onOpenLightbox: (images: LightboxImage[], index: number) => void;
}

function LatexBlock({
  label,
  expression,
  caption,
}: {
  label?: string;
  expression: string;
  caption?: string;
}) {
  const [copied, setCopied] = useState(false);
  const html = renderLatexSafe(expression, true);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(expression);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <figure className="rounded-xl border border-[#E5E5E2] bg-[#FFFFFF] p-5 sm:p-6 dark:border-[#27272A] dark:bg-[#18181B]">
      <div className="mb-4 flex items-center justify-between gap-4">
        <span className="font-mono text-xs text-[#66666B] dark:text-[#A1A1AA]">
          {label || 'Formula LaTeX'}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex h-8 items-center gap-1.5 whitespace-nowrap rounded-md border border-[#E5E5E2] px-2.5 text-xs font-medium text-[#52525B] transition-colors duration-150 hover:bg-[#F2F2EE] hover:text-[#18181B] dark:border-[#27272A] dark:text-[#A1A1AA] dark:hover:bg-[#222226] dark:hover:text-[#F4F4F5]"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-[#2563EB] dark:text-[#60A5FA]" />
              <span>Copiato</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              <span>Copia TeX</span>
            </>
          )}
        </button>
      </div>
      <div
        className="overflow-x-auto py-2 text-center text-[#18181B] dark:text-[#F4F4F5]"
        dangerouslySetInnerHTML={{ __html: html }}
      />
      {caption && (
        <figcaption className="mt-4 border-t border-[#E5E5E2] pt-3 text-xs leading-relaxed text-[#66666B] dark:border-[#27272A] dark:text-[#A1A1AA]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

function PdfBlock({
  title,
  url,
  size,
  description,
}: {
  title: string;
  url: string;
  size?: string;
  description?: string;
}) {
  const [previewOpen, setPreviewOpen] = useState(false);

  return (
    <div className="overflow-hidden rounded-xl border border-[#E5E5E2] bg-[#FFFFFF] dark:border-[#27272A] dark:bg-[#18181B]">
      <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="flex items-start gap-3.5">
          <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E5E5E2] bg-[#F7F7F5] text-[#52525B] dark:border-[#27272A] dark:bg-[#111113] dark:text-[#A1A1AA]">
            <FileText className="h-4 w-4" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <h4 className="text-sm font-semibold text-[#18181B] dark:text-[#F4F4F5]">{title}</h4>
            {size && (
              <p className="mt-0.5 font-mono text-xs text-[#66666B] dark:text-[#A1A1AA]">{size}</p>
            )}
            {description && (
              <p className="mt-1.5 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                {description}
              </p>
            )}
          </div>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setPreviewOpen((prev) => !prev)}
            className="inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-lg border border-[#E5E5E2] bg-[#F7F7F5] px-3.5 text-xs font-medium text-[#18181B] transition-colors duration-150 hover:bg-[#ECECE8] dark:border-[#27272A] dark:bg-[#111113] dark:text-[#F4F4F5] dark:hover:bg-[#222226]"
          >
            {previewOpen ? (
              <>
                <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Nascondi</span>
              </>
            ) : (
              <>
                <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Anteprima</span>
              </>
            )}
          </button>

          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-lg border border-[#E5E5E2] bg-[#FFFFFF] px-3.5 text-xs font-medium text-[#18181B] transition-colors duration-150 hover:bg-[#F2F2EE] dark:border-[#27272A] dark:bg-[#18181B] dark:text-[#F4F4F5] dark:hover:bg-[#222226]"
          >
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Apri</span>
          </a>

          <a
            href={url}
            download
            className="inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-lg bg-[#18181B] px-3.5 text-xs font-medium text-[#FFFFFF] transition-colors duration-150 hover:bg-[#2563EB] dark:bg-[#F4F4F5] dark:text-[#111113] dark:hover:bg-[#60A5FA]"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Scarica</span>
          </a>
        </div>
      </div>

      {previewOpen && (
        <div className="border-t border-[#E5E5E2] bg-[#F7F7F5] p-3 dark:border-[#27272A] dark:bg-[#111113]">
          <iframe
            src={url}
            title={title}
            className="h-[520px] w-full rounded-lg border border-[#E5E5E2] bg-white dark:border-[#27272A]"
          />
        </div>
      )}
    </div>
  );
}

function VideoBlock({
  title,
  url,
  poster,
  caption,
  duration,
}: {
  title: string;
  url: string;
  poster?: string;
  caption?: string;
  duration?: string;
}) {
  const [playing, setPlaying] = useState(false);
  const resolved = resolveVideoUrl(url);

  return (
    <figure className="overflow-hidden rounded-xl border border-[#E5E5E2] bg-[#FFFFFF] dark:border-[#27272A] dark:bg-[#18181B]">
      <div className="relative aspect-video w-full bg-[#18181B]">
        {playing ? (
          resolved.provider === 'direct' ? (
            <video
              src={resolved.embedUrl}
              controls
              autoPlay
              className="h-full w-full object-contain"
            />
          ) : (
            <iframe
              src={resolved.embedUrl}
              title={title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="h-full w-full border-0"
            />
          )
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="group relative flex h-full w-full items-center justify-center text-left"
            aria-label={`Riproduci video: ${title}`}
          >
            {poster ? (
              <SafeImage
                src={poster}
                alt={title}
                className="h-full w-full object-cover opacity-85 transition-transform duration-300 group-hover:scale-[1.015]"
              />
            ) : (
              <div className="h-full w-full bg-[#1F1F23]" />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent" />
            <span className="absolute flex h-14 w-14 items-center justify-center rounded-full border border-white/25 bg-[#111113]/80 text-white backdrop-blur-sm transition-transform duration-200 group-hover:scale-105">
              <Play className="ml-0.5 h-5 w-5 fill-current" aria-hidden="true" />
            </span>
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-white">
              <div>
                <p className="text-sm font-medium">{title}</p>
                {duration && (
                  <p className="mt-0.5 font-mono text-xs text-white/75">{duration}</p>
                )}
              </div>
              <span className="shrink-0 font-mono text-xs text-white/80">Carica player</span>
            </div>
          </button>
        )}
      </div>
      {caption && (
        <figcaption className="border-t border-[#E5E5E2] px-5 py-3.5 text-xs leading-relaxed text-[#66666B] dark:border-[#27272A] dark:text-[#A1A1AA]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

export function BlockRenderer({ blocks, onOpenLightbox }: BlockRendererProps) {
  return (
    <div className="space-y-8">
      {blocks.map((block, index) => {
        switch (block.type) {
          case 'text':
            return (
              <section key={index} className="max-w-[68ch] space-y-4">
                {block.heading && (
                  <h3 className="text-lg font-semibold tracking-tight text-[#18181B] dark:text-[#F4F4F5]">
                    {block.heading}
                  </h3>
                )}
                {block.paragraphs.map((p, pIdx) => (
                  <RichParagraph
                    key={pIdx}
                    text={p}
                    className="text-[15.5px] leading-[1.7] text-[#3F3F46] dark:text-[#D4D4D8]"
                  />
                ))}
              </section>
            );

          case 'latex':
            return (
              <LatexBlock
                key={index}
                label={block.label}
                expression={block.expression}
                caption={block.caption}
              />
            );

          case 'pdf':
            return (
              <PdfBlock
                key={index}
                title={block.title}
                url={block.url}
                size={block.size}
                description={block.description}
              />
            );

          case 'image':
            return (
              <figure key={index} className="space-y-2.5">
                <button
                  type="button"
                  onClick={() =>
                    onOpenLightbox(
                      [{ src: block.src, alt: block.alt, caption: block.caption }],
                      0
                    )
                  }
                  className="group block w-full overflow-hidden rounded-xl border border-[#E5E5E2] bg-[#FFFFFF] text-left dark:border-[#27272A] dark:bg-[#18181B]"
                >
                  <SafeImage
                    src={block.src}
                    alt={block.alt}
                    className="max-h-[540px] w-full object-cover transition-transform duration-300 group-hover:scale-[1.01]"
                  />
                </button>
                {block.caption && (
                  <figcaption className="text-xs text-[#66666B] dark:text-[#A1A1AA]">
                    {block.caption}
                  </figcaption>
                )}
              </figure>
            );

          case 'gallery': {
            const lbImages: LightboxImage[] = block.images.map((img) => ({
              src: img.src,
              alt: img.alt,
              caption: img.caption,
            }));
            return (
              <figure key={index} className="space-y-3">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {block.images.map((img, imgIdx) => (
                    <button
                      key={imgIdx}
                      type="button"
                      onClick={() => onOpenLightbox(lbImages, imgIdx)}
                      className="group overflow-hidden rounded-xl border border-[#E5E5E2] bg-[#FFFFFF] text-left dark:border-[#27272A] dark:bg-[#18181B]"
                    >
                      <div className="aspect-[4/3] overflow-hidden">
                        <SafeImage
                          src={img.src}
                          alt={img.alt}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                      </div>
                      {img.caption && (
                        <div className="border-t border-[#E5E5E2] px-4 py-2.5 text-xs text-[#66666B] dark:border-[#27272A] dark:text-[#A1A1AA]">
                          {img.caption}
                        </div>
                      )}
                    </button>
                  ))}
                </div>
                {block.caption && (
                  <figcaption className="text-xs text-[#66666B] dark:text-[#A1A1AA]">
                    {block.caption}
                  </figcaption>
                )}
              </figure>
            );
          }

          case 'video':
            return (
              <VideoBlock
                key={index}
                title={block.title}
                url={block.url}
                poster={block.poster}
                caption={block.caption}
                duration={block.duration}
              />
            );

          case 'links':
            return (
              <section key={index} className="space-y-3">
                {block.heading && (
                  <h3 className="text-sm font-semibold text-[#18181B] dark:text-[#F4F4F5]">
                    {block.heading}
                  </h3>
                )}
                <div className="divide-y divide-[#E5E5E2] rounded-xl border border-[#E5E5E2] bg-[#FFFFFF] dark:divide-[#27272A] dark:border-[#27272A] dark:bg-[#18181B]">
                  {block.items.map((item, iIdx) => (
                    <a
                      key={iIdx}
                      href={item.href}
                      target={item.href.startsWith('http') ? '_blank' : undefined}
                      rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="group flex items-center justify-between gap-4 px-5 py-3.5 transition-colors duration-150 hover:bg-[#F7F7F5] dark:hover:bg-[#222226]"
                    >
                      <div className="min-w-0">
                        <span className="text-sm font-medium text-[#18181B] group-hover:text-[#2563EB] dark:text-[#F4F4F5] dark:group-hover:text-[#60A5FA]">
                          {item.label}
                        </span>
                        {item.detail && (
                          <span className="ml-2.5 text-xs text-[#66666B] dark:text-[#A1A1AA]">
                            {item.detail}
                          </span>
                        )}
                      </div>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-[#66666B] transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#2563EB] dark:text-[#A1A1AA] dark:group-hover:text-[#60A5FA]"
                        aria-hidden="true"
                      />
                    </a>
                  ))}
                </div>
              </section>
            );

          default:
            return null;
        }
      })}
    </div>
  );
}
