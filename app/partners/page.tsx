import type { Metadata } from 'next'
import { SiteHeader } from '@/components/site-header'
import { PageHero } from '@/components/page-hero'
import { PartnersSection } from '@/components/partners-section'
import { SiteFooter } from '@/components/site-footer'
import { partners } from '@/lib/partners'

export const metadata: Metadata = {
  title: 'Partners | Aalto Formula Team',
  description: 'The companies that make the Aalto Formula Team car possible.',
}

export default function PartnersPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <PageHero
          eyebrow="Partners"
          centered
          title="Built with our partners."
          intro={
            partners.length > 0
              ? 'Our car is made possible by the companies that back us with funding, parts, materials and know-how. Thank you.'
              : 'Our car will be made possible by the companies that back us with funding, parts, materials and know-how. Our first partners will be listed here.'
          }
        />
        <PartnersSection />
      </main>
      <SiteFooter />
    </>
  )
}
