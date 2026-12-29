import { Cta } from './sections/Cta'
import { Faq } from './sections/Faq'
import { Features } from './sections/Features'
import { Footer } from './sections/Footer'
import { Hero } from './sections/Hero'
import { Metrics } from './sections/Metrics'
import { Nav } from './sections/Nav'
import { Showcase } from './sections/Showcase'
import { Steps } from './sections/Steps'

export function App() {
  return (
    <>
      <a
        href="#konten"
        className="sr-only z-[100] rounded-md bg-primary px-4 py-3 text-[14px] font-medium text-on-primary focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Lewati ke konten
      </a>
      <Nav />
      <main id="konten">
        <Hero />
        <Features />
        <Showcase />
        <Steps />
        <Metrics />
        <Faq />
        <Cta />
      </main>
      <Footer />
    </>
  )
}
