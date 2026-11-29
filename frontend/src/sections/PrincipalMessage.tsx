import { PageContainer } from '../components/ui/PageContainer'
import { SchoolImage } from '../components/ui/SchoolImage'
import { Link } from 'react-router'

type PrincipalMessageProps = {
  name: string
  title: string
  body: string[]
  cta: { label: string; to: string }
  image: string
}

export function PrincipalMessage({
  name,
  title,
  body,
  cta,
  image,
}: PrincipalMessageProps) {
  return (
    <section
      aria-label="Founder message"
      className="bg-school-navy-dark py-16 sm:py-20"
    >
      <PageContainer>
        <div className="grid items-start gap-10 lg:grid-cols-2">
          {/* Left column: Portrait image + name/title card */}
          <div className="relative">
            <div className="overflow-hidden rounded-lg shadow-[0_4px_12px_0px_rgba(0,0,0,0.08)]">
              <SchoolImage
                alt="School founder"
                className="aspect-[4/5] w-full object-cover"
                src={image}
              />
            </div>
            <div className="mt-6 bg-white p-6 rounded-lg text-center shadow-[0_4px_12px_0px_rgba(0,0,0,0.08)]">
              <p className="font-semibold text-school-navy">{name}</p>
              <p className="mt-1 text-sm text-school-text-secondary">{title}</p>
            </div>
          </div>

          {/* Right column: Heading, body, CTA */}
          <div>
            <h2 className="text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
              Leading with Purpose and Prayer
            </h2>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-white">
              {body.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
            <Link
              className="mt-8 inline-flex min-h-12 items-center justify-center rounded-lg bg-school-gold border-2 border-white text-white font-poppins font-semibold text-base px-8 py-3 w-full lg:w-auto transition-colors hover:bg-school-gold-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-school-gold"
              to={cta.to}
            >
              {cta.label}
            </Link>
          </div>
        </div>
      </PageContainer>
    </section>
  )
}