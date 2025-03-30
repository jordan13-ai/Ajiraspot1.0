/*
  # Add job aggregation support

  1. New Fields
    - Add source tracking fields to jobs table
    - Add external URL field for original job posting
    - Add metadata fields for aggregated jobs

  2. Changes
    - Add indexes for better performance
    - Add constraints for data integrity
*/

-- Add new columns to jobs table
ALTER TABLE jobs
ADD COLUMN source text,
ADD COLUMN source_url text,
ADD COLUMN source_id text,
ADD COLUMN aggregated boolean DEFAULT false,
ADD COLUMN last_checked timestamptz,
ADD COLUMN metadata jsonb DEFAULT '{}'::jsonb;

-- Add indexes for better performance
CREATE INDEX jobs_source_idx ON jobs(source);
CREATE INDEX jobs_aggregated_idx ON jobs(aggregated);
CREATE INDEX jobs_last_checked_idx ON jobs(last_checked);

-- Add unique constraint for source jobs
CREATE UNIQUE INDEX jobs_source_unique_idx ON jobs (source, source_id)
WHERE source IS NOT NULL AND source_id IS NOT NULL;

-- Create function to update last_checked timestamp
CREATE OR REPLACE FUNCTION update_job_last_checked()
RETURNS TRIGGER AS $$
BEGIN
  NEW.last_checked = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger to automatically update last_checked
CREATE TRIGGER update_jobs_last_checked
  BEFORE UPDATE ON jobs
  FOR EACH ROW
  WHEN (OLD.* IS DISTINCT FROM NEW.*)
  EXECUTE FUNCTION update_job_last_checked();

-- Add policy for aggregator service to manage jobs
CREATE POLICY "Allow service role to manage aggregated jobs"
  ON jobs
  FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);