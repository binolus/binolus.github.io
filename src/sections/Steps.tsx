import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { steps } from '../content'

export function Steps() {
  return (
    <section id="prinsip" className="scroll-mt-24 border-t border-line py-20 sm:py-28">
      <Container>
        <SectionHeading eyebrow={steps.eyebrow} title={steps.title} />
        <ol className="mt-12 grid gap-x-8 gap-y-10 md:grid-cols-3">
          {steps.items.map((step, i) => (
            <li key={step.title} className="border-t border-line-strong pt-5">
              <Reveal delay={i * 0.08}>
                <span className="text-[13px] font-medium tabular-nums text-accent">0{i + 1}</span>
                <h3 className="mt-2 text-[18px] font-semibold tracking-tight">{step.title}</h3>
                <p className="mt-2 max-w-sm text-[15px] leading-relaxed text-muted">{step.description}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}
