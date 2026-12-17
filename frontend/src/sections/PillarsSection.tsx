import { ArrowRight, Cross, Flag, Trophy, type LucideIcon } from 'lucide-react'
import { Link } from 'react-router'
import { PageContainer } from '../components/ui/PageContainer'

type Pillar = {
  icon: LucideIcon
  title: string
  description: string
  link?: { label: string; to: string }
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
      className="bg-slate-50 py-16 sm:py-20"
    >
      <PageContainer>
        <div className="text-center">
          <h2 className="font-poppins font-bold text-[40px] leading-[48px] sm:text-[48px] sm:leading-[56px] text-slate-900">{title}</h2>
          <p className="mx-auto mt-4 max-w-3xl font-inter text-[18px] leading-[28px] text-slate-700">
            {description}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon
            return (
              <article
                key={pillar.title}
                className={`flex flex-col rounded-xl bg-white p-8 text-left shadow-[0_4px_12px_0px_rgba(0,0,0,0.08)] ${
                  index === pillars.length - 1 ? 'sm:col-span-2 lg:col-span-1' : ''
                }`}
              >
                <span
                  className="mb-6 flex size-14 items-center justify-center rounded-xl bg-[#D8E0E8] text-slate-900"
                  aria-hidden="true"
                >
                  <Icon aria-hidden="true" size={28} />
                </span>
                <h3 className="font-poppins font-bold text-2xl leading-snug text-slate-900">
                  {pillar.title}
                </h3>
                <p className="mt-3 font-inter text-base leading-relaxed text-slate-600">
                  {pillar.description}
                </p>
                {pillar.link && (
                  <Link
                    to={pillar.link.to}
                    className="group font-poppins mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-school-navy underline-offset-4 transition-colors hover:text-school-navy-dark hover:underline hover:decoration-school-gold hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-school-gold"
                  >
                    {pillar.link.label}
                    <ArrowRight
                      aria-hidden="true"
                      size={16}
                      className="transition-transform group-hover:translate-x-0.5"
                    />
                  </Link>
                )}
              </article>
            )
          })}
        </div>
      </PageContainer>
    </section>
  )
}

export { Cross, Flag, Trophy }