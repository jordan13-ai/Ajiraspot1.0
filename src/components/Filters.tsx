import { useSearchParams } from 'react-router-dom';
import { Banknote } from 'lucide-react';

export default function Filters() {
  const [searchParams, setSearchParams] = useSearchParams();

  const categories = [
    'Technology',
    'Healthcare',
    'Education',
    'Finance',
    'Manufacturing',
    'Agriculture',
    'Tourism',
  ];

  const jobTypes = ['Full-time', 'Part-time', 'Contract', 'Internship'];
  const experienceLevels = ['Entry Level', 'Mid Level', 'Senior Level', 'Executive'];

  const handleFilterChange = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams);
    
    if (params.get(key) === value) {
      params.delete(key);
    } else {
      params.set(key, value);
    }
    
    setSearchParams(params);
  };

  const handleSalaryChange = (min: string, max: string) => {
    const params = new URLSearchParams(searchParams);
    
    if (min) params.set('salary_min', min);
    else params.delete('salary_min');
    
    if (max) params.set('salary_max', max);
    else params.delete('salary_max');
    
    setSearchParams(params);
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm">
      <h3 className="font-semibold text-gray-900 mb-4">Filters</h3>
      
      <div className="space-y-6">
        <div>
          <h4 className="text-sm font-medium text-gray-700 mb-2">Job Type</h4>
          {jobTypes.map(type => (
            <label key={type} className="flex items-center space-x-2 mb-2">
              <input
                type="checkbox"
                checked={searchParams.get('type') === type}
                onChange={() => handleFilterChange('type', type)}
                className="rounded border-gray-300 text-[#8bc64f] focus:ring-[#8bc64f]"
              />
              <span className="text-sm text-gray-600">{type}</span>
            </label>
          ))}
        </div>

        <div>
          <h4 className="text-sm font-medium text-gray-700 mb-2">Experience Level</h4>
          {experienceLevels.map(level => (
            <label key={level} className="flex items-center space-x-2 mb-2">
              <input
                type="checkbox"
                checked={searchParams.get('experience') === level}
                onChange={() => handleFilterChange('experience', level)}
                className="rounded border-gray-300 text-[#8bc64f] focus:ring-[#8bc64f]"
              />
              <span className="text-sm text-gray-600">{level}</span>
            </label>
          ))}
        </div>

        <div>
          <h4 className="text-sm font-medium text-gray-700 mb-2">Category</h4>
          {categories.map(category => (
            <label key={category} className="flex items-center space-x-2 mb-2">
              <input
                type="checkbox"
                checked={searchParams.get('category') === category}
                onChange={() => handleFilterChange('category', category)}
                className="rounded border-gray-300 text-[#8bc64f] focus:ring-[#8bc64f]"
              />
              <span className="text-sm text-gray-600">{category}</span>
            </label>
          ))}
        </div>

        <div>
          <h4 className="text-sm font-medium text-gray-700 mb-2">Salary Range</h4>
          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <Banknote className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="number"
                placeholder="Min"
                value={searchParams.get('salary_min') || ''}
                onChange={(e) => handleSalaryChange(e.target.value, searchParams.get('salary_max') || '')}
                className="w-full pl-9 pr-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#8bc64f]"
              />
            </div>
            <span className="text-gray-500">-</span>
            <div className="relative flex-1">
              <Banknote className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="number"
                placeholder="Max"
                value={searchParams.get('salary_max') || ''}
                onChange={(e) => handleSalaryChange(searchParams.get('salary_min') || '', e.target.value)}
                className="w-full pl-9 pr-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#8bc64f]"
              />
            </div>
          </div>
        </div>

        <div>
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={searchParams.get('remote') === 'true'}
              onChange={() => handleFilterChange('remote', 'true')}
              className="rounded border-gray-300 text-[#8bc64f] focus:ring-[#8bc64f]"
            />
            <span className="text-sm text-gray-700">Remote Only</span>
          </label>
        </div>
      </div>
    </div>
  );
}