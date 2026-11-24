import { PageContainer } from '../components/ui/PageContainer'

type MapSectionProps = {
  title: string
  mapsUrl: string
}

export function MapSection({ title, mapsUrl }: MapSectionProps) {
  // Extract the embed URL from the Google Maps URL
  const embedUrl = mapsUrl.replace('/search/?api=1&query=', '/maps/embed/v1/place?key=&q=')

  return (
    <section
      aria-label="School location"
      className="bg-white py-16 sm:py-20"
    >
      <PageContainer>
        <h2 className="text-3xl font-bold leading-tight text-school-navy sm:text-4xl lg:text-5xl">
          {title}
        </h2>
        <div className="mt-8 overflow-hidden rounded-lg shadow-[0_4px_12px_0px_rgba(0,0,0,0.08)]">
          <iframe
            title="Centre Scolaire Noël Nyundo location on Google Maps"
            src={embedUrl}
            className="aspect-[16/9] w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
        <div className="mt-4 text-center">
          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 text-sm font-medium text-school-gold hover:underline"
          >
            <svg aria-hidden="true" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="12" cy="10" r="3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Open in Google Maps
          </a>
        </div>
      </PageContainer>
    </section>
  )
}