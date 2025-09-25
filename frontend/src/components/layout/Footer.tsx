import Link from 'next/link';

export function Footer() {
  return (
    <footer className="mt-16 border-t bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <div className="font-semibold text-lg">AjiraSpot</div>
          <p className="text-sm text-gray-600 mt-2">Your gateway to top opportunities in Tanzania.</p>
        </div>
        <div>
          <div className="font-semibold mb-2">Links</div>
          <ul className="space-y-1 text-sm text-gray-700">
            <li><Link href="/jobs">Jobs</Link></li>
            <li><Link href="/companies">Companies</Link></li>
            <li><Link href="/blog">Blog</Link></li>
            <li><Link href="/about">About</Link></li>
          </ul>
        </div>
        <div>
          <div className="font-semibold mb-2">Contact</div>
          <p className="text-sm text-gray-700">hello@ajiraspot.com</p>
          <div className="flex gap-3 mt-3">
            <a href="#" aria-label="Twitter" className="text-gray-600 hover:text-primary-700">T</a>
            <a href="#" aria-label="LinkedIn" className="text-gray-600 hover:text-primary-700">in</a>
            <a href="#" aria-label="Facebook" className="text-gray-600 hover:text-primary-700">f</a>
          </div>
        </div>
        <div>
          <div className="font-semibold mb-2">Newsletter</div>
          <form className="flex gap-2">
            <input type="email" placeholder="Your email" className="w-full rounded-md border px-3 py-2" />
            <button type="submit" className="rounded-md bg-primary-600 px-3 py-2 text-white">Subscribe</button>
          </form>
        </div>
      </div>
      <div className="border-t py-4 text-center text-xs text-gray-500">© {new Date().getFullYear()} AjiraSpot. All rights reserved.</div>
    </footer>
  );
}

