import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router'

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'outline'

type ButtonBaseProps = {
  children: ReactNode
  className?: string
  disabled?: boolean
  variant?: ButtonVariant
  size?: 'sm' | 'md' | 'lg'
}

type ButtonProps = ButtonBaseProps &
  (
    | { to: string; onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void }
    | {
        to?: undefined
        type?: ButtonHTMLAttributes<HTMLButtonElement>['type']
        onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void
        disabled?: boolean
      }
  )

const baseButtonStyles =
  'inline-flex items-center justify-center rounded-md transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50 disabled:cursor-not-allowed font-poppins font-semibold text-button'

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    'bg-school-gold text-school-navy hover:bg-school-gold-light focus-visible:outline-school-gold disabled:bg-slate-300',
  secondary:
    'bg-school-navy text-white hover:bg-school-navy-dark focus-visible:outline-school-navy disabled:bg-slate-300',
  ghost:
    'bg-transparent text-school-navy hover:bg-slate-100 focus-visible:outline-school-navy',
  outline:
    'border-2 border-school-navy bg-transparent text-school-navy hover:bg-school-navy hover:text-white focus-visible:outline-school-navy',
}

const sizeStyles: Record<'sm' | 'md' | 'lg', string> = {
  sm: 'min-h-8 px-3 py-1.5 text-xs',
  md: 'min-h-10 px-4 py-2 text-sm',
  lg: 'min-h-12 px-6 py-3 text-base',
}

export function Button(props: ButtonProps) {
  const {
    disabled = false,
    className = '',
    variant = 'primary',
    size = 'md',
    onClick,
    to,
    ...rest
  } = props
  const classes = `${baseButtonStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`.trim()
  const isLink = typeof to === 'string'

  if (isLink) {
    return (
      <Link
        className={classes}
        to={to as string}
        onClick={(e: React.MouseEvent<HTMLAnchorElement>) => {
          if (disabled) e.preventDefault()
          else onClick?.(e)
        }}
        aria-disabled={disabled}
        tabIndex={disabled ? -1 : undefined}
        {...rest}
      >
        {props.children}
      </Link>
    )
  }

  const buttonType = (rest as { type?: ButtonHTMLAttributes<HTMLButtonElement>['type'] }).type ?? 'button'

  return (
    <button
      className={classes}
      onClick={onClick}
      type={buttonType}
      disabled={disabled}
      {...rest}
    >
      {props.children}
    </button>
  )
}
