import { Suspense, useEffect, useMemo, useRef, type ReactNode } from 'react'
import { Canvas, useFrame, useLoader, useThree } from '@react-three/fiber'
import { Environment, Lightformer } from '@react-three/drei'
import { Physics, usePlane, useSphere } from '@react-three/cannon'
import {
  Color,
  DoubleSide,
  Vector3,
  type BufferGeometry,
  type Group,
  type Mesh,
  type MeshPhysicalMaterial,
  type WebGLRenderer,
} from 'three'
import { FontLoader } from 'three/addons/loaders/FontLoader.js'
import { TextGeometry } from 'three/addons/geometries/TextGeometry.js'
import { FROM_WORD, TO_WORD, GLYPHS, type IntroClock } from '../hooks/useIntroTimeline'

const LETTER_SIZE = 0.92
const LETTER_DEPTH = 0.3
const FROM_GAP = 0.78
const TO_GAP = 0.86

function chromeProps() {
  return {
    color: '#e8e8ee',
    metalness: 1,
    roughness: 0.12,
    envMapIntensity: 1.6,
    clearcoat: 0.55,
    clearcoatRoughness: 0.14,
    reflectivity: 1,
    side: DoubleSide,
  } as const
}

function makeLetterGeometry(font: ReturnType<FontLoader['parse']>, char: string, mobile: boolean) {
  const geo = new TextGeometry(char, {
    font,
    size: mobile ? LETTER_SIZE * 0.78 : LETTER_SIZE,
    depth: mobile ? LETTER_DEPTH * 0.85 : LETTER_DEPTH,
    curveSegments: mobile ? 2 : 4,
    bevelEnabled: true,
    bevelThickness: 0.02,
    bevelSize: 0.012,
    bevelOffset: 0,
    bevelSegments: 1,
  })
  geo.center()
  geo.computeVertexNormals()
  geo.computeBoundingBox()
  return geo
}

function useGlyphGeometries(mobile: boolean) {
  const font = useLoader(FontLoader, '/fonts/archivo_black.typeface.json?v=2')
  return useMemo(() => {
    const map = new Map<string, BufferGeometry>()
    for (const ch of `${GLYPHS}.`) {
      map.set(ch, makeLetterGeometry(font, ch === ' ' ? '.' : ch, mobile))
    }
    return map
  }, [font, mobile])
}

function wordTargets(word: string, gap: number, y = 0) {
  const w = (word.length - 1) * gap
  const origin = -w / 2
  return word.split('').map((_, i) => new Vector3(origin + i * gap, y, 0))
}

function Floor() {
  const [ref] = usePlane(() => ({
    rotation: [-Math.PI / 2, 0, 0],
    position: [0, -0.52, 0],
  }))
  return <mesh ref={ref} visible={false}><planeGeometry args={[40, 40]} /></mesh>
}

function ZRails() {
  const [back] = usePlane(() => ({ position: [0, 0, -0.55] }))
  const [front] = usePlane(() => ({ position: [0, 0, 0.7], rotation: [0, Math.PI, 0] }))
  const [left] = usePlane(() => ({ position: [-6.2, 0, 0], rotation: [0, Math.PI / 2, 0] }))
  const [right] = usePlane(() => ({ position: [6.2, 0, 0], rotation: [0, -Math.PI / 2, 0] }))
  return (
    <>
      <mesh ref={back} visible={false}><planeGeometry args={[40, 40]} /></mesh>
      <mesh ref={front} visible={false}><planeGeometry args={[40, 40]} /></mesh>
      <mesh ref={left} visible={false}><planeGeometry args={[40, 40]} /></mesh>
      <mesh ref={right} visible={false}><planeGeometry args={[40, 40]} /></mesh>
    </>
  )
}

function bounce(t: number) {
  const x = Math.min(1, Math.max(0, t))
  return 1 - Math.pow(1 - x, 3) + Math.sin(x * Math.PI) * 0.16 * (1 - x)
}

function GlyphBody({
  index,
  geos,
  clockRef,
  fromTargets,
  toTargets,
}: {
  index: number
  geos: Map<string, BufferGeometry>
  clockRef: { current: IntroClock }
  fromTargets: Vector3[]
  toTargets: Vector3[]
}) {
  const spawn = useMemo(
    () =>
      new Vector3(
        4.2 + (index % 4) * 0.35 + Math.random() * 0.4,
        3.4 + Math.random() * 1.4,
        0.8 + Math.random() * 0.8,
      ),
    [index],
  )
  const spin0 = useMemo(
    () => new Vector3((Math.random() - 0.5) * 4.5, (Math.random() - 0.5) * 5.5, (Math.random() - 0.5) * 3.2),
    [],
  )
  const group = useRef<Group>(null)
  const inner = useRef<Mesh>(null)

  useFrame(() => {
    const mesh = group.current
    const child = inner.current
    const clock = clockRef.current
    if (!mesh || !child) return

    const extra = index >= TO_WORD.length ? clock.extra : 1
    mesh.visible = extra > 0.03
    child.scale.setScalar(0.12 + extra * 0.88)

    const ch = clock.chars[index] || FROM_WORD[index]
    const geo = geos.get(ch) ?? geos.get('T')
    if (geo && child.geometry !== geo) child.geometry = geo

    const flap = clock.flip[index] ?? 0
    child.rotation.x = flap < 0.5 ? flap * Math.PI : (flap - 1) * Math.PI

    const dest = index < TO_WORD.length && clock.morph > 0.12 ? toTargets[index] : fromTargets[index]
    const startAt = 0.8 + index * 0.08
    const fallT = bounce((clock.t - startAt) / 1.05)

    if (clock.settle < 0.04) {
      mesh.position.set(
        spawn.x + (dest.x - spawn.x) * fallT,
        spawn.y + (dest.y - spawn.y) * fallT,
        spawn.z + (dest.z - spawn.z) * fallT,
      )
      mesh.rotation.set(spin0.x * (1 - fallT), spin0.y * (1 - fallT), spin0.z * (1 - fallT))
    } else {
      mesh.position.lerp(dest, 0.16 + clock.settle * 0.22)
      mesh.rotation.x *= 0.82
      mesh.rotation.y *= 0.82
      mesh.rotation.z *= 0.82
    }
  })

  const initial = geos.get(FROM_WORD[index]) ?? geos.get('T')!

  return (
    <group ref={group} position={spawn}>
      <mesh ref={inner} geometry={initial}>
        <meshPhysicalMaterial {...chromeProps()} />
      </mesh>
    </group>
  )
}

function PeriodSphere({
  clockRef,
  target,
  mobile,
}: {
  clockRef: { current: IntroClock }
  target: Vector3
  mobile: boolean
}) {
  const start: [number, number, number] = [4.4, 0.4, 0.35]
  const [ref, api] = useSphere<Mesh>(() => ({
    mass: mobile ? 0.8 : 1.4,
    position: start,
    args: [mobile ? 0.13 : 0.16],
    angularDamping: 0.3,
    linearDamping: 0.12,
  }))

  useEffect(() => {
    const id = window.setTimeout(() => {
      api.velocity.set(-2.8, 0.4, -0.2)
      api.angularVelocity.set(0, 0, 8)
    }, 800)
    return () => window.clearTimeout(id)
  }, [api])

  useFrame(() => {
    const mesh = ref.current
    const clock = clockRef.current
    if (!mesh) return
    mesh.visible = clock.extra > 0.03
    mesh.scale.setScalar(0.2 + clock.extra * 0.8)
    const mat = mesh.material as MeshPhysicalMaterial
    mat.opacity = clock.extra
    mat.transparent = clock.extra < 0.99
    if (clock.settle > 0.01) {
      api.mass.set(0)
      api.velocity.set(0, 0, 0)
      api.angularVelocity.set(0, 0, 0)
      const nx = mesh.position.x + (target.x - mesh.position.x) * 0.14
      const ny = mesh.position.y + (target.y - mesh.position.y) * 0.14
      const nz = mesh.position.z + (target.z - mesh.position.z) * 0.14
      api.position.set(nx, ny, nz)
    }
  })

  return (
    <mesh ref={ref}>
      <sphereGeometry args={[mobile ? 0.13 : 0.16, 32, 32]} />
      <meshPhysicalMaterial {...chromeProps()} />
    </mesh>
  )
}

function CameraRig({ clockRef }: { clockRef: { current: IntroClock } }) {
  const { camera } = useThree()
  useFrame(() => {
    const z = clockRef.current.zoom
    camera.position.z = 10.6 + z * 5.2
    camera.position.y = 0.22 - z * 1.55
    camera.lookAt(0, -z * 1.15, 0)
  })
  return null
}

function ReadyGate({ onReady, children }: { onReady?: () => void; children: ReactNode }) {
  useEffect(() => {
    onReady?.()
  }, [onReady])
  return children
}

function Scene({ clockRef, mobile }: { clockRef: { current: IntroClock }; mobile: boolean }) {
  const geos = useGlyphGeometries(mobile)
  const group = useRef<Group>(null)
  const fromTargets = useMemo(() => wordTargets(FROM_WORD, mobile ? FROM_GAP * 0.86 : FROM_GAP), [mobile])
  const toTargets = useMemo(() => wordTargets(TO_WORD, mobile ? TO_GAP * 0.86 : TO_GAP, 0), [mobile])
  const periodTarget = useMemo(() => {
    const last = fromTargets[fromTargets.length - 1]
    return new Vector3(last.x + (mobile ? 0.52 : 0.62), last.y - 0.28, 0)
  }, [fromTargets, mobile])

  const { scene } = useThree()
  useEffect(() => {
    scene.background = new Color('#050505')
  }, [scene])

  useFrame(() => {
    if (!group.current) return
    const { zoom, wordOpacity } = clockRef.current
    group.current.scale.setScalar((1 - zoom * 0.08) * Math.max(0.001, wordOpacity))
    group.current.visible = wordOpacity > 0.02
  })

  return (
    <>
      <CameraRig clockRef={clockRef} />
      <ambientLight intensity={0.28} />
      <directionalLight position={[3, 6, 8]} intensity={1.4} />
      <directionalLight position={[-4, 2, 4]} intensity={0.45} />
      <Environment resolution={mobile ? 128 : 256} environmentIntensity={1.15} background={false}>
        <Lightformer form="rect" intensity={6.2} position={[0, 0.15, 6]} scale={[14, 0.28, 1]} />
        <Lightformer form="rect" intensity={0.9} position={[0, 5, 2]} scale={[12, 4, 1]} color="#2a2a2a" />
        <Lightformer form="rect" intensity={0.35} position={[0, -5, 2]} scale={[12, 4, 1]} color="#050505" />
        <Lightformer form="rect" intensity={1.6} position={[-6, 1, 3]} scale={[3, 8, 1]} color="#9a9a9a" />
        <Lightformer form="rect" intensity={1.6} position={[6, 1, 3]} scale={[3, 8, 1]} color="#9a9a9a" />
      </Environment>
      <Physics
        gravity={[0, mobile ? -16 : -22, 0]}
        allowSleep
        defaultContactMaterial={{ restitution: 0.26, friction: 0.42 }}
      >
        <Floor />
        <ZRails />
        <group ref={group}>
          {FROM_WORD.split('').map((_, i) => (
            <GlyphBody
              key={i}
              index={i}
              geos={geos}
              clockRef={clockRef}
              fromTargets={fromTargets}
              toTargets={toTargets}
            />
          ))}
          <PeriodSphere clockRef={clockRef} target={periodTarget} mobile={mobile} />
        </group>
      </Physics>
    </>
  )
}

interface Intro3DProps {
  clockRef: { current: IntroClock }
  onReady?: () => void
}

export default function Intro3D({ clockRef, onReady }: Intro3DProps) {
  const mobile = typeof window !== 'undefined' && window.innerWidth < 768
  const glRef = useRef<WebGLRenderer | null>(null)

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
      glRef.current?.dispose()
    }
  }, [])

  return (
    <div className="fixed inset-0 z-[70] bg-[#050505]">
      <Canvas
        dpr={mobile ? [1, 1.25] : [1, 1.75]}
        gl={{ antialias: !mobile, alpha: false, powerPreference: 'high-performance' }}
        camera={{ position: [0, 0.22, 10.6], fov: mobile ? 42 : 34, near: 0.1, far: 60 }}
        onCreated={({ gl }) => {
          glRef.current = gl
          gl.setClearColor('#050505')
        }}
      >
        <Suspense fallback={null}>
          <ReadyGate onReady={onReady}>
            <Scene clockRef={clockRef} mobile={mobile} />
          </ReadyGate>
        </Suspense>
      </Canvas>
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at center, transparent 42%, rgba(0,0,0,0.72) 100%)',
          opacity: 1 - clockRef.current.starfield * 0.35,
        }}
      />
    </div>
  )
}
