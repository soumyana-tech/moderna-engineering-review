CREATE TABLE public.enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  full_name text NOT NULL,
  company_name text NOT NULL DEFAULT '',
  email text NOT NULL,
  phone text NOT NULL,
  project_location text NOT NULL,
  required_service text NOT NULL,
  project_description text NOT NULL,
  drawing_paths text[] NOT NULL DEFAULT '{}'
);
CREATE INDEX enquiries_created_at_idx ON public.enquiries (created_at DESC);
GRANT ALL ON public.enquiries TO service_role;
ALTER TABLE public.enquiries ENABLE ROW LEVEL SECURITY;