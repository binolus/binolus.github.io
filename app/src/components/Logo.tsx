import { useId } from 'react'

import { brand } from '../content'
import { cx } from '../lib/cx'

export function LogoMark({ className }: { className?: string }) {
  const gradId = useId()
  return (
    <span
      aria-hidden
      className={cx(
        'grid size-8 shrink-0 place-items-center rounded-md border border-line bg-surface-card',
        className,
      )}
    >
      <svg viewBox="0 0 24 24" className="size-4" fill="none" strokeWidth="2.4" strokeLinecap="round">
        <defs>
          <linearGradient id={gradId} gradientUnits="userSpaceOnUse" x1="8" y1="5" x2="8" y2="19">
            <stop offset="0" stopColor="#ff6161" />
            <stop offset="1" stopColor="#c81e24" />
          </linearGradient>
        </defs>
        <path d="M8 5v14" stroke={`url(#${gradId})`} />
        <circle cx="13.5" cy="13.5" r="5.5" stroke="#f4f4f6" />
      </svg>
    </span>
  )
}

export function Logo({ className }: { className?: string }) {
  return (
    <a
      href="#konten"
      aria-label={`${brand.name} · ke atas`}
      className={cx('inline-flex min-h-11 items-center gap-2.5 text-[15px] font-semibold tracking-tight text-fg', className)}
    >
      <LogoMark />
      <span>{brand.name}</span>
    </a>
  )
}
