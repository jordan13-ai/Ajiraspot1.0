export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-2xl font-semibold">About Us</h1>
      <p className="mt-4 text-gray-700">Our mission is to connect talent with opportunity across Tanzania.</p>
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        {['Alice','Brian','Chloe'].map((name) => (
          <div key={name} className="rounded-lg border p-4 bg-white">
            <div className="h-24 w-24 rounded-full bg-gray-200" />
            <div className="mt-3 font-medium">{name}</div>
            <div className="text-sm text-gray-600">Team member</div>
          </div>
        ))}
      </div>
    </div>
  );
}

