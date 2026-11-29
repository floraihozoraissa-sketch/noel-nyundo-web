import { PageContainer } from '../components/ui/PageContainer'
import { SchoolImage } from '../components/ui/SchoolImage'

type WhyChooseCard = {
  title: string
  description: string
  image: string
}

type WhyChooseSectionProps = {
  title: string
  description: string
  cards: WhyChooseCard[]
}

export function WhyChooseSection({
  title,
  description,
  cards,
}: WhyChooseSectionProps) {
  return (
    <section
      aria-label="Why families choose us"
      className="bg-school-bg-light py-16 sm:py-20"
    >
      <PageContainer>
        <div className="text-center">
          <h2 className="font-poppins font-bold text-[40px] leading-[48px] text-school-navy-dark sm:text-[48px] sm:leading-[56px] mb-6">
            {title}
          </h2>
          <p className="mx-auto mt-4 max-w-3xl font-inter text-[18px] leading-[28px] text-school-text-dark">
            {description}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-2">
          {cards.map((card) => (
            <article
              key={card.title}
              className="relative flex flex-col rounded-xl bg-white border border-slate-200 p-8 text-center shadow-[0_4px_12px_0px_rgba(0,0,0,0.08)]"
            >
              <div className="relative mb-6">
                <SchoolImage
                  alt={card.title}
                  className="w-full h-[140px] object-cover rounded-lg"
                  src={card.image}
                  wrapperClassName="aspect-none"
                />
              </div>
              <div className="flex-1">
                <h3 className="font-poppins font-semibold text-[20px] leading-[28px] text-school-navy-dark mb-3">
                  {card.title}
                </h3>
                <p className="font-inter text-[18px] leading-[28px] text-school-text-dark">
                  {card.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </PageContainer>
    </section>
  )
}