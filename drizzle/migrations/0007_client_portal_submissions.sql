ALTER TABLE public.contact_inquiries
  ADD COLUMN IF NOT EXISTS submitted_by uuid,
  ADD COLUMN IF NOT EXISTS review_status text NOT NULL DEFAULT 'pending',
  ADD COLUMN IF NOT EXISTS admin_note text,
  ADD COLUMN IF NOT EXISTS reviewed_at timestamptz;

ALTER TABLE public.risk_assessments
  ADD COLUMN IF NOT EXISTS submitted_by uuid,
  ADD COLUMN IF NOT EXISTS review_status text NOT NULL DEFAULT 'pending',
  ADD COLUMN IF NOT EXISTS admin_note text,
  ADD COLUMN IF NOT EXISTS reviewed_at timestamptz;

CREATE INDEX IF NOT EXISTS contact_inquiries_submitted_by_idx ON public.contact_inquiries (submitted_by, created_at DESC);
CREATE INDEX IF NOT EXISTS risk_assessments_submitted_by_idx ON public.risk_assessments (submitted_by, created_at DESC);

GRANT UPDATE ON public.contact_inquiries TO authenticated;
GRANT UPDATE ON public.risk_assessments TO authenticated;

DROP POLICY IF EXISTS "Users can view own inquiries" ON public.contact_inquiries;
CREATE POLICY "Users can view own inquiries" ON public.contact_inquiries
  FOR SELECT TO authenticated
  USING (auth.uid() = submitted_by);

DROP POLICY IF EXISTS "Users can view own assessments" ON public.risk_assessments;
CREATE POLICY "Users can view own assessments" ON public.risk_assessments
  FOR SELECT TO authenticated
  USING (auth.uid() = submitted_by);

DROP POLICY IF EXISTS "Admins can review inquiries" ON public.contact_inquiries;
CREATE POLICY "Admins can review inquiries" ON public.contact_inquiries
  FOR UPDATE TO authenticated
  USING (public.has_role(auth.uid(), 'admin'::public.app_role))
  WITH CHECK (public.has_role(auth.uid(), 'admin'::public.app_role));

DROP POLICY IF EXISTS "Admins can review assessments" ON public.risk_assessments;
CREATE POLICY "Admins can review assessments" ON public.risk_assessments
  FOR UPDATE TO authenticated
  USING (public.has_role(auth.uid(), 'admin'::public.app_role))
  WITH CHECK (public.has_role(auth.uid(), 'admin'::public.app_role));