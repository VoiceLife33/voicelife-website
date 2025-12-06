-- Create licensing_kit_requests table
CREATE TABLE IF NOT EXISTS public.licensing_kit_requests (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  company TEXT NOT NULL,
  phone TEXT NOT NULL,
  job_title TEXT,
  company_size TEXT,
  industry TEXT NOT NULL,
  interest_area TEXT NOT NULL,
  message TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.licensing_kit_requests ENABLE ROW LEVEL SECURITY;

-- Create policy to allow inserts from anyone (for the form submission)
CREATE POLICY "Allow public insert" ON public.licensing_kit_requests
  FOR INSERT
  TO anon
  WITH CHECK (true);

-- Create index on email and created_at for performance
CREATE INDEX idx_licensing_kit_requests_email ON public.licensing_kit_requests(email);
CREATE INDEX idx_licensing_kit_requests_created_at ON public.licensing_kit_requests(created_at DESC);