-- Fix RLS policies for waitlist table
-- Drop the overly permissive policy that allows any authenticated user to read
DROP POLICY IF EXISTS "Only authenticated users can view waitlist" ON public.waitlist;

-- Create a secure policy that only allows service role to read waitlist entries
CREATE POLICY "Service role can read waitlist"
ON public.waitlist
FOR SELECT
USING (auth.role() = 'service_role');

-- Fix RLS policies for technical_reviews table
-- Drop the policy that allows any authenticated user to read sensitive data
DROP POLICY IF EXISTS "Only authenticated users can view technical reviews" ON public.technical_reviews;

-- Create a secure policy that only allows service role to read technical reviews
CREATE POLICY "Service role can read technical reviews"
ON public.technical_reviews
FOR SELECT
USING (auth.role() = 'service_role');

-- Fix RLS policies for licensing_kit_requests table
-- Add explicit SELECT policy for defense-in-depth protection
CREATE POLICY "Service role can read licensing requests"
ON public.licensing_kit_requests
FOR SELECT
USING (auth.role() = 'service_role');