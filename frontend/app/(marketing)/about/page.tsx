import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10">
        <h1 className="text-3xl font-semibold">About Us</h1>
        <p className="mt-4 text-gray-700">Our mission is to connect professionals with meaningful work.</p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {[1,2,3].map(i => (
            <div key={i} className="rounded border bg-white p-6"><div className="font-medium">Team Member {i}</div><div className="text-sm text-gray-600">Role</div></div>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  )
}

