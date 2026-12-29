import { ArrowUpRight } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useState, type KeyboardEvent } from 'react'

import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { showcase } from '../content'
import { accentStyles } from '../lib/accents'
import { cx } from '../lib/cx'

// Showcase switcher modeled on Open UI segmented tab switcher & smooth crossfade
// (Refs: 1188853640 Perplexity Tab Switcher, 3325970406 Ferrari Luce Multigraph Tabs).
// Fixed stage height prevents layout jump when toggling between phone and desktop layouts.
export function Showcase() {
  const [active, setActive] = useState(showcase.tabs[0].key)
  const reduced = useReducedMotion()
  const current = showcase.tabs.find((tab) => tab.key === active) ?? showcase.tabs[0]
  const currentAccent = accentStyles[current.accent]

  function select(key: string) {
    setActive(key)
    document.getElementById(`tab-${key}`)?.focus()
  }

  function onTabKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const keys = ['ArrowDown', 'ArrowRight', 'ArrowUp', 'ArrowLeft', 'Home', 'End']
    if (!keys.includes(event.key)) return
    event.preventDefault()
    const index = showcase.tabs.findIndex((tab) => tab.key === active)
    const last = showcase.tabs.length - 1
    const next =
      event.key === 'ArrowDown' || event.key === 'ArrowRight'
        ? (index + 1) % showcase.tabs.length
        : event.key === 'ArrowUp' || event.key === 'ArrowLeft'
          ? (index - 1 + showcase.tabs.length) % showcase.tabs.length
          : event.key === 'Home'
            ? 0
            : last
    select(showcase.tabs[next].key)
  }

  return (
    <section id="unggulan" className="scroll-mt-20 border-t border-line py-20 sm:py-24">
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading eyebrow={showcase.eyebrow} title={showcase.title} />

          {/* Segmented Pill Switcher */}
          <Reveal delay={0.05}>
            <div
              role="tablist"
              aria-label="Tampilan aplikasi"
              onKeyDown={onTabKeyDown}
              className="grid w-full grid-cols-2 gap-1 rounded-md border border-line bg-surface p-1 sm:inline-flex sm:w-auto sm:items-center"
            >
              {showcase.tabs.map((tab) => {
                const isActive = tab.key === active
                const tone = accentStyles[tab.accent]
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    id={`tab-${tab.key}`}
                    aria-selected={isActive}
                    aria-controls="panel-unggulan"
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => setActive(tab.key)}
                    className={cx(
                      'relative inline-flex h-11 shrink-0 items-center gap-2 rounded-sm px-3.5 text-[14px] font-medium transition-colors',
                      isActive ? 'text-fg' : 'text-muted hover:text-fg',
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="showcase-pill"
                        className="absolute inset-0 rounded-sm border border-line-strong bg-surface-card"
                        transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 450, damping: 36 }}
                      />
                    )}
                    <span
                      aria-hidden
                      className="relative size-2 rounded-full transition-opacity"
                      style={{ backgroundColor: tone.dot, opacity: isActive ? 1 : 0.45 }}
                    />
                    <span className="relative whitespace-nowrap">{tab.title}</span>
                  </button>
                )
              })}
            </div>
          </Reveal>
        </div>

        {/* Fixed-height Raycast product stage: zero vertical layout jump across phone & desktop */}
        <Reveal delay={0.08} className="mt-8">
          <div
            id="panel-unggulan"
            role="tabpanel"
            aria-labelledby={`tab-${active}`}
            className="overflow-hidden rounded-xl border border-line bg-surface"
          >
            {/* Stage info bar */}
            <div className="flex flex-col gap-3 border-b border-line bg-surface-elevated px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="size-2 rounded-full" style={{ backgroundColor: currentAccent.dot }} aria-hidden />
                  <h3 className="text-[16px] font-medium text-fg">{current.title}</h3>
                </div>
                <p className="mt-1 text-[14px] leading-relaxed text-muted">{current.description}</p>
              </div>
              <a
                href={current.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 shrink-0 items-center gap-1.5 rounded-md border border-line-strong bg-surface px-4 text-[13px] font-medium text-fg transition-colors hover:bg-surface-card"
              >
                Buka situs {current.title}
                <ArrowUpRight className="size-3.5 text-muted" />
              </a>
            </div>

            {/* Screenshot viewport */}
            <div className="relative h-[340px] sm:h-[450px] lg:h-[500px]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={active}
                  initial={reduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? { opacity: 1 } : { opacity: 0, y: -6 }}
                  transition={reduced ? { duration: 0 } : { duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 p-4 sm:p-6"
                >
                  {current.layout === 'phone' ? (
                    <div className="flex h-full items-center justify-center gap-3 sm:gap-5">
                      {current.images.map((image) => (
                        <div
                          key={image.src}
                          className="h-full max-h-full min-h-0 overflow-hidden rounded-lg border border-line bg-bg p-1.5 sm:rounded-xl sm:p-2"
                        >
                          <img
                            src={image.src}
                            alt={image.alt}
                            width={image.width}
                            height={image.height}
                            loading="lazy"
                            decoding="async"
                            className="h-full w-auto max-w-full rounded-sm object-contain sm:rounded-md"
                          />
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="flex size-full items-center justify-center">
                      <div className="max-h-full overflow-hidden rounded-lg border border-line bg-bg p-1.5 sm:rounded-xl sm:p-2">
                        <img
                          src={current.images[0].src}
                          alt={current.images[0].alt}
                          width={current.images[0].width}
                          height={current.images[0].height}
                          loading="lazy"
                          decoding="async"
                          className="max-h-[300px] w-auto max-w-full rounded-sm object-contain sm:max-h-[400px] sm:rounded-md lg:max-h-[448px]"
                        />
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
