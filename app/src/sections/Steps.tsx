import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { steps } from '../content'

export function Steps() {
  return (
    <section id="prinsip" className="scroll-mt-20 border-t border-line py-20 sm:py-24">
      <Container>
        <SectionHeading eyebrow={steps.eyebrow} title={steps.title} />
        <ol className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
          {steps.items.map((step, i) => (
            <li key={step.title}>
              <Reveal delay={i * 0.06} className="h-full">
                <div className="flex h-full flex-col rounded-lg border border-line bg-surface p-6">
                  <span className="font-mono text-[12px] text-faint">{step.code}</span>
                  <h3 className="mt-3 text-[18px] font-medium tracking-tight text-fg">{step.title}</h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-muted">{step.description}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}
