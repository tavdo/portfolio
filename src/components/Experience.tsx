import { GithubIcon, LinkedinIcon } from './icons'
import { useLanguage } from '../hooks/useLanguage'
import { experience } from '../data/site'
import SectionWrapper from './SectionWrapper'
import SectionHeading from './SectionHeading'
import GlassCard from './GlassCard'

export default function Experience() {
  const { t, lang } = useLanguage()

  return (
    <SectionWrapper id="experience" className="max-w-7xl">
      <SectionHeading
        overline={t.experience.overline}
        words={[
          { text: t.experience.industry, variant: 'solid' },
          { text: t.experience.experience, variant: 'italic' },
        ]}
      />

      <div className="space-y-6">
        {experience.map((job) => (
          <GlassCard key={job.company.en} className="p-6 md:p-8">
            <div data-reveal className="grid grid-cols-1 gap-8 lg:grid-cols-[0.9fr_1.1fr]">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-white/40">{job.years}</p>
                <h3 className="mt-3 font-display text-2xl uppercase text-white">{job.role[lang]}</h3>
                <p className="mt-1 text-white/50">{job.company[lang]}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {job.tech.map((tech) => (
                    <span key={tech} className="rounded-full border border-white/10 px-3 py-1 text-[10px] uppercase tracking-[0.14em] text-white/50">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    href={job.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ghost-pill inline-flex items-center gap-2"
                  >
                    <GithubIcon size={13} /> GitHub
                  </a>
                  <a
                    href={job.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ghost-pill inline-flex items-center gap-2"
                  >
                    <LinkedinIcon size={13} /> LinkedIn
                  </a>
                </div>
              </div>
              <ul className="space-y-3 text-sm leading-relaxed text-white/55 md:text-base">
                {job.bullets[lang].map((bullet) => (
                  <li key={bullet} className="flex gap-3">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-white/50" />
                    {bullet}
                  </li>
                ))}
              </ul>
            </div>
          </GlassCard>
        ))}
      </div>
    </SectionWrapper>
  )
}
