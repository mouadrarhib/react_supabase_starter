import { cn } from '@/lib/utils/cn'
import { APP_NAME } from '@/lib/constants'

interface LogoProps {
  /** Pixel size of the icon. Default 24. */
  size?: number
  /** Show the app name next to the icon. */
  withWordmark?: boolean
  className?: string
}

/**
 * Placeholder mark — a single accent-colored dot inside a ring.
 * Swap this for your real logo; everything else (size, wordmark toggle)
 * is wired up for drop-in replacement.
 *
 * Usage:
 *   <Logo />                          // icon only, 24px, currentColor ring
 *   <Logo size={32} withWordmark />   // full lockup for nav/sidebar
 */
export function Logo({ size = 24, withWordmark = false, className }: LogoProps) {
  const r = size / 2
  const dotColor = 'var(--color-brand)'

  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        fill="none"
        aria-hidden="true"
      >
        <circle cx={r} cy={r} r={r * 0.92} stroke="currentColor" strokeWidth={1.25} fill="none" />
        <circle cx={r} cy={r} r={r * 0.4} fill={dotColor} />
      </svg>

      {withWordmark ? (
        <span
          className="text-text font-medium lowercase"
          style={{ fontSize: size * 0.65, letterSpacing: '-0.05em' }}
        >
          {APP_NAME}
        </span>
      ) : null}
    </span>
  )
}
