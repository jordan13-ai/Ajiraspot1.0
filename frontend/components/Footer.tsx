export default function Footer() {
  return (
    <footer className="border-t bg-white">
      <div className="mx-auto max-w-7xl px-4 py-10 grid gap-6 md:grid-cols-3">
        <div>
          <div className="font-semibold text-lg">JobPortal</div>
          <p className="mt-2 text-sm text-gray-600">Connecting talent with opportunities across Tanzania and beyond.</p>
        </div>
        <div>
          <div className="font-semibold">Contact</div>
          <p className="mt-2 text-sm text-gray-600">Email: support@example.com</p>
          <div className="mt-3 flex gap-3">
            <a aria-label="Twitter" className="text-gray-500 hover:text-brand" href="#">Twitter</a>
            <a aria-label="LinkedIn" className="text-gray-500 hover:text-brand" href="#">LinkedIn</a>
            <a aria-label="Facebook" className="text-gray-500 hover:text-brand" href="#">Facebook</a>
          </div>
        </div>
        <div>
          <div className="font-semibold">Newsletter</div>
          <form className="mt-2 flex gap-2">
            <input type="email" placeholder="Your email" className="w-full rounded border px-3 py-2 text-sm"/>
            <button className="rounded bg-brand px-4 py-2 text-white">Subscribe</button>
          </form>
        </div>
      </div>
      <div className="border-t py-4 text-center text-xs text-gray-500">© {new Date().getFullYear()} JobPortal</div>
    </footer>
  )
}

