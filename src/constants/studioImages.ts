import type { SERVICES } from './services';

/**
 * Original 3D still lifes made for this site (source: art/still-lifes.py).
 * They fill the hero until the portfolio has enough real photos, and illustrate
 * the services. They show products, never people, so nothing passes for client work.
 */
export const STUDIO_IMAGES = [
  'lipstick',
  'satinrose',
  'brush',
  'foundation',
  'beads',
  'compact',
  'bridal',
  'trio',
  'palette',
  'bottle',
] as const;

export type StudioImage = (typeof STUDIO_IMAGES)[number];

export const studioImageUrl = (name: StudioImage, width: 400 | 768) =>
  `/studio/${name}-${width}.webp`;

export const SERVICE_IMAGES: Record<(typeof SERVICES)[number]['name'], StudioImage> = {
  'Bridal Makeup': 'bridal',
  'Soft Glam': 'compact',
  'Full Glam': 'trio',
  'Traditional & Cultural': 'beads',
  'Photoshoot & Editorial': 'palette',
  'Special Occasions': 'brush',
};
