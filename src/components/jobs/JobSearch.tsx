import { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { supabase } from '../../lib/supabase';
import { Search, MapPin, Filter, Loader2, AlertCircle, ChevronLeft, ChevronRight } from 'lucide-react';
import JobCard from '../JobCard';
import Filters from '../Filters';
import type { Job } from '../../types';

const JOBS_PER_PAGE = 20;

export default function JobSearch() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [totalJobs, setTotalJobs] = useState(0);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const query = searchParams.get('q') || '';
  const location = searchParams.get('location') || '';
  const type = searchParams.get('type') || '';
  const experience = searchParams.get('experience') || '';
  const category = searchParams.get('category') || '';
  const salary_min = searchParams.get('salary_min') || '';
  const salary_max = searchParams.get('salary_max') || '';
  const remote = searchParams.get('remote') === 'true';

  const fetchJobs = useCallback(async (isLoadMore = false) => {
    if (!isLoadMore) {
      setIsLoading(true);
      setError(null);
    }

    const currentPage = isLoadMore ? page : 1;

    try {
      const baseQuery = supabase
        .from('jobs')
        .select('*')
        .eq('status', 'published')
        .ilike('location', '%Tanzania%')
        .order('featured', { ascending: false })
        .order('posted', { ascending: false });

      let queryBuilder = baseQuery;
      
      if (query) {
        queryBuilder = queryBuilder.or(
          `title.ilike.%${query}%,description.ilike.%${query}%,company.ilike.%${query}%`
        );
      }

      if (location) {
        queryBuilder = queryBuilder.ilike('location', `%${location}%`);
      }

      if (type) {
        queryBuilder = queryBuilder.eq('type', type);
      }

      if (experience) {
        queryBuilder = queryBuilder.eq('experience_level', experience);
      }

      if (category) {
        queryBuilder = queryBuilder.contains('category', [category]);
      }

      if (remote) {
        queryBuilder = queryBuilder.eq('remote', true);
      }

      if (salary_min) {
        queryBuilder = queryBuilder.gte('salary_min', parseInt(salary_min));
      }

      if (salary_max) {
        queryBuilder = queryBuilder.lte('salary_max', parseInt(salary_max));
      }

      // Get total count first
      const { count } = await queryBuilder.select('*', { count: 'exact', head: true });
      setTotalJobs(count || 0);
      setTotalPages(Math.ceil((count || 0) / JOBS_PER_PAGE));

      // Then get paginated data
      const { data, error: fetchError } = await queryBuilder
        .range((currentPage - 1) * JOBS_PER_PAGE, currentPage * JOBS_PER_PAGE - 1);

      if (fetchError) throw fetchError;

      setJobs(data || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch jobs');
    } finally {
      setIsLoading(false);
    }
  }, [query, location, type, experience, category, remote, salary_min, salary_max, page]);

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPagination = () => {
    if (totalPages <= 1) return null;

    const pages = [];
    const maxVisiblePages = 5;
    let startPage = Math.max(1, page - Math.floor(maxVisiblePages / 2));
    let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

    if (endPage - startPage + 1 < maxVisiblePages) {
      startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }

    for (let i = startPage; i <= endPage; i++) {
      pages.push(
        <button
          key={i}
          onClick={() => handlePageChange(i)}
          className={`px-3 py-1 rounded ${
            page === i
              ? 'bg-[#8bc64f] text-white'
              : 'text-gray-600 hover:bg-gray-100'
          }`}
        >
          {i}
        </button>
      );
    }

    return (
      <div className="flex items-center justify-center gap-2 mt-8">
        <button
          onClick={() => handlePageChange(page - 1)}
          disabled={page === 1}
          className="p-1 rounded hover:bg-gray-100 disabled:opacity-50"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        {startPage > 1 && (
          <>
            <button
              onClick={() => handlePageChange(1)}
              className="px-3 py-1 rounded text-gray-600 hover:bg-gray-100"
            >
              1
            </button>
            {startPage > 2 && <span className="px-2">...</span>}
          </>
        )}
        {pages}
        {endPage < totalPages && (
          <>
            {endPage < totalPages - 1 && <span className="px-2">...</span>}
            <button
              onClick={() => handlePageChange(totalPages)}
              className="px-3 py-1 rounded text-gray-600 hover:bg-gray-100"
            >
              {totalPages}
            </button>
          </>
        )}
        <button
          onClick={() => handlePageChange(page + 1)}
          disabled={page === totalPages}
          className="p-1 rounded hover:bg-gray-100 disabled:opacity-50"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    );
  };

  useEffect(() => {
    fetchJobs();
  }, [fetchJobs]);

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const params = new URLSearchParams();

    const searchQuery = formData.get('query')?.toString() || '';
    const searchLocation = formData.get('location')?.toString() || '';

    if (searchQuery) params.set('q', searchQuery);
    if (searchLocation) params.set('location', searchLocation);
    if (type) params.set('type', type);
    if (experience) params.set('experience', experience);
    if (category) params.set('category', category);
    if (remote) params.set('remote', 'true');
    if (salary_min) params.set('salary_min', salary_min);
    if (salary_max) params.set('salary_max', salary_max);

    setSearchParams(params);
  };

  const handleLoadMore = () => {
    fetchJobs(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Search Form */}
      <form onSubmit={handleSearch} className="mb-8">
        <div className="bg-white p-6 rounded-xl shadow-lg">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            <div className="md:col-span-5 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                name="query"
                defaultValue={query}
                placeholder="Job title, skills, or company"
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8bc64f] focus:border-transparent"
              />
            </div>
            
            <div className="md:col-span-5 relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                name="location"
                defaultValue={location}
                placeholder="City, country, or remote"
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8bc64f] focus:border-transparent"
              />
            </div>

            <div className="md:col-span-2 flex gap-2">
              <button
                type="submit"
                className="flex-1 bg-[#8bc64f] text-white px-6 py-3 rounded-lg hover:bg-[#7ab33e] transition-colors font-medium"
              >
                Search
              </button>
              <button
                type="button"
                onClick={() => setShowFilters(!showFilters)}
                className="px-3 py-3 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                <Filter className="h-5 w-5 text-gray-500" />
              </button>
            </div>
          </div>

          {showFilters && (
            <div className="mt-4 pt-4 border-t">
              <Filters />
            </div>
          )}
        </div>
      </form>

      {/* Results Summary */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-gray-900">
          {totalJobs} Jobs Found
        </h2>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900"
          >
            <Filter className="h-5 w-5" />
            Filters
          </button>
        </div>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-red-100 text-red-700 rounded-md flex items-center">
          <AlertCircle className="h-5 w-5 mr-2" />
          {error}
        </div>
      )}

      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Latest Job Postings</h2>
          <p className="text-gray-600">
            Showing {jobs.length} of {totalJobs} jobs
          </p>
        </div>
        
        {isLoading && !jobs.length ? (
          <div className="flex justify-center items-center h-64">
            <Loader2 className="h-8 w-8 animate-spin text-[#8bc64f]" />
          </div>
        ) : jobs.length === 0 ? (
          <div className="text-center py-12">
            <h3 className="text-lg font-medium text-gray-900 mb-2">No jobs found</h3>
            <p className="text-gray-500">
              Try adjusting your search criteria or removing some filters
            </p>
          </div>
        ) : (
          <div className="divide-y">
            {jobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
            {renderPagination()}
          </div>
        )}
      </div>
    </div>
  );
}