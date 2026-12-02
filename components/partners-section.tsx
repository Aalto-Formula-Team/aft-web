import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'
import { partners, partnerTiers, type Partner, type PartnerTier } from '@/lib/partners'
import { cn } from '@/lib/utils'

// Bigger tiers get bigger tiles and fewer per row.
const tierLayout: Record<PartnerTier, { grid: string; tile: string; logo: string; name: string }> = {
  main: { grid: 'grid-cols-1', tile: 'h-40 sm:h-52', logo: 'max-h-24 sm:max-h-32 max-w-[70%]', name: 'text-3xl sm:text-4xl' },
  gold: { grid: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3', tile: 'h-32', logo: 'max-h-16 max-w-[75%]', name: 'text-2xl' },
  silver: { grid: 'grid-cols-2 lg:grid-cols-4', tile: 'h-24', logo: 'max-h-12 max-w-[75%]', name: 'text-lg' },
  bronze: { grid: 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-6', tile: 'h-20', logo: 'max-h-8 max-w-[80%]', name: 'text-sm' },
}

function PartnerTile({ partner }: { partner: Partner }) {
  const layout = tierLayout[partner.tier]
  const content = (
    <>
      {partner.logo ? (
        // Logos come in any aspect ratio, so a plain img with max sizes keeps them uncropped.
        // eslint-disable-next-line @next/next/no-img-element
        <img src={partner.logo} alt={partner.name} className={cn('w-auto object-contain', layout.logo)} />
      ) : (
        <span className={cn('px-4 text-center font-extrabold uppercase tracking-tight', layout.name)}>{partner.name}</span>
      )}
      {partner.founding && (
        <span className="absolute top-2 left-2 font-display text-[0.55rem] uppercase tracking-[0.2em] text-brand">
          Founding partner
        </span>
      )}
    </>
  )
  const tileClass = cn(
    'relative flex items-center justify-center border border-border bg-background transition-colors',
    layout.tile,
  )

  return partner.url ? (
    <a
      href={partner.url}
      target="_blank"
      rel="noopener noreferrer"
      title={partner.name}
      className={cn(tileClass, 'hover:border-brand')}
    >
      {content}
    </a>
  ) : (
    <div className={tileClass}>{content}</div>
  )
}

export function PartnersSection() {
  const groups = partnerTiers
    .map((t) => ({ ...t, members: partners.filter((p) => p.tier === t.id) }))
    .filter((g) => g.members.length > 0)

  return (
    <section id="partners" className="scroll-mt-20 bg-muted py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-end">
          <SectionHeading eyebrow="04 — Our Partners" title="Built with our partners." />
          <p className="max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
            {groups.length > 0
              ? 'Our car is made possible by the companies that back us with funding, parts, materials and know-how. Thank you.'
              : 'Our car will be made possible by the companies that back us with funding, parts, materials and know-how. Our first partners will be listed here.'}
          </p>
        </div>

        {groups.length > 0 ? (
          <>
            <div className="mt-16 flex flex-col gap-12">
              {groups.map((g) => (
                <div key={g.id}>
                  <h3 className="flex items-center gap-3 font-display text-xs uppercase tracking-[0.3em] text-muted-foreground">
                    <span aria-hidden="true" className="size-2.5 rotate-45" style={{ backgroundColor: g.color }} />
                    {g.id === 'main' || g.members.length > 1 ? g.label : g.label.replace(/s$/, '')}
                  </h3>
                  <ul className={cn('mt-5 grid gap-4', tierLayout[g.id].grid)}>
                    {g.members.map((p) => (
                      <li key={p.name}>
                        <PartnerTile partner={p} />
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <p className="mt-12 text-sm text-muted-foreground">
              Want to build with us?{' '}
              <Link
                href="/for-companies#partnership"
                className="font-semibold text-brand underline-offset-4 hover:underline"
              >
                See our partnership packages
              </Link>
              .
            </p>
          </>
        ) : (
          <div className="mt-16 flex flex-col items-start justify-between gap-8 border border-dashed border-foreground/25 p-8 sm:p-12 lg:flex-row lg:items-center">
            <div>
              <p className="font-display text-xs uppercase tracking-[0.3em] text-brand">First season</p>
              <p className="mt-4 max-w-2xl text-2xl font-extrabold uppercase tracking-tight sm:text-3xl">
                This spot is waiting for our first partners.
              </p>
              <p className="mt-4 max-w-2xl text-pretty leading-relaxed text-muted-foreground">
                Join at Silver or above in our first season and become a Founding partner, a title you keep for as long
                as our partnership continues.
              </p>
            </div>
            <Link
              href="/for-companies"
              className="inline-flex shrink-0 items-center gap-3 border border-brand bg-brand px-8 py-4 text-sm font-bold uppercase tracking-[0.18em] text-white transition-colors hover:bg-transparent hover:text-brand"
            >
              Become a partner
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>
    </section>
  )
}
