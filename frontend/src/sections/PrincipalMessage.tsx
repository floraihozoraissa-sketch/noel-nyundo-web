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
      className="bg-[#132B59] py-16 sm:py-20"
    >
      <PageContainer>
        <div className="grid items-start gap-10 lg:grid-cols-5 lg:gap-14">
          {/* Left column: sharp-cornered portrait card with attached caption */}
          <div className="mx-auto w-full max-w-[400px] bg-white shadow-[0_4px_12px_0px_rgba(0,0,0,0.08)] lg:col-span-2 lg:mx-0">
            <SchoolImage
              alt={name}
              className="block aspect-[4/5] max-h-[440px] w-full object-cover object-top"
              src={image}
            />
            <div className="px-6 py-5 text-center">
              <p className="font-poppins text-lg font-bold leading-snug text-[#122B5B]">{name}</p>
              <p className="font-inter mt-1 text-sm font-medium leading-snug text-slate-600">{title}</p>
            </div>
          </div>

          {/* Right column: Heading, body, CTA, signature block */}
          <div className="lg:col-span-3">
            <h2 className="font-poppins text-[28px] font-bold leading-tight text-white sm:text-[32px]">
              Leading with Purpose and Prayer
            </h2>
            <div className="font-inter mt-6 space-y-4 text-[15px] leading-[1.6] text-[#D1D9E6]">
              {body.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
            <Link
              className="mt-6 inline-flex items-center justify-center rounded-md border border-white/40 bg-transparent px-7 py-3 font-inter text-sm text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              to={cta.to}
            >
              {cta.label}
            </Link>
            <div className="mt-8">
              <svg
                aria-hidden="true"
                className="h-12 w-44 text-white"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                viewBox="0 0 180 52"
              >
                <path d="M8 38 C20 10 30 8 34 22 C37 32 28 40 20 36 C34 30 48 14 58 20 C66 25 60 38 50 40 C70 40 84 16 96 20 C104 23 100 36 90 40 C106 42 118 24 130 22 C138 20 140 30 132 36 C148 34 160 30 172 34" />
                <path d="M14 46 C60 50 120 44 168 46" strokeWidth="1.5" opacity="0.7" />
              </svg>
              <p className="font-inter mt-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-white">
                Official Signature
              </p>
            </div>
          </div>
        </div>
      </PageContainer>
    </section>
  )
}