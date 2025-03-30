import { MapPin, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Job } from '../types';

interface JobCardProps {
  job: Job;
}

export default function JobCard({ job }: JobCardProps) {
  return (
    <div className="flex items-center justify-between py-4 border-b">
      <div className="flex items-start gap-4">
        <img 
          src={job.company_logo || `https://ui-avatars.com/api/?name=${encodeURIComponent(job.company)}&background=random`}
          alt={job.company}
          className="w-12 h-12 rounded"
        />
        
        <div className="space-y-1">
          <Link 
            to={`/jobs/${job.slug}`}
            className="text-lg font-medium text-gray-900 hover:text-[#8bc64f]"
          >
            {job.title}
          </Link>
          
          <p className="text-gray-600">{job.company}</p>
          
          <div className="flex items-center gap-4 text-sm text-gray-500">
            <div className="flex items-center">
              <MapPin className="h-4 w-4 mr-1" />
              {job.location}
            </div>
            <div className="flex items-center">
              <Calendar className="h-4 w-4 mr-1" />
              {new Date(job.deadline).toLocaleDateString()}
            </div>
          </div>
        </div>
      </div>
      
      <div className="flex items-center gap-2">
        <button
          onClick={() => {/* TODO: Implement save functionality */}}
          className="px-4 py-1.5 text-sm border rounded hover:bg-gray-50"
        >
          Save
        </button>
        <Link
          to={`/jobs/${job.slug}`}
          className="px-4 py-1.5 text-sm bg-[#8bc64f] text-white rounded hover:bg-[#7ab33e]"
        >
          Apply
        </Link>
      </div>
    </div>
  );
}