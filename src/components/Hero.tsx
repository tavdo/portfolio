import { useLanguage } from '../hooks/useLanguage'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import ParticlePortrait from './ParticlePortrait'
import type { IntroBeat } from '../hooks/useIntroTimeline'

interface HeroProps {
  beat: IntroBeat
}

export default function Hero({ beat }: HeroProps) {
  const { t } = useLanguage()
  const reduced = usePrefersReducedMotion()
  const showHud = reduced || beat === 'zoom' || beat === 'portrait' || beat === 'done'

  return (
    <section
      id="home"
      className="relative isolate flex min-h-screen flex-col overflow-hidden bg-transparent"
    >
      <div className="pointer-events-none absolute inset-0 z-[1]">
        <ParticlePortrait play assembled={reduced} className="z-[1]" />
      </div>

      <div className="pointer-events-none absolute inset-0 z-[2] bg-[radial-gradient(ellipse_at_center,transparent_42%,rgba(0,0,0,0.62)_100%)]" />

      <div
        className={`relative z-10 mt-auto px-6 pb-16 pt-40 md:px-12 md:pb-20 md:pt-6 bg-gradient-to-t from-[#050505] from-20% via-[#050505]/70 to-transparent md:from-[#050505]/80 md:via-[#050505]/25 md:to-transparent transition-all duration-700 ${
          showHud ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
        }`}
      >
        <div className="mx-auto w-full max-w-6xl">
          <h1 className="chrome-type select-none text-center text-[14vw] font-black leading-[0.85] tracking-[-0.07em] md:text-[7.5rem] lg:text-[9.5rem]">
            PORTFOLIO
          </h1>

          <div className="mt-8 flex flex-col items-start justify-between gap-5 md:flex-row md:items-center">
            <p className="text-xl md:text-2xl">
              <span className="font-semibold text-white">Full-Stack</span>{' '}
              <span className="font-light text-white/40">Developer</span>
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/70 px-5 py-2 text-xs uppercase tracking-[0.2em] text-white transition-colors hover:border-white/40"
            >
              {t.hero.ctaContact} <span aria-hidden="true">▸</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
