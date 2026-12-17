import { Lightbulb, UserRoundCog, Users, type LucideIcon } from 'lucide-react'
import { PageContainer } from '../../components/ui/PageContainer'

type Pillar = {
  icon: string
  title: string
  description: string
}

type AcademicPhilosophyProps = {
  title: string
  description: string
  pillars: Pillar[]
}

const iconMap: Record<string, LucideIcon> = {
  lightbulb: Lightbulb,
  cog: UserRoundCog,
  users: Users,
}

export function AcademicPhilosophySection({
  title,
  description,
  pillars,
}: AcademicPhilosophyProps) {
  return (
    <section
      aria-label="Our academic philosophy"
      className="bg-white py-16 sm:py-20"
    >
      <PageContainer>
        <div className="text-center">
          <h2 className="font-poppins text-[clamp(1.5rem,4vw,2.5rem)] font-bold leading-tight text-[#0A2540]">
            {title}
          </h2>
          <p className="mx-auto mt-4 max-w-3xl font-inter text-base leading-relaxed text-[#475569] sm:text-lg">
            {description}
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
          {pillars.map((pillar) => {
            const Icon = iconMap[pillar.icon] ?? Lightbulb
            return (
              <article
                key={pillar.title}
                className="relative flex flex-col items-center rounded-xl bg-white px-6 pb-8 pt-14 text-center shadow-[0_4px_12px_rgba(0,0,0,0.06)]"
              >
                <span
                  className="absolute left-1/2 top-[-36px] z-10 flex size-[72px] -translate-x-1/2 items-center justify-center rounded-full bg-[#0A2540] text-white shadow-[0_4px_12px_rgba(0,0,0,0.15)]"
                  aria-hidden="true"
                >
                  <Icon aria-hidden="true" size={30} strokeWidth={1.75} />
                </span>
                <h3 className="font-poppins text-xl font-bold text-[#0A2540]">
                  {pillar.title}
                </h3>
                <p className="font-inter mt-3 text-base leading-relaxed text-[#475569]">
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