import { Target, Eye, type LucideIcon } from 'lucide-react'
import { PageContainer } from '../../components/ui/PageContainer'

type Statement = {
  icon: string
  label: string
  text: string
  placeholder?: boolean
}

type MissionVisionProps = {
  mission: Statement
  vision: Statement
}

const iconMap: Record<string, LucideIcon> = {
  target: Target,
  eye: Eye,
}

type StatementCardProps = {
  statement: Statement
  Icon: LucideIcon
}

function StatementCard({ statement, Icon }: StatementCardProps) {
  return (
    <article className="flex h-full flex-col rounded-xl bg-white p-8 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_12px_32px_-12px_rgba(15,23,42,0.12)] sm:p-10">
      <Icon
        aria-hidden="true"
        className="size-9 text-[#0A2540]"
        strokeWidth={1.75}
      />
      <h3 className="font-poppins mt-5 text-lg font-bold uppercase tracking-[0.14em] text-[#0A2540] sm:mt-6 sm:text-xl">
        {statement.label}
      </h3>
      <p className="font-inter mt-4 flex-1 text-base leading-relaxed text-[#475569] sm:mt-5">
        {statement.text}
      </p>
      {statement.placeholder && (
        <span className="mt-3 inline-block text-[10px] uppercase tracking-wide text-amber-600">
          Unverified placeholder
        </span>
      )}
    </article>
  )
}

export function MissionVisionSection({ mission, vision }: MissionVisionProps) {
  const MissionIcon = iconMap[mission.icon] ?? Target
  const VisionIcon = iconMap[vision.icon] ?? Eye

  return (
    <section
      aria-label="Mission and vision"
      className="border-t border-[#E2E8F0] bg-white"
    >
      <PageContainer className="py-12 sm:py-16">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-10">
          <StatementCard statement={mission} Icon={MissionIcon} />
          <StatementCard statement={vision} Icon={VisionIcon} />
        </div>
      </PageContainer>
    </section>
  )
}