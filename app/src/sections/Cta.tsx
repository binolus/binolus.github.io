import { Button } from '../components/Button'
import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { cta } from '../content'

export function Cta() {
  return (
    <section aria-labelledby="judul-penutup" className="border-t border-line py-16 sm:py-20">
      <Container>
        <Reveal>
          <div className="flex flex-col gap-6 rounded-lg border border-line bg-surface p-6 sm:flex-row sm:items-center sm:justify-between sm:p-10">
            <div className="max-w-xl">
              <h2
                id="judul-penutup"
                className="text-balance text-[28px] font-semibold leading-[1.15] tracking-[-0.025em] text-fg sm:text-[38px]"
              >
                {cta.title}
              </h2>
              <p className="mt-3 text-[16px] leading-relaxed text-muted">{cta.description}</p>
            </div>
            <Button
              size="lg"
              href={cta.primary.href}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto"
            >
              {cta.primary.label}
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
