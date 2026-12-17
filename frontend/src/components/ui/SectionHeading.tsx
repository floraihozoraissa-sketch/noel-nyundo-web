type SectionHeaderProps = {
  eyebrow?: string
  title: string
  description?: string
  /** Gold underline bar. Not in the Figma design, so off by default. */
  accent?: boolean
  /** lg = 48/56 (most sections), md = 40/48 ("Latest Announcements", "Locate Us") */
  size?: 'lg' | 'md'
  align?: 'center' | 'left'
}

/**
 * Figma section titles: Poppins Bold in #072454 with an Inter 18/28 black subtitle.
 */
export function SectionHeader({
  eyebrow,
  title,
  description,
  accent = false,
  size = 'lg',
  align = 'center',
}: SectionHeaderProps) {
  const isCenter = align === 'center'

  return (
    <div className={isCenter ? 'mx-auto max-w-5xl text-center' : ''}>
      {eyebrow && (
        <p className="font-poppins text-xl font-medium uppercase text-school-gold">
          {eyebrow}
        </p>
      )}

      <h2
        className={`${size === 'lg' ? 'text-h1' : 'text-h2'} text-school-navy-dark`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`mt-4 text-body-lg text-black ${
            isCenter ? 'mx-auto max-w-3xl' : 'max-w-2xl'
          }`}
        >
          {description}
        </p>
      )}

      {accent && (
        <div
          className={`mt-6 h-1 w-20 rounded-full bg-school-gold ${
            isCenter ? 'mx-auto' : ''
          }`}
        />
      )}
    </div>
  )
}
