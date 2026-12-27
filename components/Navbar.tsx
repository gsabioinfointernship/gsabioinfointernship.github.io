'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'

// Absolute hashes so the links also work from /onboarding
const navLinks = [
  { href: '/#about', label: 'About' },
  { href: '/#program', label: 'Program' },
  { href: '/#outputs', label: 'Outputs' },
  { href: '/#cohort-c02', label: 'Cohorts' },
  { href: '/#mentors', label: 'Team' },
  { href: '/#gallery', label: 'Gallery' },
  { href: '/#apply', label: 'Apply' },
  { href: '/onboarding', label: 'Onboarding' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper">
      <div className="wrap flex h-[4.5rem] items-center justify-between gap-6">
        <Link href="/" className="flex flex-shrink-0 items-center gap-3">
          <Image
            src="/logos/gsa-mark.png"
            alt=""
            width={221}
            height={387}
            className="h-12 w-auto"
            unoptimized
            priority
          />
          <span className="font-display leading-none tracking-tight">
            <span className="block text-2xl font-bold text-leaf-deep">GSA</span>
            <span className="mt-1 block text-sm font-medium text-ink">Bioinformatics Internship</span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} className="font-medium text-muted hover:text-leaf">
              {l.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          className="-mr-2 flex h-11 w-11 items-center justify-center rounded-md lg:hidden"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label="Menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Main" className="border-t border-line lg:hidden">
          <ul className="wrap py-2">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="flex min-h-12 items-center text-lg font-medium"
                  onClick={() => setOpen(false)}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
