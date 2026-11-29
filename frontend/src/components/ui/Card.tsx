import type { HTMLAttributes, ReactNode } from 'react'

type CardVariant = 'default' | 'featured' | 'elevated' | 'bordered'

type CardProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode
  variant?: CardVariant
}

export function Card({
  children,
  className = '',
  variant = 'default',
  ...props
}: CardProps) {
  const variantStyles: Record<CardVariant, string> = {
    default: 'rounded-md border border-school-border bg-white p-6 shadow-sm',
    featured:
      'rounded-lg border border-school-border bg-white p-8 shadow-[0_4px_12px_0px_rgba(0,0,0,0.08)]',
    elevated:
      'rounded-lg bg-white p-6 shadow-medium border-none',
    bordered:
      'rounded-md border-2 border-school-border bg-white p-6',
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
