import Link from 'next/link'
import { AftLogo } from '@/components/aft-logo'
import { navLinks } from '@/lib/site'

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className={className} aria-hidden="true">
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
      <circle cx="12" cy="12" r="4.25" />
      <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  )
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <rect x="3" y="9" width="4" height="12" />
      <circle cx="5" cy="4.75" r="2.25" />
      <path d="M10 9h3.8v1.7h.05C14.4 9.7 15.7 8.7 17.7 8.7c4 0 4.3 2.6 4.3 6V21h-4v-5.6c0-1.4 0-3.2-2-3.2s-2.3 1.5-2.3 3.1V21H10z" />
    </svg>
  )
}

const socials = [
  { label: 'Instagram', icon: InstagramIcon, href: 'https://www.instagram.com/aaltoformulateam/' },
  { label: 'LinkedIn', icon: LinkedInIcon, href: 'https://www.linkedin.com/company/aaltoformulateam' },
]

export function SiteFooter() {
  return (
    <footer className="border-t border-white/15 bg-brand-deep text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-3 lg:px-10">
        <div className="flex flex-col gap-6">
          <AftLogo size="lg" />
          <p className="max-w-xs text-sm leading-relaxed text-white/70">
            A student-run Formula Student team affiliated with Aalto University, Espoo, Finland.
          </p>
        </div>

        <nav aria-label="Footer">
          <p className="font-display text-[0.65rem] uppercase tracking-[0.3em] text-white/60">Navigate</p>
          <ul className="mt-5 flex flex-col gap-3">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-sm font-semibold uppercase tracking-[0.15em] text-white/85 transition-colors hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="font-display text-[0.65rem] uppercase tracking-[0.3em] text-white/60">Follow</p>
          <ul className="mt-5 flex gap-3">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex size-11 items-center justify-center border border-white/30 transition-colors hover:border-white hover:bg-white hover:text-brand"
                >
                  <s.icon className="size-5" />
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-8 font-display text-[0.65rem] uppercase tracking-[0.3em] text-white/60">Email</p>
          <a
            href="mailto:contact@aaltoformulateam.fi"
            className="mt-3 inline-block text-sm font-semibold text-white/85 underline-offset-4 transition-colors hover:text-white hover:underline"
          >
            contact@aaltoformulateam.fi
          </a>
        </div>
      </div>
      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-6 py-6 text-xs text-white/60 sm:flex-row sm:justify-between lg:px-10">
          <p>{'© 2026 Aalto Formula Team ry. All rights reserved.'}</p>
          <div className="flex flex-col gap-2 sm:flex-row sm:gap-6">
            <Link href="/privacy" className="transition-colors hover:text-white">
              Privacy Policy
            </Link>
            <p>In affiliation with Aalto University</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
