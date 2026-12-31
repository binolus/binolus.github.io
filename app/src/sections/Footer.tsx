import { ArrowUp } from 'lucide-react'

import { Container } from '../components/Container'
import { Logo } from '../components/Logo'
import { brand, footer } from '../content'

export function Footer() {
  return (
    <footer className="border-t border-footer-line bg-footer-bg pb-12 pt-16 text-footer-fg">
      <Container>
        <div className="grid gap-10 md:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div>
            <Logo inverted />
            <p className="mt-4 max-w-xs text-[14px] leading-relaxed text-footer-muted">{footer.blurb}</p>
          </div>

          {footer.columns.map((col) => (
            <div key={col.title}>
              <p className="text-[14px] font-semibold text-footer-fg">{col.title}</p>
              <ul className="mt-2 flex flex-col">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target={link.href.startsWith('#') ? undefined : '_blank'}
                      rel={link.href.startsWith('#') ? undefined : 'noopener noreferrer'}
                      className="inline-flex min-h-11 items-center text-[14px] text-footer-muted transition-colors duration-150 hover:text-footer-fg"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-footer-line pt-6">
          <p className="text-[14px] text-footer-muted">{footer.legal}</p>
          <div className="flex items-center gap-2">
            <a
              href="#proyek"
              className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-footer-line px-4 text-[14px] font-medium text-footer-muted transition-colors duration-150 hover:border-footer-muted hover:text-footer-fg"
            >
              <ArrowUp className="size-4" aria-hidden="true" />
              Ke atas
            </a>
            <a
              href={brand.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Profil GitHub binolus"
              className="grid size-11 place-items-center rounded-full border border-footer-line text-footer-muted transition-colors duration-150 hover:border-footer-muted hover:text-footer-fg"
            >
              <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden="true">
                <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2.17c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.39-5.27 5.68.41.36.78 1.05.78 2.12v3.15c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
              </svg>
            </a>
          </div>
        </div>
      </Container>
    </footer>
  )
}
