import { Link } from 'react-router-dom';
import { Instagram } from 'lucide-react';
import { SITE } from '@/constants/site';
import { PUBLIC_NAV, ROUTES } from '@/constants/routes';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-espresso/10 bg-espresso text-ivory">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3 lg:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-1 lg:col-span-1">
            <p className="font-heading text-2xl font-medium">{SITE.businessName}</p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-ivory/70">
              Professional makeup artistry for weddings, celebrations and life’s
              most memorable occasions.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p className="text-sm font-medium uppercase tracking-wider text-ivory/50">
              Explore
            </p>
            <ul className="mt-4 space-y-2">
              {PUBLIC_NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    to={item.href}
                    className="text-sm text-ivory/80 transition-colors hover:text-ivory"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-sm font-medium uppercase tracking-wider text-ivory/50">
              Contact
            </p>
            <ul className="mt-4 space-y-2 text-sm text-ivory/80">
              <li>
                <a
                  href={`https://wa.me/${SITE.whatsapp.replace('+', '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-ivory"
                >
                  WhatsApp
                </a>
              </li>
              <li>
                <a href={`tel:${SITE.phone}`} className="hover:text-ivory">
                  {SITE.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${SITE.email}`} className="hover:text-ivory">
                  {SITE.email}
                </a>
              </li>
              <li className="pt-1">
                <a
                  href={SITE.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-ivory"
                  aria-label="Instagram"
                >
                  <Instagram className="h-4 w-4" />
                  Instagram
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <p className="text-sm font-medium uppercase tracking-wider text-ivory/50">
              Legal
            </p>
            <ul className="mt-4 space-y-2">
              <li>
                <Link
                  to={ROUTES.PRIVACY}
                  className="text-sm text-ivory/80 transition-colors hover:text-ivory"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  to={ROUTES.TERMS}
                  className="text-sm text-ivory/80 transition-colors hover:text-ivory"
                >
                  Terms & Conditions
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-ivory/10 pt-8 text-center text-sm text-ivory/50">
          © {year} {SITE.businessName}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
