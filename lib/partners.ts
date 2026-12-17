export type PartnerTier = 'main' | 'gold' | 'silver' | 'bronze'

export type Partner = {
  name: string
  /** Cash and parts partners only. Software partners have no tier. */
  tier?: PartnerTier
  /**
   * 'software' puts the partner in the separate Software partners group, with equal-size logos and no tier.
   * The value of software is hard to compare with cash and parts, so we don't rank it.
   */
  kind?: 'software'
  /** Path under /public, e.g. '/partners/acme.svg'. Without it the name is shown instead. */
  logo?: string
  /** The partner's own website. */
  url?: string
  /** Joined in our first season (2026-27): at Silver or above, or as a software partner. */
  founding?: boolean
}

/**
 * Current partners, shown on the /partners page: cash and parts partners grouped by tier,
 * then software partners (kind: 'software') in their own group without tiers.
 * Order within a group is the order here. Groups with nobody in them are hidden,
 * and with an empty list the section invites companies to become the first partner.
 *
 * Example:
 * { name: 'Acme Oy', tier: 'gold', logo: '/partners/acme.svg', url: 'https://acme.fi', founding: true },
 * { name: 'Toolsoft', kind: 'software', logo: '/partners/toolsoft.svg', url: 'https://toolsoft.com' },
 */
export const partners: Partner[] = [
  // TODO: swap for an SVG logo when we get one.
  { name: 'Henkel', tier: 'gold', logo: '/partners/henkel.png', url: 'https://www.henkel.com', founding: true },
  { name: 'EXT Racing Shox', tier: 'silver', logo: '/partners/ext-racing-shox.png', url: 'https://extremeshox.com', founding: true },
  { name: 'NX Technologies', tier: 'silver', logo: '/partners/nx-technologies.png', url: 'https://nx-tech.com', founding: true },
  { name: 'PTC', kind: 'software', logo: '/partners/ptc.png', url: 'https://www.ptc.com', founding: true },
  { name: 'IPG Automotive', kind: 'software', logo: '/partners/ipg-automotive.svg', url: 'https://www.ipg-automotive.com', founding: true },
  { name: 'Ansys', kind: 'software', logo: '/partners/ansys.svg', url: 'https://www.ansys.com', founding: true },
]

// Same medal colours as the partnership package cards on /for-companies.
// The Main partner gets a dark card instead, so only its gold accent is used.
export const partnerTiers: { id: PartnerTier; label: string; color: string; medalText: string; medalTint: string }[] = [
  { id: 'main', label: 'Main partner', color: '#d9b54a', medalText: '#d9b54a', medalTint: '#fffaf0' },
  { id: 'gold', label: 'Gold partners', color: '#c9a227', medalText: '#8a6d0f', medalTint: '#fffaf0' },
  { id: 'silver', label: 'Silver partners', color: '#a7adb4', medalText: '#5c636b', medalTint: '#f3f5f7' },
  { id: 'bronze', label: 'Bronze partners', color: '#8a4a1c', medalText: '#7a4018', medalTint: '#fbf3ec' },
]
