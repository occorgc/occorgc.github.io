import { MEDIA } from './media';
import type { PhotoAlbum, PhotoItem } from './types';

/**
 * ALBUM FOTOGRAFICI (stile Pixieset semplice)
 * Aggiungi un album qui e associa le foto tramite il campo `album`.
 */
export const PHOTO_ALBUMS: PhotoAlbum[] = [
  {
    id: 'architettura',
    label: 'Architettura e luce',
    description: 'Superfici, geometrie e ombre nette in luce naturale.',
  },
  {
    id: 'oggetti',
    label: 'Spazi e oggetti',
    description: 'Dettagli quotidiani, scrivanie e strumenti essenziali.',
  },
  {
    id: 'paesaggio',
    label: 'Paesaggio',
    description: 'Orizzonti quieti e luce del mattino.',
  },
];

export const PHOTOS: PhotoItem[] = [
  {
    id: 'scale-cemento',
    album: 'architettura',
    src: MEDIA.concreteLight,
    alt: 'Ombre diagonali di luce pomeridiana su scale in cemento chiaro',
    caption: 'Ombre diagonali sul cemento',
    date: '2026-10',
    location: 'Milano',
    camera: '35mm · f/4',
    aspect: '4/3',
    featured: true,
  },
  {
    id: 'facciata-alluminio',
    album: 'architettura',
    src: MEDIA.urbanGeometry,
    alt: 'Facciata minimalista in pannelli di alluminio spazzolato e pietra chiara',
    caption: 'Ritmo in alluminio e pietra',
    date: '2026-09',
    location: 'Torino',
    camera: '50mm · f/5.6',
    aspect: '3/4',
    featured: true,
  },
  {
    id: 'costa-nebbia',
    album: 'paesaggio',
    src: MEDIA.coastMist,
    alt: 'Mare calmo avvolto da foschia leggera all alba con scogli scuri',
    caption: 'Foschia sul mare, prima mattina',
    date: '2026-08',
    location: 'Costa nord',
    camera: 'Medio formato · f/8',
    aspect: '3/4',
    featured: true,
  },
  {
    id: 'scrivania-strumenti',
    album: 'oggetti',
    src: MEDIA.deskObjects,
    alt: 'Righello in alluminio anodizzato, taccuino grafite e penna tecnica su tavolo chiaro',
    caption: 'Strumenti essenziali sul tavolo',
    date: '2026-07',
    location: 'Studio',
    camera: '40mm · f/2.8',
    aspect: '4/3',
    featured: true,
  },
  {
    id: 'studio-vetrata',
    album: 'oggetti',
    src: MEDIA.studioMotion,
    alt: 'Tavolo in legno chiaro accanto a una grande vetrata industriale satinata',
    caption: 'Luce morbida dalla vetrata',
    date: '2026-06',
    location: 'Studio',
    camera: '28mm · f/4',
    aspect: '16/9',
    featured: false,
  },
];
