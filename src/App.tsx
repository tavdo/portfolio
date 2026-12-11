import { useEffect, useState } from 'react'
import { LanguageProvider } from './context/LanguageContext'
import { useLanguage } from './hooks/useLanguage'
import { usePrefersReducedMotion } from './hooks/usePrefersReducedMotion'
import { useLenis } from './hooks/useLenis'
import { refreshScrollTriggers } from './hooks/useGsapReveal'
import Intro from './components/Intro'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Education from './components/Education'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Photography from './components/Photography'
import Teaching from './components/Teaching'
import Services from './components/Services'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Starfield from './components/Starfield'

function AppContent() {
  const { lang } = useLanguage()
  const reduced = usePrefersReducedMotion()
  const [introDone, setIntroDone] = useState(false)
  const ready = reduced || introDone
  useLenis()

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.classList.toggle('lang-ka', lang === 'ka')
  }, [lang])

  useEffect(() => {
    if (!ready) return
    const id = window.setTimeout(() => refreshScrollTriggers(), 80)
    return () => window.clearTimeout(id)
  }, [ready, lang])

  return (
    <div className="relative min-h-screen bg-[#050505]">
      <Starfield opacity={0.55} className="fixed inset-0 z-0" />
      {!reduced && !introDone && <Intro onComplete={() => setIntroDone(true)} />}
      <Navbar revealed={ready} />
      <Hero beat={ready ? 'done' : 'tumble'} />
      <main key={lang} className="relative z-10">
        <About />
        <Skills />
        <Education />
        <Experience />
        <Projects />
        <Photography />
        <Teaching />
        <Services />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  )
}
