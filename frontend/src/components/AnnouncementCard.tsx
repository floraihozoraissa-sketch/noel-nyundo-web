import { Link } from 'react-router'

export type Announcement = {
  id: string
  tag: string
  tagColor: string
  date: string
  title: string
  body: string
  cta: { label: string; to: string }
  placeholder?: boolean
}

/**
 * Figma announcement card (426×400 on desktop):
 * badge → title → body → footer row (date left, "Read More" right).
 * `tagColor` is a Tailwind background class, e.g. "bg-school-navy-dark",
 * "bg-school-gold", "bg-school-green", "bg-school-blue".
 */
export function AnnouncementCard({
  tag,
  tagColor,
  date,
  title,
  body,
  cta,
  placeholder,
}: Announcement) {
  return (
    <article className="group flex h-full flex-col rounded-lg bg-white p-6 shadow-soft sm:p-8">
      <span
        className={`inline-flex h-[55px] min-w-[168px] items-center justify-center self-start rounded-lg px-4 font-poppins text-sm font-semibold uppercase text-white ${tagColor}`}
      >
        {tag}
      </span>

      <h3 className="mt-6 whitespace-pre-line font-poppins text-[1.5rem] font-semibold leading-[1.4] text-school-text-dark sm:text-[1.75rem]">
        {title}
      </h3>

      <p className="mt-4 flex-1 font-inter text-base leading-[1.55] text-black">
        {body}
      </p>

      <div className="mt-6 flex items-center justify-between gap-4">
        <time className="font-inter text-sm text-school-text-dark">{date}</time>
        <Link
          className="inline-flex items-center gap-1 font-inter text-[13px] font-medium text-school-navy transition-colors hover:text-school-navy-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-school-navy"
          to={cta.to}
        >
          {cta.label}
          <svg
            aria-hidden="true"
            className="size-4 transition-transform group-hover:translate-x-0.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            viewBox="0 0 24 24"
          >
            <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>
      </div>

      {placeholder && (
        <span className="mt-2 text-[10px] uppercase tracking-wide text-amber-600">
          Unverified placeholder
        </span>
      )}
    </article>
  )
}
