import { ArrowUpRight, Code, Download, Globe, Search } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useState, type KeyboardEvent } from 'react'

import { brand, featuredProjects, secondaryProjects } from '../content'
import { accentStyles } from '../lib/accents'
import { cx } from '../lib/cx'
import { fallbackProjectIcon, projectIcons } from '../lib/projectIcons'
import { formatReleaseDate, useReleases } from '../lib/useReleases'

// Raycast command-palette centerpiece adapted with Open UI fluid tab switching
// (Refs: 1010964595 Family Fluid Tab Switch, 1188853640 Perplexity Tab Switcher).
export function ProjectHubMock() {
  const [activeKey, setActiveKey] = useState(featuredProjects[0].key)
  const releases = useReleases()
  const reduced = useReducedMotion()

  const activeIndex = Math.max(
    0,
    featuredProjects.findIndex((p) => p.key === activeKey),
  )
  const current = featuredProjects[activeIndex] ?? featuredProjects[0]
  const currentAccent = accentStyles[current.accent]
  const CurrentIcon = projectIcons[current.key] ?? fallbackProjectIcon
  const release = releases[current.key]

  function selectByIndex(idx: number) {
    const next = featuredProjects[idx]
    if (!next) return
    setActiveKey(next.key)
    document.getElementById(`hub-tab-${next.key}`)?.focus()
  }

  function onListKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const last = featuredProjects.length - 1
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      event.preventDefault()
      selectByIndex((activeIndex + 1) % featuredProjects.length)
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      event.preventDefault()
      selectByIndex((activeIndex - 1 + featuredProjects.length) % featuredProjects.length)
    } else if (event.key === 'Home') {
      event.preventDefault()
      selectByIndex(0)
    } else if (event.key === 'End') {
      event.preventDefault()
      selectByIndex(last)
    } else if (event.key >= '1' && event.key <= String(featuredProjects.length)) {
      event.preventDefault()
      selectByIndex(Number(event.key) - 1)
    }
  }

  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      {/* Command-palette top header bar */}
      <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex shrink-0 gap-1.5" aria-hidden>
            <span className="size-2.5 rounded-full bg-white/15" />
            <span className="size-2.5 rounded-full bg-white/15" />
            <span className="size-2.5 rounded-full bg-white/15" />
          </div>
          <div className="flex min-w-0 items-center gap-2 text-[13px] text-muted">
            <Search className="size-3.5 shrink-0 text-faint" aria-hidden />
            <span className="truncate font-mono text-[12px] text-body">{brand.domain}</span>
            <span className="hidden text-faint sm:inline">· pilih proyek utama</span>
          </div>
        </div>
        <span className="shrink-0 rounded-xs border border-line bg-surface-elevated px-2 py-0.5 font-mono text-[11px] text-muted">
          <span className="sm:hidden">{featuredProjects.length + secondaryProjects.length} proyek</span>
          <span className="hidden sm:inline">
            {featuredProjects.length} utama · {secondaryProjects.length} tambahan
          </span>
        </span>
      </div>

      {/* Main split: interactive command rows left, live detail pane right */}
      <div className="grid grid-cols-1 md:grid-cols-[290px_1fr]">
        <div
          role="tablist"
          aria-label="Lima proyek utama binolus"
          onKeyDown={onListKeyDown}
          className="no-scrollbar flex gap-1 overflow-x-auto border-b border-line p-2.5 md:flex-col md:overflow-visible md:border-b-0 md:border-r"
        >
          {featuredProjects.map((project, index) => {
            const Icon = projectIcons[project.key] ?? fallbackProjectIcon
            const tone = accentStyles[project.accent]
            const isSelected = project.key === current.key
            return (
              <button
                key={project.key}
                type="button"
                role="tab"
                id={`hub-tab-${project.key}`}
                aria-selected={isSelected}
                aria-controls="hub-detail-panel"
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setActiveKey(project.key)}
                className={cx(
                  'relative flex min-h-11 shrink-0 items-center justify-between gap-3 rounded-sm px-3 py-2 text-left transition-colors md:w-full',
                  isSelected ? 'text-fg' : 'text-muted hover:bg-surface-elevated hover:text-fg',
                )}
              >
                {isSelected && (
                  <motion.span
                    layoutId="hub-active-row"
                    className="absolute inset-0 rounded-sm border border-line-strong bg-surface-card"
                    transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 460, damping: 38 }}
                  />
                )}
                <span className="relative flex min-w-0 items-center gap-2.5">
                  <span
                    className="grid size-7 shrink-0 place-items-center rounded-sm border"
                    style={{ color: tone.fg, backgroundColor: tone.bg, borderColor: tone.border }}
                  >
                    <Icon className="size-3.5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-[13px] font-medium leading-tight">{project.shortName}</span>
                    <span className="hidden truncate text-[11px] text-faint md:block">{project.category}</span>
                  </span>
                </span>
                <kbd className="keycap relative hidden h-5 min-w-5 place-items-center rounded-xs px-1.5 font-mono text-[11px] text-muted md:grid">
                  {index + 1}
                </kbd>
              </button>
            )
          })}
        </div>

        {/* Detail Preview Pane */}
        <div
          id="hub-detail-panel"
          role="tabpanel"
          aria-labelledby={`hub-tab-${current.key}`}
          className="flex min-h-[260px] flex-col justify-between p-5 sm:p-6"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={current.key}
              initial={reduced ? { opacity: 1 } : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? { opacity: 1 } : { opacity: 0, y: -4 }}
              transition={reduced ? { duration: 0 } : { duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-1 flex-col justify-between"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="grid size-10 shrink-0 place-items-center rounded-md border"
                      style={{
                        color: currentAccent.fg,
                        backgroundColor: currentAccent.bg,
                        borderColor: currentAccent.border,
                      }}
                    >
                      <CurrentIcon className="size-5" />
                    </span>
                    <div>
                      <h2 className="text-[18px] font-medium leading-snug text-fg">{current.name}</h2>
                      <p className="text-[12px] text-muted">{current.platform}</p>
                    </div>
                  </div>

                  {release ? (
                    <span className="rounded-xs border border-line bg-surface-elevated px-2.5 py-1 font-mono text-[11px] text-body">
                      {release.tag} · {formatReleaseDate(release.publishedAt)}
                    </span>
                  ) : (
                    <span
                      className="rounded-xs px-2.5 py-1 font-mono text-[11px]"
                      style={{ color: currentAccent.fg, backgroundColor: currentAccent.bg }}
                    >
                      {current.badge ?? current.category}
                    </span>
                  )}
                </div>

                <p className="mt-4 text-[14px] font-medium text-fg">{current.tagline}</p>
                <p className="mt-2 max-w-2xl text-[14px] leading-relaxed text-body">{current.description}</p>

                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {current.tags.map((tag) => (
                    <li key={tag} className="rounded-xs border border-line bg-surface-elevated px-2 py-0.5 text-[12px] text-muted">
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
                <div className="flex flex-wrap items-center gap-2">
                  {current.download && (
                    <a
                      href={current.download}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 items-center gap-1.5 rounded-md bg-primary px-4 text-[13px] font-medium text-on-primary transition-colors hover:bg-primary-pressed"
                    >
                      <Download className="size-3.5" />
                      Unduh
                    </a>
                  )}
                  {current.site && (
                    <a
                      href={current.site}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 items-center gap-1.5 rounded-md border border-line-strong bg-surface-elevated px-3.5 text-[13px] font-medium text-fg transition-colors hover:bg-surface-card"
                    >
                      <Globe className="size-3.5 text-muted" />
                      Website
                    </a>
                  )}
                  <a
                    href={current.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center gap-1.5 rounded-md px-3 text-[13px] font-medium text-muted transition-colors hover:bg-surface-elevated hover:text-fg"
                  >
                    <Code className="size-3.5" />
                    Kode
                  </a>
                </div>

                <a
                  href={`#proyek-${current.key}`}
                  className="inline-flex min-h-11 items-center gap-1 text-[13px] font-medium text-muted transition-colors hover:text-fg"
                >
                  Ke kartu proyek
                  <ArrowUpRight className="size-3.5" />
                </a>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Raycast bottom keycap hint bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line bg-surface-elevated px-4 py-2.5 text-[12px] text-muted">
        <span className="flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-accent-green" aria-hidden />
          Gratis · tanpa akun · kode terbuka
        </span>
        <span className="hidden items-center gap-1.5 sm:flex">
          <kbd className="keycap inline-grid h-5 place-items-center rounded-xs px-1.5 font-mono text-[11px] text-body">↑</kbd>
          <kbd className="keycap inline-grid h-5 place-items-center rounded-xs px-1.5 font-mono text-[11px] text-body">↓</kbd>
          <span>atau</span>
          <kbd className="keycap inline-grid h-5 place-items-center rounded-xs px-1.5 font-mono text-[11px] text-body">1–5</kbd>
          <span>untuk ganti proyek</span>
        </span>
      </div>
    </div>
  )
}
