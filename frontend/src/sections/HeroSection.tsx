import { PageContainer } from '../components/ui/PageContainer'
import { Button } from '../components/ui/Button'
import { SchoolImage } from '../components/ui/SchoolImage'

type HeroSectionProps = {
  eyebrow: string
  title: string
  description: string
  primaryCta: { label: string; to: string }
  secondaryCta: { label: string; to: string }
  bgImage: string
}

export function HeroSection({
  eyebrow,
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
        backgroundImage: `linear-gradient(240deg, rgba(22, 58, 112, 0.95) 0%, rgba(22, 58, 112, 0.7) 50%, rgba(22, 58, 112, 0) 100%), url(${bgImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }} />
      <div className="absolute inset-0 bg-school-navy/40" aria-hidden="true" />

      <div className="relative">
        <PageContainer className="flex min-h-[500px] flex-col lg:flex-row items-center justify-center gap-12 py-16 sm:py-20 lg:py-24">
          <div className="flex-1 max-w-2xl text-center lg:text-left lg:pr-12">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-school-gold font-poppins mb-4">
              {eyebrow}
            </p>
            <h1 className="text-display text-4xl font-bold leading-[1.1] text-white sm:text-6xl lg:text-7xl xl:text-8xl mb-6 whitespace-pre-line">
              {title}
            </h1>
            <p className="text-body-lg text-white/90 sm:text-xl mb-8 max-w-lg mx-auto lg:mx-0">
              {description}
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start lg:justify-start">
              <Button variant="primary" size="lg" to={primaryCta.to} className="w-full sm:w-auto">
                {primaryCta.label}
              </Button>
              <Button variant="outline" size="lg" to={secondaryCta.to} className="w-full sm:w-auto">
                {secondaryCta.label}
              </Button>
            </div>
          </div>

          <div className="flex-1 max-w-lg hidden lg:block">
            <div className="relative overflow-hidden rounded-xl shadow-[0_20px_40px_0px_rgba(0,0,0,0.3)]">
              <SchoolImage
                alt="School campus"
                className="h-full w-full object-cover"
                src={bgImage}
                wrapperClassName="aspect-[4/5]"
              />
            </div>
          </div>
        </PageContainer>
      </div>
    </section>
  )
}
