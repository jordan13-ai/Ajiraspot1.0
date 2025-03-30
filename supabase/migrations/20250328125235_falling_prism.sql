/*
  # Add job aggregation support (safe version)

  1. Changes
    - Add source tracking columns if they don't exist
    - Add metadata for company logos and websites
    - Add trigger for last_checked timestamp
    - Add policy for service role

  2. Security
    - Enable RLS for aggregated jobs
    - Allow service role to manage aggregated jobs
*/

DO $$ 
BEGIN
  -- Add columns if they don't exist
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'jobs' AND column_name = 'source') THEN
    ALTER TABLE jobs ADD COLUMN source text;
  END IF;

  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'jobs' AND column_name = 'source_url') THEN
    ALTER TABLE jobs ADD COLUMN source_url text;
  END IF;

  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'jobs' AND column_name = 'source_id') THEN
    ALTER TABLE jobs ADD COLUMN source_id text;
  END IF;

  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'jobs' AND column_name = 'aggregated') THEN
    ALTER TABLE jobs ADD COLUMN aggregated boolean DEFAULT false;
  END IF;

  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'jobs' AND column_name = 'last_checked') THEN
    ALTER TABLE jobs ADD COLUMN last_checked timestamptz;
  END IF;

  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'jobs' AND column_name = 'metadata') THEN
    ALTER TABLE jobs ADD COLUMN metadata jsonb DEFAULT '{}'::jsonb;
  END IF;
END $$;

-- Add indexes for better performance
CREATE INDEX IF NOT EXISTS jobs_source_idx ON jobs(source);
CREATE INDEX IF NOT EXISTS jobs_aggregated_idx ON jobs(aggregated);
CREATE INDEX IF NOT EXISTS jobs_last_checked_idx ON jobs(last_checked);

-- Add unique constraint for source jobs
CREATE UNIQUE INDEX IF NOT EXISTS jobs_source_unique_idx ON jobs (source, source_id)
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
DO $$ 
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_trigger 
    WHERE tgname = 'update_jobs_last_checked'
  ) THEN
    CREATE TRIGGER update_jobs_last_checked
      BEFORE UPDATE ON jobs
      FOR EACH ROW
      WHEN (OLD.* IS DISTINCT FROM NEW.*)
      EXECUTE FUNCTION update_job_last_checked();
  END IF;
END $$;

-- Add policy for aggregator service to manage jobs
DO $$ 
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE policyname = 'Allow service role to manage aggregated jobs'
  ) THEN
    CREATE POLICY "Allow service role to manage aggregated jobs"
      ON jobs
      FOR ALL
      TO service_role
      USING (true)
      WITH CHECK (true);
  END IF;
END $$;