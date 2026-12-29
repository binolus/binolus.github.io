import { ArrowRight } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'

import { Button } from '../components/Button'
import { Container } from '../components/Container'
import { ProjectHubMock } from '../components/ProjectHubMock'
import { hero } from '../content'

const ease = [0.22, 1, 0.36, 1] as const

export function Hero() {
  const [line1, line2] = hero.title
  const reduced = useReducedMotion()

  const enter = (delay: number, y = 14) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.65, delay, ease },
        }

  return (
    <section className="relative overflow-hidden pb-16 pt-14 sm:pb-24 sm:pt-20">
      {/* Raycast signature 3-stripe diagonal red wash — strictly once per page at top of Hero. */}
      <div aria-hidden className="raycast-hero-stripes pointer-events-none absolute inset-x-0 top-0 -z-10 h-[520px]" />

      <Container className="relative">
        <div className="max-w-[780px]">
          <motion.a
            href={hero.badgeHref}
            target="_blank"
            rel="noopener noreferrer"
            {...enter(0, 8)}
            className="inline-flex min-h-11 items-center gap-2 text-[13px] font-medium text-muted transition-colors hover:text-fg"
          >
            <span className="size-1.5 rounded-full bg-accent-red" aria-hidden />
            <span>{hero.badge}</span>
          </motion.a>

          <motion.h1
            {...enter(0.08, 14)}
            className="mt-2 text-balance text-[40px] font-semibold leading-[1.06] tracking-[-0.025em] text-fg sm:text-[56px] lg:text-[64px]"
          >
            {line1}
            <br className="hidden sm:block" /> {line2}
          </motion.h1>

          <motion.p
            {...enter(0.16, 14)}
            className="mt-5 max-w-xl text-pretty text-[16px] leading-relaxed text-body sm:text-[18px]"
          >
            {hero.description}
          </motion.p>

          <motion.div {...enter(0.24, 14)} className="mt-7 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Button size="lg" href={hero.primary.href} className="w-full sm:w-auto">
              {hero.primary.label}
              <ArrowRight />
            </Button>
            <Button
              size="lg"
              variant="secondary"
              href={hero.secondary.href}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto"
            >
              {hero.secondary.label}
            </Button>
          </motion.div>

          <motion.p {...enter(0.32, 0)} className="mt-4 text-[13px] text-faint">
            {hero.footnote}
          </motion.p>
        </div>

        <motion.div {...enter(0.28, 22)} className="relative mt-12 sm:mt-14">
          <ProjectHubMock />
        </motion.div>
      </Container>
    </section>
  )
}
