import { Link } from 'react-router'

type AnnouncementBarProps = {
  label: string
  message: string
  link: string
}

export function AnnouncementBar({ label, message, link }: AnnouncementBarProps) {
  return (
    <section aria-label="Admissions announcement" className="bg-school-navy-dark text-white min-h-[57px]">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 sm:flex-row sm:justify-center lg:justify-between h-full">
          <span className="text-xs font-semibold uppercase tracking-wider font-poppins">
            {label}
          </span>
          <p className="text-sm font-medium leading-snug">{message}</p>
          <Link
            className="text-xs font-semibold hover:underline font-poppins"
            to={link}
          >
            Apply Now
          </Link>
        </div>
      </div>
    </section>
  )
}
