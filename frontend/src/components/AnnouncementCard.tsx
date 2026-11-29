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
    <article className="group flex h-full flex-col overflow-hidden rounded-xl bg-white border border-slate-200 shadow-[0_4px_12px_0px_rgba(0,0,0,0.08)]">
      <div className="px-6 pt-6">
        <span
          className={`inline-block rounded-lg px-3 py-1.5 text-[14px] font-semibold leading-[21px] uppercase tracking-wide text-white ${tagColor}`}
          aria-hidden="true"
        >
          {tag}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <span className="font-inter text-[14px] leading-[21px] text-school-text-dark">{date}</span>
        <h3 className="mt-2.5 font-inter text-[24px] leading-[37px] text-school-text-dark whitespace-pre-line">
          {title}
        </h3>
        <p className="mt-2 flex-1 font-inter text-[16px] leading-[25px] text-school-text-dark">
          {body}
        </p>
        <Link
          className="mt-4 inline-flex items-center gap-1 text-[13px] font-medium text-school-gold transition-colors hover:text-school-gold-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-school-gold"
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
        {placeholder && (
          <span className="mt-2 text-[10px] uppercase tracking-wide text-amber-600">
            Unverified placeholder
          </span>
        )}
      </div>
    </article>
  )
}