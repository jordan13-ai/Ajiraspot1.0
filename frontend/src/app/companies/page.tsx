export default function CompaniesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-2xl font-semibold mb-6">Companies</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {Array.from({length: 12}).map((_, i) => (
          <a key={i} href={`/companies/${i+1}`} className="rounded-lg border p-4 bg-white hover:shadow-sm">
            <img src={`https://placehold.co/120x60?text=C${i+1}`} alt="logo" className="h-12 object-contain" />
            <div className="mt-3 font-medium">Company {i+1}</div>
            <div className="text-sm text-gray-600">Short bio about the company.</div>
          </a>
        ))}
      </div>
    </div>
  );
}

