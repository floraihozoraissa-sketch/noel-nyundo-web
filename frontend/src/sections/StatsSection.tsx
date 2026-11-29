import { Badge, Cross, Flag, Globe, GraduationCap, Trophy, Users, type LucideIcon } from 'lucide-react'
import { PageContainer } from '../components/ui/PageContainer'

type Stat = {
  icon: LucideIcon
  value: string
  label: string
  unit?: string
  placeholder?: boolean
}

type StatsSectionProps = {
  stats: Stat[]
}

export function StatsSection({ stats }: StatsSectionProps) {
  return (
    <section
      aria-label="School statistics"
      className="bg-school-navy relative z-10 -mt-20 py-12 sm:py-16"
    >
      <PageContainer>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon
            return (
              <div
                key={stat.label}
                className="relative flex flex-col items-center rounded-[16px] bg-white p-6 text-center shadow-[0_5.29px_15.86px_0px_rgba(0,0,0,0.08)]"
              >
                <span
                  className="flex size-[91px] items-center justify-center rounded-full bg-[#E3E9EF] mb-6"
                  aria-hidden="true"
                >
                  <Icon aria-hidden="true" size={36} />
                </span>
                <span className="font-poppins font-bold text-[42px] leading-[59px] text-school-navy-dark mb-1">
                  {stat.value}
                </span>
                <span className="font-inter text-sm leading-relaxed text-school-text-dark">
                  {stat.label}
                </span>
                {stat.unit && (
                  <span className="mt-1 text-sm text-school-text-dark/70">{stat.unit}</span>
                )}
              </div>
            )
          })}
        </div>
      </PageContainer>
    </section>
  )
}

export { Badge, Cross, Flag, Globe, GraduationCap, Trophy, Users }