import { HeroSearch } from '@/components/HeroSearch';
import { CategoriesGrid } from '@/components/CategoriesGrid';
import { FeaturedCompanies } from '@/components/FeaturedCompanies';
import { LatestJobs } from '@/components/LatestJobs';

export default function HomePage() {
  return (
    <div>
      <HeroSearch />
      <CategoriesGrid />
      <FeaturedCompanies />
      <LatestJobs />
    </div>
  );
}

