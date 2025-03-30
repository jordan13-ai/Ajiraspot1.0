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