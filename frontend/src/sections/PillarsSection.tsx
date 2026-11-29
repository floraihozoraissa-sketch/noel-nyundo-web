import { Cross, Flag, Trophy, type LucideIcon } from 'lucide-react'
import { PageContainer } from '../components/ui/PageContainer'

type Pillar = {
  icon: LucideIcon
  title: string
  description: string
}

type PillarsSectionProps = {
  title: string
  description: string
  pillars: Pillar[]
}

export function PillarsSection({
  title,
  description,
  pillars,
}: PillarsSectionProps) {
  return (
    <section
      aria-label="Our core pillars"
      className="bg-school-bg-light py-16 sm:py-20"
    >
      <PageContainer>
        <div className="text-center">
          <h2 className="font-poppins font-bold text-[40px] leading-[48px] sm:text-[48px] sm:leading-[56px] text-school-navy-dark mb-6">{title}</h2>
          <p className="mx-auto mt-4 max-w-3xl font-inter text-[18px] leading-[28px] text-school-text-dark">
            {description}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {pillars.map((pillar) => {
            const Icon = pillar.icon
            return (
              <article
                key={pillar.title}
                className="flex flex-col items-center rounded-xl bg-white p-8 text-center shadow-[0_4px_12px_0px_rgba(0,0,0,0.08)]"
              >
                <span
                  className="flex size-16 items-center justify-center rounded-full bg-[#E3E9EF] text-school-gold mb-6"
                  aria-hidden="true"
                >
                  <Icon aria-hidden="true" size={56} />
                </span>
                <h3 className="font-poppins font-semibold text-[32px] leading-[45px] text-school-text-dark">
                  {pillar.title}
                </h3>
                <p className="mt-3 font-inter text-[18px] leading-[28px] text-school-text-dark">
                  {pillar.description}
                </p>
              </article>
            )
          })}
        </div>
      </PageContainer>
    </section>
  )
}

export { Cross, Flag, Trophy }