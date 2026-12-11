import { Fragment } from 'react'
import { useLanguage } from '../hooks/useLanguage'
import { aboutHighlights } from '../data/site'
import SectionWrapper from './SectionWrapper'
import SectionHeading from './SectionHeading'

function highlight(text: string, phrases: string[]) {
  if (!phrases.length) return text
  const escaped = phrases.map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
  const re = new RegExp(`(${escaped.join('|')})`, 'gi')
  const parts = text.split(re)
  return parts.map((part, i) => {
    const hit = phrases.some((p) => p.toLowerCase() === part.toLowerCase())
    return hit ? (
      <strong key={`${part}-${i}`} className="font-semibold text-white">
        {part}
      </strong>
    ) : (
      <Fragment key={`${part}-${i}`}>{part}</Fragment>
    )
  })
}

export default function About() {
  const { t, lang } = useLanguage()

  return (
    <SectionWrapper id="about">
      <SectionHeading overline={t.about.overline} words={[{ text: t.about.intro, variant: 'chrome' }]} />

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div data-reveal>
          <p className="text-[11px] uppercase tracking-[0.22em] text-white/35">{t.about.available}</p>
          <p className="mt-4 font-display text-4xl uppercase leading-none text-white md:text-6xl">
            {t.hero.slogan}
          </p>
        </div>
        <div>
          <p data-reveal className="text-lg leading-relaxed text-white/55 md:text-xl">
            {highlight(t.about.text, [...aboutHighlights[lang]])}
          </p>
          <div data-reveal className="mt-8 flex flex-wrap gap-8 text-[11px] uppercase tracking-[0.18em] text-white/40">
            {[t.hero.stat1, t.hero.stat2, t.hero.stat3].map((stat) => (
              <span key={stat}>{stat}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-16 divide-y divide-white/10 border-t border-white/10">
        {t.about.timeline.map((item) => (
          <div data-reveal key={`${item.year}-${item.title}`} className="grid grid-cols-[7rem_1fr] gap-6 py-5 md:grid-cols-[9rem_1fr_1fr]">
            <span className="font-mono text-sm text-white/40">{item.year}</span>
            <h3 className="font-display text-lg uppercase tracking-wide text-white">{item.title}</h3>
            <p className="text-sm text-white/45 md:text-right">{item.desc}</p>
          </div>
        ))}
      </div>
    </SectionWrapper>
  )
}
