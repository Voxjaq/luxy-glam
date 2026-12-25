import type { PortfolioCategory } from '@/constants/categories';

/**
 * The portfolio. Add one entry per photo, best work first: the homepage wall
 * uses the first ten and the homepage preview uses the first four.
 *
 * Each photo is two files in `public/portfolio`:
 *   ama-bridal.jpg      about 1600px on the long side
 *   ama-bridal_sm.jpg   about 720px on the long side
 *
 * Only add a photo when the client has agreed to it being online.
 *
 * Example:
 *   { file: 'ama-bridal', title: 'Garden bride', category: 'Bridal' },
 */
export interface PortfolioItem {
  /** File name without `.jpg`. Each one must be different. */
  file: string;
  title: string;
  category: PortfolioCategory;
  /** Shown under the photo when it is opened. */
  description?: string;
}

export const PORTFOLIO: PortfolioItem[] = [];

export const portfolioImageUrl = (item: PortfolioItem, size: 'full' | 'small') =>
  `/portfolio/${item.file}${size === 'small' ? '_sm' : ''}.jpg`;
