-- 1. Ensure no client role can write directly to submission tables.
--    All writes happen through validated server functions using the service role.
REVOKE INSERT, UPDATE, DELETE ON public.contact_inquiries FROM anon, authenticated;
REVOKE INSERT, UPDATE, DELETE ON public.marketing_reviews FROM anon, authenticated;
REVOKE INSERT, UPDATE, DELETE ON public.risk_assessments FROM anon, authenticated;

GRANT ALL ON public.contact_inquiries TO service_role;
GRANT ALL ON public.marketing_reviews TO service_role;
GRANT ALL ON public.risk_assessments TO service_role;

-- Explicit deny policies so intent is documented at the policy layer too.
DROP POLICY IF EXISTS "No client writes to contact inquiries" ON public.contact_inquiries;
CREATE POLICY "No client writes to contact inquiries"
  ON public.contact_inquiries FOR INSERT TO anon, authenticated WITH CHECK (false);

DROP POLICY IF EXISTS "No client writes to marketing reviews" ON public.marketing_reviews;
CREATE POLICY "No client writes to marketing reviews"
  ON public.marketing_reviews FOR INSERT TO anon, authenticated WITH CHECK (false);

DROP POLICY IF EXISTS "No client writes to risk assessments" ON public.risk_assessments;
CREATE POLICY "No client writes to risk assessments"
  ON public.risk_assessments FOR INSERT TO anon, authenticated WITH CHECK (false);

-- 2. SECURITY DEFINER function reachable by signed-in users.
--    match_kb_documents reads admin-only knowledge base rows and is called
--    exclusively from the server with the service role.
REVOKE EXECUTE ON FUNCTION public.match_kb_documents(vector, integer) FROM anon, authenticated, PUBLIC;
GRANT EXECUTE ON FUNCTION public.match_kb_documents(vector, integer) TO service_role;
