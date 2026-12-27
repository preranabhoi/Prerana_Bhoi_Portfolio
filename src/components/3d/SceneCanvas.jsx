import { Canvas } from '@react-three/fiber'
import { Suspense, useState } from 'react'
import HeroScene from './HeroScene'

// Checks whether the browser supports WebGL before mounting the Three.js canvas.
function checkWebGLSupport() {
  try {
    const canvas = document.createElement('canvas')
    return Boolean(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl2') || canvas.getContext('webgl')),
    )
  } catch {
    return false
  }
}

// Static CSS fallback shown when WebGL is unavailable or while loading.
function StaticHeroFallback() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <div
        className="flex h-56 w-56 flex-col items-center justify-center rounded-full border border-border sm:h-64 sm:w-64"
        style={{
          background:
            'radial-gradient(circle at 35% 30%, var(--accent-2) 0%, var(--bg-soft) 72%)',
          boxShadow: '0 0 60px var(--glow)',
        }}
      >
        <span className="font-heading text-6xl font-bold text-accent">{'</>'} </span>
        <span className="mt-1 font-body text-xs tracking-[0.2em] text-accent">
          FULL STACK
        </span>
      </div>
    </div>
  )
}

// Wraps the 3D scene in a transparent R3F Canvas with a WebGL fallback.
function SceneCanvas({ reducedMotion = false }) {
  // Detects WebGL availability once on initial render.
  const [webglSupported, setWebglSupported] = useState(() => checkWebGLSupport())

  if (!webglSupported) {
    return <StaticHeroFallback />
  }

  return (
    <div className="h-full w-full">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true }}
        onCreated={({ gl }) => {
          // Fall back to the static circle if the GPU context is lost at runtime.
          gl.domElement.addEventListener('webglcontextlost', (event) => {
            event.preventDefault()
            setWebglSupported(false)
          })
        }}
      >
        {/* Inner Suspense must resolve to Three.js elements (or null), never HTML. */}
        <Suspense fallback={null}>
          <HeroScene reducedMotion={reducedMotion} />
        </Suspense>
      </Canvas>
    </div>
  )
}

export default SceneCanvas
