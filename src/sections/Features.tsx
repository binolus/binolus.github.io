import { ArrowUpRight, Code, Download, Globe } from 'lucide-react'

import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { projects } from '../content'
import { fallbackProjectIcon, projectIcons } from '../lib/projectIcons'

export function Features() {
  return (
    <section id="proyek" className="scroll-mt-24 py-20 sm:py-28">
      <Container>
        <SectionHeading eyebrow={projects.eyebrow} title={projects.title} description={projects.description} />
        <div className="mt-12 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3 sm:gap-4">
          {projects.items.map((project, i) => {
            const Icon = projectIcons[project.key] ?? fallbackProjectIcon
            return (
              <Reveal key={project.key} delay={(i % 3) * 0.06} className="h-full">
                <article className="depth group relative flex h-full flex-col rounded-card bg-surface p-6 transition-colors duration-200 hover:bg-surface-2">
                  <div className="flex items-center justify-between gap-4">
                    <span
                      className="grid size-11 place-items-center rounded-[14px]"
                      style={{
                        color: `hsl(${project.hue} 85% 74%)`,
                        background: `hsl(${project.hue} 70% 50% / 0.12)`,
                      }}
                    >
                      <Icon className="size-5" />
                    </span>
                    <span className="text-[12px] text-faint">{project.platform}</span>
                  </div>

                  <h3 className="mt-5 text-[19px] font-semibold tracking-tight">{project.name}</h3>
                  <p className="mt-1 text-[14px] font-medium text-accent/90">{project.tagline}</p>
                  <p className="mt-3 text-[14px] leading-relaxed text-muted sm:text-[15px]">{project.description}</p>

                  <ul className="mt-5 flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <li key={tag} className="rounded-[8px] bg-white/[0.05] px-2 py-1 text-[12px] text-muted">
                        {tag}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto flex flex-wrap items-center gap-2 border-t border-line pt-5">
                    {project.site && (
                      <a
                        href={project.site}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Website ${project.name}`}
                        className="depth relative inline-flex h-10 items-center gap-1.5 rounded-[11px] bg-white/[0.04] px-3.5 text-[13px] font-medium text-fg transition-colors hover:bg-white/[0.08]"
                      >
                        <Globe className="size-3.5 text-muted" />
                        Website
                        <ArrowUpRight className="size-3.5 text-faint" />
                      </a>
                    )}
                    {project.download && (
                      <a
                        href={project.download}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Unduh ${project.name}`}
                        className="depth relative inline-flex h-10 items-center gap-1.5 rounded-[11px] bg-white/[0.04] px-3.5 text-[13px] font-medium text-fg transition-colors hover:bg-white/[0.08]"
                      >
                        <Download className="size-3.5 text-muted" />
                        Unduh
                        <ArrowUpRight className="size-3.5 text-faint" />
                      </a>
                    )}
                    <a
                      href={project.repo}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Kode sumber ${project.name} di GitHub`}
                      className="inline-flex h-10 items-center gap-1.5 px-2 text-[13px] font-medium text-muted transition-colors hover:text-fg"
                    >
                      <Code className="size-3.5" />
                      Kode
                      <ArrowUpRight className="size-3.5 text-faint" />
                    </a>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
