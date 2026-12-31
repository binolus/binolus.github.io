import type { ComponentPropsWithoutRef, ReactNode } from 'react'

import { cx } from '../lib/cx'

type Variant = 'primary' | 'outline' | 'ghost'
type Size = 'md' | 'lg'

const base =
  'inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium transition-[background-color,border-color,color,transform] duration-150 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0'

const variants: Record<Variant, string> = {
  primary: 'bg-primary text-on-primary hover:bg-primary-pressed',
  outline: 'border border-line-strong bg-transparent text-fg hover:border-fg hover:bg-surface',
  ghost: 'text-muted hover:bg-surface hover:text-fg',
}

// Target sentuh minimal 44px dengan bentuk pill khas tema DJI.
const sizes: Record<Size, string> = {
  md: 'h-11 px-5 text-[14px]',
  lg: 'h-12 px-6 text-[14px]',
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
