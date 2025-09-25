const jobs = Array.from({ length: 6 }).map((_, i) => ({
  id: i + 1,
  title: `Frontend Developer ${i + 1}`,
  company: `Company ${i + 1}`,
  location: 'Dar es Salaam',
  type: i % 2 === 0 ? 'Full-time' : 'Contract',
}));

export function LatestJobs() {
  return (
    <section className="py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-6">
          <h2 className="text-xl sm:text-2xl font-semibold">Latest Jobs</h2>
          <a className="text-primary-700 text-sm" href="/jobs">View all</a>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {jobs.map((job) => (
            <a key={job.id} href={`/jobs/${job.id}`} className="rounded-lg border p-4 bg-white hover:shadow-sm">
              <div className="font-medium">{job.title}</div>
              <div className="text-sm text-gray-600">{job.company} • {job.location}</div>
              <div className="text-xs mt-2 inline-block rounded bg-gray-100 px-2 py-1">{job.type}</div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

