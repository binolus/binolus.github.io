import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { principles } from '../content'

export function Principles() {
  return (
    <section id="prinsip" className="scroll-mt-20 border-t border-line py-16 sm:py-24">
      <Container>
        <Reveal className="max-w-2xl">
          <h2 className="text-balance text-[28px] font-semibold leading-[1.15] tracking-[-0.025em] text-fg sm:text-[38px]">
            {principles.title}
          </h2>
          <p className="mt-3 text-pretty text-[16px] leading-relaxed text-muted">{principles.description}</p>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
          {principles.items.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.04} className="h-full">
              <article className="h-full rounded-lg border border-line bg-surface p-6">
                <h3 className="text-[16px] font-semibold text-fg">{item.title}</h3>
                <p className="mt-2 text-[16px] leading-relaxed text-muted">{item.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
