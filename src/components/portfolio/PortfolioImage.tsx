import { portfolioImageUrl } from '@/lib/publicApi';
import type { PortfolioItem } from '@/lib/types';

export function PortfolioImage({ item }: { item: PortfolioItem }) {
  return (
    <img
      src={portfolioImageUrl(item.image_path, 'small')}
      alt={`${item.title}, ${item.category} makeup by Luxy Glam`}
      loading="lazy"
      decoding="async"
      className="h-full w-full object-cover"
    />
  );
}
