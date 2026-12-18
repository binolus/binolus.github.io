import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { useState, type KeyboardEvent } from 'react'

import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { showcase } from '../content'
import { cx } from '../lib/cx'

export function Showcase() {
  const [active, setActive] = useState(showcase.tabs[0].key)
  const current = showcase.tabs.find((tab) => tab.key === active) ?? showcase.tabs[0]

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
    <section id="unggulan" className="scroll-mt-24 border-t border-line py-20 sm:py-28">
      <Container>
        <SectionHeading eyebrow={showcase.eyebrow} title={showcase.title} align="left" />
        <div className="mt-10 grid gap-8 lg:grid-cols-[320px_1fr] lg:gap-12">
          <Reveal>
            <div role="tablist" aria-label="Aplikasi unggulan" aria-orientation="vertical" onKeyDown={onTabKeyDown} className="flex flex-col gap-1">
              {showcase.tabs.map((tab) => {
                const isActive = tab.key === active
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
                      'relative w-full rounded-card-sm px-5 py-4 text-left transition-colors',
                      isActive ? 'bg-surface' : 'hover:bg-white/[0.03]',
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="showcase-active"
                        className="depth absolute inset-0 rounded-card-sm"
                        transition={{ type: 'spring', stiffness: 400, damping: 36 }}
                      />
                    )}
                    <span className={cx('relative block text-[16px] font-semibold', isActive ? 'text-fg' : 'text-muted')}>
                      {tab.title}
                    </span>
                    <span className="relative mt-1 block text-[14px] leading-relaxed text-muted">{tab.description}</span>
                  </button>
                )
              })}
            </div>
            <a
              href={current.href}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex min-h-11 items-center gap-1.5 px-5 text-[14px] font-medium text-fg transition-colors hover:text-accent"
            >
              Buka situs {current.title}
              <ArrowUpRight className="size-4 text-faint" />
            </a>
          </Reveal>

          <Reveal delay={0.1}>
            <div
              id="panel-unggulan"
              role="tabpanel"
              aria-labelledby={`tab-${active}`}
              className={cx(
                'depth relative overflow-hidden rounded-card bg-surface shadow-glow',
                current.layout === 'phone' ? 'aspect-[4/3]' : 'aspect-[16/10]',
              )}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 p-4 sm:p-6"
                >
                  {current.layout === 'phone' ? (
                    <div className="flex h-full items-center justify-center gap-2.5 sm:gap-5">
                      {current.images.map((image) => (
                        <div
                          key={image.src}
                          className="depth relative aspect-[9/19] h-full max-h-full min-h-0 overflow-hidden rounded-[18px] bg-bg/60 p-1.5 sm:rounded-[24px] sm:p-2"
                        >
                          <img
                            src={image.src}
                            alt={image.alt}
                            width={image.width}
                            height={image.height}
                            loading="lazy"
                            decoding="async"
                            className="size-full rounded-[12px] object-cover sm:rounded-[16px]"
                          />
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="flex size-full items-center justify-center">
                      <img
                        src={current.images[0].src}
                        alt={current.images[0].alt}
                        width={current.images[0].width}
                        height={current.images[0].height}
                        loading="lazy"
                        decoding="async"
                        className="depth relative max-h-full w-full rounded-[12px] object-contain"
                      />
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
