import { useEffect } from 'react';
import { SITE } from '@/constants/site';

export function usePageTitle(title?: string) {
  useEffect(() => {
    document.title = title
      ? `${title} | ${SITE.businessName}`
      : `${SITE.businessName} — Professional Makeup Artistry`;
  }, [title]);
}
