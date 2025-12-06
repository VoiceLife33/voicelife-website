-- Drop the existing insecure policy
DROP POLICY IF EXISTS "Only authenticated users can view technical reviews" ON public.technical_reviews;

-- Create a new policy that properly checks authentication
CREATE POLICY "Only authenticated users can view technical reviews"
ON public.technical_reviews
FOR SELECT
TO authenticated
USING (auth.uid() IS NOT NULL);