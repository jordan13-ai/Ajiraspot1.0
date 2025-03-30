import { createClient } from 'npm:@supabase/supabase-js@2.39.7';
import { parse } from 'npm:node-html-parser@6.1.12';
import { z } from 'npm:zod@3.22.4';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
};

// Schema for job data validation
const jobSchema = z.object({
  title: z.string(),
  company: z.string(),
  location: z.string(),
  description: z.string(),
  type: z.enum(['Full-time', 'Part-time', 'Contract', 'Internship']),
  salary_min: z.number().optional(),
  salary_max: z.number().optional(),
  experience_level: z.enum(['Entry Level', 'Mid Level', 'Senior Level', 'Executive']),
  url: z.string().url(),
  source: z.string(),
  company_logo: z.string().url().optional(),
  company_website: z.string().url().optional(),
  source_id: z.string(),
});

type JobData = z.infer<typeof jobSchema>;

// Sources configuration
const sources = [
  {
    name: 'DProz',
    url: 'https://dproz.com/jobs',
    scraper: async (html: string) => {
      const root = parse(html);
      const jobs: JobData[] = [];

      const listings = root.querySelectorAll('.job-listing');
      for (const listing of listings) {
        try {
          const jobUrl = listing.querySelector('.job-link')?.getAttribute('href') || '';
          const jobId = jobUrl.split('/').pop() || '';
          
          // Fetch detailed job page
          const jobResponse = await fetch(`https://dproz.com/jobs/${jobId}`);
          const jobHtml = await jobResponse.text();
          const jobPage = parse(jobHtml);
          
          const job = {
            title: listing.querySelector('.job-title')?.text?.trim() || '',
            company: listing.querySelector('.company-name')?.text?.trim() || '',
            location: listing.querySelector('.location')?.text?.trim() || '',
            description: jobPage.querySelector('.job-description')?.text?.trim() || '',
            type: determineJobType(listing.querySelector('.job-type')?.text?.trim() || ''),
            experience_level: determineExperienceLevel(jobPage.querySelector('.experience-level')?.text?.trim() || ''),
            url: `https://dproz.com/jobs/${jobId}`,
            source: 'DProz',
            source_id: jobId,
            company_logo: listing.querySelector('.company-logo')?.getAttribute('src') || undefined,
            company_website: listing.querySelector('.company-website')?.getAttribute('href') || undefined,
          };

          const result = jobSchema.safeParse(job);
          if (result.success) {
            jobs.push(result.data);
          }
        } catch (error) {
          console.error('Error parsing job listing:', error);
        }
      }

      return jobs;
    }
  },
  {
    name: 'Fuzu',
    url: 'https://www.fuzu.com/kenya/jobs',
    scraper: async (html: string) => {
      const root = parse(html);
      const jobs: JobData[] = [];

      const listings = root.querySelectorAll('.job-listing');
      for (const listing of listings) {
        try {
          const job = {
            title: listing.querySelector('.job-title')?.text?.trim() || '',
            company: listing.querySelector('.company-name')?.text?.trim() || '',
            location: listing.querySelector('.location')?.text?.trim() || '',
            description: listing.querySelector('.description')?.text?.trim() || '',
            type: 'Full-time' as const,
            experience_level: 'Mid Level' as const,
            url: listing.querySelector('a')?.getAttribute('href') || '',
            source: 'Fuzu',
          };

          const result = jobSchema.safeParse(job);
          if (result.success) {
            jobs.push(result.data);
          }
        } catch (error) {
          console.error('Error parsing job listing:', error);
        }
      }

      return jobs;
    }
  },
  // Add more sources here
];

function determineJobType(type: string): 'Full-time' | 'Part-time' | 'Contract' | 'Internship' {
  type = type.toLowerCase();
  if (type.includes('full')) return 'Full-time';
  if (type.includes('part')) return 'Part-time';
  if (type.includes('contract')) return 'Contract';
  if (type.includes('intern')) return 'Internship';
  return 'Full-time'; // Default
}

function determineExperienceLevel(level: string): 'Entry Level' | 'Mid Level' | 'Senior Level' | 'Executive' {
  level = level.toLowerCase();
  if (level.includes('entry') || level.includes('junior')) return 'Entry Level';
  if (level.includes('mid') || level.includes('intermediate')) return 'Mid Level';
  if (level.includes('senior') || level.includes('lead')) return 'Senior Level';
  if (level.includes('executive') || level.includes('director')) return 'Executive';
  return 'Mid Level'; // Default
}

async function fetchJobsFromSource(source: typeof sources[0]) {
  try {
    const response = await fetch(source.url);
    const html = await response.text();
    return await source.scraper(html);
  } catch (error) {
    console.error(`Error fetching jobs from ${source.name}:`, error);
    return [];
  }
}

async function processJobs(jobs: JobData[], supabase: ReturnType<typeof createClient>) {
  for (const job of jobs) {
    try {
      // Generate a slug from the title
      const slug = job.title
        .toLowerCase()
        .replace(/[^\w\s]/g, '')
        .replace(/\s+/g, '-');

      // Check if job already exists
      const { data: existing } = await supabase
        .from('jobs')
        .select('id')
        .eq('slug', `${slug}-${job.source.toLowerCase()}`)
        .maybeSingle();

      if (!existing) {
        // Insert new job
        const { error: insertError } = await supabase
          .from('jobs')
          .insert({
            title: job.title,
            company: job.company,
            location: job.location,
            description: job.description,
            type: job.type,
            salary_min: job.salary_min,
            salary_max: job.salary_max,
            experience_level: job.experience_level,
            slug: `${slug}-${job.source.toLowerCase()}`,
            source: job.source,
            source_url: job.url,
            source_id: job.source_id,
            aggregated: true,
            status: 'published',
            posted: new Date().toISOString(),
            deadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(), // 30 days from now
            employer_id: (await supabase.auth.getUser()).data.user?.id,
            metadata: {
              company_logo: job.company_logo,
              company_website: job.company_website
            }
          });

        if (insertError) {
          throw insertError;
        }
      }
    } catch (error) {
      console.error('Error processing job:', error);
    }
  }
}

async function cleanupExpiredJobs(supabase: ReturnType<typeof createClient>) {
  try {
    const { error } = await supabase
      .from('jobs')
      .update({ status: 'closed' })
      .lt('deadline', new Date().toISOString())
      .eq('status', 'published');

    if (error) throw error;
  } catch (error) {
    console.error('Error cleaning up expired jobs:', error);
  }
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    );

    // Fetch jobs from all sources
    const allJobs = await Promise.all(
      sources.map(source => fetchJobsFromSource(source))
    );

    // Process all fetched jobs
    await Promise.all(
      allJobs.flat().map(jobs => processJobs([jobs], supabase))
    );

    // Clean up expired jobs
    await cleanupExpiredJobs(supabase);

    return new Response(
      JSON.stringify({ 
        message: 'Job aggregation completed successfully',
        jobsProcessed: allJobs.flat().length
      }),
      {
        headers: {
          'Content-Type': 'application/json',
          ...corsHeaders,
        },
      }
    );
  } catch (error) {
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: {
          'Content-Type': 'application/json',
          ...corsHeaders,
        },
      }
    );
  }
});