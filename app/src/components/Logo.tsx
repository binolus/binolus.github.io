import { brand } from '../content'
import { cx } from '../lib/cx'

export function Logo({ inverted = false, className }: { inverted?: boolean; className?: string }) {
  return (
    <a
      href="#proyek"
      aria-label={`${brand.name}, ke atas`}
      className={cx(
        'inline-flex min-h-11 items-center gap-2 text-[18px] font-semibold tracking-[-0.02em] transition-opacity duration-150 hover:opacity-80',
        inverted ? 'text-footer-fg' : 'text-fg',
        className,
      )}
    >
      <svg viewBox="0 0 24 24" className="size-5 shrink-0" fill="none" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
        <path d="M8 5v14" stroke={inverted ? '#6ba3ff' : '#0060ef'} />
        <circle cx="13.5" cy="13.5" r="5.5" stroke="currentColor" />
      </svg>
      <span>{brand.name}</span>
    </a>
  )
}
