import { PageContainer } from '../../components/ui/PageContainer'
import { SchoolImage } from '../../components/ui/SchoolImage'

type PromotionsSectionProps = {
  title: string
  description: string
  image: string
  imageAlt: string
  placeholder?: boolean
}

export function PromotionsSection({
  title,
  description,
  image,
  imageAlt,
  placeholder,
}: PromotionsSectionProps) {
  return (
    <section
      aria-label="Promotions"
      className="bg-school-bg/60 py-16 sm:py-20"
    >
      <PageContainer>
        <div className="text-center">
          <h2 className="text-[clamp(1.5rem,4vw,2.5rem)] font-bold leading-tight text-school-navy">
            {title}
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-base text-slate-600 sm:text-lg">
            {description}
          </p>
        </div>

        <div className="mt-12 max-w-4xl mx-auto">
          <div className="overflow-hidden rounded-lg shadow-[0_4px_12px_0px_rgba(0,0,0,0.08)]">
            <SchoolImage
              alt={imageAlt}
              className="aspect-[16/9] w-full object-cover"
              src={image}
            />
          </div>
          {placeholder && (
            <p className="mt-4 text-center text-[10px] uppercase tracking-wide text-amber-600">
              Placeholder content - to be replaced with school-approved promotional materials
            </p>
          )}
        </div>
      </PageContainer>
    </section>
  )
}