-- Completes the backend: safer admin access, photo storage, enquiry protection.

-- 1. New accounts must NOT become admins automatically.
--    Before this, anyone who could sign up could read every client enquiry.
--    An admin is now made only by the UPDATE statement in the README.
ALTER TABLE public.profiles ALTER COLUMN role SET DEFAULT 'editor';

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, role)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.email),
    'editor'
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = '';

CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid() AND role = 'admin'
  );
$$ LANGUAGE sql SECURITY DEFINER STABLE SET search_path = '';

-- 2. Table permissions, stated explicitly. Row Level Security still decides
--    which rows each person can see or change.
GRANT SELECT ON public.portfolio, public.testimonials, public.services, public.site_settings
  TO anon, authenticated;
GRANT SELECT, UPDATE ON public.profiles TO authenticated;
GRANT INSERT, UPDATE, DELETE ON public.portfolio, public.testimonials, public.services
  TO authenticated;
GRANT UPDATE ON public.site_settings TO authenticated;
GRANT SELECT, UPDATE, DELETE ON public.enquiries TO authenticated;
GRANT SELECT, INSERT ON public.enquiries TO service_role;

-- 3. A testimonial cannot be published without the client's permission.
ALTER TABLE public.testimonials
  ADD CONSTRAINT testimonials_publish_needs_permission
  CHECK (NOT published OR permission_granted);

-- 4. Enquiries: the same submission is stored once, senders can be rate
--    limited, and the business can honour a deletion request.
ALTER TABLE public.enquiries ADD COLUMN idempotency_key UUID UNIQUE;
CREATE INDEX enquiries_created_idx ON public.enquiries (created_at DESC);
CREATE INDEX enquiries_ip_idx ON public.enquiries (ip_hash, created_at);

CREATE POLICY "Admins can delete enquiries"
  ON public.enquiries FOR DELETE
  USING (public.is_admin());

-- 5. Photo storage: anyone can view, only admins can add, change or remove.
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES ('portfolio-images', 'portfolio-images', true, 5242880,
        ARRAY['image/jpeg', 'image/png', 'image/webp'])
ON CONFLICT (id) DO UPDATE SET
  public = EXCLUDED.public,
  file_size_limit = EXCLUDED.file_size_limit,
  allowed_mime_types = EXCLUDED.allowed_mime_types;

CREATE POLICY "Admins manage portfolio images"
  ON storage.objects FOR ALL TO authenticated
  USING (bucket_id = 'portfolio-images' AND public.is_admin())
  WITH CHECK (bucket_id = 'portfolio-images' AND public.is_admin());
