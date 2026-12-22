import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { PageContainer } from '../components/ui/PageContainer'
import { AnnouncementCard, type Announcement } from '../components/AnnouncementCard'
import { getPublishedNotices } from '../services/noticesApi'
import { adaptNotice } from '../utils/noticeAdapter'

type AnnouncementsSectionProps = {
  title: string
  viewAllLabel: string
  viewAllTo: string
}

export function AnnouncementsSection({
  title,
  viewAllLabel,
  viewAllTo,
}: AnnouncementsSectionProps) {
  const [announcements, setAnnouncements] = useState<Announcement[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let isActive = true

    async function loadAnnouncements() {
      try {
        setIsLoading(true)
        setError(null)

        const apiNotices = await getPublishedNotices()

        if (isActive) {
          setAnnouncements(
            apiNotices.map((apiNotice) => {
              const notice = adaptNotice(apiNotice)
              return {
                id: notice.id,
                tag: notice.categoryLabel,
                tagColor: notice.categoryColor,
                date: notice.date,
                title: notice.title,
                body: notice.summary,
                cta: {
                  label: 'Read More',
                  to: `/notices/${notice.id}`,
                },
                placeholder: false,
              } as Announcement
            })
          )
        }
      } catch (err) {
        if (isActive) {
          setError(
            err instanceof Error
              ? err.message
              : 'Unable to load announcements.'
          )
        }
      } finally {
        if (isActive) {
          setIsLoading(false)
        }
      }
    }

    loadAnnouncements()

    return () => {
      isActive = false
    }
  }, [])

  return (
    <section
      aria-label="Latest announcements"
      className="bg-white py-16 sm:py-20"
    >
      <PageContainer>
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-poppins font-bold text-[40px] leading-[48px] sm:text-[48px] sm:leading-[56px] text-school-navy-dark mb-2">
              {title}
            </h2>
          </div>
          <Link
            className="hidden items-center gap-1 sm:inline-flex text-school-navy-dark"
            to={viewAllTo}
          >
            {viewAllLabel}
            <svg
              aria-hidden="true"
              className="size-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>

        {isLoading && (
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <AnnouncementCard
                key={i}
                id="loading"
                tag="Loading"
                tagColor="bg-slate-200"
                date=""
                title=""
                body=""
                cta={{ label: '', to: '#' }}
              />
            ))}
          </div>
        )}

        {!isLoading && error && (
          <div className="mt-10 text-center">
            <p className="text-sm text-red-700">{error}</p>
          </div>
        )}

        {!isLoading && !error && announcements.length > 0 && (
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {announcements.map((announcement) => (
              <AnnouncementCard key={announcement.id} {...announcement} />
            ))}
          </div>
        )}

        {!isLoading && !error && announcements.length === 0 && (
          <div className="mt-10 text-center">
            <p className="text-sm text-slate-600">
              No announcements available at the moment.
            </p>
          </div>
        )}

        <div className="mt-8 sm:hidden">
          <Link
            className="inline-flex items-center gap-1 text-school-navy-dark"
            to={viewAllTo}
          >
            {viewAllLabel}
            <svg
              aria-hidden="true"
              className="size-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>
      </PageContainer>
    </section>
  )
}