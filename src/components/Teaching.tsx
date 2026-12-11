import { useLanguage } from '../hooks/useLanguage'
import SectionWrapper from './SectionWrapper'
import SectionHeading from './SectionHeading'
import GlassCard from './GlassCard'
import { SectionGlyph } from './icons'

export default function Teaching() {
  const { t } = useLanguage()

  return (
    <SectionWrapper id="teaching">
      <SectionHeading
        overline={t.teaching.overline}
        words={[{ text: t.teaching.title, variant: 'solid' }]}
      />
      <p data-reveal className="mb-10 max-w-2xl text-white/45">
        {t.teaching.subtitle}
      </p>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {t.teaching.cards.map((card) => (
          <GlassCard key={card.title} className="group p-8">
            <div data-reveal>
              <SectionGlyph name={card.icon} />
              <h3 className="font-display text-xl uppercase text-white">{card.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/50">{card.desc}</p>
              <p className="mt-6 text-[11px] uppercase tracking-[0.16em] text-white/35">{card.meta}</p>
            </div>
          </GlassCard>
        ))}
      </div>
    </SectionWrapper>
  )
}
