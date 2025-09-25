import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export default function CompaniesPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-10">
        <h1 className="text-2xl font-semibold">Companies</h1>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
          {[1,2,3,4,5,6].map(i => (
            <div key={i} className="rounded border bg-white p-6 shadow-sm">
              <div className="h-10 w-10 rounded bg-gray-100" />
              <div className="mt-3 font-medium">Company {i}</div>
              <div className="text-sm text-gray-600">Short bio goes here.</div>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  )
}

