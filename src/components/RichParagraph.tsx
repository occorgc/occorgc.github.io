import { useMemo } from 'react';
import { parseMathSegments, renderLatexSafe } from '../lib/mediaUtils';

interface RichParagraphProps {
  text: string;
  className?: string;
}

export function RichParagraph({ text, className = '' }: RichParagraphProps) {
  const segments = useMemo(() => parseMathSegments(text), [text]);

  if (segments.length === 1 && segments[0].kind === 'display-math') {
    const html = renderLatexSafe(segments[0].value, true);
    return (
      <div
        className="my-5 overflow-x-auto rounded-xl border border-[#E5E5E2] bg-[#FFFFFF] px-5 py-4 text-[#18181B] dark:border-[#27272A] dark:bg-[#18181B] dark:text-[#F4F4F5]"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  }

  return (
    <p className={className}>
      {segments.map((seg, idx) => {
        if (seg.kind === 'text') {
          return <span key={idx}>{seg.value}</span>;
        }
        const html = renderLatexSafe(seg.value, seg.kind === 'display-math');
        if (seg.kind === 'display-math') {
          return (
            <span
              key={idx}
              className="my-4 block overflow-x-auto rounded-lg border border-[#E5E5E2] bg-[#FFFFFF] px-4 py-3 dark:border-[#27272A] dark:bg-[#18181B]"
              dangerouslySetInnerHTML={{ __html: html }}
            />
          );
        }
        return (
          <span
            key={idx}
            className="mx-0.5 inline-block align-baseline"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        );
      })}
    </p>
  );
}
