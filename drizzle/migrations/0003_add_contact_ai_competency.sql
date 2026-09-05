ALTER TABLE public.contact_inquiries
  ADD COLUMN IF NOT EXISTS ai_competency TEXT,
  ADD COLUMN IF NOT EXISTS legal_advice_interest TEXT;