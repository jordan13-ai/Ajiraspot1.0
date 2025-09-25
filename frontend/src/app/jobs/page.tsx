async function fetchJobs() {
	const base = process.env.NEXT_PUBLIC_API_BASE || 'http://127.0.0.1:8000';
	const res = await fetch(`${base}/api/jobs`, { next: { revalidate: 60 } });
	if (!res.ok) return { data: [] };
	return res.json();
}

export default async function JobsPage() {
	const jobsRes = await fetchJobs();
	const jobs = jobsRes.data ?? [];
	return (
		<div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
			<h1 className="text-2xl font-semibold mb-6">Jobs</h1>
			<div className="grid grid-cols-1 md:grid-cols-[280px,1fr] gap-6">
				<aside className="rounded-lg border p-4 bg-white">
					<div className="font-medium mb-3">Filters</div>
					<div className="space-y-3 text-sm">
						<input className="w-full rounded border px-3 py-2" placeholder="Keyword" />
						<input className="w-full rounded border px-3 py-2" placeholder="Category" />
						<input className="w-full rounded border px-3 py-2" placeholder="Location" />
						<select className="w-full rounded border px-3 py-2">
							<option>Any type</option>
							<option>Full-time</option>
							<option>Part-time</option>
							<option>Contract</option>
						</select>
						<button className="w-full rounded bg-primary-600 text-white py-2">Apply Filters</button>
					</div>
				</aside>
				<section className="space-y-4">
					{jobs.length === 0 && <div className="text-sm text-gray-600">No jobs yet.</div>}
					{jobs.map((job: any) => (
						<a key={job.id} href={`/jobs/${job.id}`} className="block rounded-lg border p-4 bg-white hover:shadow-sm">
							<div className="font-medium">{job.title}</div>
							<div className="text-sm text-gray-600">{job.company?.name} • {job.location || 'Tanzania'}</div>
							<div className="text-xs mt-2 inline-block rounded bg-gray-100 px-2 py-1">{job.type}</div>
						</a>
					))}
				</section>
			</div>
		</div>
	);
}

