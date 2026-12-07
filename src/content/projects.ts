import { MEDIA } from './media';
import type { ProjectItem } from './types';

/**
 * PROGETTI COMPONIBILI A BLOCCHI
 * Ogni progetto può contenere in qualsiasi ordine:
 * - 'text'    → paragrafi (con supporto $LaTeX$ in linea)
 * - 'latex'   → formula LaTeX centrata con etichetta e didascalia
 * - 'pdf'     → scheda PDF con anteprima integrata e pulsante download
 * - 'image'   → immagine singola con didascalia (apribile in lightbox)
 * - 'gallery' → mini griglia di immagini
 * - 'video'   → anteprima video che carica YouTube, Vimeo o MP4 al clic
 * - 'links'   → elenco link esterni pulito
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: 'modello-segnali-latex-pdf',
    year: '2026',
    title: 'Note su modelli discreti e trasformate',
    summary:
      'Esempio di pagina progetto tecnica con testo, equazioni LaTeX renderizzate nativamente e documento PDF allegato.',
    formats: ['LaTeX', 'PDF', 'Appunti'],
    status: 'In aggiornamento',
    cover: MEDIA.deskObjects,
    coverAlt: 'Strumenti di lavoro minimalisti su scrivania chiara',
    featured: true,
    blocks: [
      {
        type: 'text',
        heading: 'Contesto',
        paragraphs: [
          'Questa pagina mostra come strutturare un progetto tecnico o universitario senza dover convertire tutto in immagini: testo normale, formule matematiche nitide e PDF scaricabile convivono nella stessa vista.',
          'Nel testo puoi scrivere direttamente espressioni in linea come $x[n]$ oppure $\\omega_k = \\frac{2\\pi k}{N}$, mentre le equazioni principali possono avere un blocco dedicato.',
        ],
      },
      {
        type: 'latex',
        label: 'Trasformata discreta di Fourier (DFT)',
        expression: 'X[k] = \\sum_{n=0}^{N-1} x[n]\\, e^{-i\\frac{2\\pi}{N}kn}, \\quad k = 0, 1, \\dots, N-1',
        caption: 'Renderizzata lato client con KaTeX: velocissima e leggibile anche su mobile.',
      },
      {
        type: 'pdf',
        title: 'Nota tecnica di esempio (PDF)',
        url: './docs/esempio-nota-tecnica.pdf',
        size: 'PDF locale · ~1 KB',
        description:
          'Puoi salvare qualsiasi PDF nella cartella public/docs/ oppure collegare un URL esterno. Il lettore si apre solo quando richiesto.',
      },
      {
        type: 'links',
        heading: 'Risorse collegate',
        items: [
          {
            label: 'Sorgente su GitHub',
            href: 'https://github.com/',
            detail: 'Repository del progetto',
          },
          {
            label: 'Profilo X',
            href: 'https://x.com/roccociccone_/',
            detail: 'Aggiornamenti rapidi',
          },
        ],
      },
    ],
  },
  {
    id: 'quaderno-visivo-spazi',
    year: '2026',
    title: 'Quaderno visivo: luce, materiali e video',
    summary:
      'Progetto multimediale che combina immagini in serie, note brevi e un blocco video caricato solo su richiesta.',
    formats: ['Immagini', 'Video', 'Design'],
    status: 'Archivio aperto',
    cover: MEDIA.studioMotion,
    coverAlt: 'Spazio di lavoro luminoso con vetrata industriale',
    featured: true,
    blocks: [
      {
        type: 'text',
        heading: 'Idea di base',
        paragraphs: [
          'Un progetto non deve per forza essere un documento lungo: spesso bastano due paragrafi chiari, una sequenza fotografica e un breve video dimostrativo.',
          'I blocchi multimediali restano leggeri: le foto si aprono a schermo intero al clic e il player video viene montato solo quando premi play.',
        ],
      },
      {
        type: 'gallery',
        caption: 'Sequenza di studio — clicca un’immagine per ingrandirla',
        images: [
          {
            src: MEDIA.concreteLight,
            alt: 'Ombre diagonali su cemento chiaro',
            caption: 'Studio 01 · Luce radente',
          },
          {
            src: MEDIA.urbanGeometry,
            alt: 'Facciata in alluminio spazzolato',
            caption: 'Studio 02 · Alluminio e pietra',
          },
        ],
      },
      {
        type: 'video',
        title: 'Esempio blocco video (YouTube / Vimeo / MP4)',
        url: 'https://www.youtube.com/watch?v=aqz-KE-bpKQ',
        poster: MEDIA.studioMotion,
        duration: 'Embed on-demand',
        caption:
          'Sostituisci il link con un tuo video YouTube, Vimeo oppure un file .mp4 locale: finché non clicchi, la pagina non carica iframe pesanti.',
      },
    ],
  },
  {
    id: 'architettura-statica-portabile',
    year: '2025',
    title: 'Questo spazio: architettura portabile',
    summary:
      'Come è pensato questo sito per restare veloce, gratuito e spostabile da GitHub a qualsiasi altro host in un minuto.',
    formats: ['Web', 'Statico', 'Open'],
    status: 'Attivo',
    featured: false,
    blocks: [
      {
        type: 'text',
        heading: 'Zero vincoli',
        paragraphs: [
          'Tutto viene compilato in file statici con percorsi relativi e navigazione hash. Questo significa che la stessa identica cartella finale funziona su GitHub Pages, Cloudflare Pages, Netlify, Vercel o un server personale senza modificare configurazioni.',
          'Per aggiungere una nuova pagina al menu superiore (per esempio “Libri”, “CV” o “Musica”) basta aggiungere una singola voce nel registro centrale delle sezioni.',
        ],
      },
      {
        type: 'image',
        src: MEDIA.coastMist,
        alt: 'Paesaggio costiero calmo con foschia chiara',
        caption: 'Spazio aperto, zero dipendenze superflue.',
      },
    ],
  },
];
