import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { partners, partnerTiers, type Partner, type PartnerTier } from '@/lib/partners'
import { cn } from '@/lib/utils'

type Tier = (typeof partnerTiers)[number]

// Bigger tiers get bigger tiles and fewer per row. The Main partner has its own card.
// Rows are centred flex rows, so the width per tile matches what a grid column with gap-4 would give.
const tierLayout: Record<Exclude<PartnerTier, 'main'>, { item: string; tile: string; logo: string; name: string }> = {
  gold: {
    item: 'w-full sm:w-[calc((100%-1rem)/2)] lg:w-[calc((100%-2rem)/3)]',
    tile: 'h-32',
    logo: 'max-h-16 max-w-[75%]',
    name: 'text-2xl',
  },
  silver: {
    item: 'w-[calc((100%-1rem)/2)] lg:w-[calc((100%-3rem)/4)]',
    tile: 'h-24',
    logo: 'max-h-12 max-w-[75%]',
    name: 'text-lg',
  },
  bronze: {
    item: 'w-[calc((100%-1rem)/2)] sm:w-[calc((100%-2rem)/3)] lg:w-[calc((100%-5rem)/6)]',
    tile: 'h-20',
    logo: 'max-h-8 max-w-[80%]',
    name: 'text-sm',
  },
}

const softwareItem = 'w-[calc((100%-1rem)/2)] lg:w-[calc((100%-3rem)/4)]'

const brandButton =
  'inline-flex shrink-0 items-center gap-3 border border-brand bg-brand px-8 py-4 text-sm font-bold uppercase tracking-[0.18em] text-white transition-colors hover:bg-transparent hover:text-brand'

function PartnerLink({
  partner,
  className,
  style,
  children,
}: {
  partner: Partner
  className?: string
  style?: React.CSSProperties
  children: React.ReactNode
}) {
  return partner.url ? (
    <a href={partner.url} target="_blank" rel="noopener noreferrer" title={partner.name} className={className} style={style}>
      {children}
    </a>
  ) : (
    <div className={className} style={style}>
      {children}
    </div>
  )
}

// Dark card, like the Main partner package on /for-companies.
function MainPartnerCard({ partner }: { partner: Partner }) {
  return (
    <PartnerLink partner={partner} className="block bg-foreground p-8 text-white sm:p-12">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
        <p className="font-display text-xs uppercase tracking-[0.35em] text-white/60">Main partner</p>
        {partner.founding && (
          <p className="font-display text-[0.65rem] uppercase tracking-[0.3em] text-white/60">Founding partner</p>
        )}
      </div>
      <div className="mt-8">
        {partner.logo ? (
          <div className="inline-flex bg-white p-6 sm:p-8">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={partner.logo} alt={partner.name} className="max-h-24 w-auto object-contain sm:max-h-32" />
          </div>
        ) : (
          <p className="text-4xl font-extrabold uppercase tracking-tight sm:text-5xl">{partner.name}</p>
        )}
      </div>
    </PartnerLink>
  )
}

function PartnerTile({ partner, tier }: { partner: Partner; tier: Tier }) {
  const layout = tierLayout[partner.tier as Exclude<PartnerTier, 'main'>]

  return (
    <PartnerLink
      partner={partner}
      className={cn(
        'relative flex items-center justify-center border border-border transition-colors',
        partner.url && 'hover:border-brand',
        // Room for the Founding partner badge so it never overlaps the logo.
        partner.founding && 'pt-6',
        layout.tile,
      )}
      // Same top border and tint as the package cards on /for-companies.
      style={{ borderTop: `4px solid ${tier.color}`, background: `linear-gradient(${tier.medalTint}, var(--background) 60%)` }}
    >
      {partner.logo ? (
        // Logos come in any aspect ratio, so a plain img with max sizes keeps them uncropped.
        // eslint-disable-next-line @next/next/no-img-element
        <img src={partner.logo} alt={partner.name} className={cn('w-auto object-contain', layout.logo)} />
      ) : (
        <span className={cn('px-4 text-center font-extrabold uppercase tracking-tight', layout.name)}>{partner.name}</span>
      )}
      {partner.founding && (
        <span className="absolute top-3 left-3 font-display text-[0.55rem] uppercase tracking-[0.2em] text-brand">
          Founding partner
        </span>
      )}
    </PartnerLink>
  )
}

// Software partners are not ranked: every tile is the same size, styled like the tier tiles but in brand red.
const softwareTileStyle = { borderTop: '4px solid var(--brand)', background: 'linear-gradient(#fdf2f3, var(--background) 60%)' }

function SoftwareTile({ partner }: { partner: Partner }) {
  return (
    <PartnerLink
      partner={partner}
      className={cn(
        'relative flex h-24 items-center justify-center border border-border transition-colors',
        partner.url && 'hover:border-brand',
        partner.founding && 'pt-6',
      )}
      style={softwareTileStyle}
    >
      {partner.logo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={partner.logo} alt={partner.name} className="max-h-10 w-auto max-w-[75%] object-contain" />
      ) : (
        <span className="px-4 text-center text-lg font-extrabold uppercase tracking-tight">{partner.name}</span>
      )}
      {partner.founding && (
        <span className="absolute top-3 left-3 font-display text-[0.55rem] uppercase tracking-[0.2em] text-brand">
          Founding partner
        </span>
      )}
    </PartnerLink>
  )
}

export function PartnersSection() {
  const groups = partnerTiers
    .map((t) => ({ tier: t, members: partners.filter((p) => p.tier === t.id) }))
    .filter((g) => g.members.length > 0)
  const software = partners.filter((p) => p.kind === 'software')

  return (
    <section id="partners" className="bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {groups.length > 0 || software.length > 0 ? (
          <>
            <div className="flex flex-col gap-16">
              {groups.map(({ tier, members }) =>
                tier.id === 'main' ? (
                  <div key={tier.id} className="flex flex-col gap-4">
                    {members.map((p) => (
                      <MainPartnerCard key={p.name} partner={p} />
                    ))}
                  </div>
                ) : (
                  <div key={tier.id} className="text-center">
                    <span aria-hidden="true" className="mx-auto block h-1 w-12" style={{ backgroundColor: tier.color }} />
                    <h3
                      className="mt-4 text-2xl font-extrabold uppercase tracking-tight sm:text-3xl"
                      style={{ color: tier.medalText }}
                    >
                      {members.length > 1 ? tier.label : tier.label.replace(/s$/, '')}
                    </h3>
                    <ul className="mt-6 flex flex-wrap justify-center gap-4 text-left">
                      {members.map((p) => (
                        <li key={p.name} className={tierLayout[tier.id as Exclude<PartnerTier, 'main'>].item}>
                          <PartnerTile partner={p} tier={tier} />
                        </li>
                      ))}
                    </ul>
                  </div>
                ),
              )}
              {software.length > 0 && (
                <div className="text-center">
                  <span aria-hidden="true" className="mx-auto block h-1 w-12 bg-brand" />
                  <h3 className="mt-4 text-2xl font-extrabold uppercase tracking-tight text-brand sm:text-3xl">
                    {software.length > 1 ? 'Software partners' : 'Software partner'}
                  </h3>
                  <ul className="mt-6 flex flex-wrap justify-center gap-4 text-left">
                    {software.map((p) => (
                      <li key={p.name} className={softwareItem}>
                        <SoftwareTile partner={p} />
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="mt-16 flex flex-col items-start gap-4 border-l-2 border-brand pl-6 sm:flex-row sm:items-center sm:justify-end sm:gap-8 sm:border-r-2 sm:border-l-0 sm:pr-6 sm:pl-0">
              <p className="max-w-xl text-lg font-semibold sm:text-right">Your logo could be here.</p>
              <Link href="/for-companies#partnership" className={brandButton}>
                See partnership packages
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </>
        ) : (
          <div className="flex flex-col items-start justify-between gap-8 border-l-2 border-brand pl-6 lg:flex-row lg:items-center">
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
            <Link href="/for-companies" className={brandButton}>
              Become a partner
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>
    </section>
  )
}
