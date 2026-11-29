import { Link } from 'react-router'
import { PageContainer } from '../components/ui/PageContainer'
import { SchoolImage } from '../components/ui/SchoolImage'

type GalleryImage = {
  src: string
  alt: string
}

type SchoolLifeGalleryProps = {
  title: string
  description: string
  images: GalleryImage[]
  ctaLabel: string
  ctaTo: string
}

export function SchoolLifeGallery({
  title,
  description,
  images,
  ctaLabel,
  ctaTo,
}: SchoolLifeGalleryProps) {
  return (
    <section
      aria-label="School life gallery"
      className="bg-school-bg-light py-16 sm:py-20"
    >
      <PageContainer>
        <div className="text-center">
          <h2 className="font-poppins font-bold text-[40px] leading-[48px] sm:text-[48px] sm:leading-[56px] text-school-navy-dark mb-6">
            {title}
          </h2>
          <p className="mx-auto mt-4 max-w-3xl font-inter text-[18px] leading-[28px] text-school-text-dark">
            {description}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {images.map((image) => (
            <figure
              key={image.src}
              className="relative overflow-hidden rounded-[11px] shadow-[0_4px_12px_0px_rgba(0,0,0,0.08)]"
            >
              <SchoolImage
                alt={image.alt}
                className="w-full h-[228px] object-cover rounded-[11px]"
                src={image.src}
                wrapperClassName="aspect-none"
              />
            </figure>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            className="inline-flex min-h-[68px] min-w-[263px] items-center justify-center rounded-lg bg-school-gold border-2 border-white text-white font-poppins font-semibold text-[16px] leading-[24px] px-8 py-3 hover:bg-school-gold-light transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-school-gold"
            to={ctaTo}
          >
            {ctaLabel}
          </Link>
        </div>
      </PageContainer>
    </section>
  )
}

export type { GalleryImage }