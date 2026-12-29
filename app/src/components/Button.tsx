import type { ComponentPropsWithoutRef, ReactNode } from 'react'

import { cx } from '../lib/cx'

type Variant = 'primary' | 'secondary' | 'tertiary' | 'ghost'
type Size = 'md' | 'lg'

const base =
  'inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap font-medium transition-[background-color,border-color,color,transform] duration-150 active:scale-[0.985] disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0'

const variants: Record<Variant, string> = {
  primary: 'bg-primary text-on-primary hover:bg-primary-pressed',
  secondary: 'border border-line-strong bg-transparent text-fg hover:border-white/30 hover:bg-surface-elevated',
  tertiary: 'border border-line bg-surface-elevated text-fg hover:border-line-strong hover:bg-surface-card',
  ghost: 'text-muted hover:bg-surface-elevated hover:text-fg',
}

// Minimum 44px touch targets (md = 44px, lg = 48px) with Raycast 8px button radius.
const sizes: Record<Size, string> = {
  md: 'h-11 rounded-md px-4 text-[14px]',
  lg: 'h-12 rounded-md px-5 text-[15px]',
}

type Common = { variant?: Variant; size?: Size; className?: string; children: ReactNode }
type ButtonProps =
  | (Common & ({ href: string } & ComponentPropsWithoutRef<'a'>))
  | (Common & { href?: undefined } & ComponentPropsWithoutRef<'button'>)

export function Button(props: ButtonProps) {
  const { variant = 'primary', size = 'md', className, children, ...rest } = props
  const classes = cx(base, variants[variant], sizes[size], className)

  if ('href' in rest && rest.href !== undefined) {
    const anchorProps = rest as ComponentPropsWithoutRef<'a'>
    const rel = anchorProps.target === '_blank' ? (anchorProps.rel ?? 'noopener noreferrer') : anchorProps.rel
    return (
      <a className={classes} {...anchorProps} rel={rel}>
        {children}
      </a>
    )
  }

  const buttonProps = rest as ComponentPropsWithoutRef<'button'>
  return (
    <button type={buttonProps.type ?? 'button'} className={classes} {...buttonProps}>
      {children}
    </button>
  )
}
