import { asset } from '../lib/assets';
import manifest from './photoManifest.json';
import { site } from './site';

export type Photo = {
  id: string;
  source: string;
  full: string;
  thumb: string;
  blur: string;
  width: number;
  height: number;
  orientation: 'landscape' | 'portrait' | 'square';
  dominant: string;
  caption?: string;
  category?: string;
  featured?: boolean;
  alt: string;
};

type Notes = Record<string, { caption?: string; category?: string; featured?: boolean; alt?: string }>;
const notes = site.photoNotes as Notes;

export const photos: Photo[] = manifest.photos.map((photo) => {
  const note = notes[photo.id] ?? {};
  return {
    ...photo,
    full: asset(photo.full),
    thumb: asset(photo.thumb),
    orientation: photo.orientation as Photo['orientation'],
    ...note,
    alt:
      note.alt ??
      (note.caption
        ? `${note.caption} Photograph by Taha Mohamed.`
        : `Photograph by Taha Mohamed: ${photo.source.replace(/[-_]/g, ' ').replace(/\.[^.]+$/, '')}`),
  };
});

export const photoById = (id?: string | null) => (id ? photos.find((photo) => photo.id === id) : undefined);

export const featuredPhotos = photos.filter((photo) => photo.featured);
export const galleryPhotos = [...photos].sort((a, b) => {
  if (Boolean(a.featured) !== Boolean(b.featured)) return a.featured ? -1 : 1;
  return a.source.localeCompare(b.source, 'en', { numeric: true });
});
export const heroPhotos = site.heroPhotoIds
  .map(photoById)
  .filter((photo): photo is Photo => Boolean(photo));
const discoveredCategories = Array.from(new Set(photos.map((photo) => photo.category).filter(Boolean))) as string[];
const orderedCategories = [
  ...site.photoCategoryOrder.filter((category) => discoveredCategories.includes(category)),
  ...discoveredCategories.filter((category) => !site.photoCategoryOrder.includes(category)),
];
export const photoCategories = ['All', ...orderedCategories];

export const thumbWidth = (photo: Photo) => Math.min(1000, photo.width);
export const fullWidth = (photo: Photo) => Math.min(2200, photo.width);

export const photoIssues = {
  unsupported: manifest.unsupported,
  errors: manifest.errors,
};
