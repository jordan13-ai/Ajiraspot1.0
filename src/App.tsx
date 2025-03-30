import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import HomePage from './components/HomePage';
import JobSearch from './components/jobs/JobSearch';
import JobDetail from './components/jobs/JobDetail';
import JobPostForm from './components/jobs/JobPostForm';
import ApplicationsList from './components/applications/ApplicationsList';
import JobSeekerProfile from './components/profile/JobSeekerProfile';
import EmployerProfile from './components/profile/EmployerProfile';
import RoleSelection from './components/auth/RoleSelection';
import AuthForm from './components/auth/AuthForm';
import CompaniesPage from './components/CompaniesPage';

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/jobs" element={<JobSearch />} />
          <Route path="/jobs/:slug" element={<JobDetail />} />
          <Route path="/post-job" element={<JobPostForm />} />
          <Route path="/applications" element={<ApplicationsList />} />
          <Route path="/profile/jobseeker" element={<JobSeekerProfile />} />
          <Route path="/profile/employer" element={<EmployerProfile />} />
          <Route path="/role-selection" element={<RoleSelection />} />
          <Route path="/login" element={<AuthForm />} />
          <Route path="/signup" element={<AuthForm />} />
          <Route path="/companies" element={<CompaniesPage />} />
        </Routes>
      </main>
    </div>
  );
}