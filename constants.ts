
import { Episode, Genre, Era, Mixtape } from './types';

export const EPISODES: Episode[] = [
  {
    id: '1',
    title: 'The Architecture of Sound',
    series: 'S2',
    episodeNumber: 14,
    description: 'Exploring how mid-century modern design influenced the acoustics of the 1950s jazz scene. Join us for a deep dive into blueprints and bebop.',
    duration: '52:10',
    imageUrl: 'https://picsum.photos/seed/jazz/800/800',
    genre: Genre.JAZZ,
    era: Era.BIG_BAND,
    date: '2024-03-15',
    isLatest: true
  },
  {
    id: '2',
    title: 'Reverb & Stone: Cathedral Sessions',
    series: 'S2',
    episodeNumber: 13,
    description: 'How the natural acoustics of European cathedrals influenced Miles Davis recording sessions.',
    duration: '48:30',
    imageUrl: 'https://picsum.photos/seed/stone/800/800',
    genre: Genre.JAZZ,
    era: Era.SIX_TIES,
    date: '2024-03-01'
  },
  {
    id: '3',
    title: 'The Brutalism of Berlin Techno',
    series: 'S2',
    episodeNumber: 12,
    description: 'Concrete, steel, and sub-bass. A deep dive into the abandoned power plants of post-wall Berlin.',
    duration: '64:15',
    imageUrl: 'https://picsum.photos/seed/techno/800/800',
    genre: Genre.ELECTRONIC,
    era: Era.NINE_TIES,
    date: '2024-02-15'
  },
  {
    id: '4',
    title: 'Motown Sonic Architecture',
    series: 'S2',
    episodeNumber: 11,
    description: 'Analyzing how the spatial design of the Detroit garage translated into the iconic sound of the 70s.',
    duration: '55:00',
    imageUrl: 'https://picsum.photos/seed/motown/800/800',
    genre: Genre.SOUL,
    era: Era.SEVEN_TIES,
    date: '2024-02-01'
  }
];

export const MIXTAPES: Mixtape[] = [
  {
    id: 'm1',
    title: '60s Soul Essentials',
    volume: 'Vol. 04',
    trackCount: 18,
    duration: '1h 12m',
    imageUrl: 'https://picsum.photos/seed/label1/400/300',
    color: '#e5e1d8',
    handwritingColor: '#1e3a8a',
    type: 'NR-OFF',
    description: 'Motown, Stax, and the sound of Detroit.'
  },
  {
    id: 'm2',
    title: 'The Synth-Pop Revolution',
    volume: 'Vol. 11',
    trackCount: 24,
    duration: '2h 05m',
    imageUrl: 'https://picsum.photos/seed/label2/400/300',
    color: '#e5e1d8',
    handwritingColor: '#be185d',
    type: 'TYPE II',
    description: 'Neon lights, Roland Jupiters, and 80s icons.'
  },
  {
    id: 'm3',
    title: 'Jazz Theory 101',
    volume: 'Vol. 02',
    trackCount: 15,
    duration: '58m',
    imageUrl: 'https://picsum.photos/seed/label3/400/300',
    color: '#e5e1d8',
    handwritingColor: '#14532d',
    type: 'METAL',
    description: 'Bebop, modal jazz, and the blue note era.'
  }
];
