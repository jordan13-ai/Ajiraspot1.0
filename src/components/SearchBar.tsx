import { Search, MapPin } from 'lucide-react';

export default function SearchBar() {
  return (
    <div className="w-full">
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            type="text"
            placeholder="Job title, skills, or company"
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8bc64f] focus:border-transparent"
          />
        </div>
        
        <div className="flex-1 relative">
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

        <button className="md:w-auto w-full bg-[#8bc64f] text-white px-8 py-3 rounded-lg hover:bg-[#7ab33e] transition-colors font-medium">
          Search
        </button>
      </div>
    </div>
  );
}