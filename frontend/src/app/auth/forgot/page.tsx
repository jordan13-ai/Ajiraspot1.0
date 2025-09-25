export default function ForgotPasswordPage() {
  return (
    <div className="mx-auto max-w-md px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-2xl font-semibold">Reset password</h1>
      <form className="mt-6 space-y-3">
        <input className="w-full rounded border px-3 py-2" placeholder="Email" type="email" />
        <button className="w-full rounded bg-primary-600 text-white py-2">Send reset link</button>
      </form>
    </div>
  );
}

