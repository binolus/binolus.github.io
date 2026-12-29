import { ArrowUpRight } from 'lucide-react'

import { Button } from '../components/Button'
import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { cta } from '../content'

export function Cta() {
  return (
    <section id="hubungi" className="scroll-mt-20 border-t border-line py-16 sm:py-20">
      <Container>
        <Reveal>
          <div className="flex flex-col gap-8 rounded-xl border border-line bg-surface p-6 sm:p-10 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <h2 className="text-balance text-[28px] font-medium leading-[1.12] tracking-[-0.02em] text-fg sm:text-[38px]">
                {cta.title}
              </h2>
              <p className="mt-3.5 text-[15px] leading-relaxed text-muted sm:text-[16px]">{cta.description}</p>
            </div>
            <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
              <Button size="lg" href={cta.primary.href} target="_blank" rel="noopener noreferrer">
                {cta.primary.label}
                <ArrowUpRight />
              </Button>
              <Button size="lg" variant="secondary" href={cta.secondary.href}>
                {cta.secondary.label}
              </Button>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
