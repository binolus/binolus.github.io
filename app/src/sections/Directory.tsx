import { Search, X } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { useEffect, useMemo, useRef, useState } from 'react'

import { Button } from '../components/Button'
import { Container } from '../components/Container'
import { directory, type FilterKey } from '../content'
import { cx } from '../lib/cx'
import { formatReleaseDate, useReleases } from '../lib/useReleases'

// Direktori proyek langsung di atas lipatan dengan pencarian nyata dan filter platform bersegmen
// (Ref Open UI: 1130451690 Globetrotter Search, 1855533807 Airbnb Search Tab, 1471171147 Detail Tab Switch).
export function Directory() {
  const [query, setQuery] = useState('')
  const [activeFilter, setActiveFilter] = useState<FilterKey>('semua')
  const searchRef = useRef<HTMLInputElement>(null)
  const reduced = useReducedMotion()
  const { releases, status: releaseStatus } = useReleases()

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== '/' || event.metaKey || event.ctrlKey || event.altKey) return
      const target = event.target as HTMLElement | null
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)) {
        return
      }
      event.preventDefault()
      searchRef.current?.focus()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase()
    return directory.items.filter((item) => {
      const matchPlatform = activeFilter === 'semua' || item.platformGroup === activeFilter
      const matchQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.platform.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q)
      return matchPlatform && matchQuery
    })
  }, [query, activeFilter])

  function resetAll() {
    setQuery('')
    setActiveFilter('semua')
    searchRef.current?.focus()
  }

  return (
    <section id="proyek" className="scroll-mt-20 pb-16 pt-10 sm:pb-24 sm:pt-14">
      <Container>
        <div className="max-w-2xl">
          <h1 className="text-balance text-[36px] font-semibold leading-[1.06] tracking-[-0.03em] text-fg sm:text-[52px]">
            {directory.title}
          </h1>
          <p className="mt-4 max-w-[60ch] text-pretty text-[16px] leading-relaxed text-muted">{directory.description}</p>
        </div>

        <form
          role="search"
          aria-label="Cari dan saring proyek"
          onSubmit={(event) => event.preventDefault()}
          className="mt-8 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between"
        >
          <div className="relative w-full lg:max-w-sm">
            <label htmlFor="cari-proyek" className="sr-only">
              Cari proyek atau fungsi
            </label>
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-faint"
            />
            <input
              ref={searchRef}
              id="cari-proyek"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Cari proyek atau fungsi (tekan /)"
              autoComplete="off"
              className="h-[52px] w-full rounded-lg border border-line-strong bg-surface pl-10 pr-12 text-[14px] text-fg placeholder:text-faint transition-[border-color,background-color] duration-150 focus:border-link focus:bg-bg focus:outline-none"
            />
            {query && (
              <button
                type="button"
                aria-label="Bersihkan pencarian"
                onClick={() => {
                  setQuery('')
                  searchRef.current?.focus()
                }}
                className="absolute right-0 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-lg text-muted transition-colors duration-150 hover:text-fg"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <div
            role="group"
            aria-label="Filter platform"
            className="grid w-full grid-cols-2 gap-1 rounded-lg bg-surface-alt p-1 sm:inline-flex sm:w-auto sm:items-center"
          >
            {directory.filters.map((filter) => {
              const isActive = activeFilter === filter.key
              return (
                <button
                  key={filter.key}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveFilter(filter.key)}
                  className={cx(
                    'relative inline-flex h-11 shrink-0 items-center justify-center whitespace-nowrap rounded-md px-3.5 text-[14px] font-medium transition-colors duration-150',
                    isActive ? 'text-fg' : 'text-muted hover:text-fg',
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="platform-filter-pill"
                      className="absolute inset-0 rounded-md bg-bg shadow-xs"
                      transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 460, damping: 38 }}
                    />
                  )}
                  <span className="relative">{filter.label}</span>
                </button>
              )
            })}
          </div>
        </form>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 text-[14px] text-faint">
          <p aria-live="polite" className="tabular-nums">
            {filteredItems.length === 0 ? 'Tidak ada proyek yang cocok' : `Menampilkan ${filteredItems.length} proyek`}
          </p>
          {releaseStatus === 'loading' && <p>Memuat info rilis terbaru...</p>}
        </div>

        <h2 className="sr-only">Daftar proyek</h2>

        {filteredItems.length === 0 ? (
          <div className="mt-4 flex flex-col items-start gap-4 rounded-lg border border-line bg-surface p-6">
            <p className="text-[16px] text-fg">
              Tidak ditemukan proyek untuk "{query.trim()}" pada filter ini.
            </p>
            <Button variant="outline" onClick={resetAll}>
              Tampilkan semua proyek
            </Button>
          </div>
        ) : (
          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((project, index) => {
              const release = releases[project.key]
              const count = filteredItems.length
              const isLast = index === count - 1
              const spanFullLg = isLast && count > 1 && count % 3 === 1
              const spanTwoLg = isLast && count > 2 && count % 3 === 2
              const spanFullMd = isLast && count > 1 && count % 2 === 1
              return (
                <article
                  key={project.key}
                  id={`proyek-${project.key}`}
                  className={cx(
                    'flex h-full scroll-mt-24 flex-col rounded-lg border border-line bg-surface p-6 transition-[background-color,border-color] duration-150 hover:border-line-strong hover:bg-surface-hover',
                    spanFullMd && 'md:col-span-2',
                    spanFullLg ? 'lg:col-span-3 lg:flex-row lg:items-center lg:justify-between lg:gap-8' : spanTwoLg ? 'lg:col-span-2' : 'lg:col-span-1',
                  )}
                >
                  <div className={cx('flex min-w-0 flex-1 flex-col', spanFullLg && 'lg:max-w-2xl')}>
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-[16px] font-semibold leading-snug text-fg">{project.name}</h3>
                      {release && (
                        <span
                          className="shrink-0 text-[14px] font-medium tabular-nums text-faint"
                          title={`Dirilis ${formatReleaseDate(release.publishedAt)}`}
                        >
                          {release.tag}
                        </span>
                      )}
                    </div>

                    <p className="mt-1 text-[14px] text-faint">{project.platform}</p>
                    <p className="mt-3 text-[16px] leading-relaxed text-muted">{project.description}</p>
                  </div>

                  <div
                    className={cx(
                      'flex flex-wrap items-center gap-4',
                      spanFullLg ? 'mt-5 shrink-0 lg:mt-0' : 'mt-auto pt-5',
                    )}
                  >
                    <Button
                      href={project.download}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Unduh ${project.name}`}
                    >
                      Unduh
                    </Button>
                    <a
                      href={project.site}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Situs ${project.name}`}
                      className="inline-flex min-h-11 items-center text-[14px] font-medium text-muted transition-colors duration-150 hover:text-link"
                    >
                      Website
                    </a>
                    <a
                      href={project.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Kode sumber ${project.name} di GitHub`}
                      className="inline-flex min-h-11 items-center text-[14px] font-medium text-muted transition-colors duration-150 hover:text-link"
                    >
                      Kode
                    </a>
                  </div>
                </article>
              )
            })}
          </div>
        )}
      </Container>
    </section>
  )
}
