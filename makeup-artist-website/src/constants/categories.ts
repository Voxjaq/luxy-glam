/**
 * Canonical portfolio categories.
 * Must stay in sync with the CHECK constraint in the portfolio table migration.
 */
export const PORTFOLIO_CATEGORIES = [
  'Bridal',
  'Soft Glam',
  'Full Glam',
  'Traditional',
  'Special Occasions',
  'Photoshoots',
] as const;

export type PortfolioCategory = (typeof PORTFOLIO_CATEGORIES)[number];
