export type SectionTemplate = 'writing' | 'gallery' | 'projects' | 'blocks';

export interface SocialLink {
  label: string;
  href: string;
  note?: string;
}

export interface TimelineEntry {
  period: string;
  title: string;
  context: string;
  detail?: string;
}

export interface SiteProfile {
  handle: string;
  greeting: string;
  tagline: string;
  bio: string[];
  location: string;
  links: SocialLink[];
  now: TimelineEntry[];
}

export interface SectionConfig {
  /** URL slug, e.g. "testi", "foto", "progetti", or any new section like "note" */
  slug: string;
  /** Single-word or concise label shown in the top navigation */
  label: string;
  /** Heading displayed at the top of the section page */
  title: string;
  /** Short plain-language subtitle for the section */
  description: string;
  /** Built-in layout template used to render this section */
  template: SectionTemplate;
  /** Set false to hide a section from the top nav while keeping it editable */
  showInNav?: boolean;
  /** Optional custom blocks when template === 'blocks' */
  blocks?: ContentBlock[];
}

export type WritingKind = 'testo' | 'frase';

export interface WritingEntry {
  id: string;
  kind: WritingKind;
  section?: string;
  date: string;
  title?: string;
  /** Brief preview for lists (optional for short quotes) */
  excerpt?: string;
  /** Full text paragraphs; supports inline $LaTeX$ and $$display LaTeX$$ */
  content: string[];
  /** Optional attribution for quotes or reading notes */
  source?: string;
  /** Optional read time label, e.g. "2 min" */
  readTime?: string;
  featured?: boolean;
}

export interface PhotoAlbum {
  id: string;
  label: string;
  description?: string;
}

export interface PhotoItem {
  id: string;
  album: string;
  src: string;
  alt: string;
  caption: string;
  date: string;
  location?: string;
  camera?: string;
  aspect: '4/3' | '3/4' | '16/9';
  featured?: boolean;
}

export type ContentBlock =
  | {
      type: 'text';
      heading?: string;
      paragraphs: string[];
    }
  | {
      type: 'latex';
      label?: string;
      expression: string;
      caption?: string;
    }
  | {
      type: 'pdf';
      title: string;
      url: string;
      size?: string;
      description?: string;
    }
  | {
      type: 'image';
      src: string;
      alt: string;
      caption?: string;
    }
  | {
      type: 'gallery';
      caption?: string;
      images: { src: string; alt: string; caption?: string }[];
    }
  | {
      type: 'video';
      title: string;
      /** Accepts YouTube URL, Vimeo URL, or direct .mp4/.webm file path */
      url: string;
      poster?: string;
      caption?: string;
      duration?: string;
    }
  | {
      type: 'links';
      heading?: string;
      items: { label: string; href: string; detail?: string }[];
    };

export interface ProjectItem {
  id: string;
  section?: string;
  year: string;
  title: string;
  summary: string;
  /** Simple plain-text metadata labels (e.g. ["LaTeX", "PDF", "Ricerca"]) */
  formats: string[];
  status?: string;
  cover?: string;
  coverAlt?: string;
  featured?: boolean;
  blocks: ContentBlock[];
}
