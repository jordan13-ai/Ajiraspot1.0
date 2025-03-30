import { useState } from 'react';
import { useNavigate, useLocation, Navigate } from 'react-router-dom';
import { Briefcase, UserCircle, Loader2 } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { useAuth } from './AuthProvider';
import type { Database } from '../../types/supabase';

type UserRole = Database['public']['Tables']['users']['Row']['role'];

export default function RoleSelection() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const handleRoleSelect = async (role: UserRole) => {
    setIsLoading(true);
    setError(null);

    try {
      // First check if user already exists
      const { data: existingUser } = await supabase
        .from('users')
        .select('id, role')
        .eq('id', user.id)
        .maybeSingle();

      if (existingUser?.role) {
        // User already has a role, redirect them
        const destination = (location.state as { from?: string })?.from || 
          (existingUser.role === 'jobseeker' ? '/profile/jobseeker' : '/profile/employer');
        navigate(destination);
        return;
      }

      // If no existing user or no role, create/update user record
      const { error: upsertError } = await supabase
        .from('users')
        .upsert({
          id: user.id,
          role,
          email: user.email,
          name: user.user_metadata?.full_name || '',
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        });

      if (upsertError) throw upsertError;

      const destination = (location.state as { from?: string })?.from || 
        (role === 'jobseeker' ? '/profile/jobseeker' : '/profile/employer');
      
      navigate(destination);
    } catch (err) {
      console.error('Role selection error:', err);
      setError('Failed to set user role. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto p-6">
      <h2 className="text-2xl font-bold text-center mb-8">Choose Your Role</h2>
      
      {error && (
        <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-md text-sm">
          {error}
        </div>
      )}

      <div className="space-y-4">
        <button
          onClick={() => handleRoleSelect('jobseeker')}
          disabled={isLoading}
          className="w-full p-4 border-2 rounded-lg hover:border-[#8bc64f] transition-colors flex items-center gap-4 disabled:opacity-50"
        >
          <UserCircle className="h-8 w-8 text-[#8bc64f]" />
          <div className="text-left">
            <h3 className="font-semibold">I'm a Job Seeker</h3>
            <p className="text-sm text-gray-600">Looking for job opportunities</p>
          </div>
        </button>

        <button
          onClick={() => handleRoleSelect('employer')}
          disabled={isLoading}
          className="w-full p-4 border-2 rounded-lg hover:border-[#8bc64f] transition-colors flex items-center gap-4 disabled:opacity-50"
        >
          <Briefcase className="h-8 w-8 text-[#8bc64f]" />
          <div className="text-left">
            <h3 className="font-semibold">I'm an Employer</h3>
            <p className="text-sm text-gray-600">Looking to hire talent</p>
          </div>
        </button>
      </div>

      {isLoading && (
        <div className="mt-4 flex justify-center">
          <Loader2 className="h-6 w-6 animate-spin text-[#8bc64f]" />
        </div>
      )}
    </div>
  );
}