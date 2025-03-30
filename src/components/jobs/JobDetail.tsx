import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../auth/AuthProvider';
import { 
  Building2, MapPin, Clock, Briefcase, 
  GraduationCap, Banknote, Globe2, Calendar,
  CheckCircle2, Loader2, ArrowLeft
} from 'lucide-react';
import type { Job } from '../../types';

export default function JobDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [job, setJob] = useState<Job | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [applying, setApplying] = useState(false);
  const [applied, setApplied] = useState(false);

  useEffect(() => {
    fetchJob();
    checkIfApplied();
  }, [slug]);

  const fetchJob = async () => {
    try {
      const { data, error: fetchError } = await supabase
        .from('jobs')
        .select('*')
        .eq('slug', slug)
        .eq('status', 'published')
        .single();

      if (fetchError) throw fetchError;
      if (!data) throw new Error('Job not found');

      setJob(data);

      // Increment view count
      await supabase
        .from('jobs')
        .update({ views: (data.views || 0) + 1 })
        .eq('id', data.id);

    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch job details');
    } finally {
      setIsLoading(false);
    }
  };

  const checkIfApplied = async () => {
    if (!user) return;

    try {
      const { data } = await supabase
        .from('job_applications')
        .select('id')
        .eq('job_id', job?.id)
        .eq('user_id', user.id)
        .maybeSingle();

      setApplied(!!data);
    } catch (err) {
      console.error('Error checking application status:', err);
    }
  };

  const handleApply = async () => {
    if (!user) {
      navigate('/login', { state: { from: `/jobs/${slug}` } });
      return;
    }

    if (!job) return;

    setApplying(true);
    try {
      const { error: applyError } = await supabase
        .from('job_applications')
        .insert({
          job_id: job.id,
          user_id: user.id,
          status: 'pending',
          applied_at: new Date().toISOString(),
        });

      if (applyError) throw applyError;

      setApplied(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to apply for job');
    } finally {
      setApplying(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loader2 className="h-8 w-8 animate-spin text-[#8bc64f]" />
      </div>
    );
  }

  if (error || !job) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-8">
        <div className="bg-red-100 text-red-700 p-4 rounded-md">
          {error || 'Job not found'}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center text-gray-600 hover:text-gray-900 mb-6"
      >
        <ArrowLeft className="h-5 w-5 mr-1" />
        Back to Jobs
      </button>

      <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">{job.title}</h1>
            <div className="flex items-center text-gray-600 mb-4">
              <Building2 className="h-5 w-5 mr-2" />
              {job.company}
            </div>
            <div className="flex flex-wrap gap-4 text-sm text-gray-600">
              <div className="flex items-center">
                <MapPin className="h-4 w-4 mr-1" />
                {job.location}
              </div>
              <div className="flex items-center">
                <Briefcase className="h-4 w-4 mr-1" />
                {job.type}
              </div>
              <div className="flex items-center">
                <GraduationCap className="h-4 w-4 mr-1" />
                {job.experience_level}
              </div>
              {job.remote && (
                <div className="flex items-center">
                  <Globe2 className="h-4 w-4 mr-1" />
                  Remote
                </div>
              )}
            </div>
          </div>
          <div className="flex flex-col items-end">
            {job.salary_min && job.salary_max && (
              <div className="flex items-center text-gray-700 mb-2">
                <Banknote className="h-4 w-4 mr-1" />
                {`${job.salary_currency} ${job.salary_min.toLocaleString()} - ${job.salary_max.toLocaleString()}`}
                {job.salary_period && ` / ${job.salary_period}`}
              </div>
            )}
            <div className="flex items-center text-sm text-gray-500">
              <Clock className="h-4 w-4 mr-1" />
              Posted {new Date(job.posted).toLocaleDateString()}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-b py-4 mb-6">
          <div className="flex items-center text-sm text-gray-600">
            <Calendar className="h-4 w-4 mr-1" />
            Apply before {new Date(job.deadline).toLocaleDateString()}
          </div>
          <div className="flex items-center text-sm text-gray-600">
            <CheckCircle2 className="h-4 w-4 mr-1" />
            {job.applications_count} applications
          </div>
        </div>

        <div className="prose max-w-none mb-8">
          <h3 className="text-lg font-semibold mb-2">Job Description</h3>
          <p className="whitespace-pre-line">{job.description}</p>

          <h3 className="text-lg font-semibold mt-6 mb-2">Requirements</h3>
          <ul className="list-disc pl-5">
            {job.requirements.map((req, index) => (
              <li key={index}>{req}</li>
            ))}
          </ul>

          <h3 className="text-lg font-semibold mt-6 mb-2">Responsibilities</h3>
          <ul className="list-disc pl-5">
            {job.responsibilities.map((resp, index) => (
              <li key={index}>{resp}</li>
            ))}
          </ul>

          <h3 className="text-lg font-semibold mt-6 mb-2">Qualifications</h3>
          <ul className="list-disc pl-5">
            {job.qualifications.map((qual, index) => (
              <li key={index}>{qual}</li>
            ))}
          </ul>

          {job.benefits.length > 0 && (
            <>
              <h3 className="text-lg font-semibold mt-6 mb-2">Benefits</h3>
              <ul className="list-disc pl-5">
                {job.benefits.map((benefit, index) => (
                  <li key={index}>{benefit}</li>
                ))}
              </ul>
            </>
          )}
        </div>

        {applied ? (
          <div className="bg-green-50 text-green-700 px-4 py-3 rounded-md flex items-center">
            <CheckCircle2 className="h-5 w-5 mr-2" />
            You have already applied for this position
          </div>
        ) : (
          <button
            onClick={handleApply}
            disabled={applying}
            className="w-full bg-[#8bc64f] text-white py-3 rounded-md hover:bg-[#7ab33e] transition-colors disabled:opacity-50"
          >
            {applying ? (
              <Loader2 className="h-5 w-5 animate-spin mx-auto" />
            ) : (
              'Apply Now'
            )}
          </button>
        )}
      </div>
    </div>
  );
}