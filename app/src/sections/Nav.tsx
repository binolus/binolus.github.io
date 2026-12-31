import { Menu, X } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'

import { Button } from '../components/Button'
import { Container } from '../components/Container'
import { Logo } from '../components/Logo'
import { nav } from '../content'
import { cx } from '../lib/cx'
import { useDialogLightDismiss } from '../lib/useDialogLightDismiss'

// Navigasi atas satu baris dengan menu ponsel berbasis native <dialog closedby="any">
// (Ref Open UI: 1487118317 Circle Menu Dropdown Morph).
export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [activeHash, setActiveHash] = useState('#proyek')
  const [menuOpen, setMenuOpen] = useState(false)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const reduced = useReducedMotion()

  useDialogLightDismiss(dialogRef)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8)
      const ids = nav.links.map((l) => l.href.slice(1))
      let current = `#${ids[0]}`
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= 140) {
          current = `#${id}`
        }
      }
      setActiveHash(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  function openMenu() {
    const dialog = dialogRef.current
    if (!dialog || dialog.open) return
    dialog.showModal()
    setMenuOpen(true)
  }

  function closeMenu() {
    dialogRef.current?.close()
  }

  return (
    <header
      className={cx(
        'sticky top-0 z-40 border-b transition-[background-color,border-color] duration-200',
        scrolled ? 'border-line bg-bg/95 backdrop-blur-sm' : 'border-transparent bg-bg',
      )}
    >
      <Container>
        <nav aria-label="Navigasi utama" className="flex h-16 items-center justify-between gap-4">
          <Logo />

          <ul className="hidden items-center gap-6 md:flex">
            {nav.links.map((link) => {
              const isCurrent = activeHash === link.href
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    aria-current={isCurrent ? 'location' : undefined}
                    className={cx(
                      'inline-flex min-h-11 items-center text-[14px] font-medium transition-colors duration-150',
                      isCurrent ? 'text-fg' : 'text-muted hover:text-fg',
                    )}
                  >
                    {link.label}
                  </a>
                </li>
              )
            })}
          </ul>

          <div className="hidden md:flex">
            <Button variant="outline" href={nav.github.href} target="_blank" rel="noopener noreferrer">
              {nav.github.label}
            </Button>
          </div>

          <button
            type="button"
            aria-label="Buka menu navigasi"
            aria-haspopup="dialog"
            aria-controls="menu-mobile"
            onClick={openMenu}
            className="grid size-11 place-items-center rounded-full border border-line-strong bg-bg text-fg transition-colors duration-150 hover:bg-surface md:hidden"
          >
            <Menu className="size-5" aria-hidden="true" />
          </button>
        </nav>
      </Container>

      <dialog
        ref={dialogRef}
        id="menu-mobile"
        aria-labelledby="menu-mobile-title"
        onClose={() => setMenuOpen(false)}
        {...({ closedby: 'any' } as Record<string, string>)}
        className="m-auto w-[calc(100%-2rem)] max-w-sm rounded-lg border border-line bg-bg p-5 text-fg shadow-xl open:block"
      >
        <div className="flex items-center justify-between gap-4 border-b border-line pb-3">
          <h2 id="menu-mobile-title" className="text-[16px] font-semibold text-fg">
            Menu navigasi
          </h2>
          <button
            type="button"
            autoFocus
            aria-label="Tutup menu navigasi"
            onClick={closeMenu}
            className="grid size-11 place-items-center rounded-full border border-line-strong text-fg transition-colors duration-150 hover:bg-surface"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>

        <ul className="mt-3 flex flex-col gap-1">
          {nav.links.map((link, index) => (
            <motion.li
              key={link.href}
              initial={reduced || !menuOpen ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={reduced ? { duration: 0 } : { duration: 0.2, delay: index * 0.04, ease: [0.22, 1, 0.36, 1] }}
            >
              <a
                href={link.href}
                onClick={closeMenu}
                className={cx(
                  'flex min-h-11 items-center rounded-md px-3 text-[16px] font-medium transition-colors duration-150',
                  activeHash === link.href ? 'bg-surface-alt text-fg' : 'text-muted hover:bg-surface hover:text-fg',
                )}
              >
                {link.label}
              </a>
            </motion.li>
          ))}
        </ul>

        <div className="mt-4 border-t border-line pt-4">
          <Button
            variant="primary"
            href={nav.github.href}
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMenu}
            className="w-full"
          >
            Buka {nav.github.label}
          </Button>
        </div>
      </dialog>
    </header>
  )
}
