export type PartnerTier = 'main' | 'gold' | 'silver' | 'bronze'

export type Partner = {
  name: string
  tier: PartnerTier
  /** Path under /public, e.g. '/partners/acme.svg'. Without it the name is shown instead. */
  logo?: string
  /** The partner's own website. */
  url?: string
  /** Joined at Silver or above in our first season (2026-27). */
  founding?: boolean
}

/**
 * Current partners, shown on the /partners page grouped by tier.
 * Order within a tier is the order here. Tiers with nobody in them are hidden,
 * and with an empty list the section invites companies to become the first partner.
 *
 * Example:
 * { name: 'Acme Oy', tier: 'gold', logo: '/partners/acme.svg', url: 'https://acme.fi', founding: true },
 */
export const partners: Partner[] = []

export const partnerTiers: { id: PartnerTier; label: string; color: string }[] = [
  { id: 'main', label: 'Main partner', color: '#d9b54a' },
  { id: 'gold', label: 'Gold partners', color: '#c9a227' },
  { id: 'silver', label: 'Silver partners', color: '#a7adb4' },
  { id: 'bronze', label: 'Bronze partners', color: '#8a4a1c' },
]
