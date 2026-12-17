import { PageContainer } from '../../components/ui/PageContainer'
import { SchoolImage } from '../../components/ui/SchoolImage'

type TimelineEntry = {
  heading: string
  body: string
  placeholder?: boolean
}

type StatCard = {
  number: string
  label: string
  placeholder?: boolean
}

type HeritageProps = {
  badge: string
  heading: string
  image: string
  imageAlt: string
  statCard: StatCard
  timeline: TimelineEntry[]
  placeholder?: boolean
}

export function HeritageSection({
  badge,
  heading,
  image,
  imageAlt,
  statCard,
  timeline,
  placeholder,
}: HeritageProps) {
  return (
    <section aria-label="Our heritage" className="bg-white py-12 sm:py-20">
      <PageContainer>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left column: heritage narrative */}
          <div className="space-y-10">
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-slate-300 bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-slate-900">
              {badge}
            </span>
            <h2 className="font-poppins font-bold text-[clamp(1.5rem,4vw,3rem)] leading-tight text-[#0A2540]">
              {heading}
            </h2>
            <div className="flex flex-col gap-8">
              {timeline.map((entry) => (
                <div key={entry.heading} className="space-y-3">
                  <div className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="h-[2px] w-8 shrink-0 bg-[#0A2540]"
                    />
                    <h3 className="font-poppins text-lg font-semibold text-[#0A2540]">
                      {entry.heading}
                    </h3>
                  </div>
                  <p className="font-inter mt-3 text-base leading-relaxed text-[#4A5568] ml-11">
                    {entry.body}
                  </p>
                  {entry.placeholder && (
                    <span className="mt-1 inline-block text-[10px] uppercase tracking-wide text-amber-600">
                      Unverified placeholder
                    </span>
                  )}
                </div>
              ))}
            </div>
            {placeholder && (
              <span className="mt-2 inline-block text-[10px] uppercase tracking-wide text-amber-600">
                Unverified placeholder
              </span>
            )}
          </div>

          {/* Right column: graduate photo with overlapping stat card */}
          <div className="relative flex flex-col items-center self-start">
            <SchoolImage
              alt={imageAlt}
              className="w-full h-[640px] object-cover rounded-xl"
              src={image}
              wrapperClassName="aspect-none"
            />
            <div
              className="absolute z-10 -left-[30px] -bottom-[70px] w-[200px] bg-white rounded-lg px-4 py-3 text-center shadow-[0_4px_12px_0px_rgba(0,0,0,0.15)] sm:w-[220px] sm:px-6 sm:py-4"
            >
              <span className="font-poppins font-bold text-[32px] leading-none text-[#0A2540]">
                {statCard.number}
              </span>
              <span className="font-inter mt-1 block text-sm font-medium tracking-widest uppercase text-slate-500">
                {statCard.label}
              </span>
              {statCard.placeholder && (
                <span className="mt-2 inline-block text-[10px] uppercase tracking-wide text-amber-600">
                  Unverified placeholder
                </span>
              )}
            </div>
          </div>
        </div>
      </PageContainer>
    </section>
  )
}
