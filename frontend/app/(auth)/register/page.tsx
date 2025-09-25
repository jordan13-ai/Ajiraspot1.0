import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export default function RegisterPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="mx-auto w-full max-w-md flex-1 px-4 py-10">
        <h1 className="text-2xl font-semibold">Create account</h1>
        <form className="mt-6 space-y-3">
          <input type="text" placeholder="Name" className="w-full rounded border px-3 py-2"/>
          <input type="email" placeholder="Email" className="w-full rounded border px-3 py-2"/>
          <input type="password" placeholder="Password" className="w-full rounded border px-3 py-2"/>
          <button className="w-full rounded bg-brand px-4 py-2 text-white">Sign up</button>
        </form>
      </main>
      <Footer />
    </div>
  )
}

