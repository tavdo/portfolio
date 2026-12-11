import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

const VERT = `#version 300 es
precision highp float;

layout(location = 0) in vec2 aCorner;
layout(location = 1) in vec2 aHome;
layout(location = 2) in vec2 aStart;
layout(location = 3) in vec2 aScatter;
layout(location = 4) in vec3 aColor;
layout(location = 5) in vec2 aMeta;
layout(location = 6) in vec2 aOffset;

uniform vec2 uRes;
uniform vec2 uSize;
uniform float uReveal;
uniform float uScatter;

out vec3 vColor;
out float vAlpha;

float cubic(float t) {
  return t * t * (3.0 - 2.0 * t);
}

float easeInOutCubic(float t) {
  t = clamp(t, 0.0, 1.0);
  return t < 0.5
    ? 4.0 * t * t * t
    : 1.0 - pow(-2.0 * t + 2.0, 3.0) / 2.0;
}

void main() {
  float introDelay = aMeta.x;
  float scatterDelay = aMeta.y;

  float introT = cubic(clamp((uReveal - introDelay) / 1.25, 0.0, 1.0));
  vec2 assembled = mix(aStart, aHome, introT);

  float sc = easeInOutCubic(uScatter * scatterDelay);
  vec2 pos = mix(assembled, aScatter, sc);
  pos += aOffset * (1.0 - sc);

  vec2 clip = (pos / uRes) * 2.0 - 1.0;
  clip.y *= -1.0;
  vec2 size = uSize * mix(1.0, 0.48, sc);
  clip += aCorner * (size / uRes) * 2.0 * vec2(1.0, -1.0);

  vColor = mix(aColor, vec3(0.93, 0.95, 1.0), sc * 0.92);
  vAlpha = introT * mix(1.0, 0.1, sc);
  gl_Position = vec4(clip, 0.0, 1.0);
}
`

const FRAG = `#version 300 es
precision highp float;
in vec3 vColor;
in float vAlpha;
out vec4 fragColor;
void main() {
  fragColor = vec4(vColor, vAlpha);
}
`

function compile(gl: WebGL2RenderingContext, type: number, src: string, label: string) {
  const sh = gl.createShader(type)
  if (!sh) return null
  gl.shaderSource(sh, src)
  gl.compileShader(sh)
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    console.error(`[ParticlePortrait] ${label} shader`, gl.getShaderInfoLog(sh))
    gl.deleteShader(sh)
    return null
  }
  return sh
}

function samplePortrait(img: HTMLImageElement, cols: number) {
  const aspect = img.width / Math.max(img.height, 1)
  const gw = Math.max(1, cols)
  const gh = Math.max(1, Math.round(gw / aspect))
  const canvas = document.createElement('canvas')
  canvas.width = gw
  canvas.height = gh
  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  if (!ctx) return { samples: [] as Sample[], gw, gh }

  ctx.drawImage(img, 0, 0, gw, gh)
  const { data } = ctx.getImageData(0, 0, gw, gh)
  const samples: Sample[] = []

  for (let y = 0; y < gh; y++) {
    for (let x = 0; x < gw; x++) {
      const i = (y * gw + x) * 4
      if (data[i + 3] < 26) continue
      const r = data[i] / 255
      const g = data[i + 1] / 255
      const b = data[i + 2] / 255
      const luma = 0.2126 * r + 0.7152 * g + 0.0722 * b
      samples.push({ x, y, r: luma, g: luma, b: luma })
    }
  }

  return { samples, gw, gh }
}

type Sample = { x: number; y: number; r: number; g: number; b: number }

interface ParticlePortraitProps {
  src?: string
  play?: boolean
  assembled?: boolean
  className?: string
}

export default function ParticlePortrait({
  src = '/me.png',
  play = true,
  assembled = false,
  className = '',
}: ParticlePortraitProps) {
  const reduced = usePrefersReducedMotion()
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const playRef = useRef(play)
  playRef.current = play
  const assembledRef = useRef(assembled || reduced)
  assembledRef.current = assembled || reduced
  const reducedRef = useRef(reduced)
  reducedRef.current = reduced

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const gl = canvas.getContext('webgl2', {
      alpha: true,
      antialias: false,
      premultipliedAlpha: false,
      preserveDrawingBuffer: true,
      powerPreference: 'high-performance',
    })
    if (!gl) return

    gsap.registerPlugin(ScrollTrigger)

    let disposed = false
    let running = false
    let visible = true
    let vao: WebGLVertexArrayObject | null = null
    let program: WebGLProgram | null = null
    let offsetBuf: WebGLBuffer | null = null
    const buffers: WebGLBuffer[] = []
    let count = 0
    let tileW = 4
    let tileH = 4
    let dest = { x: 0, y: 0, w: 0, h: 0 }
    let reveal = assembledRef.current ? 3 : 0
    let scatter = 0
    let last = performance.now()
    const mouse = { x: -9999, y: -9999, down: false, scrollGesture: false, t0x: 0, t0y: 0 }
    let homeXY: Float32Array | null = null
    let offsets: Float32Array | null = null
    let vels: Float32Array | null = null
    let springsDirty = false
    let scrollTrigger: ScrollTrigger | null = null

    const vs = compile(gl, gl.VERTEX_SHADER, VERT, 'vertex')
    const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG, 'fragment')
    if (!vs || !fs) return
    program = gl.createProgram()
    if (!program) return
    gl.attachShader(program, vs)
    gl.attachShader(program, fs)
    gl.linkProgram(program)
    gl.deleteShader(vs)
    gl.deleteShader(fs)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error('[ParticlePortrait] program', gl.getProgramInfoLog(program))
      return
    }

    const uRes = gl.getUniformLocation(program, 'uRes')
    const uSize = gl.getUniformLocation(program, 'uSize')
    const uReveal = gl.getUniformLocation(program, 'uReveal')
    const uScatter = gl.getUniformLocation(program, 'uScatter')

    const deleteBuffers = () => {
      for (const buf of buffers) gl.deleteBuffer(buf)
      buffers.length = 0
      offsetBuf = null
      if (vao) {
        gl.deleteVertexArray(vao)
        vao = null
      }
      homeXY = null
      offsets = null
      vels = null
      count = 0
    }

    const img = new Image()

    const introing = () => reveal < 2.35 && !assembledRef.current
    const mouseNear = () => {
      if (reducedRef.current) return false
      if (mouse.x < -1000) return false
      const pad = dest.w * 0.12
      return (
        mouse.x >= dest.x - pad &&
        mouse.x <= dest.x + dest.w + pad &&
        mouse.y >= dest.y - pad &&
        mouse.y <= dest.y + dest.h + pad
      )
    }

    const stepSprings = (dt: number) => {
      if (!homeXY || !offsets || !vels || !count) return false
      if (reducedRef.current) return false

      const radius = dest.w * 0.07
      const active = mouseNear() && scatter < 0.2 && !introing() && !mouse.scrollGesture
      let dirty = false
      const k = 640
      const damp = 34

      for (let i = 0; i < count; i++) {
        const hx = homeXY[i * 2]
        const hy = homeXY[i * 2 + 1]
        let tx = 0
        let ty = 0
        if (active) {
          const dx = hx - mouse.x
          const dy = hy - mouse.y
          const dist = Math.hypot(dx, dy)
          if (dist < radius) {
            const inv = dist > 0.04 ? 1 / dist : 1
            const dirx = dist > 0.04 ? dx * inv : 1
            const diry = dist > 0.04 ? dy * inv : 0
            const edge = radius - dist
            const t = 1 - dist / radius
            const smooth = t * t * (3 - 2 * t)
            tx = dirx * edge * (0.82 + 0.18 * smooth)
            ty = diry * edge * (0.82 + 0.18 * smooth)
          }
        }

        const ox = offsets[i * 2]
        const oy = offsets[i * 2 + 1]
        let vx = vels[i * 2]
        let vy = vels[i * 2 + 1]
        vx += (tx - ox) * k * dt
        vy += (ty - oy) * k * dt
        vx *= Math.exp(-damp * dt)
        vy *= Math.exp(-damp * dt)
        const nx = ox + vx * dt
        const ny = oy + vy * dt
        offsets[i * 2] = nx
        offsets[i * 2 + 1] = ny
        vels[i * 2] = vx
        vels[i * 2 + 1] = vy
        if (
          Math.abs(nx) > 0.04 ||
          Math.abs(ny) > 0.04 ||
          Math.abs(vx) > 0.08 ||
          Math.abs(vy) > 0.08
        ) {
          dirty = true
        }
      }

      springsDirty = dirty
      return dirty || active
    }

    const draw = () => {
      const now = performance.now()
      const dt = Math.min(0.033, Math.max(0, (now - last) / 1000))
      last = now

      if (assembledRef.current) {
        reveal = 3
      } else if (playRef.current) {
        reveal = Math.min(reveal + dt, 3)
      }

      const springing = stepSprings(dt)

      gl.bindFramebuffer(gl.FRAMEBUFFER, null)
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.clearColor(0, 0, 0, 0)
      gl.clear(gl.COLOR_BUFFER_BIT)
      gl.enable(gl.BLEND)
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA)

      if (program && vao && count && offsetBuf && offsets) {
        gl.bindBuffer(gl.ARRAY_BUFFER, offsetBuf)
        gl.bufferSubData(gl.ARRAY_BUFFER, 0, offsets)
        gl.useProgram(program)
        gl.bindVertexArray(vao)
        gl.uniform2f(uRes, canvas.clientWidth, canvas.clientHeight)
        gl.uniform2f(uSize, tileW, tileH)
        gl.uniform1f(uReveal, reveal)
        gl.uniform1f(uScatter, reducedRef.current ? 0 : scatter)
        gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, count)
      }

      return springing
    }

    const shouldLoop = (springing: boolean) => {
      if (disposed || !visible) return false
      if (introing()) return true
      if (reducedRef.current) return false
      if (scatter > 0.002 && scatter < 0.998) return true
      if (springing || springsDirty || mouseNear()) return true
      return false
    }

    const tick = () => {
      if (disposed) {
        stopLoop()
        return
      }
      if (!visible && scatter >= 0.99) {
        stopLoop()
        return
      }
      const springing = draw()
      if (!shouldLoop(springing)) stopLoop()
    }

    const startLoop = () => {
      if (disposed || running) return
      running = true
      last = performance.now()
      gsap.ticker.add(tick)
    }

    const stopLoop = () => {
      if (!running) return
      running = false
      gsap.ticker.remove(tick)
    }

    const bindAttr = (loc: number, data: Float32Array, size: number, divisor: number, dynamic = false) => {
      const buf = gl.createBuffer()
      if (!buf) return null
      buffers.push(buf)
      gl.bindBuffer(gl.ARRAY_BUFFER, buf)
      gl.bufferData(gl.ARRAY_BUFFER, data, dynamic ? gl.DYNAMIC_DRAW : gl.STATIC_DRAW)
      gl.enableVertexAttribArray(loc)
      gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0)
      gl.vertexAttribDivisor(loc, divisor)
      return buf
    }

    const build = () => {
      if (disposed || !program || !img.complete || !img.naturalWidth) return
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const cssW = canvas.clientWidth
      const cssH = canvas.clientHeight
      canvas.width = Math.max(1, Math.floor(cssW * dpr))
      canvas.height = Math.max(1, Math.floor(cssH * dpr))
      gl.viewport(0, 0, canvas.width, canvas.height)

      const mobile = cssW < 768
      const cols = mobile ? 70 : 110
      const { samples, gw, gh } = samplePortrait(img, cols)
      deleteBuffers()
      count = samples.length
      if (!count) return

      const imgAspect = img.width / Math.max(img.height, 1)
      let destH = cssH * (mobile ? 0.64 : 0.76)
      let destW = destH * imgAspect
      const maxW = cssW * (mobile ? 0.9 : 0.5)
      if (destW > maxW) {
        destW = maxW
        destH = destW / imgAspect
      }
      dest = {
        x: (cssW - destW) / 2,
        y: cssH * (mobile ? 0.07 : 0.035),
        w: destW,
        h: destH,
      }
      tileW = destW / gw
      tileH = destH / gh

      const cx = dest.x + dest.w * 0.5
      const cy = dest.y + dest.h * 0.42
      const view = Math.max(cssW, cssH)

      homeXY = new Float32Array(count * 2)
      const start = new Float32Array(count * 2)
      const scatterAt = new Float32Array(count * 2)
      const color = new Float32Array(count * 3)
      const meta = new Float32Array(count * 2)
      offsets = new Float32Array(count * 2)
      vels = new Float32Array(count * 2)

      for (let i = 0; i < count; i++) {
        const s = samples[i]
        const hx = dest.x + (s.x + 0.5) * tileW
        const hy = dest.y + (s.y + 0.5) * tileH
        homeXY[i * 2] = hx
        homeXY[i * 2 + 1] = hy

        start[i * 2] = cssW * Math.random()
        start[i * 2 + 1] = cssH * Math.random()

        let dx = hx - cx
        let dy = hy - cy
        if (Math.hypot(dx, dy) < 0.5) {
          dx = Math.random() - 0.5
          dy = Math.random() - 0.5
        }
        let n = Math.hypot(dx, dy) || 1
        dx = dx / n + (Math.random() - 0.5) * 0.7
        dy = dy / n + (-0.7 - Math.random() * 0.55)
        n = Math.hypot(dx, dy) || 1
        dx /= n
        dy /= n
        let dist = (0.5 + Math.random()) * view
        if (Math.random() < 0.18) dist *= 1.35
        scatterAt[i * 2] = hx + dx * dist
        scatterAt[i * 2 + 1] = hy + dy * dist

        color[i * 3] = s.r
        color[i * 3 + 1] = s.g
        color[i * 3 + 2] = s.b
        meta[i * 2] = Math.random() * 0.72
        meta[i * 2 + 1] = 0.7 + Math.random() * 0.85
      }

      const corners = new Float32Array([-0.5, -0.5, 0.5, -0.5, -0.5, 0.5, 0.5, 0.5])
      vao = gl.createVertexArray()
      gl.bindVertexArray(vao)
      bindAttr(0, corners, 2, 0)
      bindAttr(1, homeXY, 2, 1)
      bindAttr(2, start, 2, 1)
      bindAttr(3, scatterAt, 2, 1)
      bindAttr(4, color, 3, 1)
      bindAttr(5, meta, 2, 1)
      offsetBuf = bindAttr(6, offsets, 2, 1, true)

      draw()
      ScrollTrigger.refresh()
    }

    const hero = canvas.closest('#home') ?? canvas.parentElement
    if (hero instanceof HTMLElement && !reducedRef.current) {
      scrollTrigger = ScrollTrigger.create({
        trigger: hero,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
        onUpdate: (self) => {
          scatter = self.progress
          if (self.progress > 0.001) startLoop()
        },
      })
    }

    const setMouse = (x: number, y: number) => {
      const rect = canvas.getBoundingClientRect()
      mouse.x = x - rect.left
      mouse.y = y - rect.top
      startLoop()
    }

    const clearMouse = () => {
      mouse.x = -9999
      mouse.y = -9999
      mouse.scrollGesture = false
      startLoop()
    }

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType === 'touch') {
        mouse.t0x = e.clientX
        mouse.t0y = e.clientY
        mouse.scrollGesture = false
        mouse.down = true
      }
    }

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') {
        if (!mouse.down && e.buttons === 0) return
        const dx = e.clientX - mouse.t0x
        const dy = e.clientY - mouse.t0y
        if (!mouse.scrollGesture && Math.abs(dy) > 12 && Math.abs(dy) > Math.abs(dx) * 1.35) {
          mouse.scrollGesture = true
          clearMouse()
          return
        }
        if (mouse.scrollGesture) return
      }
      setMouse(e.clientX, e.clientY)
    }

    const onPointerUp = (e: PointerEvent) => {
      if (e.pointerType === 'touch' || e.pointerType === 'pen') {
        mouse.down = false
        clearMouse()
      }
    }

    const onPointerLeave = () => {
      mouse.down = false
      clearMouse()
    }

    const onResize = () => {
      if (img.complete) {
        build()
        startLoop()
      }
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = Boolean(entry?.isIntersecting)
        if (visible) startLoop()
        else if (scatter >= 0.99) stopLoop()
      },
      { threshold: 0 },
    )
    io.observe(canvas)

    img.onload = () => {
      if (disposed) return
      build()
      startLoop()
    }
    img.onerror = () => {
      console.error('[ParticlePortrait] failed to load', src)
    }
    img.src = src
    if (img.complete && img.naturalWidth) {
      build()
      startLoop()
    }

    window.addEventListener('pointerdown', onPointerDown, { passive: true })
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('pointerup', onPointerUp, { passive: true })
    window.addEventListener('pointercancel', onPointerUp, { passive: true })
    window.addEventListener('pointerleave', onPointerLeave)
    window.addEventListener('resize', onResize)

    return () => {
      disposed = true
      stopLoop()
      io.disconnect()
      scrollTrigger?.kill()
      window.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerup', onPointerUp)
      window.removeEventListener('pointercancel', onPointerUp)
      window.removeEventListener('pointerleave', onPointerLeave)
      window.removeEventListener('resize', onResize)
      deleteBuffers()
      if (program) gl.deleteProgram(program)
    }
  }, [src])

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 h-full w-full ${className}`}
      aria-hidden="true"
    />
  )
}
