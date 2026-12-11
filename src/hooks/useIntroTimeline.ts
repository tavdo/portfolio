import { useCallback, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

export const INTRO_STORAGE_KEY = 'temo-intro-played'
export const FROM_WORD = 'TAVDGIRIDZE'
export const TO_WORD = 'PORTFOLIO'
export const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'

export function hasPlayedIntro() {
  try {
    return sessionStorage.getItem(INTRO_STORAGE_KEY) === '1'
  } catch {
    return false
  }
}

export function markIntroPlayed() {
  try {
    sessionStorage.setItem(INTRO_STORAGE_KEY, '1')
  } catch {
    /* ignore */
  }
}

export type IntroBeat = 'tumble' | 'morph' | 'zoom' | 'portrait' | 'done'

export type IntroClock = {
  t: number
  settle: number
  morph: number
  zoom: number
  extra: number
  starfield: number
  portrait: number
  hud: number
  nav: number
  wordOpacity: number
  chars: string[]
  flip: number[]
}

function freshClock(): IntroClock {
  return {
    t: 0,
    settle: 0,
    morph: 0,
    zoom: 0,
    extra: 1,
    starfield: 0,
    portrait: 0,
    hud: 0,
    nav: 0,
    wordOpacity: 1,
    chars: FROM_WORD.split(''),
    flip: Array.from({ length: FROM_WORD.length }, () => 0),
  }
}

export function finalClock(): IntroClock {
  return {
    t: 11,
    settle: 1,
    morph: 1,
    zoom: 1,
    extra: 0,
    starfield: 1,
    portrait: 1,
    hud: 1,
    nav: 1,
    wordOpacity: 0,
    chars: (TO_WORD + '  ').split(''),
    flip: Array.from({ length: FROM_WORD.length }, () => 0),
  }
}

function randomGlyph() {
  return GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
}

interface TimelineOptions {
  play: boolean
  ready: boolean
  onComplete: () => void
}

export function useIntroTimeline({ play, ready, onComplete }: TimelineOptions) {
  const clockRef = useRef<IntroClock>(freshClock())
  const doneRef = useRef(false)
  const onCompleteRef = useRef(onComplete)
  onCompleteRef.current = onComplete
  const [phase, setPhase] = useState<'playing' | 'done'>(play ? 'playing' : 'done')
  const [beat, setBeat] = useState<IntroBeat>(play ? 'tumble' : 'done')

  const finish = useCallback(() => {
    if (doneRef.current) return
    doneRef.current = true
    clockRef.current = finalClock()
    markIntroPlayed()
    setBeat('done')
    setPhase('done')
    onCompleteRef.current()
  }, [])

  const skip = useCallback(() => {
    finish()
  }, [finish])

  useEffect(() => {
    if (!play) {
      clockRef.current = finalClock()
      setBeat('done')
      setPhase('done')
      return
    }
    if (!ready) return

    const clock = clockRef.current
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onUpdate: () => {
          clock.t = tl.time()
        },
        onComplete: finish,
      })
      tl.add(() => setBeat('morph'), 4)
      tl.add(() => setBeat('zoom'), 6)
      tl.add(() => setBeat('portrait'), 8)

      tl.to(clock, { t: 4, duration: 4, ease: 'none' }, 0)
      tl.to(clock, { settle: 1, duration: 0.7, ease: 'power2.inOut' }, 3.3)

      TO_WORD.split('').forEach((dest, i) => {
        const cycles = 3 + (i % 3)
        const proxy = { f: 0 }
        tl.to(
          proxy,
          {
            f: cycles,
            duration: 0.85,
            ease: 'none',
            onUpdate: () => {
              const local = proxy.f % 1
              clock.flip[i] = local
              const step = Math.floor(proxy.f)
              clock.chars[i] = step >= cycles - 1 ? dest : randomGlyph()
            },
            onComplete: () => {
              clock.chars[i] = dest
              clock.flip[i] = 0
            },
          },
          4 + i * 0.09,
        )
      })

      tl.to(clock, { morph: 1, duration: 1.6, ease: 'power2.inOut' }, 4)
      tl.to(clock, { extra: 0, duration: 0.55, ease: 'power2.in' }, 4.35)
      tl.to(clock, { zoom: 1, duration: 2, ease: 'power3.inOut' }, 6)
      tl.to(clock, { starfield: 1, duration: 1.4, ease: 'power2.out' }, 6.1)
      tl.to(clock, { wordOpacity: 0, duration: 0.45, ease: 'power2.inOut' }, 7.55)
      tl.to(clock, { hud: 1, duration: 0.7, ease: 'power2.out' }, 7.2)
      tl.to(clock, { portrait: 1, duration: 2.4, ease: 'power2.inOut' }, 8)
      tl.to(clock, { nav: 1, duration: 0.9, ease: 'power2.out' }, 8.1)
      tl.to({}, { duration: 0.7 }, 10.3)
    })

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Tab') return
      skip()
    }
    const onWheel = () => skip()
    const onClick = () => skip()
    window.addEventListener('keydown', onKey)
    window.addEventListener('wheel', onWheel, { passive: true })
    window.addEventListener('pointerdown', onClick)

    return () => {
      ctx.revert()
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('pointerdown', onClick)
    }
  }, [play, ready, finish, skip])

  return { clockRef, phase, beat, skip }
}
