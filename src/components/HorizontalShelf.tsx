import { useEffect, useRef, type ReactNode } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useMediaQuery } from '../hooks/useMediaQuery'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

interface HorizontalShelfProps {
  sidebar: ReactNode
  children: ReactNode
  progressLabel: string
}

export default function HorizontalShelf({ sidebar, children, progressLabel }: HorizontalShelfProps) {
  const reduced = usePrefersReducedMotion()
  const isMobile = useMediaQuery('(max-width: 767px)')
  const pin = !reduced && !isMobile
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const barRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    const track = trackRef.current
    const bar = barRef.current
    if (!section || !track || !bar) return

    if (!pin) {
      bar.style.transform = 'scaleX(0)'
      return
    }

    gsap.registerPlugin(ScrollTrigger)
    const ctx = gsap.context(() => {
      const tween = gsap.to(track, {
        x: () => -(track.scrollWidth - track.parentElement!.clientWidth),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${Math.max(track.scrollWidth - section.clientWidth, section.clientHeight)}`,
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            bar.style.transform = `scaleX(${self.progress})`
          },
        },
      })
      return () => tween.kill()
    }, section)

    const id = window.requestAnimationFrame(() => ScrollTrigger.refresh())
    return () => {
      window.cancelAnimationFrame(id)
      ctx.revert()
    }
  }, [pin])

  return (
    <section
      id="photography"
      ref={sectionRef}
      className="relative z-10 min-h-screen overflow-hidden py-24 md:py-0"
    >
      <div className="mx-auto flex min-h-screen max-w-[1400px] flex-col gap-10 px-5 md:flex-row md:items-center md:gap-12 md:px-10">
        <div className="shrink-0 md:w-[34%]">{sidebar}</div>
        <div className="min-w-0 flex-1 overflow-hidden">
          <div
            ref={trackRef}
            className={
              pin
                ? 'flex w-max gap-6 will-change-transform'
                : 'flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'
            }
          >
            {children}
          </div>
        </div>
      </div>
      <div className="absolute bottom-8 left-5 right-5 md:left-10 md:right-10">
        <p className="mb-3 text-[10px] uppercase tracking-[0.28em] text-white/35">{progressLabel}</p>
        <div className="h-px overflow-hidden bg-white/10">
          <div
            ref={barRef}
            className="h-full origin-left scale-x-0 bg-white"
            style={{ transform: 'scaleX(0)' }}
          />
        </div>
      </div>
    </section>
  )
}
