import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ROUTES } from '@/constants/routes';
import { Layout } from '@/components/layout/Layout';
import { ScrollToTop } from '@/components/layout/ScrollToTop';

import Home from '@/pages/Home';
import Portfolio from '@/pages/Portfolio';
import Services from '@/pages/Services';
import Testimonials from '@/pages/Testimonials';
import NotFound from '@/pages/NotFound';

// Downloaded only when someone opens them.
const Contact = lazy(() => import('@/pages/Contact'));
const PrivacyPolicy = lazy(() => import('@/pages/PrivacyPolicy'));
const TermsAndConditions = lazy(() => import('@/pages/TermsAndConditions'));
const AdminLogin = lazy(() => import('@/pages/admin/Login'));
const AdminLayout = lazy(() => import('@/components/admin/AdminLayout'));
const AdminDashboard = lazy(() => import('@/pages/admin/Dashboard'));
const PortfolioAdmin = lazy(() => import('@/pages/admin/PortfolioAdmin'));
const TestimonialAdmin = lazy(() => import('@/pages/admin/TestimonialAdmin'));

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Suspense fallback={<div className="min-h-screen bg-ivory" />}>
        <Routes>
          {/* Public pages with shared layout */}
          <Route element={<Layout />}>
            <Route path={ROUTES.HOME} element={<Home />} />
            <Route path={ROUTES.PORTFOLIO} element={<Portfolio />} />
            <Route path={ROUTES.SERVICES} element={<Services />} />
            <Route path={ROUTES.TESTIMONIALS} element={<Testimonials />} />
            <Route path={ROUTES.CONTACT} element={<Contact />} />
            <Route path={ROUTES.PRIVACY} element={<PrivacyPolicy />} />
            <Route path={ROUTES.TERMS} element={<TermsAndConditions />} />
          </Route>

          {/* Admin: AdminLayout sends anyone who is not a signed-in admin to login */}
          <Route path={ROUTES.ADMIN.LOGIN} element={<AdminLogin />} />
          <Route element={<AdminLayout />}>
            <Route path={ROUTES.ADMIN.DASHBOARD} element={<AdminDashboard />} />
            <Route path={ROUTES.ADMIN.PORTFOLIO} element={<PortfolioAdmin />} />
            <Route path={ROUTES.ADMIN.TESTIMONIALS} element={<TestimonialAdmin />} />
          </Route>

          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
