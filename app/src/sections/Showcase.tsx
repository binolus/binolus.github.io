import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState, type KeyboardEvent } from 'react'

import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { showcase } from '../content'
import { cx } from '../lib/cx'
import { useDialogLightDismiss } from '../lib/useDialogLightDismiss'

// Etalase tangkapan layar bertinggi tetap dengan lightbox native <dialog closedby="any">
// (Ref Open UI: 1934107458 Zomato Image Preview Slider).
export function Showcase() {
  const [activeKey, setActiveKey] = useState(showcase.tabs[0].key)
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const reduced = useReducedMotion()

  useDialogLightDismiss(dialogRef)

  const current = showcase.tabs.find((tab) => tab.key === activeKey) ?? showcase.tabs[0]
  const totalImages = current.images.length
  const lightboxImage = lightboxIndex !== null ? current.images[lightboxIndex] : null

  useEffect(() => {
    if (lightboxIndex === null) return
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (totalImages <= 1) return
      if (event.key === 'ArrowRight') {
        event.preventDefault()
        setLightboxIndex((prev) => (prev === null ? 0 : (prev + 1) % totalImages))
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault()
        setLightboxIndex((prev) => (prev === null ? 0 : (prev - 1 + totalImages) % totalImages))
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [lightboxIndex, totalImages])

  function selectTab(key: string) {
    setActiveKey(key)
    document.getElementById(`tab-${key}`)?.focus()
  }

  function onTabKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const keys = ['ArrowDown', 'ArrowRight', 'ArrowUp', 'ArrowLeft', 'Home', 'End']
    if (!keys.includes(event.key)) return
    event.preventDefault()
    const index = showcase.tabs.findIndex((tab) => tab.key === activeKey)
    const last = showcase.tabs.length - 1
    const next =
      event.key === 'ArrowDown' || event.key === 'ArrowRight'
        ? (index + 1) % showcase.tabs.length
        : event.key === 'ArrowUp' || event.key === 'ArrowLeft'
          ? (index - 1 + showcase.tabs.length) % showcase.tabs.length
          : event.key === 'Home'
            ? 0
            : last
    selectTab(showcase.tabs[next].key)
  }

  function openLightbox(index: number) {
    setLightboxIndex(index)
    dialogRef.current?.showModal()
  }

  function closeLightbox() {
    dialogRef.current?.close()
  }

  function stepLightbox(delta: number) {
    setLightboxIndex((prev) => {
      if (prev === null) return 0
      return (prev + delta + totalImages) % totalImages
    })
  }

  return (
    <section id="tampilan" className="scroll-mt-20 border-t border-line py-16 sm:py-24">
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal className="max-w-xl">
            <h2 className="text-balance text-[28px] font-semibold leading-[1.15] tracking-[-0.025em] text-fg sm:text-[38px]">
              {showcase.title}
            </h2>
            <p className="mt-3 text-pretty text-[16px] leading-relaxed text-muted">{showcase.description}</p>
          </Reveal>

          <Reveal delay={0.04}>
            <div
              role="tablist"
              aria-label="Pilih tampilan aplikasi"
              onKeyDown={onTabKeyDown}
              className="grid w-full grid-cols-2 gap-1 rounded-lg bg-surface-alt p-1 sm:inline-flex sm:w-auto sm:items-center"
            >
              {showcase.tabs.map((tab) => {
                const isActive = tab.key === activeKey
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    id={`tab-${tab.key}`}
                    aria-selected={isActive}
                    aria-controls="panel-tampilan"
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => setActiveKey(tab.key)}
                    className={cx(
                      'relative inline-flex h-11 shrink-0 items-center justify-center whitespace-nowrap rounded-md px-3.5 text-[14px] font-medium transition-colors duration-150',
                      isActive ? 'text-fg' : 'text-muted hover:text-fg',
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="showcase-active-tab"
                        className="absolute inset-0 rounded-md bg-bg shadow-xs"
                        transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 460, damping: 38 }}
                      />
                    )}
                    <span className="relative">{tab.title}</span>
                  </button>
                )
              })}
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.06} className="mt-6">
          <div
            id="panel-tampilan"
            role="tabpanel"
            aria-labelledby={`tab-${activeKey}`}
            className="overflow-hidden rounded-lg border border-line bg-surface-alt"
          >
            <div className="flex flex-col gap-3 border-b border-line bg-surface px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
              <div className="min-w-0">
                <h3 className="text-[16px] font-semibold text-fg">{current.title}</h3>
                <p className="mt-1 text-[16px] leading-relaxed text-muted">{current.description}</p>
              </div>
              <a
                href={current.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 shrink-0 items-center text-[14px] font-medium text-link transition-opacity duration-150 hover:opacity-80"
              >
                Buka situs {current.title}
              </a>
            </div>

            <div className="relative h-[340px] sm:h-[440px] lg:h-[490px]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeKey}
                  initial={reduced ? { opacity: 1 } : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? { opacity: 1 } : { opacity: 0, y: -4 }}
                  transition={reduced ? { duration: 0 } : { duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 p-4 sm:p-6"
                >
                  {current.layout === 'phone' ? (
                    <div className="flex h-full items-center justify-center gap-3 sm:gap-5">
                      {current.images.map((image, idx) => (
                        <button
                          key={image.src}
                          type="button"
                          onClick={() => openLightbox(idx)}
                          aria-label={`Perbesar gambar: ${image.alt}`}
                          className="h-full max-h-full min-h-0 overflow-hidden rounded-lg border border-line bg-bg p-1 transition-[border-color,transform] duration-150 hover:border-line-strong active:scale-[0.99] sm:p-1.5"
                        >
                          <img
                            src={image.src}
                            alt={image.alt}
                            width={image.width}
                            height={image.height}
                            loading="lazy"
                            decoding="async"
                            className="h-full w-auto max-w-full rounded-md object-contain"
                          />
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="flex size-full items-center justify-center">
                      <button
                        type="button"
                        onClick={() => openLightbox(0)}
                        aria-label={`Perbesar gambar: ${current.images[0].alt}`}
                        className="max-h-full overflow-hidden rounded-lg border border-line bg-bg p-1 transition-[border-color,transform] duration-150 hover:border-line-strong active:scale-[0.99] sm:p-1.5"
                      >
                        <img
                          src={current.images[0].src}
                          alt={current.images[0].alt}
                          width={current.images[0].width}
                          height={current.images[0].height}
                          loading="lazy"
                          decoding="async"
                          className="max-h-[300px] w-auto max-w-full rounded-md object-contain sm:max-h-[396px] lg:max-h-[444px]"
                        />
                      </button>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </Container>

      <dialog
        ref={dialogRef}
        id="lightbox-tampilan"
        aria-labelledby="lightbox-title"
        onClose={() => setLightboxIndex(null)}
        {...({ closedby: 'any' } as Record<string, string>)}
        className="m-auto max-h-[92dvh] w-[calc(100%-2rem)] max-w-5xl rounded-lg border border-line bg-bg p-4 text-fg shadow-2xl open:flex open:flex-col sm:p-5"
      >
        <div className="flex items-center justify-between gap-4 border-b border-line pb-3">
          <div className="min-w-0">
            <h2 id="lightbox-title" className="truncate text-[16px] font-semibold text-fg">
              {lightboxImage ? lightboxImage.alt : current.title}
            </h2>
            {totalImages > 1 && lightboxIndex !== null && (
              <p className="text-[14px] tabular-nums text-faint">
                Gambar {lightboxIndex + 1} dari {totalImages}
              </p>
            )}
          </div>
          <button
            type="button"
            autoFocus
            aria-label="Tutup pratinjau gambar"
            onClick={closeLightbox}
            className="grid size-11 shrink-0 place-items-center rounded-full border border-line-strong text-fg transition-colors duration-150 hover:bg-surface"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>

        <div className="relative mt-4 flex min-h-0 flex-1 items-center justify-center overflow-auto rounded-md bg-surface-alt p-3">
          {lightboxImage && (
            <img
              src={lightboxImage.src}
              alt={lightboxImage.alt}
              width={lightboxImage.width}
              height={lightboxImage.height}
              className="max-h-[70dvh] w-auto max-w-full rounded-md object-contain"
            />
          )}
        </div>

        {totalImages > 1 && (
          <div className="mt-4 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => stepLightbox(-1)}
              className="inline-flex h-11 items-center gap-1.5 rounded-full border border-line-strong px-4 text-[14px] font-medium text-fg transition-colors duration-150 hover:bg-surface"
            >
              <ChevronLeft className="size-4" aria-hidden="true" />
              Sebelumnya
            </button>
            <button
              type="button"
              onClick={() => stepLightbox(1)}
              className="inline-flex h-11 items-center gap-1.5 rounded-full border border-line-strong px-4 text-[14px] font-medium text-fg transition-colors duration-150 hover:bg-surface"
            >
              Berikutnya
              <ChevronRight className="size-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </dialog>
    </section>
  )
}
