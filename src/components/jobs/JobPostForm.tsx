import { useState } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { supabase } from '../../lib/supabase';
import { useNavigate } from 'react-router-dom';
import { Loader2, Plus, X, Building2 } from 'lucide-react';
import type { Job } from '../../types';

const schema = z.object({
  title: z.string().min(5, 'Job title must be at least 5 characters'),
  company: z.string().min(2, 'Company name is required'),
  location: z.string().min(2, 'Location is required'),
  type: z.enum(['Full-time', 'Part-time', 'Contract', 'Internship']),
  description: z.string().min(50, 'Description must be at least 50 characters'),
  requirements: z.array(z.string().min(1, 'Requirement cannot be empty')).min(1, 'Add at least one requirement'),
  responsibilities: z.array(z.string().min(1, 'Responsibility cannot be empty')).min(1, 'Add at least one responsibility'),
  qualifications: z.array(z.string().min(1, 'Qualification cannot be empty')).min(1, 'Add at least one qualification'),
  benefits: z.array(z.string().min(1, 'Benefit cannot be empty')),
  salary_min: z.number().min(0, 'Minimum salary must be positive').optional(),
  salary_max: z.number().min(0, 'Maximum salary must be positive').optional(),
  salary_currency: z.string().default('USD'),
  salary_period: z.enum(['hourly', 'monthly', 'yearly']).optional(),
  experience_level: z.enum(['Entry Level', 'Mid Level', 'Senior Level', 'Executive']),
  category: z.array(z.string()).min(1, 'Select at least one category'),
  remote: z.boolean().default(false),
  deadline: z.string().min(1, 'Application deadline is required'),
});

type FormData = z.infer<typeof schema>;

const categories = [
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
];

export default function JobPostForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const {
    register,
    control,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      requirements: [''],
      responsibilities: [''],
      qualifications: [''],
      benefits: [''],
      category: [],
      salary_currency: 'USD',
      remote: false,
    },
  });

  const { fields: requirementFields, append: appendRequirement, remove: removeRequirement } = 
    useFieldArray({ control, name: 'requirements' });
  const { fields: responsibilityFields, append: appendResponsibility, remove: removeResponsibility } = 
    useFieldArray({ control, name: 'responsibilities' });
  const { fields: qualificationFields, append: appendQualification, remove: removeQualification } = 
    useFieldArray({ control, name: 'qualifications' });
  const { fields: benefitFields, append: appendBenefit, remove: removeBenefit } = 
    useFieldArray({ control, name: 'benefits' });

  const onSubmit = async (data: FormData) => {
    setIsLoading(true);
    setError(null);

    try {
      const user = await supabase.auth.getUser();
      if (!user.data.user) throw new Error('Not authenticated');

      const slug = data.title
        .toLowerCase()
        .replace(/[^\w\s]/g, '')
        .replace(/\s+/g, '-');

      const jobData: Partial<Job> = {
        ...data,
        slug,
        employer_id: user.data.user.id,
        status: 'draft',
        posted: new Date().toISOString(),
      };

      const { error: insertError } = await supabase
        .from('jobs')
        .insert(jobData);

      if (insertError) throw insertError;

      navigate('/dashboard/jobs');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create job post');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto bg-white p-6 rounded-lg shadow-sm">
      <div className="flex items-center gap-3 mb-6">
        <Building2 className="h-8 w-8 text-[#8bc64f]" />
        <h2 className="text-2xl font-bold">Post a New Job</h2>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-red-100 text-red-700 rounded-md">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Job Title *
            </label>
            <input
              {...register('title')}
              className="w-full p-2 border rounded-md focus:ring-2 focus:ring-[#8bc64f] focus:border-transparent"
              placeholder="e.g. Senior Software Engineer"
            />
            {errors.title && (
              <p className="mt-1 text-sm text-red-600">{errors.title.message}</p>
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
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Location *
            </label>
            <input
              {...register('location')}
              className="w-full p-2 border rounded-md focus:ring-2 focus:ring-[#8bc64f] focus:border-transparent"
              placeholder="e.g. Nairobi, Kenya"
            />
            {errors.location && (
              <p className="mt-1 text-sm text-red-600">{errors.location.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Employment Type *
            </label>
            <select
              {...register('type')}
              className="w-full p-2 border rounded-md focus:ring-2 focus:ring-[#8bc64f] focus:border-transparent"
            >
              <option value="">Select type</option>
              <option value="Full-time">Full-time</option>
              <option value="Part-time">Part-time</option>
              <option value="Contract">Contract</option>
              <option value="Internship">Internship</option>
            </select>
            {errors.type && (
              <p className="mt-1 text-sm text-red-600">{errors.type.message}</p>
            )}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Job Description *
          </label>
          <textarea
            {...register('description')}
            rows={6}
            className="w-full p-2 border rounded-md focus:ring-2 focus:ring-[#8bc64f] focus:border-transparent"
            placeholder="Provide a detailed description of the role..."
          />
          {errors.description && (
            <p className="mt-1 text-sm text-red-600">{errors.description.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Requirements *
          </label>
          {requirementFields.map((field, index) => (
            <div key={field.id} className="flex gap-2 mb-2">
              <input
                {...register(`requirements.${index}`)}
                className="flex-1 p-2 border rounded-md focus:ring-2 focus:ring-[#8bc64f] focus:border-transparent"
                placeholder="Add a requirement"
              />
              <button
                type="button"
                onClick={() => removeRequirement(index)}
                className="text-red-500 hover:text-red-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          ))}
          <button
            type="button"
            onClick={() => appendRequirement('')}
            className="flex items-center text-sm text-[#8bc64f] hover:text-[#7ab33e]"
          >
            <Plus className="h-4 w-4 mr-1" />
            Add Requirement
          </button>
          {errors.requirements && (
            <p className="mt-1 text-sm text-red-600">{errors.requirements.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Responsibilities *
          </label>
          {responsibilityFields.map((field, index) => (
            <div key={field.id} className="flex gap-2 mb-2">
              <input
                {...register(`responsibilities.${index}`)}
                className="flex-1 p-2 border rounded-md focus:ring-2 focus:ring-[#8bc64f] focus:border-transparent"
                placeholder="Add a responsibility"
              />
              <button
                type="button"
                onClick={() => removeResponsibility(index)}
                className="text-red-500 hover:text-red-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          ))}
          <button
            type="button"
            onClick={() => appendResponsibility('')}
            className="flex items-center text-sm text-[#8bc64f] hover:text-[#7ab33e]"
          >
            <Plus className="h-4 w-4 mr-1" />
            Add Responsibility
          </button>
          {errors.responsibilities && (
            <p className="mt-1 text-sm text-red-600">{errors.responsibilities.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Qualifications *
          </label>
          {qualificationFields.map((field, index) => (
            <div key={field.id} className="flex gap-2 mb-2">
              <input
                {...register(`qualifications.${index}`)}
                className="flex-1 p-2 border rounded-md focus:ring-2 focus:ring-[#8bc64f] focus:border-transparent"
                placeholder="Add a qualification"
              />
              <button
                type="button"
                onClick={() => removeQualification(index)}
                className="text-red-500 hover:text-red-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          ))}
          <button
            type="button"
            onClick={() => appendQualification('')}
            className="flex items-center text-sm text-[#8bc64f] hover:text-[#7ab33e]"
          >
            <Plus className="h-4 w-4 mr-1" />
            Add Qualification
          </button>
          {errors.qualifications && (
            <p className="mt-1 text-sm text-red-600">{errors.qualifications.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Benefits
          </label>
          {benefitFields.map((field, index) => (
            <div key={field.id} className="flex gap-2 mb-2">
              <input
                {...register(`benefits.${index}`)}
                className="flex-1 p-2 border rounded-md focus:ring-2 focus:ring-[#8bc64f] focus:border-transparent"
                placeholder="Add a benefit"
              />
              <button
                type="button"
                onClick={() => removeBenefit(index)}
                className="text-red-500 hover:text-red-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          ))}
          <button
            type="button"
            onClick={() => appendBenefit('')}
            className="flex items-center text-sm text-[#8bc64f] hover:text-[#7ab33e]"
          >
            <Plus className="h-4 w-4 mr-1" />
            Add Benefit
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Minimum Salary
            </label>
            <input
              {...register('salary_min', { valueAsNumber: true })}
              type="number"
              className="w-full p-2 border rounded-md focus:ring-2 focus:ring-[#8bc64f] focus:border-transparent"
            />
            {errors.salary_min && (
              <p className="mt-1 text-sm text-red-600">{errors.salary_min.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Maximum Salary
            </label>
            <input
              {...register('salary_max', { valueAsNumber: true })}
              type="number"
              className="w-full p-2 border rounded-md focus:ring-2 focus:ring-[#8bc64f] focus:border-transparent"
            />
            {errors.salary_max && (
              <p className="mt-1 text-sm text-red-600">{errors.salary_max.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Salary Period
            </label>
            <select
              {...register('salary_period')}
              className="w-full p-2 border rounded-md focus:ring-2 focus:ring-[#8bc64f] focus:border-transparent"
            >
              <option value="">Select period</option>
              <option value="hourly">Hourly</option>
              <option value="monthly">Monthly</option>
              <option value="yearly">Yearly</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Experience Level *
            </label>
            <select
              {...register('experience_level')}
              className="w-full p-2 border rounded-md focus:ring-2 focus:ring-[#8bc64f] focus:border-transparent"
            >
              <option value="">Select level</option>
              <option value="Entry Level">Entry Level</option>
              <option value="Mid Level">Mid Level</option>
              <option value="Senior Level">Senior Level</option>
              <option value="Executive">Executive</option>
            </select>
            {errors.experience_level && (
              <p className="mt-1 text-sm text-red-600">{errors.experience_level.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Application Deadline *
            </label>
            <input
              {...register('deadline')}
              type="date"
              className="w-full p-2 border rounded-md focus:ring-2 focus:ring-[#8bc64f] focus:border-transparent"
            />
            {errors.deadline && (
              <p className="mt-1 text-sm text-red-600">{errors.deadline.message}</p>
            )}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Job Categories *
          </label>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
            {categories.map((category) => (
              <label key={category} className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  value={category}
                  {...register('category')}
                  className="rounded border-gray-300 text-[#8bc64f] focus:ring-[#8bc64f]"
                />
                <span className="text-sm text-gray-700">{category}</span>
              </label>
            ))}
          </div>
          {errors.category && (
            <p className="mt-1 text-sm text-red-600">{errors.category.message}</p>
          )}
        </div>

        <div>
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              {...register('remote')}
              className="rounded border-gray-300 text-[#8bc64f] focus:ring-[#8bc64f]"
            />
            <span className="text-sm text-gray-700">This is a remote position</span>
          </label>
        </div>

        <div className="flex justify-end space-x-4">
          <button
            type="button"
            onClick={() => navigate('/dashboard/jobs')}
            className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isLoading}
            className="px-4 py-2 bg-[#8bc64f] text-white rounded-md hover:bg-[#7ab33e] transition-colors disabled:opacity-50"
          >
            {isLoading ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : (
              'Create Job Post'
            )}
          </button>
        </div>
      </form>
    </div>
  );
}