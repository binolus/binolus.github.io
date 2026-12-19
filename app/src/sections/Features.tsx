import { Code, Download, Globe } from 'lucide-react'
import { useEffect, useState } from 'react'

import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { projects } from '../content'
import { fallbackProjectIcon, projectIcons } from '../lib/projectIcons'

// Filled at build time by scripts/fetch-releases.mjs from GitHub Releases.
type Release = { tag: string; publishedAt: string }
type ReleaseMap = Record<string, Release>

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })
}

export function Features() {
  const [releases, setReleases] = useState<ReleaseMap>({})

  useEffect(() => {
    let alive = true
    fetch('/releases.json')
      .then((res) => (res.ok ? res.json() : {}))
      .then((data: ReleaseMap) => {
        if (alive && data && typeof data === 'object') setReleases(data)
      })
      .catch(() => {})
    return () => {
      alive = false
    }
  }, [])

  return (
    <section id="proyek" className="scroll-mt-24 py-20 sm:py-28">
      <Container>
        <SectionHeading eyebrow={projects.eyebrow} title={projects.title} description={projects.description} />
        <div className="mt-12 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3 sm:gap-4">
          {projects.items.map((project, i) => {
            const Icon = projectIcons[project.key] ?? fallbackProjectIcon
            const release = releases[project.key]
            return (
              <Reveal key={project.key} delay={(i % 3) * 0.06} className="h-full">
                <article className="depth group relative flex h-full flex-col rounded-card bg-surface p-6 transition-colors duration-200 hover:bg-surface-2">
                  <div className="flex items-center justify-between gap-4">
                    <span
                      className="grid size-11 place-items-center rounded-control"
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
                      <li key={tag} className="rounded-chip bg-white/[0.05] px-2 py-1 text-[12px] text-muted">
                        {tag}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto border-t border-line pt-5">
                    <div className="flex flex-wrap items-center gap-2">
                      {project.download && (
                        <a
                          href={project.download}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`Unduh ${project.name}`}
                          className="inline-flex h-11 items-center gap-1.5 rounded-control bg-fg px-4 text-[14px] font-medium text-bg transition-colors hover:bg-white"
                        >
                          <Download className="size-4" />
                          Unduh
                        </a>
                      )}
                      {project.site && (
                        <a
                          href={project.site}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`Website ${project.name}`}
                          className="depth relative inline-flex h-11 items-center gap-1.5 rounded-control bg-white/[0.04] px-4 text-[14px] font-medium text-fg transition-colors hover:bg-white/[0.08]"
                        >
                          <Globe className="size-4 text-muted" />
                          Website
                        </a>
                      )}
                      <a
                        href={project.repo}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Kode sumber ${project.name} di GitHub`}
                        className="inline-flex h-11 items-center gap-1.5 rounded-control px-3 text-[14px] font-medium text-muted transition-colors hover:bg-white/[0.06] hover:text-fg"
                      >
                        <Code className="size-4" />
                        Kode
                      </a>
                    </div>
                    {project.download && release && (
                      <p className="mt-3 text-[12px] text-faint">
                        Rilis {release.tag} · {formatDate(release.publishedAt)}
                      </p>
                    )}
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
