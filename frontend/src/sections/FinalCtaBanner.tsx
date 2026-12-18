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
    <section aria-label="Call to action" className="pt-16 pb-16 sm:pt-20 sm:pb-20">
      <div className="relative overflow-hidden rounded-[14px] bg-[#0E2A57] py-7 px-6 pr-16 md:py-10 md:px-12 md:pr-[100px] mx-4 md:mx-8">
        <div className="relative z-10 flex flex-col items-start gap-3 md:gap-6">
          <h2 className="font-poppins font-bold text-[clamp(1.5rem,2.5vw,2.15rem)] leading-tight text-white mb-3">
            {title}
          </h2>
          <p className="font-inter text-[0.95rem] leading-[1.55] max-w-[540px] text-[#E2E8F0] mb-6">
            {description}
          </p>
          <div className="flex w-full flex-col gap-4 md:flex-row md:w-auto">
            <Link
              className="inline-flex items-center justify-center rounded-[8px] bg-[#E0A822] py-[13px] px-[28px] text-white font-medium transition-colors hover:bg-[#DFA71E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E0A822] sm:px-8 sm:py-4 sm:text-base"
              to={primaryCta.to}
            >
              {primaryCta.label}
            </Link>
            <Link
              className="inline-flex items-center justify-center rounded-[8px] border border-white/45 bg-transparent py-[13px] px-[32px] text-white font-medium transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:px-9 sm:py-4 sm:text-base"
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
          className="absolute top-0 right-0 h-full w-auto max-w-[44px] md:max-w-[100px] object-contain"
          aria-hidden="true"
        />
      </div>
    </section>
  )
}