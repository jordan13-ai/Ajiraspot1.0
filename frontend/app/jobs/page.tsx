import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export default function JobsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-10">
        <h1 className="text-2xl font-semibold">Jobs</h1>
        <div className="mt-4 grid gap-3 md:grid-cols-4">
          <input placeholder="Keyword" className="rounded border px-3 py-2" />
          <input placeholder="Category" className="rounded border px-3 py-2" />
          <input placeholder="Location" className="rounded border px-3 py-2" />
          <select className="rounded border px-3 py-2">
            <option>All types</option>
            <option>Full-time</option>
            <option>Part-time</option>
            <option>Contract</option>
            <option>Internship</option>
            <option>Remote</option>
          </select>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {[1,2,3,4,5,6].map(i => (
            <div key={i} className="rounded border bg-white p-4 shadow-sm">
              <div className="font-medium">Backend Engineer</div>
              <div className="text-sm text-gray-600">Arusha • Contract</div>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  )
}

