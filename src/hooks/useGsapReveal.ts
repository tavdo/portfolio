import { useEffect, type RefObject } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

let registered = false

function ensurePlugin() {
  if (!registered) {
    gsap.registerPlugin(ScrollTrigger)
    registered = true
  }
}

interface RevealOptions {
  y?: number
  duration?: number
  stagger?: number
  childSelector?: string
}

export function useGsapReveal(
  ref: RefObject<HTMLElement | null>,
  { y = 40, duration = 0.8, stagger = 0.07, childSelector = '[data-reveal]' }: RevealOptions = {},
) {
  useEffect(() => {
    const root = ref.current
    if (!root) return

    const targets = Array.from(root.querySelectorAll<HTMLElement>(childSelector))
    const items = targets.length ? targets : [root]

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.set(items, { opacity: 1, y: 0 })
      return
    }

    ensurePlugin()
    const ctx = gsap.context(() => {
      gsap.set(items, { opacity: 0, y })
      ScrollTrigger.batch(items, {
        start: 'top 92%',
        once: true,
        onEnter: (els) => {
          gsap.to(els, {
            opacity: 1,
            y: 0,
            duration,
            stagger,
            ease: 'power3.out',
            overwrite: true,
          })
        },
      })
      requestAnimationFrame(() => ScrollTrigger.refresh())
    }, root)

    return () => ctx.revert()
  }, [ref, y, duration, stagger, childSelector])
}

export function refreshScrollTriggers() {
  ensurePlugin()
  ScrollTrigger.refresh()
}
