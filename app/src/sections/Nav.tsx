import { Menu, X } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'

import { Button } from '../components/Button'
import { Container } from '../components/Container'
import { Logo } from '../components/Logo'
import { nav } from '../content'
import { cx } from '../lib/cx'

// Raycast primary-nav paired with Open UI mobile menu sheet behavior
// (Ref: 1317709420 Amie Menu Sheet — dimmed backdrop, spring settle, focus restoration).
export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [activeHash, setActiveHash] = useState<string>('')
  const toggleRef = useRef<HTMLButtonElement>(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8)
      const ids = nav.links.map((l) => l.href.slice(1))
      let current = ''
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

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  function closeMenu(restoreFocus = false) {
    setOpen(false)
    if (restoreFocus) {
      requestAnimationFrame(() => toggleRef.current?.focus())
    }
  }

  return (
    <header
      className={cx(
        'sticky top-0 z-50 border-b transition-colors duration-200',
        scrolled || open ? 'border-line bg-bg/90 backdrop-blur-md' : 'border-transparent bg-bg/70 backdrop-blur-sm',
      )}
    >
      <Container>
        <nav aria-label="Navigasi utama" className="flex h-16 items-center justify-between gap-4">
          <Logo />

          <ul className="hidden items-center gap-1 md:flex">
            {nav.links.map((link) => {
              const isCurrent = activeHash === link.href
              return (
                <li key={link.label}>
                  <a
                    href={link.href}
                    aria-current={isCurrent ? 'location' : undefined}
                    className={cx(
                      'relative inline-flex h-11 items-center rounded-md px-3.5 text-[14px] font-medium transition-colors',
                      isCurrent ? 'text-fg' : 'text-muted hover:text-fg',
                    )}
                  >
                    {isCurrent && (
                      <motion.span
                        layoutId="nav-active-pill"
                        className="absolute inset-x-1 inset-y-1.5 -z-10 rounded-sm border border-line bg-surface-elevated"
                        transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 460, damping: 38 }}
                      />
                    )}
                    {link.label}
                  </a>
                </li>
              )
            })}
          </ul>

          <div className="hidden items-center gap-2 md:flex">
            <Button variant="ghost" href={nav.signIn.href} target="_blank" rel="noopener noreferrer" className="px-3.5">
              {nav.signIn.label}
            </Button>
            <Button href={nav.cta.href} className="px-4">
              {nav.cta.label}
            </Button>
          </div>

          <button
            ref={toggleRef}
            type="button"
            aria-label={open ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={open}
            aria-controls="menu-mobile"
            onClick={() => setOpen((v) => !v)}
            className="grid size-11 place-items-center rounded-md border border-line bg-surface text-fg transition-colors hover:bg-surface-elevated md:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </nav>
      </Container>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="backdrop"
              aria-hidden
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={reduced ? { duration: 0 } : { duration: 0.2 }}
              onClick={() => closeMenu(true)}
              className="fixed inset-0 top-16 z-40 bg-black/70 backdrop-blur-xs md:hidden"
            />
            <motion.div
              key="sheet"
              id="menu-mobile"
              role="dialog"
              aria-label="Menu navigasi"
              initial={reduced ? { opacity: 1 } : { opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 36 }}
              className="fixed inset-x-4 top-[76px] z-50 rounded-lg border border-line bg-surface p-3 md:hidden"
            >
              <ul className="flex flex-col gap-0.5">
                {nav.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={() => closeMenu(false)}
                      className={cx(
                        'flex h-12 items-center rounded-sm px-3 text-[15px] font-medium transition-colors',
                        activeHash === link.href ? 'bg-surface-card text-fg' : 'text-body hover:bg-surface-elevated hover:text-fg',
                      )}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-3 grid grid-cols-2 gap-2 border-t border-line pt-3">
                <Button variant="secondary" href={nav.signIn.href} target="_blank" rel="noopener noreferrer" onClick={() => closeMenu(false)}>
                  {nav.signIn.label}
                </Button>
                <Button href={nav.cta.href} onClick={() => closeMenu(false)}>
                  {nav.cta.label}
                </Button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  )
}
