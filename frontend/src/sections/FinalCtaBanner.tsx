import { PageContainer } from '../components/ui/PageContainer'
import { Link } from 'react-router'

type FinalCtaProps = {
  title: string
  description: string
  primaryCta: { label: string; to: string }
  secondaryCta: { label: string; to: string }
}

export function FinalCtaBanner({
  title,
  description,
  primaryCta,
  secondaryCta,
}: FinalCtaProps) {
  return (
    <section
      aria-label="Call to action"
      className="bg-school-navy py-16 sm:py-20 rounded-none relative overflow-hidden"
    >
      <PageContainer>
        <div className="relative z-10 flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="font-poppins font-bold text-[40px] leading-[48px] sm:text-[48px] sm:leading-[56px] text-white mb-6">
              {title}
            </h2>
            <p className="font-inter text-[18px] leading-[28px] text-white">
              {description}
            </p>
          </div>
          <div className="flex w-full flex-col gap-4 sm:w-auto sm:flex-row sm:flex-wrap">
            <Link
              className="inline-flex min-h-12 w-full items-center justify-center rounded-md bg-school-gold text-white font-poppins font-semibold text-base px-8 py-3 transition-colors hover:bg-school-gold-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-school-gold sm:min-h-[68px] sm:w-auto sm:px-8 sm:py-3.5"
              to={primaryCta.to}
            >
              {primaryCta.label}
            </Link>
            <Link
              className="inline-flex min-h-12 w-full items-center justify-center rounded-md border-2 border-white bg-transparent text-white font-poppins font-semibold text-base px-8 py-3 transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:min-h-[68px] sm:w-auto sm:px-8 sm:py-3.5"
              to={secondaryCta.to}
            >
              {secondaryCta.label}
            </Link>
          </div>
        </div>

        {/* Imigongo decorative pattern on right side */}
        <img
          src="/imigongo-patterns.svg"
          alt="Imigongo decorative pattern"
          className="absolute right-0 top-0 h-full w-auto max-w-[100px] object-contain"
          aria-hidden="true"
        />
      </PageContainer>
    </section>
  )
}