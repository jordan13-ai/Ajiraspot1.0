import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { supabase } from '../../lib/supabase';
import { Loader2, Building2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const schema = z.object({
  name: z.string().min(2, 'Name is required'),
  company: z.string().min(2, 'Company name is required'),
  company_size: z.string().min(1, 'Company size is required'),
  company_industry: z.string().min(2, 'Industry is required'),
  company_website: z.string().url('Please enter a valid website URL').optional().or(z.literal('')),
  location: z.string().min(2, 'Location is required'),
  phone: z.string().optional(),
  bio: z.string().min(10, 'Please provide a company description').max(1000, 'Description should not exceed 1000 characters'),
});

type FormData = z.infer<typeof schema>;

const companySizes = [
  '1-10 employees',
  '11-50 employees',
  '51-200 employees',
  '201-500 employees',
  '501-1000 employees',
  '1000+ employees',
];

const industries = [
  'Technology',
  'Healthcare',
  'Finance',
  'Education',
  'Manufacturing',
  'Retail',
  'Agriculture',
  'Construction',
  'Transportation',
  'Energy',
  'Media',
  'Tourism',
  'Other',
];

export default function EmployerProfile() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    setIsLoading(true);
    setError(null);

    try {
      const { error: updateError } = await supabase
        .from('users')
        .update({
          ...data,
          updated_at: new Date().toISOString(),
        })
        .eq('id', (await supabase.auth.getUser()).data.user?.id);

      if (updateError) throw updateError;

      navigate('/dashboard');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update profile');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <div className="flex items-center gap-3 mb-6">
        <Building2 className="h-8 w-8 text-[#8bc64f]" />
        <h2 className="text-2xl font-bold">Company Profile</h2>
      </div>

      {error && (
        <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-md text-sm">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Your Name *
          </label>
          <input
            {...register('name')}
            className="w-full p-2 border rounded-md focus:ring-2 focus:ring-[#8bc64f] focus:border-transparent"
          />
          {errors.name && (
            <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Company Name *
          </label>
          <input
            {...register('company')}
            className="w-full p-2 border rounded-md focus:ring-2 focus:ring-[#8bc64f] focus:border-transparent"
          />
          {errors.company && (
            <p className="mt-1 text-sm text-red-600">{errors.company.message}</p>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Company Size *
            </label>
            <select
              {...register('company_size')}
              className="w-full p-2 border rounded-md focus:ring-2 focus:ring-[#8bc64f] focus:border-transparent"
            >
              <option value="">Select company size</option>
              {companySizes.map(size => (
                <option key={size} value={size}>{size}</option>
              ))}
            </select>
            {errors.company_size && (
              <p className="mt-1 text-sm text-red-600">{errors.company_size.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Industry *
            </label>
            <select
              {...register('company_industry')}
              className="w-full p-2 border rounded-md focus:ring-2 focus:ring-[#8bc64f] focus:border-transparent"
            >
              <option value="">Select industry</option>
              {industries.map(industry => (
                <option key={industry} value={industry}>{industry}</option>
              ))}
            </select>
            {errors.company_industry && (
              <p className="mt-1 text-sm text-red-600">{errors.company_industry.message}</p>
            )}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Company Website
          </label>
          <input
            {...register('company_website')}
            type="url"
            className="w-full p-2 border rounded-md focus:ring-2 focus:ring-[#8bc64f] focus:border-transparent"
            placeholder="https://example.com"
          />
          {errors.company_website && (
            <p className="mt-1 text-sm text-red-600">{errors.company_website.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Location *
          </label>
          <input
            {...register('location')}
            className="w-full p-2 border rounded-md focus:ring-2 focus:ring-[#8bc64f] focus:border-transparent"
            placeholder="City, Country"
          />
          {errors.location && (
            <p className="mt-1 text-sm text-red-600">{errors.location.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Phone Number
          </label>
          <input
            {...register('phone')}
            type="tel"
            className="w-full p-2 border rounded-md focus:ring-2 focus:ring-[#8bc64f] focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Company Description *
          </label>
          <textarea
            {...register('bio')}
            rows={4}
            className="w-full p-2 border rounded-md focus:ring-2 focus:ring-[#8bc64f] focus:border-transparent"
            placeholder="Tell us about your company..."
          />
          {errors.bio && (
            <p className="mt-1 text-sm text-red-600">{errors.bio.message}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-[#8bc64f] text-white py-2 rounded-md hover:bg-[#7ab33e] transition-colors disabled:opacity-50"
        >
          {isLoading ? (
            <Loader2 className="h-5 w-5 animate-spin mx-auto" />
          ) : (
            'Save Profile'
          )}
        </button>
      </form>
    </div>
  );
}