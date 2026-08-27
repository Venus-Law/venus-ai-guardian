CREATE TABLE public.marketing_reviews (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  material_type TEXT NOT NULL,
  jurisdiction TEXT NOT NULL,
  content TEXT NOT NULL,
  risk_level TEXT NOT NULL,
  risk_score INTEGER NOT NULL,
  summary TEXT NOT NULL,
  result JSONB NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

GRANT SELECT, DELETE ON public.marketing_reviews TO authenticated;
GRANT ALL ON public.marketing_reviews TO service_role;

ALTER TABLE public.marketing_reviews ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can view marketing reviews"
ON public.marketing_reviews FOR SELECT TO authenticated
USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can delete marketing reviews"
ON public.marketing_reviews FOR DELETE TO authenticated
USING (public.has_role(auth.uid(), 'admin'));

CREATE INDEX marketing_reviews_created_at_idx ON public.marketing_reviews (created_at DESC);