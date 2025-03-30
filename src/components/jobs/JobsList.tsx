import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../auth/AuthProvider';
import { 
  Building2, Calendar, Eye, Users, 
  Pencil, Trash2, Loader2, AlertCircle,
  CheckCircle2, XCircle, Clock
} from 'lucide-react';
import type { Job } from '../../types';

const statusColors = {
  draft: 'bg-gray-100 text-gray-800',
  published: 'bg-green-100 text-green-800',
  closed: 'bg-red-100 text-red-800',
};

const statusIcons = {
  draft: Clock,
  published: CheckCircle2,
  closed: XCircle,
};

export default function JobsList() {
  const { user } = useAuth();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  useEffect(() => {
    if (user) {
      fetchJobs();
    }
  }, [user]);

  const fetchJobs = async () => {
    try {
      const { data, error: fetchError } = await supabase
        .from('jobs')
        .select('*')
        .eq('employer_id', user?.id)
        .order('created_at', { ascending: false });

      if (fetchError) throw fetchError;

      setJobs(data || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch jobs');
    } finally {
      setIsLoading(false);
    }
  };

  const handleStatusChange = async (jobId: string, newStatus: 'draft' | 'published' | 'closed') => {
    try {
      const { error: updateError } = await supabase
        .from('jobs')
        .update({ status: newStatus })
        .eq('id', jobId);

      if (updateError) throw updateError;

      setJobs(jobs.map(job => 
        job.id === jobId ? { ...job, status: newStatus } : job
      ));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update job status');
    }
  };

  const handleDelete = async (jobId: string) => {
    if (!confirm('Are you sure you want to delete this job posting?')) return;

    setDeletingId(jobId);
    try {
      const { error: deleteError } = await supabase
        .from('jobs')
        .delete()
        .eq('id', jobId);

      if (deleteError) throw deleteError;

      setJobs(jobs.filter(job => job.id !== jobId));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete job');
    } finally {
      setDeletingId(null);
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loader2 className="h-8 w-8 animate-spin text-[#8bc64f]" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-4xl mx-auto p-4">
        <div className="bg-red-100 text-red-700 p-4 rounded-md flex items-center">
          <AlertCircle className="h-5 w-5 mr-2" />
          {error}
        </div>
      </div>
    );
  }

  if (jobs.length === 0) {
    return (
      <div className="max-w-4xl mx-auto p-4 text-center">
        <div className="bg-gray-50 rounded-lg p-8">
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            No jobs posted yet
          </h3>
          <p className="text-gray-600 mb-4">
            Start posting jobs to attract the best talent
          </p>
          <Link
            to="/post-job"
            className="inline-flex items-center bg-[#8bc64f] text-white px-4 py-2 rounded-md hover:bg-[#7ab33e]"
          >
            Post Your First Job
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-4">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">My Job Postings</h2>
        <Link
          to="/post-job"
          className="bg-[#8bc64f] text-white px-4 py-2 rounded-md hover:bg-[#7ab33e]"
        >
          Post New Job
        </Link>
      </div>
      
      <div className="space-y-4">
        {jobs.map((job) => {
          const StatusIcon = statusIcons[job.status];
          
          return (
            <div
              key={job.id}
              className="bg-white rounded-lg shadow-sm p-6"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">
                    {job.title}
                  </h3>
                  <div className="flex items-center text-gray-600 mt-1">
                    <Building2 className="h-4 w-4 mr-1" />
                    {job.company}
                  </div>
                </div>
                <div className={`px-3 py-1 rounded-full text-sm ${statusColors[job.status]}`}>
                  <div className="flex items-center">
                    <StatusIcon className="h-4 w-4 mr-1" />
                    {job.status.charAt(0).toUpperCase() + job.status.slice(1)}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600 mb-4">
                <div className="flex items-center">
                  <Calendar className="h-4 w-4 mr-1" />
                  Posted {new Date(job.posted).toLocaleDateString()}
                </div>
                <div className="flex items-center">
                  <Eye className="h-4 w-4 mr-1" />
                  {job.views} views
                </div>
                <div className="flex items-center">
                  <Users className="h-4 w-4 mr-1" />
                  {job.applications_count} applications
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t">
                <div className="space-x-2">
                  {job.status === 'draft' && (
                    <button
                      onClick={() => handleStatusChange(job.id, 'published')}
                      className="text-green-600 hover:text-green-700 text-sm font-medium"
                    >
                      Publish
                    </button>
                  )}
                  {job.status === 'published' && (
                    <button
                      onClick={() => handleStatusChange(job.id, 'closed')}
                      className="text-red-600 hover:text-red-700 text-sm font-medium"
                    >
                      Close
                    </button>
                  )}
                </div>

                <div className="flex items-center space-x-4">
                  <Link
                    to={`/jobs/${job.slug}`}
                    className="text-gray-600 hover:text-gray-900"
                  >
                    <Eye className="h-5 w-5" />
                  </Link>
                  <Link
                    to={`/jobs/${job.id}/edit`}
                    className="text-gray-600 hover:text-gray-900"
                  >
                    <Pencil className="h-5 w-5" />
                  </Link>
                  <button
                    onClick={() => handleDelete(job.id)}
                    disabled={deletingId === job.id}
                    className="text-red-600 hover:text-red-700 disabled:opacity-50"
                  >
                    {deletingId === job.id ? (
                      <Loader2 className="h-5 w-5 animate-spin" />
                    ) : (
                      <Trash2 className="h-5 w-5" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}