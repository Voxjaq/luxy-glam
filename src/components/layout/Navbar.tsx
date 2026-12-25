import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { SITE } from '@/constants/site';
import { PUBLIC_NAV, ROUTES } from '@/constants/routes';
import { cn } from '@/utils/cn';

export function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-espresso/10 bg-ivory">
      <div className="mx-auto grid h-16 max-w-[90rem] grid-cols-[1fr_auto_1fr] items-center px-4 sm:px-6 lg:h-20 lg:px-8">
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main">
          {PUBLIC_NAV.filter((item) => item.href !== ROUTES.HOME && item.href !== ROUTES.CONTACT).map((item) => (
            <NavLink
              key={item.href}
              to={item.href}
              className={({ isActive }) =>
                cn(
                  'py-2 text-[0.9375rem] underline-offset-8 hover:underline',
                  isActive && 'underline decoration-bronze'
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <button
          type="button"
          className="-ml-2.5 flex h-11 w-11 items-center justify-center lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>

        <Link to={ROUTES.HOME} onClick={close} className="whitespace-nowrap font-heading text-2xl tracking-wide lg:text-[1.75rem]">
          {SITE.businessName}
        </Link>

        <Link
          to={ROUTES.CONTACT}
          onClick={close}
          className="inline-flex min-h-11 items-center justify-self-end rounded-lg text-[0.9375rem] font-medium lg:bg-espresso lg:px-5 lg:text-ivory lg:hover:bg-espresso/85"
        >
          <span className="lg:hidden">Book</span>
          <span className="hidden lg:inline">Book an appointment</span>
        </Link>
      </div>

      {open && (
        <nav
          className="menu-in absolute inset-x-0 top-full flex h-[calc(100dvh-4rem)] flex-col bg-ivory px-6 pt-6 lg:hidden"
          aria-label="Mobile"
        >
          {PUBLIC_NAV.map((item) => (
            <NavLink
              key={item.href}
              to={item.href}
              onClick={close}
              className={({ isActive }) =>
                cn('border-b border-espresso/10 py-4 font-heading text-3xl', isActive && 'italic')
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
}
