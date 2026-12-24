import { useEffect, useState } from 'react';
import { Link, Navigate, NavLink, Outlet } from 'react-router-dom';
import { ROUTES } from '@/constants/routes';
import { ErrorState } from '@/components/feedback/ErrorState';
import { isAdmin, supabase } from '@/lib/supabase';
import { cn } from '@/utils/cn';

const NAV = [
  { label: 'Enquiries', href: ROUTES.ADMIN.DASHBOARD },
  { label: 'Portfolio', href: ROUTES.ADMIN.PORTFOLIO },
  { label: 'Testimonials', href: ROUTES.ADMIN.TESTIMONIALS },
];

type Access = 'checking' | 'allowed' | 'denied' | 'error';

export default function AdminLayout() {
  const [access, setAccess] = useState<Access>(supabase ? 'checking' : 'denied');

  useEffect(() => {
    if (!supabase) return;
    let current = true;
    // Runs once with the saved session, then again on sign in or sign out.
    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      if (!session) {
        setAccess('denied');
      } else if (event === 'INITIAL_SESSION' || event === 'SIGNED_IN') {
        // Supabase asks that its own calls wait until this callback has finished.
        setTimeout(() => {
          isAdmin(session.user.id).then(
            (ok) => current && setAccess(ok ? 'allowed' : 'denied'),
            () => current && setAccess((prev) => (prev === 'allowed' ? prev : 'error'))
          );
        }, 0);
      }
    });
    return () => {
      current = false;
      data.subscription.unsubscribe();
    };
  }, []);

  if (access === 'denied') return <Navigate to={ROUTES.ADMIN.LOGIN} replace />;
  if (access === 'checking') {
    return <p className="p-8 text-body text-espresso/70">Loading…</p>;
  }
  if (access === 'error') {
    return (
      <ErrorState
        message="We couldn’t check your account. Please check your connection."
        onRetry={() => window.location.reload()}
        className="m-8"
      />
    );
  }

  return (
    <div className="min-h-screen bg-ivory text-espresso">
      <header className="border-b border-espresso/10">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-6 px-4 pt-3 sm:px-6">
          <Link to={ROUTES.HOME} className="font-heading text-xl">Luxy Glam</Link>
          <button
            type="button"
            onClick={() => supabase?.auth.signOut({ scope: 'local' })}
            className="min-h-11 text-sm text-espresso/70 hover:text-espresso"
          >
            Sign out
          </button>
          <nav className="flex w-full gap-6" aria-label="Admin">
            {NAV.map((item) => (
              <NavLink
                key={item.href}
                to={item.href}
                end
                className={({ isActive }) =>
                  cn(
                    'border-b-2 py-3 text-sm font-medium',
                    isActive ? 'border-bronze' : 'border-transparent text-espresso/60 hover:text-espresso'
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
        <Outlet />
      </main>
    </div>
  );
}
