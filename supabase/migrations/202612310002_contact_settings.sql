-- Hotel Ashutosh — Public Hotel Contact Settings
-- Migration: contact_settings singleton table and RLS policies

CREATE TABLE IF NOT EXISTS public.contact_settings (
  id INTEGER PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  address TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT NOT NULL,
  maps_url TEXT NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER trg_contact_settings_updated_at
  BEFORE UPDATE ON public.contact_settings
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

ALTER TABLE public.contact_settings ENABLE ROW LEVEL SECURITY;

-- Public visitors can read only public hotel contact information
CREATE POLICY "Public can read contact settings"
  ON public.contact_settings FOR SELECT
  TO anon, authenticated
  USING (true);

-- Only authorized admins can insert, update, or delete contact settings
CREATE POLICY "Admins can manage contact settings"
  ON public.contact_settings FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- Initialize with existing hotel contact details
INSERT INTO public.contact_settings (id, address, phone, email, maps_url)
VALUES (
  1,
  'Varanasi, Uttar Pradesh, India',
  '+91 98765 43210',
  'hello@hotelashutosh.com',
  'https://maps.google.com/?q=Hotel+Ashutosh+Varanasi'
)
ON CONFLICT (id) DO NOTHING;
