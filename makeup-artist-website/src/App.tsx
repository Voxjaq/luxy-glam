import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ROUTES } from '@/constants/routes';
import { Layout } from '@/components/layout/Layout';

import Home from '@/pages/Home';
import Portfolio from '@/pages/Portfolio';
import Services from '@/pages/Services';
import Testimonials from '@/pages/Testimonials';
import Contact from '@/pages/Contact';
import PrivacyPolicy from '@/pages/PrivacyPolicy';
import TermsAndConditions from '@/pages/TermsAndConditions';
import NotFound from '@/pages/NotFound';
import AdminLogin from '@/pages/admin/Login';
import AdminDashboard from '@/pages/admin/Dashboard';
import PortfolioAdmin from '@/pages/admin/PortfolioAdmin';
import TestimonialAdmin from '@/pages/admin/TestimonialAdmin';

export default function App() {
  return (
    <BrowserRouter>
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

        {/* Admin (no public layout) */}
        <Route path={ROUTES.ADMIN.LOGIN} element={<AdminLogin />} />
        <Route path={ROUTES.ADMIN.DASHBOARD} element={<AdminDashboard />} />
        <Route path={ROUTES.ADMIN.PORTFOLIO} element={<PortfolioAdmin />} />
        <Route path={ROUTES.ADMIN.TESTIMONIALS} element={<TestimonialAdmin />} />

        {/* 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
