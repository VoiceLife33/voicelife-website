-- Create developer access requests table
CREATE TABLE IF NOT EXISTS public.developer_access_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  company TEXT NOT NULL,
  phone TEXT NOT NULL,
  api_tier TEXT NOT NULL,
  expected_volume TEXT NOT NULL,
  use_case TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.developer_access_requests ENABLE ROW LEVEL SECURITY;

-- Create policy to allow inserts (public form submission)
CREATE POLICY "Anyone can submit developer access requests"
  ON public.developer_access_requests
  FOR INSERT
  WITH CHECK (true);