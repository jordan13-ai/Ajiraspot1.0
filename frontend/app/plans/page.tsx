import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const plans = [
  { name: 'Free', price: '$0', features: ['1 active job', '7-day listing'] },
  { name: 'Standard', price: '$49', features: ['5 active jobs', '30-day listing', 'Featured placement'] },
  { name: 'Premium', price: '$99', features: ['Unlimited jobs', '60-day listing', 'Homepage feature'] },
]

export default function PlansPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10">
        <h1 className="text-2xl font-semibold">Plans & Pricing</h1>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {plans.map(p => (
            <div key={p.name} className="rounded border bg-white p-6 shadow-sm">
              <div className="text-lg font-medium">{p.name}</div>
              <div className="mt-1 text-3xl font-semibold">{p.price}</div>
              <ul className="mt-4 space-y-1 text-sm text-gray-700">
                {p.features.map(f => <li key={f}>• {f}</li>)}
              </ul>
              <button className="mt-6 w-full rounded bg-brand px-4 py-2 text-white">Choose</button>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  )
}

