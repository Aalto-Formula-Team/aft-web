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
export const partners: Partner[] = [
  // TODO: swap for an SVG logo when we get one.
  { name: 'Henkel', tier: 'gold', logo: '/partners/henkel.png', url: 'https://www.henkel.com', founding: true },
  { name: 'PTC', tier: 'silver', logo: '/partners/ptc.png', url: 'https://www.ptc.com', founding: true },
]

// Same medal colours as the partnership package cards on /for-companies.
// The Main partner gets a dark card instead, so only its gold accent is used.
export const partnerTiers: { id: PartnerTier; label: string; color: string; medalText: string; medalTint: string }[] = [
  { id: 'main', label: 'Main partner', color: '#d9b54a', medalText: '#d9b54a', medalTint: '#fffaf0' },
  { id: 'gold', label: 'Gold partners', color: '#c9a227', medalText: '#8a6d0f', medalTint: '#fffaf0' },
  { id: 'silver', label: 'Silver partners', color: '#a7adb4', medalText: '#5c636b', medalTint: '#f3f5f7' },
  { id: 'bronze', label: 'Bronze partners', color: '#8a4a1c', medalText: '#7a4018', medalTint: '#fbf3ec' },
]
