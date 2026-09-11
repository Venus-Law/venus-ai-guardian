ALTER TABLE public.contact_inquiries
  ADD COLUMN IF NOT EXISTS role text,
  ADD COLUMN IF NOT EXISTS timeline text;