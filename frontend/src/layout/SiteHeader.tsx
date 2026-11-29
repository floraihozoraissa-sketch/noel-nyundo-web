import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Link } from 'react-router'
import { Button } from '../components/ui/Button'
import { PageContainer } from '../components/ui/PageContainer'
import { SiteNavigation } from '../navigation/SiteNavigation'

export function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    if (!isMenuOpen) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false)
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [isMenuOpen])

  return (
    <header className="relative z-10 rounded-xl shadow-soft bg-white">
      <PageContainer className="flex min-h-[105px] items-center justify-between gap-4 py-4">
        <Link
          aria-label="C.S. Noël Nyundo School home"
          className="flex min-w-0 items-center gap-3 text-school-navy"
          to="/"
          onClick={() => setIsMenuOpen(false)}
        >
          <img
            src="/images/school/logoRefined.png"
            alt="C.S. Noël Nyundo School Logo"
            className="h-12 w-auto shrink-0 sm:h-14"
            aria-hidden="true"
          />
          <div className="flex flex-col">
            <span className="text-sm font-semibold leading-snug sm:text-base">
              C.S. Noël Nyundo School
            </span>
            <span className="hidden sm:inline text-[10px] font-inter font-medium uppercase tracking-wider text-school-gold">
              Faith . Excellence . Patriotism
            </span>
          </div>
        </Link>

        <div className="hidden items-center gap-4 xl:flex xl:gap-6">
          <SiteNavigation />
          <Button
            variant="primary"
            size="md"
            to="/admissions/apply"
            className="px-6 text-white text-base font-semibold"
          >
            Apply Now
          </Button>
        </div>

        <button
          aria-controls="mobile-navigation"
          aria-expanded={isMenuOpen}
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="grid size-11 shrink-0 place-items-center rounded-md border border-school-border text-school-navy transition-colors hover:bg-school-bg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-school-gold xl:hidden"
          onClick={() => setIsMenuOpen((open) => !open)}
          type="button"
        >
          {isMenuOpen ? <X aria-hidden="true" size={20} /> : <Menu aria-hidden="true" size={20} />}
        </button>
      </PageContainer>

      <div
        className="border-t border-school-border bg-white py-4 xl:hidden"
        hidden={!isMenuOpen}
        id="mobile-navigation"
      >
        <PageContainer className="flex flex-col items-stretch gap-4">
          <SiteNavigation onNavigate={() => setIsMenuOpen(false)} />
          <Button
            className="w-full px-6 text-white text-base font-semibold"
            variant="primary"
            size="md"
            to="/admissions/apply"
            onClick={() => setIsMenuOpen(false)}
          >
            Apply Now
          </Button>
        </PageContainer>
      </div>
    </header>
  )
}
