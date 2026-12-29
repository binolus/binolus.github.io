import { Code, Download, Globe } from 'lucide-react'

import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { featuredProjects, projects, secondaryProjects, type Project } from '../content'
import { accentStyles } from '../lib/accents'
import { cx } from '../lib/cx'
import { fallbackProjectIcon, projectIcons } from '../lib/projectIcons'
import { formatReleaseDate, useReleases, type ReleaseInfo } from '../lib/useReleases'

function FeaturedProjectCard({
  project,
  release,
  elevated,
}: {
  project: Project
  release?: ReleaseInfo
  elevated?: boolean
}) {
  const Icon = projectIcons[project.key] ?? fallbackProjectIcon
  const tone = accentStyles[project.accent]

  return (
    <article
      id={`proyek-${project.key}`}
      className={cx(
        'group flex h-full scroll-mt-24 flex-col rounded-lg border border-line p-6 transition-colors duration-150 hover:border-line-strong',
        elevated ? 'bg-surface-elevated hover:bg-surface-card' : 'bg-surface hover:bg-surface-elevated',
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <span
          className="grid size-12 shrink-0 place-items-center rounded-md border"
          style={{ color: tone.fg, backgroundColor: tone.bg, borderColor: tone.border }}
        >
          <Icon className="size-5" />
        </span>
        <div className="flex flex-wrap items-center justify-end gap-2">
          {project.badge && (
            <span
              className="rounded-xs px-2 py-0.5 font-mono text-[11px] font-medium"
              style={
                project.badge === 'Baru'
                  ? { color: tone.fg, backgroundColor: tone.bg }
                  : { color: '#cdcdcd', backgroundColor: '#121212', border: '1px solid #242728' }
              }
            >
              {project.badge}
            </span>
          )}
          <span className="font-mono text-[12px] text-faint">{project.platform}</span>
        </div>
      </div>

      <h3 className="mt-5 text-[20px] font-medium tracking-tight text-fg">{project.name}</h3>
      <p className="mt-1 text-[14px] font-medium text-body">{project.tagline}</p>
      <p className="mt-2.5 text-[14px] leading-relaxed text-muted">{project.description}</p>

      <ul className="mt-5 flex flex-wrap gap-1.5">
        {project.tags.map((tag) => (
          <li key={tag} className="rounded-xs border border-line bg-surface-card px-2 py-0.5 text-[12px] text-muted">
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
              rel="noopener noreferrer"
              aria-label={`Unduh ${project.name}`}
              className="inline-flex h-11 items-center gap-1.5 rounded-md bg-primary px-3.5 text-[14px] font-medium text-on-primary transition-colors hover:bg-primary-pressed"
            >
              <Download className="size-4" />
              Unduh
            </a>
          )}
          {project.site && (
            <a
              href={project.site}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Website ${project.name}`}
              className="inline-flex h-11 items-center gap-1.5 rounded-md border border-line-strong bg-transparent px-3.5 text-[14px] font-medium text-fg transition-colors hover:bg-surface-card"
            >
              <Globe className="size-4 text-muted" />
              Website
            </a>
          )}
          <a
            href={project.repo}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Kode sumber ${project.name} di GitHub`}
            className="inline-flex h-11 items-center gap-1.5 rounded-md px-2.5 text-[14px] font-medium text-muted transition-colors hover:bg-surface-card hover:text-fg"
          >
            <Code className="size-4" />
            Kode
          </a>
        </div>
        {project.download && release && (
          <p className="mt-3 font-mono text-[12px] text-faint">
            Rilis {release.tag} · {formatReleaseDate(release.publishedAt)}
          </p>
        )}
      </div>
    </article>
  )
}

function SecondaryProjectCard({ project, release }: { project: Project; release?: ReleaseInfo }) {
  const Icon = projectIcons[project.key] ?? fallbackProjectIcon
  const tone = accentStyles[project.accent]

  return (
    <article
      id={`proyek-${project.key}`}
      className="flex h-full scroll-mt-24 flex-col justify-between gap-4 rounded-md border border-line bg-surface p-5 transition-colors duration-150 hover:border-line-strong hover:bg-surface-elevated"
    >
      <div className="flex items-start gap-4">
        <span
          className="grid size-12 shrink-0 place-items-center rounded-md border"
          style={{ color: tone.fg, backgroundColor: tone.bg, borderColor: tone.border }}
        >
          <Icon className="size-5" />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-[18px] font-medium text-fg">{project.name}</h3>
            <span className="font-mono text-[12px] text-faint">{project.platform}</span>
          </div>
          <p className="mt-1 text-[14px] font-medium text-body">{project.tagline}</p>
          <p className="mt-2 text-[14px] leading-relaxed text-muted">{project.description}</p>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
        <div className="flex flex-wrap items-center gap-1.5">
          {project.tags.map((tag) => (
            <span key={tag} className="rounded-xs border border-line bg-surface-card px-2 py-0.5 text-[12px] text-muted">
              {tag}
            </span>
          ))}
          {project.download && release && (
            <span className="ml-1 font-mono text-[11px] text-faint">{release.tag}</span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {project.download && (
            <a
              href={project.download}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Unduh ${project.name}`}
              className="inline-flex h-11 items-center gap-1.5 rounded-md border border-line-strong bg-surface-elevated px-3.5 text-[13px] font-medium text-fg transition-colors hover:bg-surface-card"
            >
              <Download className="size-3.5" />
              Unduh
            </a>
          )}
          {project.site && (
            <a
              href={project.site}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Website ${project.name}`}
              className="inline-flex h-11 items-center gap-1.5 rounded-md border border-line bg-transparent px-3.5 text-[13px] font-medium text-fg transition-colors hover:border-line-strong hover:bg-surface-card"
            >
              <Globe className="size-3.5 text-muted" />
              Website
            </a>
          )}
          <a
            href={project.repo}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Kode sumber ${project.name} di GitHub`}
            className="inline-flex h-11 items-center gap-1.5 rounded-md border border-line px-3.5 text-[13px] font-medium text-muted transition-colors hover:border-line-strong hover:text-fg"
          >
            <Code className="size-3.5" />
            Kode
          </a>
        </div>
      </div>
    </article>
  )
}

export function Features() {
  const releases = useReleases()
  const topRow = featuredProjects.slice(0, 2)
  const bottomRow = featuredProjects.slice(2)

  return (
    <section id="proyek" className="scroll-mt-20 border-t border-line py-20 sm:py-24">
      <Container>
        <SectionHeading eyebrow={projects.eyebrow} title={projects.title} description={projects.description} />

        {/* Balanced 2 + 3 Raycast Bento Grid for the 5 flagship projects (zero orphan slots) */}
        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
          {topRow.map((project, i) => (
            <Reveal key={project.key} delay={i * 0.05} className="h-full">
              <FeaturedProjectCard project={project} release={releases[project.key]} elevated />
            </Reveal>
          ))}
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {bottomRow.map((project, i) => (
            <Reveal key={project.key} delay={i * 0.05} className={cx('h-full', i === 2 && 'md:col-span-2 lg:col-span-1')}>
              <FeaturedProjectCard project={project} release={releases[project.key]} />
            </Reveal>
          ))}
        </div>

        {/* Secondary Projects Strip (Midea AC Monitor + PocketTube) */}
        <div className="mt-14">
          <Reveal>
            <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-faint">{projects.secondaryEyebrow}</p>
                <h3 className="mt-1 text-[22px] font-medium tracking-tight text-fg">{projects.secondaryTitle}</h3>
              </div>
              <p className="text-[13px] text-muted">Proyek tambahan yang tetap tersedia di GitHub.</p>
            </div>
          </Reveal>

          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
            {secondaryProjects.map((project, i) => (
              <Reveal key={project.key} delay={i * 0.05} className="h-full">
                <SecondaryProjectCard project={project} release={releases[project.key]} />
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
