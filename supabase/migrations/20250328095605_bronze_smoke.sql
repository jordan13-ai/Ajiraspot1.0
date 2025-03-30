/*
  # Add sample jobs data

  1. Changes
    - Create sample jobs for testing
    - Add realistic job descriptions and requirements
    - Set proper deadlines and salary ranges
    - Ensure unique slugs by appending timestamp

  2. Security
    - Use existing employer accounts
    - Maintain data integrity
*/

-- Insert sample jobs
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
) VALUES
  (
    gen_random_uuid(),
    (SELECT id FROM users WHERE role = 'employer' LIMIT 1),
    'Short-term Consultancy Opportunity',
    'short-term-consultancy-opportunity-' || floor(extract(epoch from now())),
    'Pestalozzi Children''s Foundation',
    'Dar es Salaam, Tanzania',
    'Contract',
    'We are seeking a qualified consultant to support our educational initiatives in Tanzania.',
    ARRAY[
      'Strong background in education or related field',
      'Experience with NGOs and educational programs',
      'Excellent analytical and report writing skills',
      'Proficiency in English and Swahili'
    ],
    ARRAY[
      'Conduct needs assessment of educational programs',
      'Develop recommendations for program improvement',
      'Engage with stakeholders and gather feedback',
      'Prepare comprehensive report with findings'
    ],
    ARRAY[
      'Master''s degree in Education, Social Sciences, or related field',
      'Minimum 5 years experience in education sector',
      'Previous consulting experience with NGOs'
    ],
    ARRAY[
      'Competitive consulting fee',
      'Flexible working arrangements',
      'Opportunity to impact education in Tanzania'
    ],
    3000,
    5000,
    'USD',
    'monthly',
    'Senior Level',
    ARRAY['Education', 'Consulting'],
    'published',
    false,
    true,
    0,
    0,
    NOW(),
    '2025-04-04',
    NOW(),
    NOW()
  ),
  (
    gen_random_uuid(),
    (SELECT id FROM users WHERE role = 'employer' LIMIT 1),
    'Credit MIS & Governance Officer',
    'credit-mis-governance-officer-' || floor(extract(epoch from now())),
    'Exim Bank (Tanzania) Limited',
    'Dar es Salaam, Tanzania',
    'Full-time',
    'Join our growing team as a Credit MIS & Governance Officer to strengthen our credit risk management framework.',
    ARRAY[
      'Strong understanding of banking regulations',
      'Experience with credit risk management systems',
      'Excellent analytical and problem-solving skills',
      'Knowledge of banking MIS systems'
    ],
    ARRAY[
      'Monitor credit portfolio performance',
      'Prepare credit risk reports',
      'Ensure compliance with credit policies',
      'Maintain credit risk management systems'
    ],
    ARRAY[
      'Bachelor''s degree in Banking, Finance, or related field',
      'Minimum 3 years experience in banking sector',
      'Professional certification in risk management (preferred)'
    ],
    ARRAY[
      'Competitive salary package',
      'Health insurance',
      'Performance bonuses',
      'Career development opportunities'
    ],
    2500,
    4000,
    'USD',
    'monthly',
    'Mid Level',
    ARRAY['Finance', 'Banking'],
    'published',
    false,
    false,
    0,
    0,
    NOW(),
    '2025-04-10',
    NOW(),
    NOW()
  ),
  (
    gen_random_uuid(),
    (SELECT id FROM users WHERE role = 'employer' LIMIT 1),
    'Vocational Skills Training Development Coordinator',
    'vocational-skills-training-development-coordinator-' || floor(extract(epoch from now())),
    'Swisscontact',
    'Dar es Salaam, Tanzania',
    'Full-time',
    'Lead our vocational skills training initiatives to empower youth with practical skills for employment.',
    ARRAY[
      'Experience in vocational training program development',
      'Strong project management skills',
      'Knowledge of East African labor market',
      'Excellent stakeholder management abilities'
    ],
    ARRAY[
      'Develop training curricula',
      'Coordinate with training partners',
      'Monitor program effectiveness',
      'Report on program outcomes'
    ],
    ARRAY[
      'Master''s degree in Education or related field',
      'Minimum 5 years experience in vocational training',
      'Proven track record in program development'
    ],
    ARRAY[
      'Competitive salary',
      'Health and life insurance',
      'Professional development',
      'International work environment'
    ],
    3500,
    5500,
    'USD',
    'monthly',
    'Senior Level',
    ARRAY['Education', 'Training'],
    'published',
    false,
    true,
    0,
    0,
    NOW(),
    '2025-04-09',
    NOW(),
    NOW()
  );