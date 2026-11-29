type SectionHeaderProps = {
  eyebrow?: string
  title: string
  description?: string
  accent?: boolean
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  accent = true,
}: SectionHeaderProps) {
  return (
    <div className="text-center mx-auto mt-4 max-w-3xl text-lg text-slate-600">
      {eyebrow && (
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-school-gold font-poppins">
          {eyebrow}
        </p>
      )}
      <h2 className="text-3xl font-bold leading-tight text-school-navy sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="mx-auto mt-4 max-w-3xl text-lg text-slate-600 sm:text-xl">
          {description}
        </p>
      )}
      {accent && (
        <div className="mt-6 mx-auto w-20 h-1 bg-school-gold rounded-full" />
      )}
    </div>
  )
}
