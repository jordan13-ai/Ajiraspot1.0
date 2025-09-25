export function HeroSearch() {
  return (
    <section className="bg-gradient-to-b from-primary-50 to-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-3xl">
          <h1 className="text-3xl sm:text-5xl font-bold text-gray-900">Find your next job in Tanzania</h1>
          <p className="mt-4 text-gray-600">Search thousands of roles across top companies.</p>
        </div>
        <form className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-3">
          <input className="rounded-md border px-3 py-3" placeholder="Keyword e.g. software"/>
          <input className="rounded-md border px-3 py-3" placeholder="Category e.g. IT"/>
          <input className="rounded-md border px-3 py-3" placeholder="Location e.g. Dar es Salaam"/>
          <button className="rounded-md bg-primary-600 px-4 py-3 text-white">Search</button>
        </form>
      </div>
    </section>
  );
}

