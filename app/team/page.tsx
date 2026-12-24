import type { Metadata } from 'next'
import { SiteHeader } from '@/components/site-header'
import { PageHero } from '@/components/page-hero'
import { BoardSection } from '@/components/board-section'
import { SubteamLeadsSection } from '@/components/subteam-leads-section'
import { SiteFooter } from '@/components/site-footer'

export const metadata: Metadata = {
  title: 'Our Team | Aalto Formula Team',
  description: 'Meet the Board and the subteam leads of Aalto Formula Team.',
}

export default function TeamPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <PageHero
          eyebrow="Our Team"
          title="Meet the team."
          intro="Aalto Formula Team is run by students, for students. Meet the Board leading the project and the subteam leads building the car."
        />
        <BoardSection />
        <SubteamLeadsSection />
      </main>
      <SiteFooter />
    </>
  )
}
