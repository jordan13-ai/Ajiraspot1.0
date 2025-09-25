const categories = [
  { name: 'IT & Software', icon: '💻' },
  { name: 'Finance', icon: '💰' },
  { name: 'Healthcare', icon: '🩺' },
  { name: 'Education', icon: '📚' },
  { name: 'Engineering', icon: '🏗️' },
  { name: 'Sales & Marketing', icon: '📣' },
  { name: 'Operations', icon: '⚙️' },
  { name: 'Human Resources', icon: '🧑‍🤝‍🧑' },
];

export function CategoriesGrid() {
  return (
    <section className="py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-6">
          <h2 className="text-xl sm:text-2xl font-semibold">Popular Categories</h2>
          <a className="text-primary-700 text-sm" href="#">View all</a>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {categories.map((cat) => (
            <div key={cat.name} className="rounded-lg border p-4 bg-white hover:shadow-sm transition">
              <div className="text-3xl">{cat.icon}</div>
              <div className="mt-2 font-medium">{cat.name}</div>
              <div className="text-xs text-gray-500">123 jobs</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

