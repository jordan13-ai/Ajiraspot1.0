import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { supabase } from '../../lib/supabase';
import { Loader2, Upload } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const schema = z.object({
  name: z.string().min(2, 'Name is required'),
  phone: z.string().optional(),
  location: z.string().min(2, 'Location is required'),
  bio: z.string().min(10, 'Please provide a brief introduction').max(500, 'Bio should not exceed 500 characters'),
  linkedin_url: z.string().url('Please enter a valid LinkedIn URL').optional().or(z.literal('')),
  github_url: z.string().url('Please enter a valid GitHub URL').optional().or(z.literal('')),
  portfolio_url: z.string().url('Please enter a valid portfolio URL').optional().or(z.literal('')),
});

type FormData = z.infer<typeof schema>;

export default function JobSeekerProfile() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [uploadingResume, setUploadingResume] = useState(false);
  const [resumeUrl, setResumeUrl] = useState<string | null>(null);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const handleResumeUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingResume(true);
    setError(null);

    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${crypto.randomUUID()}.${fileExt}`;
      const filePath = `resumes/${fileName}`;

      const { error: uploadError, data } = await supabase.storage
        .from('resumes')
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage
        .from('resumes')
        .getPublicUrl(filePath);

      setResumeUrl(publicUrl);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to upload resume');
    } finally {
      setUploadingResume(false);
    }
  };

  const onSubmit = async (data: FormData) => {
    setIsLoading(true);
    setError(null);

    try {
      const { error: updateError } = await supabase
        .from('users')
        .update({
          ...data,
          resume_url: resumeUrl,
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
      <h2 className="text-2xl font-bold mb-6">Complete Your Profile</h2>

      {error && (
        <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-md text-sm">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Full Name *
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
            Professional Summary *
          </label>
          <textarea
            {...register('bio')}
            rows={4}
            className="w-full p-2 border rounded-md focus:ring-2 focus:ring-[#8bc64f] focus:border-transparent"
            placeholder="Tell us about your professional background..."
          />
          {errors.bio && (
            <p className="mt-1 text-sm text-red-600">{errors.bio.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Resume
          </label>
          <div className="mt-1 flex items-center">
            <label className="flex items-center justify-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 cursor-pointer">
              <Upload className="h-5 w-5 mr-2" />
              Upload Resume
              <input
                type="file"
                className="hidden"
                accept=".pdf,.doc,.docx"
                onChange={handleResumeUpload}
                disabled={uploadingResume}
              />
            </label>
            {uploadingResume && (
              <Loader2 className="ml-3 h-5 w-5 animate-spin text-gray-500" />
            )}
            {resumeUrl && (
              <span className="ml-3 text-sm text-green-600">Resume uploaded!</span>
            )}
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              LinkedIn Profile
            </label>
            <input
              {...register('linkedin_url')}
              type="url"
              className="w-full p-2 border rounded-md focus:ring-2 focus:ring-[#8bc64f] focus:border-transparent"
              placeholder="https://linkedin.com/in/username"
            />
            {errors.linkedin_url && (
              <p className="mt-1 text-sm text-red-600">{errors.linkedin_url.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              GitHub Profile
            </label>
            <input
              {...register('github_url')}
              type="url"
              className="w-full p-2 border rounded-md focus:ring-2 focus:ring-[#8bc64f] focus:border-transparent"
              placeholder="https://github.com/username"
            />
            {errors.github_url && (
              <p className="mt-1 text-sm text-red-600">{errors.github_url.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Portfolio Website
            </label>
            <input
              {...register('portfolio_url')}
              type="url"
              className="w-full p-2 border rounded-md focus:ring-2 focus:ring-[#8bc64f] focus:border-transparent"
              placeholder="https://yourportfolio.com"
            />
            {errors.portfolio_url && (
              <p className="mt-1 text-sm text-red-600">{errors.portfolio_url.message}</p>
            )}
          </div>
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