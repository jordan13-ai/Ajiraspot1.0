"use client"
import Link from 'next/link'
import { useState } from 'react'

const links = [
  { href: '/jobs', label: 'Jobs' },
  { href: '/companies', label: 'Companies' },
  { href: '/resume-tips', label: 'Resume Tips' },
  { href: '/blog', label: 'Blog' },
  { href: '/about', label: 'About Us' },
  { href: '/plans', label: 'Plans' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-white/80 backdrop-blur">
      <div className="mx-auto flex h-[var(--header-height)] max-w-7xl items-center justify-between px-4">
        <Link href="/" className="font-semibold text-xl">JobPortal</Link>
        <nav className="hidden gap-6 md:flex">
          {links.map(l => (
            <Link key={l.href} href={l.href} className="text-sm text-gray-700 hover:text-brand">
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="md:hidden">
          <button aria-label="Menu" onClick={() => setOpen(v => !v)} className="rounded p-2 hover:bg-gray-100">
            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16"/></svg>
          </button>
        </div>
      </div>
      {open && (
        <div className="md:hidden border-t bg-white">
          <nav className="flex flex-col px-4 py-2">
            {links.map(l => (
              <Link key={l.href} href={l.href} className="py-2 text-gray-700 hover:text-brand" onClick={() => setOpen(false)}>
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}

