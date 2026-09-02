CREATE TABLE public.community_products (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  brand TEXT,
  category TEXT NOT NULL,
  active_chemicals TEXT[] NOT NULL DEFAULT '{}',
  purpose TEXT,
  description TEXT,
  safe_limit TEXT,
  dosage_notes TEXT,
  precautions TEXT[] NOT NULL DEFAULT '{}',
  contraindications TEXT[] NOT NULL DEFAULT '{}',
  alternatives JSONB NOT NULL DEFAULT '[]'::jsonb,
  hazard TEXT NOT NULL DEFAULT 'Moderate',
  image_url TEXT,
  source TEXT NOT NULL DEFAULT 'web',
  submitted_by TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

GRANT SELECT, INSERT ON public.community_products TO anon;
GRANT SELECT, INSERT ON public.community_products TO authenticated;
GRANT ALL ON public.community_products TO service_role;

ALTER TABLE public.community_products ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view community products"
  ON public.community_products FOR SELECT
  USING (true);

CREATE POLICY "Anyone can add community products"
  ON public.community_products FOR INSERT
  WITH CHECK (true);