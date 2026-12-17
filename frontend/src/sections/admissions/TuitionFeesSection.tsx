import { PageContainer } from '../../components/ui/PageContainer'

type Tier = {
  label: string
  registration: string
  tuitionPerTerm: string
  learningResources: string
  activityFee: string
  totalPerTerm: string
  placeholder?: boolean
}

type TuitionFeesProps = {
  title: string
  description: string
  tiers: Tier[]
  inclusions: string[]
  ctaLabel: string
  ctaTo: string
}

export function TuitionFeesSection({
  title,
  description,
  tiers,
  inclusions,
  ctaLabel,
  ctaTo,
}: TuitionFeesProps) {
  const rows = [
    { key: 'registration', label: 'Registration (One-time)' },
    { key: 'tuitionPerTerm', label: 'Tuition per Term' },
    { key: 'learningResources', label: 'Learning Resources' },
    { key: 'activityFee', label: 'Activity Fee' },
  ] as const

  return (
    <section
      aria-label="Tuition and fees"
      className="bg-white py-16 sm:py-20"
    >
      <PageContainer>
        <div className="text-center">
          <h2 className="font-poppins text-[clamp(1.5rem,4vw,2.5rem)] font-bold leading-tight text-school-navy">
            {title}
          </h2>
          <p className="font-inter mx-auto mt-4 max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg">
            {description}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {tiers.map((tier, index) => (
            <article
              key={tier.label}
              aria-label={tier.label}
              className={`rounded-lg border border-school-border bg-white p-6 shadow-[0_4px_12px_0px_rgba(0,0,0,0.08)] ${
                index === tiers.length - 1 ? 'sm:col-span-2 lg:col-span-1' : ''
              }`}
            >
              <h3 className="font-poppins text-lg font-semibold leading-snug text-school-navy">
                {tier.label}
              </h3>
              {tier.placeholder && (
                <span className="font-inter mt-1 inline-block text-[10px] uppercase tracking-wide text-amber-600">
                  Unverified placeholder
                </span>
              )}
              <dl className="mt-4">
                {rows.map((row) => (
                  <div
                    key={row.key}
                    className="flex items-baseline justify-between gap-4 border-b border-slate-100 py-2.5"
                  >
                    <dt className="font-inter text-sm text-slate-600">{row.label}</dt>
                    <dd className="font-inter text-sm font-medium whitespace-nowrap text-slate-700">
                      {tier[row.key as keyof Tier] as string}
                    </dd>
                  </div>
                ))}
              </dl>
              <div className="mt-4 flex items-baseline justify-between gap-4 border-t-2 border-school-gold pt-4">
                <span className="font-poppins text-sm font-semibold text-school-navy">
                  Total per Term
                </span>
                <span className="font-poppins text-xl font-bold whitespace-nowrap text-school-navy">
                  {tier.totalPerTerm}
                </span>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10">
          <h3 className="font-poppins text-lg font-semibold text-school-navy">Financial Inclusions</h3>
          <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {inclusions.map((item) => (
              <li key={item} className="font-inter flex items-center gap-2 text-sm text-slate-600">
                <svg aria-hidden="true" className="size-5 text-school-gold flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {item}
              </li>
            ))}
          </ul>
          <span className="font-inter mt-4 inline-block text-[10px] uppercase tracking-wide text-amber-600">
            Unverified placeholder — inclusions to be confirmed with the school
          </span>
        </div>

        <div className="mt-8 text-center">
          <a
            className="font-poppins inline-flex items-center gap-2 text-base font-semibold text-school-navy underline decoration-school-gold decoration-2 underline-offset-4 transition-colors hover:text-school-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-school-gold"
            href={ctaTo}
          >
            {ctaLabel}
            <svg aria-hidden="true" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M12 3v12m0 0l-4-4m4 4l4-4M5 21h14" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </PageContainer>
    </section>
  )
}