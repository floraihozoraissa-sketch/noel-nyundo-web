import type { ReactNode } from 'react'
import { Flag, Handshake, Trophy } from 'lucide-react'
import { PageContainer } from '../../components/ui/PageContainer'

export type CoreValue = {
  title: string
  description: string
  /** Defaults to one of the four Figma icons by position if omitted. */
  icon?: ReactNode
}

type CoreValuesSectionProps = {
  title: string
  description?: string
  /** Exactly four values, read in this order: top-left, top-right, bottom-left, bottom-right. */
  values: CoreValue[]
}

/** Simple cross glyph - lucide has no "cross" icon that matches the Figma mark. */
function CrossIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M10 2h4v7h7v4h-7v9h-4v-9H3V9h7V2Z" />
    </svg>
  )
}

const DEFAULT_ICONS = [
  <Flag className="size-full" strokeWidth={1.75} />,
  <Handshake className="size-full" strokeWidth={1.75} />,
  <CrossIcon className="size-full" />,
  <Trophy className="size-full" strokeWidth={1.75} />,
]

/**
 * Figma: four navy cards in a 2x2 arrangement. Each card is rounded only on
 * its two corners that are diagonally opposite each other, chosen so the
 * corner facing the centre of the group is always rounded - together the
 * four center-facing corners form the circular gap in the middle, where the
 * section title sits on desktop.
 *
 * Card 0 (top-left)     -> rounded top-left + bottom-right
 * Card 1 (top-right)    -> rounded top-right + bottom-left
 * Card 2 (bottom-left)  -> rounded top-right + bottom-left
 * Card 3 (bottom-right) -> rounded top-left + bottom-right
 *
 * Cards 0 and 2 (the "outer" diagonal) are left-aligned text; cards 1 and 3
 * are centered, matching the Figma file.
 */
const CARD_ROUNDING = [
  'rounded-tl-[72px] rounded-br-[72px] sm:rounded-tl-[96px] sm:rounded-br-[96px]',
  'rounded-tr-[72px] rounded-bl-[72px] sm:rounded-tr-[96px] sm:rounded-bl-[96px]',
  'rounded-tr-[72px] rounded-bl-[72px] sm:rounded-tr-[96px] sm:rounded-bl-[96px]',
  'rounded-tl-[72px] rounded-br-[72px] sm:rounded-tl-[96px] sm:rounded-br-[96px]',
]

const CARD_ALIGN: Array<'left' | 'center'> = ['left', 'center', 'left', 'center']

export function CoreValuesSection({ title, description, values }: CoreValuesSectionProps) {
  return (
    <section aria-labelledby="core-values-heading" className="py-16 lg:py-24">
      <PageContainer>
        {/* Title + description: in normal flow below lg, overlaid in the
            circular gap at lg and up. */}
        <div id="core-values-heading" className="mx-auto max-w-2xl text-center lg:hidden">
          <h2 className="text-h1 text-school-navy-dark">{title}</h2>
          {description && (
            <p className="mt-3 text-body-lg text-school-navy-dark">{description}</p>
          )}
        </div>

        <div className="relative mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8 lg:mt-0 lg:gap-x-12 lg:gap-y-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hidden items-center justify-center lg:flex"
          >
            <div className="max-w-sm px-6 text-center">
              <h2 className="text-h1 text-school-navy-dark">{title}</h2>
              {description && (
                <p className="mt-3 text-body-sm text-school-navy-dark">{description}</p>
              )}
            </div>
          </div>

          {values.slice(0, 4).map((value, index) => {
            const align = CARD_ALIGN[index]
            const isCenter = align === 'center'

            return (
              <article
                key={value.title}
                className={`relative flex min-h-[280px] flex-col justify-center bg-school-navy p-8 text-white sm:min-h-[320px] sm:p-10 ${CARD_ROUNDING[index]} ${
                  isCenter ? 'items-center text-center' : 'items-start text-left'
                }`}
              >
                <div className="size-12 text-white sm:size-14">
                  {value.icon ?? DEFAULT_ICONS[index % DEFAULT_ICONS.length]}
                </div>
                <h3 className="mt-4 font-poppins text-xl font-semibold sm:text-2xl">
                  {value.title}
                </h3>
                <p className="mt-3 max-w-xs font-inter text-base leading-relaxed text-white/90">
                  {value.description}
                </p>
              </article>
            )
          })}
        </div>
      </PageContainer>
    </section>
  )
}

export default CoreValuesSection
