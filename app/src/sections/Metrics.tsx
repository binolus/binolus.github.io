import { animate, useInView, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'

import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { metrics } from '../content'
import { cx } from '../lib/cx'

function CountUp({ value, decimals = 0, suffix = '' }: { value: number; decimals?: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-8% 0px' })
  const reduced = useReducedMotion()
  const [display, setDisplay] = useState(reduced ? value : 0)

  useEffect(() => {
    if (reduced || value === 0) {
      setDisplay(value)
      return
    }
    if (!inView) return
    const factor = 10 ** decimals
    const controls = animate(0, value, {
      duration: 0.9,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(Math.round(v * factor) / factor),
    })
    return () => controls.stop()
  }, [inView, value, decimals, reduced])

  const formatted = display.toLocaleString('id-ID', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })

  return (
    <span ref={ref} className="tabular-nums">
      {formatted}
      {suffix}
    </span>
  )
}

export function Metrics() {
  return (
    <section aria-label="Angka ringkas" className="border-t border-line py-14 sm:py-16">
      <Container>
        <dl className="grid grid-cols-2 overflow-hidden rounded-lg border border-line bg-surface md:grid-cols-4">
          {metrics.map((m, i) => (
            <Reveal key={m.label} delay={i * 0.05} className="h-full">
              <div
                className={cx(
                  'flex h-full flex-col gap-1.5 p-5 sm:p-6',
                  i > 0 && 'border-line md:border-l',
                  i >= 2 && 'border-t border-line md:border-t-0',
                  i % 2 === 1 && 'border-l border-line',
                )}
              >
                <dt className="order-2 text-[13px] font-medium text-body">
                  {m.label}
                  {m.note && <span className="mt-1 block text-[12px] font-normal text-faint">{m.note}</span>}
                </dt>
                <dd className="order-1 text-[32px] font-semibold leading-none tracking-[-0.025em] text-fg sm:text-[38px]">
                  <CountUp value={m.value} decimals={m.decimals} suffix={m.suffix} />
                </dd>
              </div>
            </Reveal>
          ))}
        </dl>
      </Container>
    </section>
  )
}
