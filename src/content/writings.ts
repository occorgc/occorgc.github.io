import type { WritingEntry } from './types';

/**
 * TESTI E FRASI
 * - kind: 'frase' per pensieri brevi, citazioni o aforismi
 * - kind: 'testo' per note e articoli più estesi (supporta anche $LaTeX$ in linea e $$blocchi$$)
 */
export const WRITINGS: WritingEntry[] = [
  {
    id: 'spazio-bianco-personale',
    kind: 'testo',
    date: '2026-11',
    title: 'Perché tenere uno spazio personale semplice',
    readTime: '2 min',
    featured: true,
    excerpt:
      'Un sito statico leggero resta tuo anche quando cambiano piattaforme, formati o hosting.',
    content: [
      'Avere una pagina personale su cui mettere testi, foto e progetti senza dipendere da piattaforme chiuse è il modo più semplice per mantenere ordine nel tempo.',
      'La regola che mi sono dato qui è elementare: poche cose, fatte bene, facili da modificare. Se un domani vorrò aggiungere una nuova sezione o spostare tutto da GitHub a un altro host, deve bastare copiare una cartella.',
      'Anche per gli appunti tecnici vale lo stesso principio: una formula scritta bene vale più di dieci schermate piene di effetti. Ad esempio, una semplice relazione come $E = mc^2$ o una distribuzione normale:',
      '$$f(x) = \\frac{1}{\\sigma\\sqrt{2\\pi}} \\exp\\left(-\\frac{1}{2}\\left(\\frac{x-\\mu}{\\sigma}\\right)^2\\right)$$',
      'Qui dentro ogni testo può vivere così: pulito, veloce e senza rumore intorno.',
    ],
  },
  {
    id: 'frase-less-but-better',
    kind: 'frase',
    date: '2026-10',
    featured: true,
    content: [
      'Meno cose, ma pensate meglio: togliere il superfluo è quasi sempre la parte più difficile di un progetto.',
    ],
    source: 'Appunto personale',
  },
  {
    id: 'nota-metodo-di-lavoro',
    kind: 'testo',
    date: '2026-09',
    title: 'Appunti su ordine, strumenti e velocità',
    readTime: '3 min',
    excerpt:
      'Preferisco strumenti che rispondono subito, si aprono in un secondo e non chiedono configurazioni continue.',
    content: [
      'Ogni volta che uno strumento richiede troppi passaggi prima di iniziare a scrivere o pubblicare, finisce per restare chiuso.',
      'Per questo questo spazio funziona come un quaderno modulare: una frase entra in tre righe, una foto finisce in una raccolta e un progetto può combinare un PDF, qualche equazione in LaTeX, immagini o un video senza dover forzare tutto nello stesso stampo.',
      'La semplicità non è assenza di strumenti, ma assenza di attrito.',
    ],
  },
  {
    id: 'frase-chiarezza',
    kind: 'frase',
    date: '2026-08',
    featured: true,
    content: [
      'Scrivere bene una cosa è il test più onesto per capire se l’hai compresa davvero.',
    ],
    source: 'Nota a margine',
  },
  {
    id: 'frase-luce',
    kind: 'frase',
    date: '2026-07',
    content: [
      'In fotografia, prima ancora del soggetto, conviene guardare dove cade l’ombra.',
    ],
  },
];
