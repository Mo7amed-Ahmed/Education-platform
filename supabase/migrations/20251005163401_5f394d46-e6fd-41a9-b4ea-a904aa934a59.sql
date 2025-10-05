-- Create enrollments table for course registrations
CREATE TABLE IF NOT EXISTS public.enrollments (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  full_name TEXT NOT NULL,
  governorate TEXT NOT NULL,
  phone TEXT NOT NULL,
  course_id INTEGER NOT NULL,
  course_title TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  status TEXT DEFAULT 'pending' NOT NULL
);

-- Enable Row Level Security
ALTER TABLE public.enrollments ENABLE ROW LEVEL SECURITY;

-- Create policy for admins to view all enrollments
CREATE POLICY "Allow public insert enrollments"
  ON public.enrollments
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- Create policy for admins to view enrollments (we'll add admin role later)
CREATE POLICY "Allow authenticated users to view enrollments"
  ON public.enrollments
  FOR SELECT
  TO authenticated
  USING (true);

-- Add index for better query performance
CREATE INDEX idx_enrollments_created_at ON public.enrollments(created_at DESC);
CREATE INDEX idx_enrollments_status ON public.enrollments(status);