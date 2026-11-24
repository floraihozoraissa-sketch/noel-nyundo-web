import { PageContainer } from '../../components/ui/PageContainer'
import { SchoolImage } from '../../components/ui/SchoolImage'

type AlumniSectionProps = {
  title: string
  description: string
  image: string
  imageAlt: string
  speech: string
  placeholder?: boolean
}

export function AlumniSection({
  title,
  description,
  image,
  imageAlt,
  speech,
  placeholder,
}: AlumniSectionProps) {
  return (
    <section
      aria-label="Alumni"
      className="bg-school-navy py-16 text-white sm:py-20"
    >
      <PageContainer>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          <div className="relative">
            <div className="overflow-hidden rounded-lg shadow-[0_4px_12px_0px_rgba(0,0,0,0.08)]">
              <SchoolImage
                alt={imageAlt}
                className="aspect-[4/5] w-full object-cover"
                src={image}
              />
            </div>
          </div>

          <div className="flex flex-col">
            <span
              className="flex size-12 items-center justify-center rounded-full bg-school-gold/20 text-school-gold"
              aria-hidden="true"
            >
              <svg
                aria-hidden="true"
                className="size-6"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M6 6h12v12H6V6zm1 1v10h10V7H7zm2 2h6v6H9V9zm3-3h2v2h-2V6z" />
              </svg>
            </span>
            <h2 className="mt-6 text-4xl font-bold leading-tight sm:text-5xl">
              {title}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-white/90">
              {description}
            </p>
            <div className="mt-6 rounded-lg bg-white/5 p-6">
              <h3 className="text-lg font-semibold text-school-gold mb-3">Alumni Message</h3>
              <p className="text-white/90 leading-relaxed">{speech}</p>
            </div>
            {placeholder && (
              <span className="mt-4 inline-block text-[10px] uppercase tracking-wide text-white/40">
                Placeholder content - to be replaced with school-approved alumni photograph and speech
              </span>
            )}
          </div>
        </div>
      </PageContainer>
    </section>
  )
}