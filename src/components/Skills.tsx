import { useLanguage } from '../hooks/useLanguage'
import { stackRows } from '../data/site'
import SectionHeading from './SectionHeading'
import Marquee from './Marquee'

export default function Skills() {
  const { t } = useLanguage()

  return (
    <section id="skills" className="relative z-10 py-16 md:py-24">
      <div className="mx-auto mb-8 max-w-7xl px-5 md:px-10">
        <SectionHeading overline={t.skills.overline} words={[{ text: t.skills.title, variant: 'solid' }]} />
      </div>
      <div className="space-y-0">
        {stackRows.map((row, i) => (
          <Marquee key={row[0]} items={row} reverse={i % 2 === 1} duration={38 + i * 6} />
        ))}
      </div>
    </section>
  )
}
