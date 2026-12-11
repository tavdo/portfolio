import { useEffect, useRef } from 'react'
import gsap from 'gsap'

const FROM = 'TEMO'
const TO = 'PORTFOLIO'
const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'

function scrambleToward(from: string, to: string, progress: number) {
  const len = to.length
  const p = Math.min(1, Math.max(0, progress))
  return Array.from({ length: len }, (_, i) => {
    const dest = to[i]
    if (p >= 0.999) return dest
    const source = from[i] ?? dest
    const start = (i / len) * 0.72
    const lock = start + 0.18
    if (p < start) {
      if (i < from.length && p < 0.18) return source
      return GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
    }
    if (p < lock) return GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
    return dest
  }).join('')
}

function paintWord(nodes: HTMLSpanElement[], word: string) {
  for (let i = 0; i < word.length; i++) {
    const node = nodes[i]
    if (!node) continue
    node.textContent = word[i]
    node.style.opacity = '1'
  }
}

interface IntroProps {
  onComplete: () => void
}

export default function Intro({ onComplete }: IntroProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const bangRef = useRef<HTMLSpanElement>(null)
  const wordRef = useRef<HTMLDivElement>(null)
  const groundRef = useRef<HTMLDivElement>(null)
  const hintRef = useRef<HTMLParagraphElement>(null)
  const lettersRef = useRef<HTMLSpanElement[]>([])
  const doneRef = useRef(false)
  const onCompleteRef = useRef(onComplete)
  onCompleteRef.current = onComplete

  useEffect(() => {
    const root = rootRef.current
    const bang = bangRef.current
    const word = wordRef.current
    const ground = groundRef.current
    if (!root || !bang || !word || !ground) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const mobile = window.matchMedia('(max-width: 768px)').matches
    const finish = () => {
      if (doneRef.current) return
      doneRef.current = true
      document.body.style.overflow = ''
      onCompleteRef.current()
    }

    if (reduced) {
      finish()
      return
    }

    document.body.style.overflow = 'hidden'
    lettersRef.current = Array.from(word.querySelectorAll('[data-letter]'))
    let tl: gsap.core.Timeline | null = null

    const ctx = gsap.context(() => {
      const letters = lettersRef.current
      const proxy = { p: 0 }
      tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        onComplete: finish,
      })

      gsap.set(bang, { y: mobile ? -180 : -320, rotate: -8, transformOrigin: '50% 100%' })
      gsap.set(letters, {
        y: 0,
        rotate: (i) => (i % 2 === 0 ? -6 : 8),
        x: (i) => (i - 1.5) * (mobile ? 4 : 10),
      })
      gsap.set(ground, { scaleX: 0, opacity: 0.4 })

      if (mobile) {
        tl.to(ground, { scaleX: 1, duration: 0.35, ease: 'power2.out' })
          .to(bang, { y: 0, rotate: 0, duration: 0.55, ease: 'power2.in' }, 0.05)
          .to(bang, { scaleY: 0.72, scaleX: 1.12, duration: 0.08 }, '>')
          .to(bang, { scaleY: 1, scaleX: 1, y: -8, duration: 0.22, ease: 'power2.out' })
          .to(bang, { opacity: 0, y: 20, duration: 0.25 }, '+=0.05')
          .to(letters, { y: 0, x: 0, rotate: 0, duration: 0.45, stagger: 0.05, ease: 'back.out(1.8)' }, '-=0.35')
      } else {
        tl.to(ground, { scaleX: 1, duration: 0.4, ease: 'power2.out' })
          .to(bang, { y: 0, rotate: 12, duration: 0.7, ease: 'power3.in' }, 0)
          .to(bang, { scaleY: 0.62, scaleX: 1.22, rotate: 0, duration: 0.08, ease: 'power1.in' })
          .add(() => {
            letters.forEach((el, i) => {
              const dir = i < 2 ? -1 : 1
              gsap.to(el, {
                y: -28 - i * 6,
                x: dir * (18 + i * 8),
                rotate: dir * (14 + i * 4),
                duration: 0.18,
                ease: 'power2.out',
              })
            })
          })
          .to(bang, { scaleY: 1, scaleX: 1, y: -16, duration: 0.28, ease: 'elastic.out(1, 0.6)' })
          .to(bang, { y: 8, opacity: 0, duration: 0.35, ease: 'power2.in' }, '+=0.08')
          .to(
            letters,
            {
              y: 0,
              x: 0,
              rotate: 0,
              duration: 0.7,
              stagger: 0.06,
              ease: 'bounce.out',
            },
            '-=0.45',
          )
      }

      tl.to(hintRef.current, { opacity: 0, duration: 0.2 }, '+=0.15')
      tl.to(proxy, {
        p: 1,
        duration: mobile ? 1.1 : 1.35,
        ease: 'none',
        onUpdate: () => {
          const next = scrambleToward(FROM, TO, proxy.p)
          const nodes = lettersRef.current
          for (let i = 0; i < TO.length; i++) {
            const node = nodes[i]
            if (!node) continue
            node.textContent = next[i]
            node.style.opacity = next[i] ? '1' : '0'
          }
        },
        onComplete: () => paintWord(lettersRef.current, TO),
      })

      tl.to(word, {
        y: mobile ? 8 : 16,
        scale: mobile ? 0.42 : 0.38,
        duration: 0.85,
        ease: 'power3.inOut',
        transformOrigin: '50% 50%',
      })
      tl.to(root, { opacity: 0, duration: 0.4, ease: 'power2.out' }, '-=0.15')
    }, root)

    const skip = (e?: Event) => {
      e?.preventDefault()
      paintWord(lettersRef.current, TO)
      tl?.progress(1)
      finish()
    }
    root.addEventListener('click', skip)
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') skip(e)
    }
    window.addEventListener('keydown', onKey)

    return () => {
      root.removeEventListener('click', skip)
      window.removeEventListener('keydown', onKey)
      ctx.revert()
      document.body.style.overflow = ''
    }
  }, [])

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[80] flex cursor-pointer flex-col items-center justify-center bg-[#050505]"
      role="dialog"
      aria-label="Portfolio intro"
    >
      <div className="relative flex flex-col items-center">
        <span
          ref={bangRef}
          className="chrome-type pointer-events-none mb-2 text-[16vw] font-black leading-none md:text-[7rem]"
          aria-hidden="true"
        >
          !
        </span>
        <div
          ref={wordRef}
          className="flex items-end justify-center gap-[0.02em] text-[18vw] font-black leading-none tracking-[-0.06em] md:text-[8.5rem] lg:text-[10rem]"
        >
          {TO.split('').map((_, i) => (
            <span
              key={i}
              data-letter
              className="chrome-type inline-block min-w-[0.55em] text-center"
              style={{ opacity: i < FROM.length ? 1 : 0 }}
            >
              {FROM[i] ?? ''}
            </span>
          ))}
        </div>
        <div
          ref={groundRef}
          className="mt-3 h-px w-[min(70vw,520px)] origin-center bg-gradient-to-r from-transparent via-white/50 to-transparent"
        />
      </div>

      <p
        ref={hintRef}
        className="absolute bottom-8 text-[10px] uppercase tracking-[0.35em] text-white/35"
      >
        Click to skip
      </p>
    </div>
  )
}
