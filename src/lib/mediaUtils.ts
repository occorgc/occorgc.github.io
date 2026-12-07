import katex from 'katex';

export interface TextSegment {
  kind: 'text' | 'inline-math' | 'display-math';
  value: string;
}

/**
 * Splits a paragraph into plain text and LaTeX segments:
 * - $$...$$ for display math
 * - $...$ for inline math
 */
export function parseMathSegments(input: string): TextSegment[] {
  const trimmed = input.trim();
  if (trimmed.startsWith('$$') && trimmed.endsWith('$$') && trimmed.length > 4) {
    return [{ kind: 'display-math', value: trimmed.slice(2, -2).trim() }];
  }

  const segments: TextSegment[] = [];
  const regex = /\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(input)) !== null) {
    if (match.index > lastIndex) {
      segments.push({ kind: 'text', value: input.slice(lastIndex, match.index) });
    }
    if (match[1] !== undefined) {
      segments.push({ kind: 'display-math', value: match[1].trim() });
    } else if (match[2] !== undefined) {
      segments.push({ kind: 'inline-math', value: match[2].trim() });
    }
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < input.length) {
    segments.push({ kind: 'text', value: input.slice(lastIndex) });
  }

  return segments;
}

export function renderLatexSafe(expression: string, displayMode: boolean): string {
  try {
    return katex.renderToString(expression, {
      displayMode,
      throwOnError: false,
      strict: false,
      trust: false,
    });
  } catch {
    return expression;
  }
}

export interface VideoEmbedInfo {
  provider: 'youtube' | 'vimeo' | 'direct';
  embedUrl: string;
}

export function resolveVideoUrl(rawUrl: string): VideoEmbedInfo {
  const url = rawUrl.trim();

  // YouTube standard or shortened URLs
  const ytMatch = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/
  );
  if (ytMatch) {
    return {
      provider: 'youtube',
      embedUrl: `https://www.youtube-nocookie.com/embed/${ytMatch[1]}?autoplay=1&rel=0`,
    };
  }

  // Vimeo URLs
  const vimeoMatch = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vimeoMatch) {
    return {
      provider: 'vimeo',
      embedUrl: `https://player.vimeo.com/video/${vimeoMatch[1]}?autoplay=1`,
    };
  }

  return { provider: 'direct', embedUrl: url };
}
