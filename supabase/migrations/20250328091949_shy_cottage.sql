/*
  # Add rating system for applications

  1. Changes
    - Add rating column for internal candidate evaluation
    - Add feedback tracking columns
    - Add feedback template support

  2. Security
    - Only employers can update ratings and feedback
*/

ALTER TABLE job_applications
ADD COLUMN rating integer CHECK (rating >= 1 AND rating <= 5),
ADD COLUMN feedback_sent boolean DEFAULT false,
ADD COLUMN feedback_sent_at timestamptz,
ADD COLUMN feedback_template text;

-- Update RLS policies
CREATE POLICY "Employers can update ratings"
ON job_applications
FOR UPDATE
TO authenticated
USING (
  EXISTS (
    SELECT 1 FROM jobs
    WHERE jobs.id = job_applications.job_id
    AND jobs.employer_id = auth.uid()
  )
)
WITH CHECK (
  EXISTS (
    SELECT 1 FROM jobs
    WHERE jobs.id = job_applications.job_id
    AND jobs.employer_id = auth.uid()
  )
);