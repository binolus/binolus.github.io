import { animate, useInView } from 'motion/react'
import { useEffect, useRef, useState } from 'react'

import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { metrics } from '../content'
import { cx } from '../lib/cx'

function CountUp({ value, suffix = '' }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10% 0px' })
  const [display, setDisplay] = useState(0)
  useEffect(() => {
    if (!inView || value === 0) return
    const controls = animate(0, value, {
      duration: 1.2,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(v),
    })
    return () => controls.stop()
  }, [inView, value])
  return (
    <span ref={ref} className="tabular-nums">
      {display.toLocaleString('id-ID')}
      {suffix}
    </span>
  )
}

export function Metrics() {
  return (
    <section className="border-t border-line py-14 sm:py-16">
      <Container>
        <dl className="grid grid-cols-2 gap-y-8 md:grid-cols-4">
          {metrics.map((m, i) => (
            <Reveal key={m.label} delay={i * 0.06}>
              <div className={cx('flex flex-col gap-1.5 md:px-8', i > 0 && 'md:border-l md:border-line', i === 0 && 'md:pl-0')}>
                <dt className="order-2 text-[14px] text-muted">
                  {m.label}
                  {m.note && <span className="mt-1 block text-[12px] text-faint">{m.note}</span>}
                </dt>
                <dd className="order-1 text-[36px] font-semibold leading-none tracking-[-0.03em] sm:text-[42px]">
                  <CountUp value={m.value} suffix={m.suffix} />
                </dd>
              </div>
            </Reveal>
          ))}
        </dl>
      </Container>
    </section>
  )
}
