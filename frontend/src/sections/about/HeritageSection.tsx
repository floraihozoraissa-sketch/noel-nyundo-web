import { PageContainer } from '../../components/ui/PageContainer'

type TimelineEntry = {
  heading: string
  body: string
  placeholder?: boolean
}

type HeritageProps = {
  badge: string
  foundingYearLabel: string
  yearsOfHistory: string
  yearsOfHistoryLabel: string
  heading: string
  timeline: TimelineEntry[]
  placeholder?: boolean
}

export function HeritageSection({
  badge,
  foundingYearLabel,
  yearsOfHistory,
  yearsOfHistoryLabel,
  heading,
  timeline,
  placeholder,
}: HeritageProps) {
  return (
    <section
      aria-label="Our heritage"
      className="bg-school-navy py-12 text-white sm:py-16"
    >
      <PageContainer>
        <div className="flex flex-col items-stretch gap-6 sm:flex-row sm:items-center sm:gap-10">
          <span className="inline-flex shrink-0 items-center gap-3 rounded-md bg-school-gold px-5 py-2.5 text-sm font-semibold uppercase tracking-wide text-school-navy">
            {badge}
          </span>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <span className="rounded-md border border-white/30 px-4 py-2 text-sm font-medium text-white">
              {foundingYearLabel}
            </span>
            <span className="text-sm text-white/70">•</span>
            <span className="text-3xl font-bold text-school-gold sm:text-4xl">
              {yearsOfHistory}
            </span>
            <span className="text-sm font-medium uppercase tracking-wide text-white/80">
              {yearsOfHistoryLabel}
            </span>
          </div>
        </div>
        <h2 className="mt-6 text-[clamp(1.5rem,4vw,3rem)] font-bold leading-tight text-white">
          {heading}
        </h2>
        <div className="mt-10 flex flex-col gap-10">
          {timeline.map((entry, index) => (
            <div key={entry.heading}>
              {index > 0 && (
                <hr
                  aria-hidden="true"
                  className="mb-10 h-[3px] w-11 border-0 bg-school-gold"
                />
              )}
              <h3 className="text-xl font-semibold text-school-gold sm:text-2xl">
                {entry.heading}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-white/85 sm:text-lg">
                {entry.body}
              </p>
              {entry.placeholder && (
                <span className="mt-2 inline-block text-xs uppercase tracking-wide text-white/40">
                  Unverified placeholder
                </span>
              )}
            </div>
          ))}
        </div>
        {placeholder && (
          <span className="mt-6 inline-block text-xs uppercase tracking-wide text-white/40">
            Unverified placeholder
          </span>
        )}
      </PageContainer>
    </section>
  )
}
