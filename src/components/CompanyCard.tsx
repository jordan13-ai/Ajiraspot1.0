import { Building2, MapPin, Users, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';

interface CompanyCardProps {
  company: {
    name: string;
    logo: string;
    location: string;
    industry: string;
    size: string;
    website?: string;
    jobCount: number;
  };
}

export default function CompanyCard({ company }: CompanyCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <div className="flex items-start gap-4">
        <img
          src={company.logo || `https://ui-avatars.com/api/?name=${encodeURIComponent(company.name)}&background=random`}
          alt={company.name}
          className="w-16 h-16 rounded-lg"
        />
        <div className="flex-1">
          <h3 className="text-xl font-semibold text-gray-900">{company.name}</h3>
          
          <div className="mt-2 space-y-2 text-sm text-gray-600">
            <div className="flex items-center">
              <Building2 className="h-4 w-4 mr-2" />
              {company.industry}
            </div>
            <div className="flex items-center">
              <MapPin className="h-4 w-4 mr-2" />
              {company.location}
            </div>
            <div className="flex items-center">
              <Users className="h-4 w-4 mr-2" />
              {company.size}
            </div>
          </div>
        </div>

        <div className="text-right">
          <Link
            to={`/companies/${company.name.toLowerCase().replace(/\s+/g, '-')}`}
            className="inline-block bg-[#8bc64f] text-white px-4 py-2 rounded-md hover:bg-[#7ab33e] transition-colors"
          >
            {company.jobCount} Open Jobs
          </Link>
          {company.website && (
            <a
              href={company.website}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-end mt-2 text-sm text-gray-600 hover:text-[#8bc64f]"
            >
              <Globe className="h-4 w-4 mr-1" />
              Visit Website
            </a>
          )}
        </div>
      </div>
    </div>
  );
}