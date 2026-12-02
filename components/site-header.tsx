'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'
import { AftLogo } from '@/components/aft-logo'
import { cn } from '@/lib/utils'
import { navLinks } from '@/lib/site'

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const isActive = (href: string) => pathname === href || (href !== '/' && pathname.startsWith(`${href}/`))

  // "Partner With Us" glides to the contact form: on the same page we scroll here,
  // from other pages the For Companies page does it (see SmoothHashScroll).
  const onPartnerClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    setOpen(false)
    if (pathname !== '/for-companies') return
    const el = document.getElementById('contact')
    if (!el) return
    e.preventDefault()
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    window.history.replaceState(null, '', '/for-companies#contact')
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/15 bg-brand">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:h-20 lg:px-10">
        <Link href="/" aria-label="Aalto Formula Team home" className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
          <AftLogo />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-8 xl:flex 2xl:gap-10">
          {navLinks.map((link) => {
            const active = isActive(link.href)
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'relative whitespace-nowrap text-xs font-semibold uppercase tracking-[0.2em] text-white/85 transition-colors after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-0 after:bg-white after:transition-all hover:text-white hover:after:w-full',
                  active && 'text-white after:w-full',
                )}
              >
                {link.label}
              </Link>
            )
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/join"
            aria-current={pathname === '/join' ? 'page' : undefined}
            className="hidden whitespace-nowrap border border-white/50 px-5 py-3 text-xs font-bold uppercase tracking-[0.18em] text-white transition-colors hover:border-white hover:bg-white/10 aria-[current=page]:border-white sm:inline-block"
          >
            Apply
          </Link>
          <Link
            href="/for-companies#contact"
            scroll={false}
            onClick={onPartnerClick}
            className="hidden whitespace-nowrap border border-white bg-white px-5 py-3 text-xs font-bold uppercase tracking-[0.18em] text-brand transition-colors hover:bg-transparent hover:text-white sm:inline-block"
          >
            Partner With Us
          </Link>
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center text-white xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-white/15 bg-brand px-6 pb-6 xl:hidden">
          <ul className="flex flex-col">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(link.href) ? 'page' : undefined}
                  className="block border-b border-white/10 py-4 text-sm font-semibold uppercase tracking-[0.2em] text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <Link
              href="/join"
              onClick={() => setOpen(false)}
              className="block border border-white px-5 py-4 text-center text-xs font-bold uppercase tracking-[0.18em] text-white"
            >
              Apply
            </Link>
            <Link
              href="/for-companies#contact"
              scroll={false}
              onClick={onPartnerClick}
              className="block bg-white px-5 py-4 text-center text-xs font-bold uppercase tracking-[0.18em] text-brand"
            >
              Partner With Us
            </Link>
          </div>
        </nav>
      )}
    </header>
  )
}
