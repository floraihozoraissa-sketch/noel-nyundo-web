import { Link } from 'react-router'
import { PageContainer } from '../../components/ui/PageContainer'

type AcademicsHeroProps = {
  badge: string
  title: string
  description: string
  primaryCta: { label: string; to: string }
  secondaryCta: { label: string; to: string }
  bgImage: string
}

export function AcademicsHero({
  badge,
  title,
  description,
  primaryCta,
  secondaryCta,
  bgImage,
}: AcademicsHeroProps) {
  return (
    <section
      aria-label="Academics hero"
      className="relative isolate overflow-hidden text-white"
      style={{
        backgroundImage: `linear-gradient(to right, #08244B 0%, #08244B 50%, rgba(7, 36, 84, 0.72) 68%, rgba(7, 36, 84, 0.35) 100%), url(${bgImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div
        className="absolute inset-0 bg-school-navy/50 lg:hidden"
        aria-hidden="true"
      />
      <div className="relative">
        <PageContainer className="flex min-h-[420px] flex-col justify-center gap-6 py-16 sm:min-h-[520px] sm:py-20 lg:min-h-[603px] lg:py-28">
          <span className="inline-flex w-fit items-center rounded-full border border-white/40 bg-transparent px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white">
            {badge}
          </span>
          <h1 className="whitespace-pre-line font-poppins text-[clamp(1.75rem,5vw,4rem)] font-bold leading-[1.1] tracking-tight">
            {title}
          </h1>
          <p className="max-w-2xl font-inter text-base leading-relaxed text-[#E2E8F0]/90 sm:text-lg">
            {description}
          </p>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <Link
              className="inline-flex min-h-[68px] items-center justify-center rounded-md bg-[#EAB308] px-8 py-3.5 text-base font-medium text-[#0A2540] transition-colors hover:bg-[#DCA018] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EAB308]"
              to={primaryCta.to}
            >
              {primaryCta.label}
            </Link>
            <Link
              className="inline-flex min-h-[68px] items-center justify-center rounded-md border border-white/80 bg-transparent px-8 py-3.5 text-base font-medium text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              to={secondaryCta.to}
            >
              {secondaryCta.label}
            </Link>
          </div>
        </PageContainer>
      </div>
    </section>
  )
}