const companies = Array.from({ length: 8 }).map((_, i) => ({
  id: i + 1,
  name: `Company ${i + 1}`,
  logo: `https://placehold.co/100x100?text=C${i + 1}`,
}));

export function FeaturedCompanies() {
  return (
    <section className="py-14 bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-6">
          <h2 className="text-xl sm:text-2xl font-semibold">Featured Companies</h2>
          <a className="text-primary-700 text-sm" href="/companies">View all</a>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-6">
          {companies.map((c) => (
            <a key={c.id} href={`/companies/${c.id}`} className="rounded-lg border bg-white p-4 flex items-center justify-center hover:shadow-sm">
              <img src={c.logo} alt={c.name} className="h-12 w-12 object-contain" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

