import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-10">
        <section className="rounded-lg bg-gradient-to-r from-brand to-brand-light p-8 text-white">
          <h1 className="text-3xl font-semibold">Find your next job</h1>
          <p className="mt-2 text-white/90">Search by keyword, category, or location.</p>
          <form className="mt-6 grid gap-3 md:grid-cols-4">
            <input placeholder="Keyword" className="rounded px-3 py-2 text-gray-900"/>
            <input placeholder="Category" className="rounded px-3 py-2 text-gray-900"/>
            <input placeholder="Location" className="rounded px-3 py-2 text-gray-900"/>
            <button className="rounded bg-gray-900 px-4 py-2 font-medium">Search</button>
          </form>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-semibold">Job Categories</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {["Software Development","Data & AI","Design","Marketing","Sales","Operations","Finance","HR"].map(c => (
              <div key={c} className="rounded border bg-white p-4 shadow-sm">{c}</div>
            ))}
          </div>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-semibold">Featured Companies</h2>
          <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-4">
            {[1,2,3,4].map(i => (
              <div key={i} className="flex items-center justify-center rounded border bg-white p-8">Logo</div>
            ))}
          </div>
        </section>

        <section className="mt-10">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Latest Jobs</h2>
            <a href="/jobs" className="text-sm text-brand">View All</a>
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {[1,2,3,4].map(i => (
              <div key={i} className="rounded border bg-white p-4 shadow-sm">
                <div className="font-medium">Frontend Engineer</div>
                <div className="text-sm text-gray-600">Dar es Salaam • Full-time</div>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

