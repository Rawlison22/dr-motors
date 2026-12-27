// Compatibilidade: fotos derivadas do catálogo completo (src/lib/catalog.ts).
import { catalog } from './catalog';

export type ModelMedia = {
  page: string;
  cover: string;
  gallery: string[];
  colors?: string[];
  video?: string;
  poster?: string;
  position?: string;
  zoom?: number;
  fit?: 'contain' | 'cover';
};

export const modelMedia: Record<string, ModelMedia> = Object.fromEntries(
  catalog.filter((m) => m.cover).map((m) => [m.name, {
    page: m.page, cover: m.cover, gallery: m.gallery,
    colors: m.colors.map((c) => c.image), video: m.video, poster: m.poster,
  }]),
);

export const viewerImages = (m: ModelMedia) => [m.cover, ...m.gallery, ...(m.colors ?? [])];

// Banner da home: só moto inteira (capas), modelos principais primeiro.
export const heroPhotos: { src: string; name: string }[] = catalog
  .filter((m) => m.cover && ['Cub', 'Street', 'Trail', 'Custom', 'SBM', 'Scooter'].includes(m.category))
  .slice(0, 24)
  .map((m) => ({ src: m.cover, name: m.name }));
