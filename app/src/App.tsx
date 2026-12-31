import { Cta } from './sections/Cta'
import { Directory } from './sections/Directory'
import { Footer } from './sections/Footer'
import { Nav } from './sections/Nav'
import { Principles } from './sections/Principles'
import { Showcase } from './sections/Showcase'

export function App() {
  return (
    <>
      <a
        href="#proyek"
        className="sr-only z-[100] rounded-full bg-primary px-5 py-3 text-[14px] font-medium text-on-primary focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Lewati ke daftar proyek
      </a>
      <Nav />
      <main>
        <Directory />
        <Showcase />
        <Principles />
        <Cta />
      </main>
      <Footer />
    </>
  )
}
