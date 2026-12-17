import { ArrowRight, FileQuestion } from 'lucide-react'
import { PageContainer } from '../../components/ui/PageContainer'

type GradeLevel = {
  level: string
  title: string
  description: string
  placeholder?: boolean
}

type StandardizedExcellenceProps = {
  title: string
  description: string
  highlightsTitle: string
  highlights: string[]
  continuousAssessment: string
  gradeLevels: GradeLevel[]
}

export function StandardizedExcellenceSection({
  title,
  description,
  highlightsTitle,
  highlights,
  continuousAssessment,
  gradeLevels,
}: StandardizedExcellenceProps) {
  return (
    <section
      aria-label="Standardized excellence"
      className="bg-[#F3F5F8] py-16 sm:py-20"
    >
      <PageContainer>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="font-poppins text-[clamp(1.5rem,4vw,2.5rem)] font-bold leading-tight text-[#0A2540]">
              {title}
            </h2>
            <p className="mt-4 max-w-xl font-inter text-base leading-relaxed text-[#334155] sm:text-lg">
              {description}
            </p>

            <div className="mt-8 space-y-3">
              {gradeLevels.map((level, index) => {
                const isExpanded = index === 0

                return (
                  <div
                    key={level.level}
                    className={
                      isExpanded
                        ? 'rounded-xl bg-[#0A2540] p-6 text-white'
                        : 'rounded-xl border border-[#CBD5E1] bg-[#F3F5F8] p-5'
                    }
                  >
                    <div className="flex flex-col items-start">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#D99B26]">
                        {level.level}
                      </p>
                      <h3
                        className={`mt-1.5 font-poppins font-bold ${
                          isExpanded
                            ? 'text-xl text-white'
                            : 'text-lg text-[#0A2540]'
                        }`}
                      >
                        {level.title}
                      </h3>

                      {isExpanded ? (
                        <p className="font-inter mt-2.5 text-sm leading-relaxed text-[#E2E8F0]">
                          {level.description}
                        </p>
                      ) : (
                        <button
                          type="button"
                          className="mt-3.5 inline-flex items-center gap-2 rounded-md bg-[#0A2540] px-4 py-2 text-sm font-medium whitespace-nowrap text-white transition-colors hover:bg-[#08244B]"
                        >
                          Learn More
                          <ArrowRight aria-hidden="true" size={16} />
                        </button>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="flex min-h-[460px] flex-col overflow-hidden rounded-2xl bg-white shadow-[0_8px_30px_rgba(15,23,42,0.08)]">
            <div className="flex min-h-[72px] items-center justify-center bg-[#0A2540] px-8">
              <h3 className="text-center text-[1.35rem] font-bold leading-none text-white">
                {highlightsTitle}
              </h3>
            </div>

            <div className="relative flex flex-1 flex-col pt-8">
              <ul className="space-y-7 pr-44">
                {highlights.map((highlight) => (
                  <li key={highlight} className="relative flex items-center pl-9 pr-2">
                    <span
                      aria-hidden="true"
                      className="absolute left-0 top-1/2 h-12 w-6 -translate-y-1/2 rounded-r-full bg-[#0A2540]"
                    />
                    <span className="font-inter text-base text-[#334155]">
                      {highlight}
                    </span>
                  </li>
                ))}
              </ul>

              <div
                className="absolute -bottom-[25px] -right-[25px] flex size-[270px] flex-col items-center justify-center rounded-full bg-[#0A2540] pt-[28px] pr-[42px] pb-[42px] pl-[28px] text-center"
              >
                <span className="mb-3 inline-flex size-11 items-center justify-center rounded-lg bg-white text-[#0A2540]">
                  <FileQuestion aria-hidden="true" size={24} />
                </span>
                <p className="max-w-[185px] font-inter text-[0.85rem] leading-[1.4] text-[#E2E8F0]">
                  {continuousAssessment}
                </p>
              </div>
            </div>
          </div>
        </div>
      </PageContainer>
    </section>
  )
}