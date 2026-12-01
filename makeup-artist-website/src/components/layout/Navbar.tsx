import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { SITE } from '@/constants/site';
import { PUBLIC_NAV, ROUTES } from '@/constants/routes';
import { cn } from '@/utils/cn';

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-espresso/5 bg-ivory/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:h-20 lg:px-8">
        {/* Wordmark */}
        <Link
          to={ROUTES.HOME}
          className="font-heading text-xl font-medium tracking-wide text-espresso md:text-2xl"
        >
          {SITE.businessName}
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main">
          {PUBLIC_NAV.map((item) => (
            <NavLink
              key={item.href}
              to={item.href}
              className={({ isActive }) =>
                cn(
                  'text-sm font-medium tracking-wide transition-colors',
                  isActive
                    ? 'text-espresso'
                    : 'text-espresso/60 hover:text-espresso'
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
          <Link
            to={ROUTES.CONTACT}
            className="ml-2 inline-flex items-center justify-center bg-bronze px-5 py-2.5 text-sm font-medium text-ivory transition-opacity hover:opacity-90"
          >
            Book an Appointment
          </Link>
        </nav>

        {/* Mobile toggle */}
        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center text-espresso lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-espresso/5 bg-ivory lg:hidden"
          >
            <nav className="flex flex-col gap-1 px-4 py-4" aria-label="Mobile">
              {PUBLIC_NAV.map((item) => (
                <NavLink
                  key={item.href}
                  to={item.href}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      'px-3 py-3 text-base font-medium',
                      isActive ? 'text-espresso' : 'text-espresso/70'
                    )
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <Link
                to={ROUTES.CONTACT}
                onClick={() => setOpen(false)}
                className="mt-2 inline-flex items-center justify-center bg-bronze px-5 py-3 text-sm font-medium text-ivory"
              >
                Book an Appointment
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
