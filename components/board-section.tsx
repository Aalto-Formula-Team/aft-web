import Image from 'next/image'
import { Mail } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'

const board = [
  {
    name: 'Ignacio Wąsowicz-Peinado',
    role: 'Team Captain',
    photo: '/images/board/ignacio-wasowicz.jpg',
    email: 'ignacio.wasowicz-peinado@aaltoformulateam.fi',
    description: 'Leads the team, sets the direction and represents AFT to the university and our partners.',
  },
  {
    name: 'Dominika Holásková',
    role: 'Technical Manager',
    photo: '/images/board/dominika-holaskova.jpg',
    email: 'dominika.holaskova@aaltoformulateam.fi',
    description: 'Oversees the engineering sub-teams and makes sure every system comes together as one car.',
  },
  {
    name: 'Jan Tupko',
    role: 'Electrical Manager',
    photo: '/images/board/jan-tupko.jpg',
    email: 'jan.tupko@aaltoformulateam.fi',
    description: "Leads the electrical sub-team and is responsible for the car's wiring, electronics and power systems.",
  },
  {
    name: 'Khanh Hoang',
    role: 'Operations Manager',
    photo: '/images/board/khanh-hoang.jpg',
    email: 'khanh.hoang@aaltoformulateam.fi',
    description: "Keeps things running day to day: planning, finances, logistics and the association's admin.",
  },
  {
    name: 'Anssi Lampinen',
    role: 'Partnership Manager',
    photo: '/images/board/anssi-lampinen.jpg',
    email: 'anssi.lampinen@aaltoformulateam.fi',
    description: 'Builds and maintains our partnerships and secures the resources the team needs to build and race.',
  },
  {
    name: 'Jacky Zijin Ji',
    role: 'Marketing Manager',
    photo: '/images/board/jacky-zijin-ji.jpg',
    email: 'zijin.ji@aaltoformulateam.fi',
    description: "Manages the team's brand, social media and communication with students, partners and fans.",
  },
]

export function BoardSection() {
  return (
    <section id="board" className="scroll-mt-20 bg-muted py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-end">
          <SectionHeading eyebrow="01 — The Board" title="The people behind the team." />
          <p className="max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
            The Board sets the direction, manages the budget and keeps the sub-teams working together, so the
            engineering and business sides stay in sync.
          </p>
        </div>

        <ul className="mt-16 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
          {board.map((member) => (
            <li key={member.name} className="group flex flex-col border border-border bg-background">
              <div className="relative aspect-[4/5] overflow-hidden bg-muted">
                <Image
                  src={member.photo}
                  alt={`Portrait of ${member.name}`}
                  fill
                  sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col gap-3 p-4 sm:p-6">
                <span className="font-display text-[0.6rem] uppercase tracking-[0.25em] text-brand sm:text-[0.65rem] sm:tracking-[0.3em]">
                  {member.role}
                </span>
                <h3 className="text-base font-bold uppercase tracking-wide sm:text-lg">{member.name}</h3>
                <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">{member.description}</p>
                <a
                  href={`mailto:${member.email}`}
                  className="mt-auto flex items-start gap-2 pt-1 text-[0.7rem] font-semibold [overflow-wrap:anywhere] transition-colors hover:text-brand sm:text-sm"
                >
                  <Mail className="mt-0.5 hidden size-4 shrink-0 text-brand sm:block" aria-hidden="true" />
                  {/* Break at the @ first, so long addresses wrap cleanly on phones. */}
                  <span>
                    {member.email.split('@')[0]}
                    <wbr />@{member.email.split('@')[1]}
                  </span>
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
