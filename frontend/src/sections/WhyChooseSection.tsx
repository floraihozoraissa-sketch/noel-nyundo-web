import { PageContainer } from '../components/ui/PageContainer'
import { SectionHeader } from '../components/ui/SectionHeading'
import { SchoolImage } from '../components/ui/SchoolImage'

export type WhyChooseCard = {
  title: string
  description: string
  /** Path to the card photo, e.g. "/images/home/why-choose/catholic-education.jpg" */
  image?: string
  imageAlt?: string
}

type WhyChooseSectionProps = {
  title: string
  description?: string
  /** Four cards: left column top→bottom is index 0, 2; right column is index 1, 3. */
  cards: WhyChooseCard[]
  /** Graduation-cap illustration shown on the navy block. */
  centerImage?: { src: string; alt: string }
}

const DEFAULT_CENTER_IMAGE = {
  src: '/images/home/Unlock_Your_Career_Potential_with_Education___-removebg-preview.png',
  alt: 'Unlock your career potential with education',
}

/**
 * Figma (1440px frame):
 * - 2×2 grid of square, 1px navy-bordered white cards, 488×296, row gap 39px
 * - Navy block 607×551 sits behind the grid, centered, overlapping 114px under
 *   each column of cards, inset 40px from the top and bottom of the grid
 * - Graduation-cap image 361×361, 29px below the top of the navy block
 * - White triangular notch 201×199 cut into the bottom edge of the navy block
 */
export function WhyChooseSection({
  title,
  description,
  cards,
  centerImage = DEFAULT_CENTER_IMAGE,
}: WhyChooseSectionProps) {
  return (
    <section aria-labelledby="why-choose-heading" className="py-16 lg:py-24">
      <PageContainer>
        <div id="why-choose-heading">
          <SectionHeader title={title} description={description} />
        </div>

        <div className="relative mt-12 grid gap-6 md:grid-cols-2 lg:mt-[94px] lg:grid-cols-[36fr_28fr_36fr] lg:gap-x-0 lg:gap-y-[39px]">
          {/* Navy block: a panel on top for small screens, a backdrop on desktop */}
          <div
            aria-hidden={false}
            className="order-first flex items-center justify-center overflow-hidden rounded-lg bg-school-navy px-4 py-8 md:col-span-2 lg:absolute lg:inset-y-10 lg:left-[27.6%] lg:block lg:w-[44.8%] lg:overflow-visible lg:rounded-none lg:p-0"
          >
            {/* White notch in the bottom edge (desktop only) */}
            <div
              aria-hidden="true"
              className="absolute bottom-0 left-1/2 hidden h-[36%] w-[33%] -translate-x-1/2 bg-white [clip-path:polygon(50%_0,100%_100%,0_100%)] lg:block"
            />
            <img
              src={centerImage.src}
              alt={centerImage.alt}
              loading="lazy"
              onError={(e) => {
                e.currentTarget.style.visibility = 'hidden'
              }}
              className="size-56 object-contain sm:size-72 lg:absolute lg:left-1/2 lg:top-[29px] lg:size-[361px] lg:max-w-[90%] lg:-translate-x-1/2"
            />
          </div>

          {cards.map((card, index) => (
            <article
              key={card.title}
              className={`relative z-10 flex flex-col border border-school-navy bg-white px-5 pb-6 pt-4 lg:min-h-[296px] ${
                index % 2 === 0 ? 'lg:col-start-1' : 'lg:col-start-3'
              }`}
            >
              <SchoolImage
                src={card.image ?? ''}
                alt={card.imageAlt ?? card.title}
                wrapperClassName="h-[126px] w-[148px] shrink-0"
              />
              <h3 className="mt-[13px] font-poppins text-xl font-medium leading-7 text-school-navy-dark">
                {card.title}
              </h3>
              <p className="mt-6 font-inter text-lg leading-7 text-black">
                {card.description}
              </p>
            </article>
          ))}
        </div>
      </PageContainer>
    </section>
  )
}

export default WhyChooseSection
