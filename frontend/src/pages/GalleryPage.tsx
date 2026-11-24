import { PageContainer } from '../components/ui/PageContainer'
import { GalleryGrid } from '../sections/gallery/GalleryGrid'
import {
  galleryCategories,
  galleryPhotos,
  galleryPage,
} from '../data/gallery'

export function GalleryPage() {
  return (
    <div>
      <section
        aria-label="Gallery hero"
        className="relative isolate overflow-hidden text-white"
        style={{
          backgroundImage: `linear-gradient(225deg, rgba(51, 61, 78, 0.05) 0%, rgba(7, 36, 84, 1) 44%), url('/images/gallery/school_graduation.jpg')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-school-navy/60" aria-hidden="true" />
        <div className="relative">
          <PageContainer className="flex min-h-[300px] flex-col justify-center gap-6 py-16 sm:min-h-[360px] sm:py-20 lg:min-h-[420px] lg:py-24">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-school-gold">
              {galleryPage.eyebrow}
            </p>
            <h1 className="mt-2 text-[clamp(1.75rem,5vw,4rem)] font-bold leading-tight tracking-tight">
              {galleryPage.title}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">
              {galleryPage.description}
            </p>
          </PageContainer>
        </div>
      </section>

      <GalleryGrid
        categories={galleryCategories}
        photos={galleryPhotos}
        notice={galleryPage.imagesPendingNotice}
        emptyStateTitle={galleryPage.emptyStateTitle}
        emptyStateDescription={galleryPage.emptyStateDescription}
      />
    </div>
  )
}

export default GalleryPage