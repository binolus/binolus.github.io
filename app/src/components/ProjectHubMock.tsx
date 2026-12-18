import { motion } from 'motion/react'

import { projects } from '../content'
import { fallbackProjectIcon, projectIcons } from '../lib/projectIcons'
import { cx } from '../lib/cx'

const notes = ['Offline-first', 'Tanpa akun', 'Tanpa iklan', 'Open source']
const featured = projects.items.slice(0, 6)

export function ProjectHubMock() {
  return (
    <div className="depth relative flex aspect-[4/5] w-full flex-col overflow-hidden rounded-window bg-surface text-left shadow-glow sm:aspect-[16/9]">
      {/* Browser bar */}
      <div className="flex h-12 shrink-0 items-center gap-3 border-b border-line px-4">
        <div className="flex gap-1.5">
          <span className="round size-2.5 bg-white/[0.14]" />
          <span className="round size-2.5 bg-white/[0.14]" />
          <span className="round size-2.5 bg-white/[0.14]" />
        </div>
        <div className="depth relative mx-auto flex h-7 w-full max-w-[320px] items-center justify-center gap-2 rounded-[10px] bg-bg/60 px-3 text-[11px] text-muted">
          <span className="round size-1.5 bg-accent-2" />
          binolus.loc.cc
        </div>
        <span className="hidden text-[11px] text-faint sm:inline">{projects.items.length} proyek</span>
      </div>

      <div className="flex min-h-0 flex-1 flex-col p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-[11px] text-faint">Proyek open source</p>
            <p className="text-[15px] font-semibold tracking-tight">Dipilih, dipakai, lalu dibuka</p>
          </div>
          <div className="hidden items-center gap-1.5 sm:flex">
            {notes.map((note) => (
              <span key={note} className="rounded-[8px] bg-white/[0.05] px-2 py-1 text-[10px] text-muted">
                {note}
              </span>
            ))}
          </div>
        </div>

        <ul className="mt-4 grid min-h-0 flex-1 grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3">
          {featured.map((project, i) => {
            const Icon = projectIcons[project.key] ?? fallbackProjectIcon
            return (
              <motion.li
                key={project.key}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + i * 0.08, duration: 0.5 }}
                className={cx(
                  'depth relative flex min-h-0 flex-col justify-between rounded-[16px] bg-white/[0.025] p-3 sm:p-3.5',
                  i === 0 && '[--depth-edge:rgb(255_236_224/0.22)]',
                )}
              >
                <span
                  className="grid size-8 place-items-center rounded-[10px]"
                  style={{
                    color: `hsl(${project.hue} 85% 74%)`,
                    background: `linear-gradient(180deg, hsl(${project.hue} 70% 55% / 0.24), hsl(${project.hue} 70% 40% / 0.08))`,
                  }}
                >
                  <Icon className="size-4" />
                </span>
                <div className="mt-2">
                  <p className="truncate text-[12px] font-semibold sm:text-[13px]">{project.name}</p>
                  <p className="mt-0.5 truncate text-[10px] text-faint sm:text-[11px]">
                    {project.category} · {project.platform.split(' · ')[0]}
                  </p>
                </div>
              </motion.li>
            )
          })}
        </ul>

        <div className="mt-3 flex items-center justify-between text-[11px] text-faint">
          <span>Gratis · tanpa langganan</span>
          <span className="hidden sm:inline">github.com/binolus</span>
        </div>
      </div>
    </div>
  )
}
