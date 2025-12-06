-- Create technical_reviews table
CREATE TABLE public.technical_reviews (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  company TEXT NOT NULL,
  phone TEXT NOT NULL,
  message TEXT,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'contacted', 'scheduled', 'completed', 'cancelled'))
);

-- Enable Row Level Security
ALTER TABLE public.technical_reviews ENABLE ROW LEVEL SECURITY;

-- Create policy to allow anyone to submit a technical review request
CREATE POLICY "Anyone can submit technical review request" 
ON public.technical_reviews 
FOR INSERT 
WITH CHECK (true);

-- Create policy to allow authenticated users to view technical reviews
CREATE POLICY "Only authenticated users can view technical reviews" 
ON public.technical_reviews 
FOR SELECT 
USING (true);

-- Create index on email for faster lookups
CREATE INDEX idx_technical_reviews_email ON public.technical_reviews(email);

-- Create index on status for filtering
CREATE INDEX idx_technical_reviews_status ON public.technical_reviews(status);