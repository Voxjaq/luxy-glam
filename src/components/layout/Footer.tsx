import { Link } from 'react-router-dom';
import { SITE, WHATSAPP_URL } from '@/constants/site';
import { PUBLIC_NAV, ROUTES } from '@/constants/routes';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-nude/50 text-espresso">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-10 lg:grid-cols-[2fr_1fr_1fr_1fr]">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-1">
            <p className="font-heading text-3xl">{SITE.businessName}</p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-espresso/75">
              Professional makeup artistry for weddings, celebrations and life’s
              most memorable occasions.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p className="text-sm font-medium">
              Explore
            </p>
            <ul className="mt-4 space-y-2">
              {PUBLIC_NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    to={item.href}
                    className="inline-block py-1 text-[0.9375rem] text-espresso/75 transition-colors hover:text-espresso"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-sm font-medium">
              Contact
            </p>
            <ul className="mt-4 space-y-2 text-[0.9375rem] text-espresso/75 [&_a]:inline-block [&_a]:py-1">
              {WHATSAPP_URL && (
                <li>
                  <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="hover:text-espresso">
                    WhatsApp
                  </a>
                </li>
              )}
              {SITE.phone && (
                <li>
                  <a href={`tel:${SITE.phone}`} className="hover:text-espresso">
                    {SITE.phone}
                  </a>
                </li>
              )}
              {SITE.email && (
                <li>
                  <a href={`mailto:${SITE.email}`} className="hover:text-espresso">
                    {SITE.email}
                  </a>
                </li>
              )}
              {SITE.instagram && (
                <li>
                  <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-espresso">
                    Instagram
                  </a>
                </li>
              )}
              <li>
                <Link to={ROUTES.CONTACT} className="hover:text-espresso">
                  Send an enquiry
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <p className="text-sm font-medium">
              Legal
            </p>
            <ul className="mt-4 space-y-2">
              <li>
                <Link
                  to={ROUTES.PRIVACY}
                  className="inline-block py-1 text-[0.9375rem] text-espresso/75 transition-colors hover:text-espresso"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  to={ROUTES.TERMS}
                  className="inline-block py-1 text-[0.9375rem] text-espresso/75 transition-colors hover:text-espresso"
                >
                  Terms & Conditions
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-espresso/15 pt-8 text-sm text-espresso/75">
          © {year} {SITE.businessName}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
