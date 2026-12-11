import { useLanguage } from '../hooks/useLanguage'
import { education } from '../data/site'
import SectionWrapper from './SectionWrapper'
import SectionHeading from './SectionHeading'

export default function Education() {
  const { t, lang } = useLanguage()

  return (
    <SectionWrapper id="education" className="max-w-7xl">
      <SectionHeading
        layout="split"
        overline={t.education.overline}
        words={[
          { text: t.education.academic, variant: 'solid' },
          { text: t.education.background, variant: 'outline' },
        ]}
      />

      <div className="border-t border-white/15">
        {education.map((item) => (
          <article
            data-reveal
            key={item.school.en}
            className="grid grid-cols-1 gap-3 border-t border-white/10 py-8 md:grid-cols-[9rem_1.2fr_1fr_auto] md:items-center md:gap-8"
          >
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-white/40">{item.years}</p>
            <div>
              <h3 className="font-display text-2xl uppercase tracking-wide text-white md:text-3xl">
                {item.title[lang]}
              </h3>
            </div>
            <p className="text-sm text-white/50 md:text-base">{item.school[lang]}</p>
            <div className="flex flex-wrap gap-2">
              {item.tags[lang].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-white/[0.04] px-3 py-1 text-[10px] uppercase tracking-[0.16em] text-white/40"
                >
                  {tag}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </SectionWrapper>
  )
}
