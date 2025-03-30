import { UserCircle, Menu, LogOut } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from './auth/AuthProvider';
import { supabase } from '../lib/supabase';
import type { Database } from '../types/supabase';

type UserWithRole = Database['public']['Tables']['users']['Row'];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [userRole, setUserRole] = useState<string | null>(null);
  const { user } = useAuth();
  const navigate = useNavigate();
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (user) {
      fetchUserRole();
    }
  }, [user]);

  const fetchUserRole = async () => {
    try {
      const { data } = await supabase
        .from('users')
        .select('id, role')
        .eq('id', user?.id)
        .maybeSingle();

      if (data) {
        setUserRole(data.role);
      } else {
        // Only redirect to role selection if we're not already there
        if (!window.location.pathname.includes('/role-selection')) {
          navigate('/role-selection');
        }
      }
    } catch (error) {
      console.error('Error fetching user role:', error);
      setUserRole(null);
    }
  };

  const handlePostJobClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!user) {
      navigate('/login', { state: { from: '/post-job' } });
    } else if (!userRole) {
      navigate('/role-selection');
    } else if (userRole !== 'employer') {
      alert('Only employers can post jobs. Please switch to an employer account.');
      navigate('/role-selection');
    } else {
      navigate('/post-job');
    }
  };

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setIsProfileOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    navigate('/');
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/">
              <img 
                src="/ajira-spot-logo.svg" 
                alt="Ajira Spot" 
                className="h-8"
              />
            </Link>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/jobs" className="text-gray-700 hover:text-[#8bc64f]">Find Jobs</Link>
            <Link to="/companies" className="text-gray-700 hover:text-[#8bc64f]">Companies</Link>
            <button
              onClick={handlePostJobClick}
              className="bg-[#8bc64f] text-white px-4 py-2 rounded-md hover:bg-[#7ab33e] transition-colors"
            >
              Post a Job
            </button>
            {user ? (
              <div className="relative" ref={profileRef}>
                <button
                  onClick={() => setIsProfileOpen(!isProfileOpen)}
                  className="flex items-center space-x-2"
                >
                  <UserCircle className="h-8 w-8 text-gray-500" />
                </button>
                {isProfileOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1">
                    <Link
                      to="/applications"
                      className={`block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 ${userRole !== 'jobseeker' && 'hidden'}`}
                    >
                      My Applications
                    </Link>
                    <Link
                      to={`/profile/${userRole || 'jobseeker'}`}
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      Profile Settings
                    </Link>
                    <button
                      onClick={handleSignOut}
                      className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center"
                    >
                      <LogOut className="h-4 w-4 mr-2" />
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link
                to="/login"
                className="text-gray-700 hover:text-[#8bc64f] font-medium"
              >
                Sign In
              </Link>
            )}
          </div>

          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <Menu className="h-6 w-6 text-gray-500" />
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden py-2">
            <Link to="/jobs" className="block py-2 text-gray-700">Find Jobs</Link>
            <Link to="/companies" className="block py-2 text-gray-700">Companies</Link>
            <Link to="/post-job" className="block py-2 text-gray-700">Post a Job</Link>
            {user ? (
              <>
                <Link to="/applications" className="block py-2 text-gray-700">My Applications</Link>
                <Link to="/profile/jobseeker" className="block py-2 text-gray-700">Profile Settings</Link>
                <button
                  onClick={handleSignOut}
                  className="w-full text-left py-2 text-gray-700 flex items-center"
                >
                  <LogOut className="h-4 w-4 mr-2" />
                  Sign Out
                </button>
              </>
            ) : (
              <Link to="/login" className="block py-2 text-gray-700">Sign In</Link>
            )}
          </div>
        )}
      </nav>
    </header>
  );
}