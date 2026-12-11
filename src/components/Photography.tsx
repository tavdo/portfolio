import { useLanguage } from '../hooks/useLanguage'
import { photography, socials } from '../data/site'
import HorizontalShelf from './HorizontalShelf'
import SectionHeading from './SectionHeading'
import GlassCard from './GlassCard'

export default function Photography() {
  const { t, lang } = useLanguage()

  return (
    <HorizontalShelf
      progressLabel={t.photography.explore}
      sidebar={
        <div>
          <SectionHeading
            overline={t.photography.overline}
            words={[
              { text: t.photography.eyesOn, variant: 'solid' },
              { text: t.photography.batumi, variant: 'outline' },
            ]}
          />
          <a
            href={socials.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost-pill inline-flex"
          >
            {t.photography.instagram}
          </a>
        </div>
      }
    >
      {photography.map((shot, i) => (
        <GlassCard
          key={`${shot.src}-${i}`}
          className={`w-[86vw] shrink-0 snap-center overflow-hidden p-3 md:snap-none ${
            shot.portrait ? 'md:w-[18rem]' : 'md:w-[40rem]'
          }`}
        >
          <div className="overflow-hidden rounded-xl">
            <img
              src={`${shot.src}?v=2`}
              alt={shot.caption[lang]}
              loading="lazy"
              className={`w-full object-cover ${shot.portrait ? 'aspect-[2/3]' : 'aspect-[3/2]'}`}
            />
          </div>
          <p className="px-2 py-3 text-[11px] uppercase tracking-[0.18em] text-white/40">
            {shot.caption[lang]}
          </p>
        </GlassCard>
      ))}
    </HorizontalShelf>
  )
}
