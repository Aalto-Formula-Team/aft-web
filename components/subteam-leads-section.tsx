import Image from 'next/image'
import { SectionHeading } from '@/components/section-heading'

// Leads without a photo yet get a placeholder tile with their initials.
// Four per row on desktop: electrical systems on the first row, mechanical on the second.
const leads: { name: string; role: string; photo?: string }[] = [
  { name: 'Anssi Lampinen', role: 'Systems Lead', photo: '/images/leads/anssi-lampinen.jpg' },
  { name: 'Iaroslav Lazarev', role: 'Motors Lead', photo: '/images/leads/iaroslav-lazarev.jpg' },
  { name: 'Filippo Beschi', role: 'VCU Lead', photo: '/images/leads/filippo-beschi.jpg' },
  // TODO: add his photo when we get it.
  { name: 'Jakub Lukasiak', role: 'Battery Lead' },
  { name: 'Samuel Nygard', role: 'Chassis Lead', photo: '/images/leads/samuel-nygard.jpg' },
  { name: 'Jakub Rajtár', role: 'Aero Lead', photo: '/images/leads/jakub-rajtar.jpg' },
  { name: 'Alexander Aalto', role: 'Suspension Lead', photo: '/images/leads/alexander-aalto.jpg' },
]

function initials(name: string) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
}

export function SubteamLeadsSection() {
  return (
    <section id="leads" className="scroll-mt-20 bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-end">
          <SectionHeading eyebrow="02 — Subteam Leads" title="The engineers leading each system." />
          <p className="max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
            Each part of the car has a lead who runs the design work in their area and keeps it in step with the
            rest of the car.
          </p>
        </div>

        <ul className="mt-16 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {leads.map((lead) => (
            <li key={lead.name} className="group flex flex-col border border-border bg-background">
              <div className="relative aspect-[4/5] overflow-hidden bg-muted">
                {lead.photo ? (
                  <Image
                    src={lead.photo}
                    alt={`Portrait of ${lead.name}`}
                    fill
                    sizes="(min-width: 1024px) 20vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div
                    aria-hidden="true"
                    className="flex h-full items-center justify-center font-display text-5xl tracking-[0.1em] text-muted-foreground/50 sm:text-6xl"
                  >
                    {initials(lead.name)}
                  </div>
                )}
              </div>
              <div className="flex flex-1 flex-col gap-3 p-4 sm:p-6">
                <span className="font-display text-[0.6rem] uppercase tracking-[0.25em] text-brand sm:text-[0.65rem] sm:tracking-[0.3em]">
                  {lead.role}
                </span>
                <h3 className="text-base font-bold uppercase tracking-wide sm:text-lg">{lead.name}</h3>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
