import { Link } from 'react-router-dom';
import { ROUTES } from '@/constants/routes';
import { SITE } from '@/constants/site';
import { usePageTitle } from '@/hooks/usePageTitle';

export default function NotFound() {
  usePageTitle('Page not found');
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-ivory px-4 text-espresso">
      <p className="font-heading text-6xl font-medium text-bronze">404</p>
      <h1 className="mt-4 font-heading text-h2 text-center">
        Looks like this page wandered off.
      </h1>
      <p className="mt-3 max-w-md text-center text-body text-espresso/70">
        The page you’re looking for may have been moved or no longer exists.
      </p>
      <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
        <Link
          to={ROUTES.HOME}
          className="inline-flex items-center justify-center bg-bronze px-6 py-3 text-sm font-medium text-ivory transition-opacity hover:opacity-90"
        >
          Return Home
        </Link>
        <Link
          to={ROUTES.PORTFOLIO}
          className="inline-flex items-center justify-center border border-espresso/20 px-6 py-3 text-sm font-medium text-espresso transition-colors hover:border-espresso/40"
        >
          Explore Portfolio
        </Link>
      </div>
      <p className="mt-12 text-xs text-espresso/40">{SITE.businessName}</p>
    </main>
  );
}
