-- Row Level Security policies for Luxy Glam

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.portfolio ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.enquiries ENABLE ROW LEVEL SECURITY;

-- Helper: is the current user an admin?
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid() AND role = 'admin'
  );
$$ LANGUAGE sql SECURITY DEFINER STABLE;

-- PROFILES
CREATE POLICY "Users can read own profile"
  ON public.profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Admins can update own profile"
  ON public.profiles FOR UPDATE
  USING (auth.uid() = id AND public.is_admin());

-- PORTFOLIO (public read of published only)
CREATE POLICY "Anyone can view published portfolio"
  ON public.portfolio FOR SELECT
  USING (published = true);

CREATE POLICY "Admins full access on portfolio"
  ON public.portfolio FOR ALL
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- TESTIMONIALS (public read only when published AND permission granted)
CREATE POLICY "Anyone can view permitted published testimonials"
  ON public.testimonials FOR SELECT
  USING (published = true AND permission_granted = true);

CREATE POLICY "Admins full access on testimonials"
  ON public.testimonials FOR ALL
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- SERVICES
CREATE POLICY "Anyone can view published services"
  ON public.services FOR SELECT
  USING (published = true);

CREATE POLICY "Admins full access on services"
  ON public.services FOR ALL
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- SITE SETTINGS (public read of the single row)
CREATE POLICY "Anyone can read site settings"
  ON public.site_settings FOR SELECT
  USING (true);

CREATE POLICY "Admins can update site settings"
  ON public.site_settings FOR UPDATE
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- ENQUIRIES — NO public insert. Inserts only via Edge Function (service role).
CREATE POLICY "Admins can read enquiries"
  ON public.enquiries FOR SELECT
  USING (public.is_admin());

CREATE POLICY "Admins can update enquiries"
  ON public.enquiries FOR UPDATE
  USING (public.is_admin())
  WITH CHECK (public.is_admin());
