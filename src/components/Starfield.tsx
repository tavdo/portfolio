import { useEffect, useRef } from 'react'

interface StarfieldProps {
  opacity?: number
  className?: string
}

export default function Starfield({ opacity = 1, className = '' }: StarfieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const opacityRef = useRef(opacity)
  opacityRef.current = opacity

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let disposed = false
    let raf = 0
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const mobile = window.innerWidth < 768
    const count = mobile ? 280 : 720
    const stars = Array.from({ length: count }, () => ({
      x: Math.random(),
      y: Math.random(),
      z: 0.25 + Math.random() * 0.75,
      vx: (Math.random() - 0.5) * 0.00022,
      vy: (Math.random() - 0.5) * 0.00016,
    }))

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(canvas.clientWidth * dpr)
      canvas.height = Math.floor(canvas.clientHeight * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()

    const tick = () => {
      if (disposed) return
      const w = canvas.clientWidth
      const h = canvas.clientHeight
      const a = opacityRef.current
      ctx.clearRect(0, 0, w, h)
      if (a > 0.01) {
        for (const s of stars) {
          s.x += s.vx
          s.y += s.vy
          if (s.x < 0) s.x += 1
          if (s.x > 1) s.x -= 1
          if (s.y < 0) s.y += 1
          if (s.y > 1) s.y -= 1
          ctx.fillStyle = `rgba(255,255,255,${(0.18 + s.z * 0.7) * a})`
          const size = s.z * (mobile ? 1.15 : 1.35)
          ctx.fillRect(s.x * w, s.y * h, size, size)
        }
      }
      if (!reduced) raf = requestAnimationFrame(tick)
    }
    if (reduced) tick()
    else raf = requestAnimationFrame(tick)
    window.addEventListener('resize', resize)

    return () => {
      disposed = true
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none h-full w-full ${className.includes('fixed') || className.includes('absolute') ? '' : 'absolute inset-0'} ${className}`}
      aria-hidden="true"
    />
  )
}
