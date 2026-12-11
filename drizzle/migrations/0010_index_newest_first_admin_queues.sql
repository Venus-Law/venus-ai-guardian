CREATE INDEX IF NOT EXISTS contact_inquiries_created_at_idx ON public.contact_inquiries (created_at DESC);
CREATE INDEX IF NOT EXISTS proposals_created_at_idx ON public.proposals (created_at DESC);
CREATE INDEX IF NOT EXISTS clients_updated_at_idx ON public.clients (updated_at DESC);