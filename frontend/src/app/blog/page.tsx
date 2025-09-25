import Link from 'next/link';

export default function BlogListPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-2xl font-semibold mb-6">Blog</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {Array.from({length: 6}).map((_, i) => (
          <Link key={i} href={`/blog/${i+1}`} className="rounded-lg border p-4 bg-white hover:shadow-sm">
            <div className="h-40 bg-gray-100 rounded mb-3" />
            <div className="font-medium">How to craft the perfect resume #{i+1}</div>
            <div className="text-sm text-gray-600">Tips to get noticed by employers.</div>
          </Link>
        ))}
      </div>
    </div>
  );
}

