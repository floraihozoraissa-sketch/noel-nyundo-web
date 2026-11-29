import { PageContainer } from '../components/ui/PageContainer'
import { Link } from 'react-router'

type HeroSectionProps = {
  title: string
  description: string
  primaryCta: { label: string; to: string }
  secondaryCta: { label: string; to: string }
  bgImage: string
}

export function HeroSection({
  title,
  description,
  primaryCta,
  secondaryCta,
  bgImage,
}: HeroSectionProps) {
  return (
    <section
      aria-label="Hero"
      className="relative isolate overflow-hidden bg-school-navy"
    >
      <div className="absolute inset-0" style={{
        backgroundImage: `linear-gradient(240deg, rgba(51, 61, 78, 0.05) 0%, rgba(7, 36, 84, 1) 48%), url(${bgImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }} />

      <div className="relative z-10">
        <PageContainer className="flex min-h-[587px] flex-col lg:flex-row items-center justify-between gap-12 py-16 sm:py-20 lg:py-24">
          <div className="flex-1 max-w-2xl text-left lg:pr-12">
            <h1 className="font-poppins font-bold text-[48px] leading-[56px] sm:text-[56px] sm:leading-[64px] lg:text-[64px] lg:leading-[72px] text-white mb-6 whitespace-pre-line">
              {title}
            </h1>
            <p className="font-inter text-[16px] leading-[24px] sm:text-[18px] sm:leading-[28px] text-white mb-8 max-w-lg">
              {description}
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
              <Link
                to={primaryCta.to}
                className="inline-flex min-h-[68px] min-w-[263px] items-center justify-center rounded-lg bg-school-gold text-white font-poppins font-semibold text-[16px] leading-[24px] hover:bg-school-gold-light transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-school-gold"
              >
                {primaryCta.label}
              </Link>
              <Link
                to={secondaryCta.to}
                className="inline-flex min-h-[68px] min-w-[263px] items-center justify-center rounded-lg border-2 border-white bg-transparent text-white font-poppins font-semibold text-[16px] leading-[24px] hover:bg-white/10 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {secondaryCta.label}
              </Link>
            </div>
          </div>

        </PageContainer>
      </div>
    </section>
  )
}
