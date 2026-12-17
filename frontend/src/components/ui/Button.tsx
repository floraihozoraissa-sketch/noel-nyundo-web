import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router'

/**
 * Variants (from the Figma design system):
 * - primary      gold fill, white text          (main CTAs: Apply, Apply Now)
 * - secondary    navy fill, white text          (Figma "Primary" button)
 * - outline      navy border, dark text         (Figma "Secondary" button)
 * - outlineLight 1.2px white border, white text (use on navy / photo backgrounds)
 * - ghost        text only
 *
 * Sizes:
 * - sm, md, lg   general use
 * - hero         263×68, Inter Medium 20px (hero and CTA banner buttons)
 */
type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'outlineLight' | 'ghost'
type ButtonSize = 'sm' | 'md' | 'lg' | 'hero'

type ButtonBaseProps = {
  children: ReactNode
  className?: string
  disabled?: boolean
  variant?: ButtonVariant
  size?: ButtonSize
}

type ButtonProps = ButtonBaseProps &
  (
    | { to: string; onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void }
    | {
        to?: undefined
        type?: ButtonHTMLAttributes<HTMLButtonElement>['type']
        onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void
      }
  )

const baseButtonStyles =
  'inline-flex items-center justify-center rounded-lg transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed aria-disabled:cursor-not-allowed text-button'

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    'bg-school-gold text-white hover:bg-school-gold-dark focus-visible:outline-school-gold disabled:bg-school-border/50 disabled:text-school-text-secondary aria-disabled:bg-school-border/50 aria-disabled:text-school-text-secondary',
  secondary:
    'bg-school-navy text-white hover:bg-school-text-dark active:bg-school-text-secondary focus-visible:outline-school-navy disabled:bg-school-border/50 disabled:text-school-text-secondary aria-disabled:bg-school-border/50 aria-disabled:text-school-text-secondary',
  outline:
    'border border-school-navy bg-transparent text-school-text-dark hover:bg-school-navy hover:text-white focus-visible:outline-school-navy disabled:border-school-border disabled:text-school-text-secondary aria-disabled:border-school-border aria-disabled:text-school-text-secondary',
  outlineLight:
    'border-[1.2px] border-white bg-transparent text-white hover:bg-white hover:text-school-navy focus-visible:outline-white',
  ghost:
    'bg-transparent text-school-navy hover:bg-school-border/30 focus-visible:outline-school-navy disabled:text-school-border aria-disabled:text-school-border',
}

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'min-h-10 px-4 text-sm',
  md: 'min-h-12 px-6 text-base',
  lg: 'min-h-14 px-8 text-base',
  hero: 'min-h-14 px-8 text-lg sm:min-h-[68px] sm:min-w-[263px] sm:px-10 font-body font-medium tracking-[0.02em] sm:text-xl',
}

export function Button(props: ButtonProps) {
  const {
    children,
    disabled = false,
    className = '',
    variant = 'primary',
    size = 'md',
    to,
    onClick,
  } = props

  const classes =
    `${baseButtonStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`.trim()

  if (typeof to === 'string') {
    const handleClick = onClick as
      | ((e: React.MouseEvent<HTMLAnchorElement>) => void)
      | undefined

    return (
      <Link
        className={classes}
        to={to}
        onClick={(e: React.MouseEvent<HTMLAnchorElement>) => {
          if (disabled) e.preventDefault()
          else handleClick?.(e)
        }}
        aria-disabled={disabled || undefined}
        tabIndex={disabled ? -1 : undefined}
      >
        {children}
      </Link>
    )
  }

  const buttonType = (props as { type?: ButtonHTMLAttributes<HTMLButtonElement>['type'] }).type ?? 'button'

  return (
    <button
      className={classes}
      onClick={onClick as ((e: React.MouseEvent<HTMLButtonElement>) => void) | undefined}
      type={buttonType}
      disabled={disabled}
    >
      {children}
    </button>
  )
}
