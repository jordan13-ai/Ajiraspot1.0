import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export default function BlogPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10">
        <h1 className="text-2xl font-semibold">Blog</h1>
        <div className="mt-6 space-y-4">
          {[1,2,3].map(i => (
            <article key={i} className="rounded border bg-white p-6 shadow-sm">
              <h2 className="text-lg font-medium">How to improve your resume</h2>
              <p className="mt-2 text-sm text-gray-600">Short excerpt of the blog post...</p>
            </article>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  )
}

