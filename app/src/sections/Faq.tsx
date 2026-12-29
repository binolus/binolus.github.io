import { Plus } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useState } from 'react'

import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { faq } from '../content'
import { cx } from '../lib/cx'

// Vertical accordion modeled on Open UI Ref 3474951791 (Skiper UI Accordion):
// fluid height + copy opacity transition with crisp icon rotation and reduced-motion path.
export function Faq() {
  const [open, setOpen] = useState<number | null>(0)
  const reduced = useReducedMotion()

  return (
    <section id="faq" className="scroll-mt-20 border-t border-line py-20 sm:py-24">
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[320px_1fr] lg:gap-14">
          <SectionHeading eyebrow={faq.eyebrow} title={faq.title} />

          <Reveal delay={0.05}>
            <ul className="divide-y divide-line overflow-hidden rounded-lg border border-line bg-surface">
              {faq.items.map((item, i) => {
                const isOpen = open === i
                return (
                  <li key={item.q}>
                    <button
                      type="button"
                      id={`faq-q-${i}`}
                      aria-expanded={isOpen}
                      aria-controls={`faq-a-${i}`}
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="flex min-h-14 w-full items-center justify-between gap-6 px-5 py-4 text-left transition-colors hover:bg-surface-elevated sm:px-6"
                    >
                      <span className="text-[15px] font-medium text-fg sm:text-[16px]">{item.q}</span>
                      <span
                        aria-hidden
                        className={cx(
                          'grid size-8 shrink-0 place-items-center rounded-sm border border-line bg-surface-card text-muted transition-transform duration-200',
                          isOpen && 'rotate-45 border-line-strong text-fg',
                        )}
                      >
                        <Plus className="size-3.5" />
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          key="body"
                          id={`faq-a-${i}`}
                          role="region"
                          aria-labelledby={`faq-q-${i}`}
                          initial={reduced ? { opacity: 1 } : { height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={reduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
                          transition={reduced ? { duration: 0 } : { duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="px-5 pb-5 text-[14px] leading-relaxed text-muted sm:px-6 sm:text-[15px]">{item.a}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </li>
                )
              })}
            </ul>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
