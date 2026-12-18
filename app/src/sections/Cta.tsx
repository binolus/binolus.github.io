import { ArrowRight, Globe } from 'lucide-react'

import { Button } from '../components/Button'
import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { cta } from '../content'

export function Cta() {
  return (
    <section id="hubungi" className="scroll-mt-24 border-t border-line py-16 sm:py-20">
      <Container>
        <Reveal>
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <h2 className="text-balance text-[32px] font-semibold leading-[1.08] tracking-[-0.03em] sm:text-[44px]">
                {cta.title}
              </h2>
              <p className="mt-4 text-[16px] leading-relaxed text-muted sm:text-[17px]">{cta.description}</p>
            </div>
            <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
              <Button size="lg" href={cta.primary.href} target="_blank" rel="noreferrer">
                <Globe />
                {cta.primary.label}
              </Button>
              <Button size="lg" variant="secondary" href={cta.secondary.href}>
                {cta.secondary.label}
                <ArrowRight />
              </Button>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
