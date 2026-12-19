import { motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'

import { Button } from '../components/Button'
import { Container } from '../components/Container'
import { ProjectHubMock } from '../components/ProjectHubMock'
import { hero } from '../content'

const ease = [0.22, 1, 0.36, 1] as const

export function Hero() {
  const [line1, line2] = hero.title
  return (
    <section className="relative overflow-hidden pt-32 pb-10 sm:pt-40">
      {/* One ember wash at the top, the only glow outside the two screenshot frames. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[680px] bg-[radial-gradient(55%_45%_at_22%_0%,rgb(255_122_69/0.16),transparent)]"
      />

      <Container className="relative">
        <div className="max-w-[900px]">
          <motion.a
            href={hero.badgeHref}
            target="_blank"
            rel="noreferrer"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="inline-flex min-h-11 items-center text-[14px] font-medium text-muted underline-offset-4 transition-colors hover:text-fg hover:underline"
          >
            {hero.badge}
          </motion.a>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease }}
            className="mt-4 text-balance text-[42px] font-semibold leading-[1.04] tracking-[-0.035em] sm:text-[62px] sm:leading-[1.02] lg:text-[70px]"
          >
            {line1}
            <br className="hidden sm:block" />{' '}
            {line2.split(hero.highlight)[0]}
            <span className="text-gradient">{hero.highlight}</span>
            {line2.split(hero.highlight)[1]}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease }}
            className="mt-6 max-w-xl text-pretty text-[17px] leading-relaxed text-muted sm:text-[19px]"
          >
            {hero.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease }}
            className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row"
          >
            <Button size="lg" href={hero.primary.href} className="w-full sm:w-auto">
              {hero.primary.label}
              <ArrowRight />
            </Button>
            <Button size="lg" variant="secondary" href={hero.secondary.href} target="_blank" rel="noreferrer" className="w-full sm:w-auto">
              {hero.secondary.label}
            </Button>
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-4 text-[14px] text-faint"
          >
            {hero.footnote}
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.35, ease }}
          className="relative mt-14 sm:mt-16"
        >
          <ProjectHubMock />
        </motion.div>
      </Container>
    </section>
  )
}
