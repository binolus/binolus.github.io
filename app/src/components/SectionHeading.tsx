import { cx } from '../lib/cx'
import { Reveal } from './Reveal'

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  className,
}: {
  eyebrow?: string
  title: string
  description?: string
  align?: 'center' | 'left'
  className?: string
}) {
  return (
    <Reveal className={cx('max-w-2xl', align === 'center' && 'mx-auto text-center', className)}>
      {eyebrow && (
        <p className={cx('mb-2.5 inline-flex items-center gap-2 font-mono text-[12px] uppercase tracking-[0.08em] text-muted', align === 'center' && 'justify-center')}>
          <span aria-hidden className="size-1.5 rounded-full bg-accent-red" />
          {eyebrow}
        </p>
      )}
      <h2 className="text-balance text-[30px] font-medium leading-[1.15] tracking-[-0.02em] text-fg sm:text-[40px]">{title}</h2>
      {description && <p className="mt-3.5 text-pretty text-[15px] leading-relaxed text-muted sm:text-[16px]">{description}</p>}
    </Reveal>
  )
}
