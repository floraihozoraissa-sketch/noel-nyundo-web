import { PageContainer } from '../../components/ui/PageContainer'

type AboutHeroProps = {
  badge: string
  title: string
  subtitle: string
  bgImage: string
}

export function AboutHero({ badge, title, subtitle, bgImage }: AboutHeroProps) {
  return (
    <section
      aria-label="About hero"
      className="relative overflow-hidden text-white"
      style={{
        backgroundImage: `linear-gradient(to right, #08244B 60%, rgba(7, 36, 84, 0.55)), url(${bgImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <PageContainer className="flex min-h-[300px] flex-col justify-center py-16 sm:min-h-[360px] sm:py-20 lg:min-h-[420px] lg:py-24">
        <div className="max-w-2xl text-left">
          <span
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/40 bg-transparent px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white"
          >
            {badge}
          </span>
          <h1 className="mt-4 font-poppins font-bold text-[clamp(1.75rem,5vw,4rem)] leading-[1.15] tracking-tight text-white">
            {title}
          </h1>
          <div className="mt-3 h-[1px] w-16 bg-school-gold" />
          <p className="mt-4 font-inter text-base leading-relaxed text-white/90 sm:text-lg">
            {subtitle}
          </p>
        </div>
      </PageContainer>
    </section>
  )
}
