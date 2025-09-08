export enum GenreChoices {
  ROCK = "Rock",
  ELECTRONIC = "Electronic",
  HIP_HOP = "Hip-Hop"
}

export enum GenreURLChoices {
  ROCK = "rock",
  ELECTRONIC = "electronic",
  HIP_HOP = "hip-hop"
}

export interface Album {
  id: number;
  title: string;
  release_year: string;
  band_id: number;
}

export interface Band {
  id: number;
  name: string;
  genre: GenreChoices;
  albums?: Album[];
}

export interface BandCreate {
  name: string;
  genre: GenreChoices;
  albums?: AlbumBase[];
}

export interface AlbumBase {
  title: string;
  release_year: string;
  band_id?: number;
}