export const ROUTES = {
  HOME: '/',
  PORTFOLIO: '/portfolio',
  SERVICES: '/services',
  TESTIMONIALS: '/testimonials',
  CONTACT: '/contact',
  PRIVACY: '/privacy',
  TERMS: '/terms',
  ADMIN: {
    LOGIN: '/admin/login',
    DASHBOARD: '/admin',
    PORTFOLIO: '/admin/portfolio',
    TESTIMONIALS: '/admin/testimonials',
  },
} as const;

export const PUBLIC_NAV = [
  { label: 'Home', href: ROUTES.HOME },
  { label: 'Portfolio', href: ROUTES.PORTFOLIO },
  { label: 'Services', href: ROUTES.SERVICES },
  { label: 'Testimonials', href: ROUTES.TESTIMONIALS },
  { label: 'Contact', href: ROUTES.CONTACT },
] as const;
