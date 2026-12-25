/** Portfolio categories, in the order the filter shows them. */
export const PORTFOLIO_CATEGORIES = [
  'Bridal',
  'Soft Glam',
  'Full Glam',
  'Traditional',
  'Special Occasions',
  'Photoshoots',
] as const;

export type PortfolioCategory = (typeof PORTFOLIO_CATEGORIES)[number];
