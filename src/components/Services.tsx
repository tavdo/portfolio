import { useLanguage } from '../hooks/useLanguage'
import SectionWrapper from './SectionWrapper'
import SectionHeading from './SectionHeading'
import GlassCard from './GlassCard'
import { SectionGlyph } from './icons'

export default function Services() {
  const { t } = useLanguage()

  return (
    <SectionWrapper id="services">
      <SectionHeading
        overline={t.services.overline}
        words={[{ text: t.services.title, variant: 'solid' }]}
      />
      <p data-reveal className="mb-10 max-w-2xl text-white/45">
        {t.services.subtitle}
      </p>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {t.services.items.map((service) => (
          <GlassCard key={service.title} className="p-6">
            <div data-reveal>
              <SectionGlyph name={service.icon} />
              <h3 className="font-display text-lg uppercase text-white">{service.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/50">{service.desc}</p>
              <p className="mt-6 text-[11px] uppercase tracking-[0.16em] text-white/35">{service.price}</p>
            </div>
          </GlassCard>
        ))}
      </div>
    </SectionWrapper>
  )
}
