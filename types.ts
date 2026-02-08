
export enum Era {
  BIG_BAND = 'Big Band',
  SIX_TIES = '60s',
  SEVEN_TIES = '70s',
  EIGHT_TIES = '80s',
  NINE_TIES = '90s',
  MODERN = 'Modern'
}

export enum Genre {
  JAZZ = 'Jazz',
  ROCK = 'Rock',
  SOUL = 'Soul',
  ELECTRONIC = 'Electronic',
  POP = 'Pop'
}

export interface Episode {
  id: string;
  title: string;
  series: string;
  episodeNumber: number;
  description: string;
  duration: string;
  imageUrl: string;
  genre: Genre;
  era: Era;
  date: string;
  isLatest?: boolean;
}

export interface Mixtape {
  id: string;
  title: string;
  volume: string;
  trackCount: number;
  duration: string;
  imageUrl: string;
  color: string;
  handwritingColor: string;
  type: string;
  description: string;
}

export interface NavItem {
  label: string;
  href: string;
}
