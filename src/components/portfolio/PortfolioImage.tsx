import { portfolioImageUrl, type PortfolioItem } from '@/constants/portfolio';

export function PortfolioImage({ item }: { item: PortfolioItem }) {
  return (
    <img
      src={portfolioImageUrl(item, 'small')}
      alt={`${item.title}, ${item.category} makeup by Luxy Glam`}
      loading="lazy"
      decoding="async"
      className="h-full w-full object-cover"
    />
  );
}
