import './App.css'
import { useEffect } from 'react'
import { useTheme } from './themeCore'
import { useI18n } from './i18nCore'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Showreel from './components/Showreel'
import Gallery from './components/Gallery'
import Credits from './components/Credits'
import Media from './components/Media'
import BackToTop from './components/BackToTop'
import Contact from './components/Contact'
import Spotlight from './components/Spotlight'

function App() {
  const { theme } = useTheme()
  const { t } = useI18n()
  useEffect(() => {
    const targets = Array.from(document.querySelectorAll('.section, .reveal-left, .reveal-right'))
    const obs = new IntersectionObserver(
      entries => {
        for (const e of entries) {
          if (e.isIntersecting) e.target.classList.add('visible')
        }
      },
      { threshold: 0.15 }
    )
    targets.forEach(t => obs.observe(t))
    return () => obs.disconnect()
  }, [])
  return (
    <div className={`page theme-${theme}`}>
      <Navbar />
      <main>
        <section id="home" className="section section-full">
          <Hero />
        </section>
        <section id="about" className="section">
          <About />
        </section>
        <section id="showreel" className="section">
          <Showreel />
        </section>
        <section id="spotlight" className="section section-spaced">
          <Spotlight />
        </section>
        <section id="gallery" className="section section-spaced">
          <Gallery />
        </section>
        <section id="credits" className="section section-spaced">
          <Credits />
        </section>
        <section id="media" className="section section-spaced">
          <Media />
        </section>
        <section id="contact" className="section section-spaced">
          <Contact />
        </section>
      </main>
      <footer className="footer">
        <div className="footer-inner container">
          <div className="footer-brand">© {new Date().getFullYear()} {t('brand')}</div>
          <div className="footer-social">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="2" width="20" height="20" rx="5" stroke="currentColor"/>
                <circle cx="12" cy="12" r="4" stroke="currentColor"/>
                <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor"/>
              </svg>
            </a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer" aria-label="YouTube">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="7" width="20" height="10" rx="3" stroke="currentColor"/>
                <polygon points="10,9 16,12 10,15" fill="currentColor"/>
              </svg>
            </a>
            <a href="#contact" aria-label="Email">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor"/>
                <path d="M3 7l9 6 9-6" stroke="currentColor"/>
              </svg>
            </a>
          </div>
        </div>
      </footer>
      <BackToTop />
    </div>
  )
}

export default App
