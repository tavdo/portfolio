import { useEffect } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { usePrefersReducedMotion } from './usePrefersReducedMotion'

let lenis: Lenis | null = null

export function getLenis() {
  return lenis
}

export function useLenis() {
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    if (reduced) return

    gsap.registerPlugin(ScrollTrigger)

    const instance = new Lenis({
      autoRaf: false,
      lerp: 0.1,
      smoothWheel: true,
    })
    lenis = instance

    instance.on('scroll', ScrollTrigger.update)

    const ticker = (time: number) => {
      instance.raf(time * 1000)
    }
    gsap.ticker.add(ticker)
    gsap.ticker.lagSmoothing(0)

    const onResize = () => ScrollTrigger.refresh()
    window.addEventListener('resize', onResize)

    return () => {
      window.removeEventListener('resize', onResize)
      gsap.ticker.remove(ticker)
      instance.destroy()
      if (lenis === instance) lenis = null
      ScrollTrigger.refresh()
    }
  }, [reduced])
}

export function scrollToHash(hash: string) {
  const el = document.querySelector(hash)
  if (!(el instanceof HTMLElement)) return
  const top = el.getBoundingClientRect().top + window.scrollY - 88
  if (lenis) lenis.scrollTo(top, { duration: 1.1 })
  else window.scrollTo({ top, behavior: 'smooth' })
}
