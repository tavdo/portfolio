import { ExternalLink } from 'lucide-react'
import { GithubIcon } from './icons'
import { useLanguage } from '../hooks/useLanguage'
import { projects } from '../data/projects'
import SectionWrapper from './SectionWrapper'
import SectionHeading from './SectionHeading'

export default function Projects() {
  const { t, lang } = useLanguage()

  return (
    <SectionWrapper id="projects" className="max-w-7xl">
      <SectionHeading
        words={[
          { text: t.projects.selected, variant: 'outline' },
          { text: t.projects.work, variant: 'italic' },
        ]}
      />

      <div className="space-y-20 md:space-y-28">
        {projects.map((project, i) => {
          const reverse = i % 2 === 1
          const title = project.title[lang]
          const words = title.split(' ')
          const last = words.pop() ?? title
          const rest = words.join(' ')
          const num = String(i + 1).padStart(2, '0')

          return (
            <article
              key={project.id}
              className={`grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-16 ${reverse ? 'lg:[&>div:first-child]:order-2' : ''}`}
            >
              <div data-reveal className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03]">
                <span className="absolute left-5 top-5 z-10 font-display text-5xl text-white/20 md:text-7xl">{num}</span>
                <img
                  src={project.image}
                  alt={title}
                  loading="lazy"
                  className="aspect-[4/3] h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div data-reveal>
                <h3 className="font-display text-3xl uppercase leading-tight text-white md:text-5xl">
                  {rest ? `${rest} ` : ''}
                  <span className="font-serif text-[0.88em] font-normal normal-case italic">{last}</span>
                </h3>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-white/50">{project.description[lang]}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span key={tech} className="rounded-full border border-white/10 px-3 py-1 text-[10px] uppercase tracking-[0.14em] text-white/45">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ghost-pill inline-flex items-center gap-2"
                  >
                    <ExternalLink size={13} />
                    {t.projects.liveDemo}
                  </a>
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-ghost-pill inline-flex items-center gap-2"
                    >
                      <GithubIcon size={13} />
                      {t.projects.github}
                    </a>
                  )}
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </SectionWrapper>
  )
}
