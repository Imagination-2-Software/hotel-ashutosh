-- Hotel Ashutosh — Add guest_count and additional_requirements to enquiries
-- Non-destructive migration: preserves all existing records with NULL values

ALTER TABLE public.enquiries
  ADD COLUMN IF NOT EXISTS guest_count INTEGER
    CHECK (guest_count IS NULL OR (guest_count >= 1 AND guest_count <= 20)),
  ADD COLUMN IF NOT EXISTS additional_requirements TEXT
    CHECK (additional_requirements IS NULL OR char_length(additional_requirements) <= 500);
