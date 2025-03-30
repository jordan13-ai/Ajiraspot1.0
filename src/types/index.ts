import { Search, MapPin } from 'lucide-react';

export default function SearchBar() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-10">
      <div className="bg-white p-6 rounded-xl shadow-lg">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          <div className="md:col-span-5 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Job title, skills, or company"
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8bc64f] focus:border-transparent"
            />
          </div>
          
          <div className="md:col-span-5 relative">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <select className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8bc64f] focus:border-transparent appearance-none bg-white">
              <option value="">All Locations</option>
              <option value="kenya">Kenya</option>
              <option value="tanzania">Tanzania</option>
              <option value="uganda">Uganda</option>
              <option value="rwanda">Rwanda</option>
              <option value="burundi">Burundi</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <button className="w-full bg-[#8bc64f] text-white px-6 py-3 rounded-lg hover:bg-[#7ab33e] transition-colors font-medium">
              Search
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export interface Job {
  id: string;
  title: string;
  slug: string;
  company: string;
  location: string;
  type: 'Full-time' | 'Part-time' | 'Contract' | 'Internship';
  salary?: string;
  description: string;
  requirements: string[];
  responsibilities: string[];
  qualifications: string[];
  benefits: string[];
  posted: string;
  deadline: string;
  country: string;
  category: string[];
  skills: string[];
  experience_level: 'Entry Level' | 'Mid Level' | 'Senior Level' | 'Executive';
  employer_id: string;
  status: 'draft' | 'published' | 'closed';
  views: number;
  applications_count: number;
  featured: boolean;
  remote: boolean;
  salary_min?: number;
  salary_max?: number;
  salary_currency?: string;
  salary_period?: 'hourly' | 'monthly' | 'yearly';
}

export interface User {
  id: string;
  auth_id: string;
  name: string;
  email: string;
  role: 'jobseeker' | 'employer' | 'admin';
  avatar_url?: string;
  phone?: string;
  location?: string;
  bio?: string;
  skills?: string[];
  experience?: string[];
  education?: Education[];
  resume_url?: string;
  linkedin_url?: string;
  github_url?: string;
  portfolio_url?: string;
  created_at: string;
  updated_at: string;
  last_login?: string;
  status: 'active' | 'inactive' | 'suspended';
  email_verified: boolean;
  phone_verified: boolean;
  company?: string;
  company_size?: string;
  company_industry?: string;
  company_website?: string;
}

export interface Education {
  id: string;
  school: string;
  degree: string;
  field: string;
  start_date: string;
  end_date?: string;
  current: boolean;
  description?: string;
}

export interface JobApplication {
  id: string;
  job_id: string;
  user_id: string;
  status: 'pending' | 'reviewed' | 'shortlisted' | 'rejected' | 'hired';
  cover_letter?: string;
  resume_url?: string;
  applied_at: string;
  updated_at: string;
  employer_notes?: string;
  interview_date?: string;
  interview_status?: 'scheduled' | 'completed' | 'cancelled';
}

export interface Subscription {
  id: string;
  user_id: string;
  plan: 'free' | 'basic' | 'premium' | 'enterprise';
  status: 'active' | 'cancelled' | 'expired';
  start_date: string;
  end_date: string;
  auto_renew: boolean;
  payment_method: string;
  amount: number;
  currency: string;
}