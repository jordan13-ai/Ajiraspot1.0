import { Link } from 'react-router-dom';
import { Search, MapPin, Briefcase, GraduationCap, Building2, Users, Loader2 } from 'lucide-react';
import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import SearchBar from './SearchBar';
import JobCard from './JobCard';
import type { Job } from '../types';

const categories = [
  {
    icon: Briefcase,
    name: 'Technology',
    jobCount: '2,345',
    color: 'bg-blue-100 text-blue-600',
  },
  {
    icon: Building2,
    name: 'Finance',
    jobCount: '1,234',
    color: 'bg-green-100 text-green-600',
  },
  {
    icon: Users,
    name: 'Healthcare',
    jobCount: '987',
    color: 'bg-purple-100 text-purple-600',
  },
  {
    icon: GraduationCap,
    name: 'Education',
    jobCount: '654',
    color: 'bg-orange-100 text-orange-600',
  },
];

export default function HomePage() {
  const [featuredJobs, setFeaturedJobs] = useState<Job[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [jobCount, setJobCount] = useState(0);

  useEffect(() => {
    fetchFeaturedJobs();
    fetchJobCount();
  }, []);

  const fetchFeaturedJobs = async () => {
    try {
      const { data } = await supabase
        .from('jobs')
        .select('*')
        .eq('status', 'published')
        .order('featured', { ascending: false })
        .order('posted', { ascending: false })
        .limit(3);

      setFeaturedJobs(data || []);
    } catch (error) {
      console.error('Error fetching featured jobs:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchJobCount = async () => {
    try {
      const { count } = await supabase
        .from('jobs')
        .select('*', { count: 'exact', head: true })
        .eq('status', 'published');
      
      setJobCount(count || 0);
    } catch (error) {
      console.error('Error fetching job count:', error);
    }
  };

  return (
    <div>
      <section className="relative bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Find Your Next Job in East Africa
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            {jobCount.toLocaleString()} jobs from top companies
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <SearchBar />
              
              <div className="mt-8 flex flex-wrap gap-4">
                <span className="text-sm text-gray-600">Popular Searches:</span>
                {['Software Engineer', 'Project Manager', 'Data Analyst', 'Sales'].map(term => (
                  <Link
                    key={term}
                    to={`/jobs?q=${encodeURIComponent(term)}`}
                    className="text-sm text-[#8bc64f] hover:underline"
                  >
                    {term}
                  </Link>
                ))}
              </div>
            </div>
            
            <div className="hidden md:block">
              <img
                src="https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?auto=format&fit=crop&q=80"
                alt="Professional team"
                className="rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">
            Popular Job Categories
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <Link
                  key={category.name}
                  to={`/jobs?category=${category.name}`}
                  className="flex items-center gap-3 p-4 bg-white rounded-lg hover:shadow-md transition-all"
                >
                  <div className={`p-2 rounded-lg ${category.color}`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900">{category.name}</h3>
                    <p className="text-sm text-gray-500">{category.jobCount} jobs</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900">
              Latest Jobs
            </h2>
            <Link
              to="/jobs"
              className="text-[#8bc64f] hover:underline font-medium"
            >
              View All Jobs
            </Link>
          </div>

          {isLoading ? (
            <div className="flex justify-center items-center h-64">
              <Loader2 className="h-8 w-8 animate-spin text-[#8bc64f]" />
            </div>
          ) : featuredJobs.length > 0 ? (
            <div className="divide-y">
              {featuredJobs.map((job) => (
                <JobCard key={job.id} job={job} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-500">No featured jobs available at the moment</p>
            </div>
          )}
        </div>
      </section>

      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              For Employers
            </h2>
            <p className="text-gray-600 mb-8">
              Find the best talent across East Africa. Post your job openings and reach thousands of qualified candidates.
            </p>
            <div className="flex justify-center gap-4">
              <Link
                to="/post-job"
                className="bg-[#8bc64f] text-white px-6 py-3 rounded-lg hover:bg-[#7ab33e] transition-colors"
              >
                Post a Job
              </Link>
              <Link
                to="/pricing"
                className="border border-gray-300 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-50 transition-colors"
              >
                View Pricing
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}