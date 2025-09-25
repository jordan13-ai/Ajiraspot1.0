const plans = [
  { name: 'Free', price: '$0', features: ['1 active job', 'Basic support'] },
  { name: 'Standard', price: '$49', features: ['5 active jobs', 'Featured listing', 'Email support'] },
  { name: 'Premium', price: '$99', features: ['Unlimited jobs', 'Top placement', 'Priority support'] },
];

export default function PlansPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-2xl font-semibold mb-6">Employer Plans</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((p) => (
          <div key={p.name} className="rounded-lg border bg-white p-6">
            <div className="font-semibold text-lg">{p.name}</div>
            <div className="text-3xl font-bold mt-2">{p.price}<span className="text-base font-normal text-gray-600">/mo</span></div>
            <ul className="mt-4 space-y-2 text-sm text-gray-700">
              {p.features.map((f) => <li key={f}>• {f}</li>)}
            </ul>
            <button className="mt-6 w-full rounded-md bg-primary-600 text-white py-2">Choose</button>
          </div>
        ))}
      </div>
    </div>
  );
}

