-- Hotel Ashutosh — Guest Reviews / Testimonials
-- Migration: testimonials table, updated_at trigger, and RLS policies

CREATE TABLE IF NOT EXISTS public.testimonials (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  guest_name TEXT NOT NULL,
  review_text TEXT NOT NULL,
  is_published BOOLEAN NOT NULL DEFAULT FALSE,
  display_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_testimonials_published_order
  ON public.testimonials (is_published, display_order ASC, created_at DESC);

CREATE TRIGGER trg_testimonials_updated_at
  BEFORE UPDATE ON public.testimonials
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;

-- Public visitors can only read published reviews
CREATE POLICY "Public can read published testimonials"
  ON public.testimonials FOR SELECT
  TO anon, authenticated
  USING (is_published = TRUE);

-- Only authorized admins can manage all testimonials
CREATE POLICY "Admins can manage testimonials"
  ON public.testimonials FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- Demo reviews for testing (unpublished by default, no duplicates)
INSERT INTO public.testimonials (guest_name, review_text, is_published, display_order)
SELECT v.guest_name, v.review_text, FALSE, v.display_order
FROM (
  VALUES
    ('Rahul Sharma', 'The room was clean and comfortable. The staff was very helpful.', 0),
    ('Priya Verma', 'Had a nice stay with my family. Everything was neat and clean.', 1),
    ('Amit Gupta', 'Good hotel, comfortable rooms and friendly staff.', 2),
    ('Neha Singh', 'Really liked the room interiors and peaceful atmosphere.', 3),
    ('Rohit Mishra', 'Nice experience. Room service was good and staff was polite.', 4),
    ('Anjali Patel', 'We enjoyed our stay. The room was clean and comfortable.', 5),
    ('Vivek Pandey', 'Good service and nice rooms. Would love to visit again.', 6),
    ('Pooja Joshi', 'Very nice hotel with beautiful interiors and helpful staff.', 7)
) AS v(guest_name, review_text, display_order)
WHERE NOT EXISTS (
  SELECT 1 FROM public.testimonials t
  WHERE t.guest_name = v.guest_name AND t.review_text = v.review_text
);
