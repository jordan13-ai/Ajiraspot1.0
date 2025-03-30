import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../auth/AuthProvider';
import { 
  Building2, Calendar, Clock, CheckCircle2, 
  XCircle, UserCheck, Loader2, AlertCircle,
  ChevronRight
} from 'lucide-react';
import type { JobApplication, Job } from '../../types';

interface ExtendedApplication extends JobApplication {
  jobs: Job;
}

const statusColors = {
  pending: 'bg-yellow-100 text-yellow-800',
  reviewed: 'bg-blue-100 text-blue-800',
  shortlisted: 'bg-purple-100 text-purple-800',
  rejected: 'bg-red-100 text-red-800',
  hired: 'bg-green-100 text-green-800',
};

const statusIcons = {
  pending: Clock,
  reviewed: CheckCircle2,
  shortlisted: UserCheck,
  rejected: XCircle,
  hired: CheckCircle2,
};

export default function ApplicationsList() {
  const { user } = useAuth();
  const [applications, setApplications] = useState<ExtendedApplication[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (user) {
      fetchApplications();
    }
  }, [user]);

  const fetchApplications = async () => {
    try {
      const { data, error: fetchError } = await supabase
        .from('job_applications')
        .select(`
          *,
          jobs (*)
        `)
        .eq('user_id', user?.id)
        .order('applied_at', { ascending: false });

      if (fetchError) throw fetchError;

      setApplications(data || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch applications');
    } finally {
      setIsLoading(false);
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
      <div className="max-w-3xl mx-auto p-4">
        <div className="bg-red-100 text-red-700 p-4 rounded-md flex items-center">
          <AlertCircle className="h-5 w-5 mr-2" />
          {error}
        </div>
      </div>
    );
  }

  if (applications.length === 0) {
    return (
      <div className="max-w-3xl mx-auto p-4 text-center">
        <div className="bg-gray-50 rounded-lg p-8">
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            No applications yet
          </h3>
          <p className="text-gray-600 mb-4">
            Start applying for jobs to track your applications here
          </p>
          <Link
            to="/jobs"
            className="inline-flex items-center text-[#8bc64f] hover:text-[#7ab33e]"
          >
            Browse Jobs
            <ChevronRight className="h-4 w-4 ml-1" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-4">
      <h2 className="text-2xl font-bold mb-6">My Applications</h2>
      
      <div className="space-y-4">
        {applications.map((application) => {
          const StatusIcon = statusIcons[application.status];
          
          return (
            <div
              key={application.id}
              className="bg-white rounded-lg shadow-sm p-6"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <Link
                    to={`/jobs/${application.jobs.slug}`}
                    className="text-xl font-semibold text-gray-900 hover:text-[#8bc64f]"
                  >
                    {application.jobs.title}
                  </Link>
                  <div className="flex items-center text-gray-600 mt-1">
                    <Building2 className="h-4 w-4 mr-1" />
                    {application.jobs.company}
                  </div>
                </div>
                <div className={`px-3 py-1 rounded-full text-sm ${statusColors[application.status]}`}>
                  <div className="flex items-center">
                    <StatusIcon className="h-4 w-4 mr-1" />
                    {application.status.charAt(0).toUpperCase() + application.status.slice(1)}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                <div className="flex items-center">
                  <Clock className="h-4 w-4 mr-1" />
                  Applied {new Date(application.applied_at).toLocaleDateString()}
                </div>
                {application.interview_date && (
                  <div className="flex items-center">
                    <Calendar className="h-4 w-4 mr-1" />
                    Interview: {new Date(application.interview_date).toLocaleString()}
                  </div>
                )}
              </div>

              {application.employer_notes && (
                <div className="mt-4 p-3 bg-gray-50 rounded-md text-sm text-gray-700">
                  <p className="font-medium mb-1">Employer Notes:</p>
                  {application.employer_notes}
                </div>
              )}

              <div className="mt-4 pt-4 border-t flex justify-between items-center">
                <Link
                  to={`/jobs/${application.jobs.slug}`}
                  className="text-[#8bc64f] hover:text-[#7ab33e] text-sm"
                >
                  View Job Details
                </Link>
                {application.status === 'shortlisted' && !application.interview_date && (
                  <span className="text-sm text-yellow-600">
                    Awaiting interview schedule
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}