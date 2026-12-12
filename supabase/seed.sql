-- Seed data for Luxy Glam

INSERT INTO public.site_settings (
  business_name, phone, whatsapp_number, email, address, instagram_url
) VALUES (
  'Luxy Glam',
  '+233XXXXXXXXX',
  '+233XXXXXXXXX',
  'hello@luxyglam.com',
  '[LOCATION TO BE CONFIRMED]',
  'https://instagram.com/luxyglam'
);

INSERT INTO public.services (name, description, price, published, display_order) VALUES
  ('Bridal Makeup', 'Timeless, camera-ready looks for your wedding day and surrounding celebrations.', NULL, true, 1),
  ('Soft Glam', 'Effortless, luminous makeup for daytime events and intimate gatherings.', NULL, true, 2),
  ('Full Glam', 'Bold, polished looks for evenings, parties and special nights out.', NULL, true, 3),
  ('Traditional & Cultural', 'Makeup that honours cultural heritage while remaining refined and modern.', NULL, true, 4),
  ('Photoshoot & Editorial', 'Creative, high-definition makeup for studio and outdoor photography.', NULL, true, 5),
  ('Special Occasions', 'Custom looks for birthdays, engagements, graduations and more.', NULL, true, 6);
