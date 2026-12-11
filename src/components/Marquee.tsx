import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

interface MarqueeProps {
  items: readonly string[]
  reverse?: boolean
  duration?: number
}

export default function Marquee({ items, reverse = false, duration = 42 }: MarqueeProps) {
  const reduced = usePrefersReducedMotion()
  const row = [...items, ...items]

  return (
    <div className="group marquee-mask overflow-hidden border-y border-white/[0.06] py-5">
      <div
        className={`flex w-max items-center gap-8 pr-8 ${reduced ? '' : 'animate-marquee group-hover:[animation-play-state:paused]'}`}
        style={{
          animationDuration: `${duration}s`,
          animationDirection: reverse ? 'reverse' : 'normal',
        }}
      >
        {row.map((item, i) => (
          <span key={`${item}-${i}`} className="flex items-center gap-8">
            <span className="whitespace-nowrap font-display text-2xl font-black uppercase tracking-[0.08em] text-white/80 md:text-4xl">
              {item}
            </span>
            <span className="text-white/25" aria-hidden="true">
              •
            </span>
          </span>
        ))}
      </div>
    </div>
  )
}
