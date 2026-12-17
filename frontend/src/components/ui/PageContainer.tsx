import type { HTMLAttributes, ReactNode } from 'react'

type PageContainerProps = {
  children: ReactNode
  className?: string
} & HTMLAttributes<HTMLDivElement>

/**
 * Figma content area: 1440px frame with 42px side margins (1356px content).
 */
export function PageContainer({
  children,
  className = '',
  ...props
}: PageContainerProps) {
  return (
    <div
      className={`mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-[42px] ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  )
}
