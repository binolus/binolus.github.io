import { cx } from '../lib/cx'
import { Reveal } from './Reveal'

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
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
        <p className="mb-3 inline-flex items-center gap-2 text-[13px] font-medium text-accent">
          <span aria-hidden className="h-px w-5 bg-accent/70" />
          {eyebrow}
        </p>
      )}
      <h2 className="text-balance text-[30px] font-semibold leading-[1.12] tracking-[-0.025em] sm:text-[38px]">{title}</h2>
      {description && <p className="mt-4 text-pretty text-[16px] leading-relaxed text-muted sm:text-[17px]">{description}</p>}
    </Reveal>
  )
}
