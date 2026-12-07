import type { SectionConfig, SiteProfile } from './types';

/**
 * PROFILO PERSONALE DI occoR
 * Modifica qui il saluto, la breve presentazione in stile curriculum e i tuoi link.
 */
export const SITE_PROFILE: SiteProfile = {
  handle: 'occoR',
  greeting: 'benvenuta/e/i/o/u sullo spazio personale di occoR',
  tagline: 'Uno spazio aperto per raccogliere testi, frasi, fotografie e progetti in corso.',
  bio: [
    'Qui raccolgo le cose che faccio, gli appunti che scrivo e qualche immagine che voglio tenere in ordine. Niente social feed, niente algoritmi: solo una pagina pulita che cresce col tempo.',
  ],
  location: 'Italia',
  links: [
    {
      label: 'Twitter (X)',
      href: 'https://x.com/roccociccone_/',
      note: '@roccociccone_',
    },
    {
      label: 'GitHub',
      href: 'https://github.com/',
      note: 'codice e archivio',
    },
    {
      label: 'Email',
      href: 'mailto:ciao@esempio.it',
      note: 'contatto diretto',
    },
  ],
  now: [
    {
      period: 'Oggi',
      title: 'Archivio personale e note aperte',
      context: 'Spazio statico modulare',
      detail: 'Raccolta di appunti tecnici, prove fotografiche e piccoli progetti indipendenti.',
    },
    {
      period: '2025 — 2026',
      title: 'Studio, scrittura e prototipi',
      context: 'Progetti personali',
      detail: 'Appunti in LaTeX, schede PDF e sperimentazioni tra codice, matematica e design essenziale.',
    },
  ],
};

/**
 * REGISTRO DELLE SEZIONI
 * Per aggiungere una nuova pagina al sito, aggiungi un solo oggetto a questo array.
 * Template disponibili:
 * - 'writing'  → Testi lunghi e frasi brevi
 * - 'gallery'  → Galleria fotografica stile Pixieset semplice
 * - 'projects' → Progetti componibili (testo, LaTeX, PDF, foto, video, link)
 * - 'blocks'   → Pagina libera composta da blocchi personalizzati
 */
export const SECTIONS: SectionConfig[] = [
  {
    slug: 'testi',
    label: 'Testi',
    title: 'Testi e frasi',
    description: 'Appunti sparsi, frasi segnate al volo e qualche testo un po’ più lungo.',
    template: 'writing',
    showInNav: true,
  },
  {
    slug: 'foto',
    label: 'Foto',
    title: 'Foto',
    description: 'Raccolte fotografiche senza distrazioni. Clicca uno scatto per aprirlo a schermo intero.',
    template: 'gallery',
    showInNav: true,
  },
  {
    slug: 'progetti',
    label: 'Progetti',
    title: 'Progetti',
    description: 'Lavori, note tecniche e materiali vari — ognuno con i propri blocchi (testo, LaTeX, PDF, immagini o video).',
    template: 'projects',
    showInNav: true,
  },
];
