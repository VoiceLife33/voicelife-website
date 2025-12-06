-- Create investor_access table to track authorized investors
CREATE TABLE public.investor_access (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  investor_type TEXT NOT NULL CHECK (investor_type IN ('reg_d', 'reg_s', 'both')),
  company_name TEXT,
  accreditation_verified BOOLEAN DEFAULT false,
  access_granted_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(user_id)
);

-- Enable RLS
ALTER TABLE public.investor_access ENABLE ROW LEVEL SECURITY;

-- Investors can view their own access
CREATE POLICY "Investors can view own access"
ON public.investor_access
FOR SELECT
TO authenticated
USING (auth.uid() = user_id);

-- Only service role can insert/update investor access
CREATE POLICY "Service role can manage investor access"
ON public.investor_access
FOR ALL
TO service_role
USING (true)
WITH CHECK (true);

-- Create function to check if user has investor access
CREATE OR REPLACE FUNCTION public.has_investor_access(
  _user_id UUID,
  _investor_type TEXT DEFAULT NULL
)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.investor_access
    WHERE user_id = _user_id
      AND accreditation_verified = true
      AND (_investor_type IS NULL OR investor_type = _investor_type OR investor_type = 'both')
  )
$$;