import { Cross, Flag, Globe, GraduationCap, Shield, Trophy, Users, type LucideIcon } from 'lucide-react'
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
      className="relative z-10 -mt-20 bg-[#132B59] py-12 sm:py-16"
    >
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-1/2 hidden h-24 -translate-y-1/2 bg-white lg:block"
      />
      <PageContainer className="relative">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon
            return (
              <div
                key={stat.label}
                className="relative flex flex-col items-center rounded-xl bg-white px-4 py-6 text-center shadow-[0_5.29px_15.86px_0px_rgba(0,0,0,0.08)]"
              >
                <span
                  className="mb-4 flex size-14 items-center justify-center rounded-full bg-[#EBF0F7] text-[#122B5B]"
                  aria-hidden="true"
                >
                  <Icon aria-hidden="true" size={28} />
                </span>
                <span className="font-poppins mb-1 text-[28px] font-bold leading-8 text-[#122B5B]">
                  {stat.value}
                </span>
                <span className="font-inter text-[13px] leading-snug text-[#4A5568]">
                  {stat.label}
                </span>
                {stat.unit && (
                  <span className="font-inter mt-1 text-xs text-slate-500">{stat.unit}</span>
                )}
              </div>
            )
          })}
        </div>
      </PageContainer>
    </section>
  )
}

export { Cross, Flag, Globe, GraduationCap, Shield, Trophy, Users }