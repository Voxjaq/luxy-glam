import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/** Starts each new page at the top instead of keeping the last scroll position. */
export function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}
