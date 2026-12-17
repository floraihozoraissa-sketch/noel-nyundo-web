import type { HTMLAttributes, ReactNode } from 'react'

type CardVariant = 'default' | 'featured' | 'elevated' | 'bordered' | 'outlined'

type CardProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode
  variant?: CardVariant
}

/**
 * Figma cards: radius 12, shadow 0 4px 12px rgba(0,0,0,.08), no border.
 * `outlined` is the square-cornered 1px navy card used in "Why Families Choose".
 */
export function Card({
  children,
  className = '',
  variant = 'default',
  ...props
}: CardProps) {
  const variantStyles: Record<CardVariant, string> = {
    default: 'rounded-lg bg-white p-6 shadow-soft',
    featured: 'rounded-lg bg-white p-8 shadow-soft',
    elevated: 'rounded-lg bg-white p-6 shadow-medium',
    bordered: 'rounded-md border-2 border-school-border bg-white p-6',
    outlined: 'border border-school-navy bg-white p-6',
  }

  return (
    <div
      className={`${variantStyles[variant]} ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  )
}
