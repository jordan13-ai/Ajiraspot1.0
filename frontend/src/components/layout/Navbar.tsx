"use client";
import Link from 'next/link';
import { useState } from 'react';
import { clsx } from 'clsx';

const navLinks = [
  { href: '/jobs', label: 'Jobs' },
  { href: '/companies', label: 'Companies' },
  { href: '/resume-tips', label: 'Resume Tips' },
  { href: '/blog', label: 'Blog' },
  { href: '/about', label: 'About Us' },
  { href: '/plans', label: 'Plans' }
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b bg-white/80 backdrop-blur">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="font-bold text-primary-700 text-xl">AjiraSpot</Link>
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map(link => (
              <Link key={link.href} href={link.href} className="text-sm text-gray-700 hover:text-primary-700">
                {link.label}
              </Link>
            ))}
            <Link href="/auth/login" className="text-sm text-gray-700">Login</Link>
            <Link href="/auth/register" className="text-sm rounded-md bg-primary-600 px-3 py-2 text-white hover:bg-primary-700">Sign Up</Link>
          </nav>
          <button aria-label="Open menu" onClick={() => setOpen(true)} className="md:hidden inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:bg-gray-100">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6"><path fillRule="evenodd" d="M3.75 5.25a.75.75 0 0 1 .75-.75h15a.75.75 0 0 1 0 1.5H4.5a.75.75 0 0 1-.75-.75Zm0 6a.75.75 0 0 1 .75-.75h15a.75.75 0 0 1 0 1.5H4.5a.75.75 0 0 1-.75-.75Zm.75 5.25a.75.75 0 0 0 0 1.5h15a.75.75 0 0 0 0-1.5H4.5Z" clipRule="evenodd"/></svg>
          </button>
        </div>
      </div>

      <div className={clsx("fixed inset-0 z-50 md:hidden", open ? "" : "pointer-events-none")}> 
        <div className={clsx("absolute inset-0 bg-black/50 transition-opacity", open ? "opacity-100" : "opacity-0")} onClick={() => setOpen(false)} />
        <aside className={clsx(
          "absolute left-0 top-0 h-full w-80 max-w-[80%] bg-white shadow-xl transition-transform",
          open ? "translate-x-0" : "-translate-x-full"
        )}>
          <div className="flex items-center justify-between p-4 border-b">
            <Link href="/" className="font-semibold text-lg">AjiraSpot</Link>
            <button aria-label="Close menu" onClick={() => setOpen(false)} className="p-2 hover:bg-gray-100 rounded-md">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6"><path fillRule="evenodd" d="M5.47 5.47a.75.75 0 0 1 1.06 0L12 10.94l5.47-5.47a.75.75 0 1 1 1.06 1.06L13.06 12l5.47 5.47a.75.75 0 0 1-1.06 1.06L12 13.06l-5.47 5.47a.75.75 0 0 1-1.06-1.06L10.94 12 5.47 6.53a.75.75 0 0 1 0-1.06Z" clipRule="evenodd"/></svg>
            </button>
          </div>
          <nav className="flex flex-col p-4 gap-2">
            {navLinks.map(link => (
              <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className="rounded-md px-3 py-2 hover:bg-gray-100">
                {link.label}
              </Link>
            ))}
            <div className="h-px bg-gray-200 my-2" />
            <Link href="/auth/login" onClick={() => setOpen(false)} className="rounded-md px-3 py-2 hover:bg-gray-100">Login</Link>
            <Link href="/auth/register" onClick={() => setOpen(false)} className="rounded-md bg-primary-600 text-white px-3 py-2 text-center">Sign Up</Link>
          </nav>
        </aside>
      </div>
    </header>
  );
}

