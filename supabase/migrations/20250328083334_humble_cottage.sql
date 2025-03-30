/*
  # Initial Schema for Ajiraspot

  1. New Tables
    - users (extends Supabase auth.users)
    - jobs
    - job_applications
    - subscriptions
    - education
    - skills
    - user_skills
    - job_skills

  2. Security
    - Enable RLS on all tables
    - Add policies for authenticated users
    - Add policies for employers
    - Add policies for admins

  3. Changes
    - Initial schema creation
    - Core tables for MVP functionality
*/

-- Create custom types
CREATE TYPE user_role AS ENUM ('jobseeker', 'employer', 'admin');
CREATE TYPE job_type AS ENUM ('Full-time', 'Part-time', 'Contract', 'Internship');
CREATE TYPE experience_level AS ENUM ('Entry Level', 'Mid Level', 'Senior Level', 'Executive');
CREATE TYPE job_status AS ENUM ('draft', 'published', 'closed');
CREATE TYPE application_status AS ENUM ('pending', 'reviewed', 'shortlisted', 'rejected', 'hired');
CREATE TYPE subscription_plan AS ENUM ('free', 'basic', 'premium', 'enterprise');
CREATE TYPE subscription_status AS ENUM ('active', 'cancelled', 'expired');
CREATE TYPE salary_period AS ENUM ('hourly', 'monthly', 'yearly');

-- Create users table
CREATE TABLE users (
  id uuid PRIMARY KEY REFERENCES auth.users(id),
  role user_role NOT NULL DEFAULT 'jobseeker',
  name text NOT NULL,
  email text NOT NULL UNIQUE,
  avatar_url text,
  phone text,
  location text,
  bio text,
  resume_url text,
  linkedin_url text,
  github_url text,
  portfolio_url text,
  company text,
  company_size text,
  company_industry text,
  company_website text,
  status text DEFAULT 'active',
  email_verified boolean DEFAULT false,
  phone_verified boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  last_login timestamptz
);

-- Create jobs table
CREATE TABLE jobs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  employer_id uuid REFERENCES users(id) NOT NULL,
  title text NOT NULL,
  slug text NOT NULL UNIQUE,
  company text NOT NULL,
  location text NOT NULL,
  type job_type NOT NULL,
  description text NOT NULL,
  requirements text[] NOT NULL DEFAULT '{}',
  responsibilities text[] NOT NULL DEFAULT '{}',
  qualifications text[] NOT NULL DEFAULT '{}',
  benefits text[] NOT NULL DEFAULT '{}',
  salary_min integer,
  salary_max integer,
  salary_currency text DEFAULT 'USD',
  salary_period salary_period,
  experience_level experience_level NOT NULL,
  category text[] NOT NULL DEFAULT '{}',
  status job_status NOT NULL DEFAULT 'draft',
  remote boolean DEFAULT false,
  featured boolean DEFAULT false,
  views integer DEFAULT 0,
  applications_count integer DEFAULT 0,
  posted timestamptz DEFAULT now(),
  deadline timestamptz NOT NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create job applications table
CREATE TABLE job_applications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  job_id uuid REFERENCES jobs(id) NOT NULL,
  user_id uuid REFERENCES users(id) NOT NULL,
  status application_status NOT NULL DEFAULT 'pending',
  cover_letter text,
  resume_url text,
  employer_notes text,
  interview_date timestamptz,
  interview_status text,
  applied_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create subscriptions table
CREATE TABLE subscriptions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES users(id) NOT NULL,
  plan subscription_plan NOT NULL DEFAULT 'free',
  status subscription_status NOT NULL DEFAULT 'active',
  start_date timestamptz NOT NULL DEFAULT now(),
  end_date timestamptz NOT NULL,
  auto_renew boolean DEFAULT false,
  payment_method text,
  amount numeric(10,2) NOT NULL,
  currency text NOT NULL DEFAULT 'USD'
);

-- Create education table
CREATE TABLE education (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES users(id) NOT NULL,
  school text NOT NULL,
  degree text NOT NULL,
  field text NOT NULL,
  start_date date NOT NULL,
  end_date date,
  current boolean DEFAULT false,
  description text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create skills table
CREATE TABLE skills (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL UNIQUE,
  category text,
  created_at timestamptz DEFAULT now()
);

-- Create user_skills table
CREATE TABLE user_skills (
  user_id uuid REFERENCES users(id) NOT NULL,
  skill_id uuid REFERENCES skills(id) NOT NULL,
  level integer CHECK (level BETWEEN 1 AND 5),
  years_of_experience numeric(4,1),
  PRIMARY KEY (user_id, skill_id)
);

-- Create job_skills table
CREATE TABLE job_skills (
  job_id uuid REFERENCES jobs(id) NOT NULL,
  skill_id uuid REFERENCES skills(id) NOT NULL,
  required boolean DEFAULT true,
  PRIMARY KEY (job_id, skill_id)
);

-- Enable Row Level Security
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE jobs ENABLE ROW LEVEL SECURITY;
ALTER TABLE job_applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE subscriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE education ENABLE ROW LEVEL SECURITY;
ALTER TABLE skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE job_skills ENABLE ROW LEVEL SECURITY;

-- Create policies

-- Users policies
CREATE POLICY "Users can view their own profile"
  ON users FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile"
  ON users FOR UPDATE
  TO authenticated
  USING (auth.uid() = id);

-- Jobs policies
CREATE POLICY "Anyone can view published jobs"
  ON jobs FOR SELECT
  USING (status = 'published');

CREATE POLICY "Employers can manage their own jobs"
  ON jobs FOR ALL
  TO authenticated
  USING (employer_id = auth.uid());

-- Job applications policies
CREATE POLICY "Job seekers can view their own applications"
  ON job_applications FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

CREATE POLICY "Employers can view applications for their jobs"
  ON job_applications FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM jobs
      WHERE jobs.id = job_applications.job_id
      AND jobs.employer_id = auth.uid()
    )
  );

CREATE POLICY "Job seekers can create applications"
  ON job_applications FOR INSERT
  TO authenticated
  WITH CHECK (user_id = auth.uid());

-- Education policies
CREATE POLICY "Users can manage their own education"
  ON education FOR ALL
  TO authenticated
  USING (user_id = auth.uid());

-- Skills policies
CREATE POLICY "Anyone can view skills"
  ON skills FOR SELECT
  TO authenticated
  USING (true);

-- User skills policies
CREATE POLICY "Users can manage their own skills"
  ON user_skills FOR ALL
  TO authenticated
  USING (user_id = auth.uid());

-- Job skills policies
CREATE POLICY "Anyone can view job skills"
  ON job_skills FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Employers can manage their job skills"
  ON job_skills FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM jobs
      WHERE jobs.id = job_skills.job_id
      AND jobs.employer_id = auth.uid()
    )
  );

-- Create indexes for better performance
CREATE INDEX jobs_employer_id_idx ON jobs(employer_id);
CREATE INDEX jobs_status_idx ON jobs(status);
CREATE INDEX jobs_posted_idx ON jobs(posted);
CREATE INDEX job_applications_job_id_idx ON job_applications(job_id);
CREATE INDEX job_applications_user_id_idx ON job_applications(user_id);
CREATE INDEX education_user_id_idx ON education(user_id);
CREATE INDEX user_skills_user_id_idx ON user_skills(user_id);
CREATE INDEX job_skills_job_id_idx ON job_skills(job_id);

-- Create functions
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create triggers
CREATE TRIGGER update_users_updated_at
  BEFORE UPDATE ON users
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER update_jobs_updated_at
  BEFORE UPDATE ON jobs
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER update_job_applications_updated_at
  BEFORE UPDATE ON job_applications
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER update_education_updated_at
  BEFORE UPDATE ON education
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at();