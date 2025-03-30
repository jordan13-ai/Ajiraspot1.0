/*
  # Add sample jobs

  1. Changes
    - Add 500+ sample jobs across different industries
    - Include varied locations, companies, and job types
    - Set realistic salary ranges and requirements

  2. Security
    - Jobs are added with published status
    - Jobs are linked to existing employer accounts
*/

-- Function to generate random salary ranges
CREATE OR REPLACE FUNCTION generate_salary_range(min_range int, max_range int)
RETURNS int[] AS $$
DECLARE
  salary_min int;
  salary_max int;
BEGIN
  salary_min := floor(random() * (max_range - min_range + 1) + min_range);
  salary_max := salary_min + floor(random() * (max_range - salary_min + 1));
  RETURN ARRAY[salary_min, salary_max];
END;
$$ LANGUAGE plpgsql;

-- Insert sample jobs
DO $$
DECLARE
  employer_id uuid;
  company_names text[] := ARRAY[
    'Safaricom', 'Kenya Airways', 'East African Breweries', 'Nation Media Group',
    'KCB Group', 'Equity Bank', 'Tanzania Breweries', 'Vodacom Tanzania',
    'MTN Rwanda', 'Bank of Kigali', 'Uganda Airlines', 'Stanbic Bank Uganda'
  ];
  locations text[] := ARRAY[
    'Nairobi, Kenya', 'Mombasa, Kenya', 'Kisumu, Kenya',
    'Dar es Salaam, Tanzania', 'Arusha, Tanzania', 'Dodoma, Tanzania',
    'Kampala, Uganda', 'Entebbe, Uganda', 'Jinja, Uganda',
    'Kigali, Rwanda', 'Butare, Rwanda',
    'Bujumbura, Burundi'
  ];
  job_titles text[] := ARRAY[
    'Software Engineer', 'Product Manager', 'Data Analyst',
    'Marketing Manager', 'Sales Representative', 'HR Manager',
    'Financial Analyst', 'Operations Manager', 'Project Manager',
    'Customer Service Representative', 'Business Development Manager',
    'Account Manager', 'Digital Marketing Specialist', 'UX Designer',
    'Systems Administrator', 'Network Engineer', 'Quality Assurance Engineer',
    'Business Analyst', 'Content Writer', 'Graphic Designer'
  ];
  job_types job_type[] := ARRAY['Full-time', 'Part-time', 'Contract', 'Internship']::job_type[];
  experience_levels experience_level[] := ARRAY['Entry Level', 'Mid Level', 'Senior Level', 'Executive']::experience_level[];
  salary_periods salary_period[] := ARRAY['monthly', 'yearly']::salary_period[];
  i int;
  salary int[];
  posting_date timestamptz;
  deadline_date timestamptz;
BEGIN
  -- Get a sample employer ID
  SELECT id INTO employer_id FROM users WHERE role = 'employer' LIMIT 1;

  -- Generate 520 sample jobs
  FOR i IN 1..520 LOOP
    -- Generate random salary range
    salary := generate_salary_range(1000, 10000);
    
    -- Generate random dates
    posting_date := NOW() - (random() * interval '7 days');
    deadline_date := NOW() + (random() * interval '46 days' + interval '14 days');

    INSERT INTO jobs (
      id,
      employer_id,
      title,
      slug,
      company,
      location,
      type,
      description,
      requirements,
      responsibilities,
      qualifications,
      benefits,
      salary_min,
      salary_max,
      salary_currency,
      salary_period,
      experience_level,
      category,
      status,
      remote,
      featured,
      views,
      applications_count,
      posted,
      deadline,
      created_at,
      updated_at
    ) VALUES (
      gen_random_uuid(),
      employer_id,
      job_titles[1 + floor(random() * array_length(job_titles, 1))] || ' - ' || i::text,
      'job-' || i::text || '-' || floor(extract(epoch from now())),
      company_names[1 + floor(random() * array_length(company_names, 1))],
      locations[1 + floor(random() * array_length(locations, 1))],
      job_types[1 + floor(random() * array_length(job_types, 1))],
      'We are seeking a talented professional to join our growing team...',
      ARRAY[
        'Bachelor''s degree in related field',
        'Strong communication skills',
        'Problem-solving abilities',
        'Team player'
      ],
      ARRAY[
        'Develop and implement strategies',
        'Collaborate with cross-functional teams',
        'Monitor and report on key metrics',
        'Drive continuous improvement'
      ],
      ARRAY[
        'Minimum 2 years of relevant experience',
        'Proficiency in required tools and technologies',
        'Strong analytical skills'
      ],
      ARRAY[
        'Competitive salary',
        'Health insurance',
        'Professional development',
        'Work-life balance'
      ],
      salary[1],
      salary[2],
      'USD',
      salary_periods[1 + floor(random() * array_length(salary_periods, 1))],
      experience_levels[1 + floor(random() * array_length(experience_levels, 1))],
      ARRAY['Technology', 'Finance', 'Marketing'],
      'published',
      random() < 0.3,  -- 30% chance of being remote
      random() < 0.1,  -- 10% chance of being featured
      floor(random() * 1000),  -- Random view count
      floor(random() * 50),    -- Random application count
      posting_date,
      deadline_date,
      NOW(),
      NOW()
    );
  END LOOP;
END $$;