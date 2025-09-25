export default function LoginPage() {
  return (
    <div className="mx-auto max-w-md px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-2xl font-semibold">Login</h1>
      <form className="mt-6 space-y-3">
        <input className="w-full rounded border px-3 py-2" placeholder="Email" type="email" />
        <input className="w-full rounded border px-3 py-2" placeholder="Password" type="password" />
        <button className="w-full rounded bg-primary-600 text-white py-2">Login</button>
      </form>
      <div className="mt-4 text-sm text-right">
        <a href="/auth/forgot" className="text-primary-700">Forgot password?</a>
      </div>
      <div className="mt-6 grid grid-cols-1 gap-3">
        <button className="w-full rounded border py-2">Continue with Google</button>
        <button className="w-full rounded border py-2">Continue with LinkedIn</button>
      </div>
    </div>
  );
}

