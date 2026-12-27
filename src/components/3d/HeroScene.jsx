import { Text } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import * as THREE from 'three'
import OrbitTiles from './OrbitTiles'

// Midnight Slate & Subtle Cyan/Indigo hex constants (Three.js materials cannot read CSS variables).
const COLOR_SILVER = '#38bdf8'
const COLOR_WHITE = '#e0f2fe'
const COLOR_OBSIDIAN = '#0f172a'
const MAX_TILT = 0.25

// Direct WOFF font URL for Playfair Display Bold (supported by drei's troika-three-text).
const PLAYFAIR_BOLD_FONT =
  'https://cdn.jsdelivr.net/npm/@fontsource/playfair-display@5.3.0/files/playfair-display-latin-700-normal.woff'

// Scene lighting: crisp ambient fill, white point light, and silver directional key light.
function Lights() {
  return (
    <>
      <ambientLight intensity={0.7} color={COLOR_WHITE} />
      <pointLight
        position={[3, 2, 3.5]}
        intensity={26}
        distance={16}
        color={COLOR_SILVER}
      />
      <directionalLight
        position={[-3, 4, 5]}
        intensity={2.2}
        color={COLOR_WHITE}
      />
    </>
  )
}

// Central glowing sphere, monogram text, and three orbiting rings.
function HeroScene({ reducedMotion = false }) {
  // Ref for the whole group so it can gently float up and down.
  const groupRef = useRef(null)
  // Ref for the central sphere mesh so it rotates slowly.
  const sphereRef = useRef(null)
  // Refs for each of the three tilted orbit rings.
  const ringOneRef = useRef(null)
  const ringTwoRef = useRef(null)
  const ringThreeRef = useRef(null)

  // Detect touch-only devices once so pointer tilt is disabled on touch screens.
  const isTouchRef = useRef(
    typeof window !== 'undefined' &&
    (window.matchMedia?.('(pointer: coarse)').matches ||
      navigator.maxTouchPoints > 0),
  )

  // Continuous animation loop; exits immediately when prefers-reduced-motion is enabled.
  useFrame((state, delta) => {
    if (reducedMotion) return

    const elapsed = state.clock.elapsedTime

    // Gentle floating motion and smooth mouse tilt for the entire hero assembly.
    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(elapsed * 0.9) * 0.18

      if (!isTouchRef.current) {
        const targetX = -state.pointer.y * MAX_TILT
        const targetY = state.pointer.x * MAX_TILT
        const smoothFactor = 1 - Math.exp(-delta * 4)
        groupRef.current.rotation.x = THREE.MathUtils.lerp(
          groupRef.current.rotation.x,
          targetX,
          smoothFactor,
        )
        groupRef.current.rotation.y = THREE.MathUtils.lerp(
          groupRef.current.rotation.y,
          targetY,
          smoothFactor,
        )
      }
    }

    // Slow rotation on the central glowing sphere.
    if (sphereRef.current) {
      sphereRef.current.rotation.y += delta * 0.25
    }

    // Each tilted ring rotates slowly at its own speed and direction.
    if (ringOneRef.current) {
      ringOneRef.current.rotation.z += delta * 0.3
      ringOneRef.current.rotation.y += delta * 0.08
    }
    if (ringTwoRef.current) {
      ringTwoRef.current.rotation.z -= delta * 0.2
      ringTwoRef.current.rotation.x += delta * 0.06
    }
    if (ringThreeRef.current) {
      ringThreeRef.current.rotation.z += delta * 0.14
      ringThreeRef.current.rotation.y -= delta * 0.05
    }
  })

  return (
    <>
      <Lights />

      <group ref={groupRef}>
        {/* Central obsidian sphere with silver-to-white metallic lighting response */}
        <mesh ref={sphereRef}>
          <sphereGeometry args={[1.2, 64, 64]} />
          <meshStandardMaterial
            color={COLOR_OBSIDIAN}
            emissive={COLOR_SILVER}
            emissiveIntensity={0.22}
            roughness={0.22}
            metalness={0.85}
          />
        </mesh>

        {/* Subtle translucent outer shell to soften the sphere's glow edge */}
        <mesh>
          <sphereGeometry args={[1.34, 48, 48]} />
          <meshBasicMaterial
            color={COLOR_WHITE}
            transparent
            opacity={0.08}
            depthWrite={false}
          />
        </mesh>

        {/* Monogram text anchored on the front face of the sphere */}
        <Text
          position={[0, 0.12, 1.28]}
          font={PLAYFAIR_BOLD_FONT}
          fontSize={0.6}
          color={COLOR_WHITE}
          anchorX="center"
          anchorY="middle"
        >
          {'</>'}
        </Text>

        {/* Small subtitle label beneath the monogram */}
        <Text
          position={[0, -0.36, 1.28]}
          fontSize={0.135}
          letterSpacing={0.2}
          color={COLOR_SILVER}
          anchorX="center"
          anchorY="middle"
        >
          FULL STACK
        </Text>

        {/* Orbit ring 1: inner white ring */}
        <group rotation={[Math.PI / 2.6, 0.2, 0]}>
          <mesh ref={ringOneRef}>
            <torusGeometry args={[1.75, 0.016, 16, 100]} />
            <meshBasicMaterial
              color={COLOR_WHITE}
              transparent
              opacity={0.42}
            />
          </mesh>
        </group>

        {/* Orbit ring 2: middle silver ring */}
        <group rotation={[Math.PI / 1.8, -0.55, 0.35]}>
          <mesh ref={ringTwoRef}>
            <torusGeometry args={[2.15, 0.013, 16, 100]} />
            <meshBasicMaterial
              color={COLOR_SILVER}
              transparent
              opacity={0.32}
            />
          </mesh>
        </group>

        {/* Orbit ring 3: outer white ring */}
        <group rotation={[Math.PI / 3.2, 0.75, -0.45]}>
          <mesh ref={ringThreeRef}>
            <torusGeometry args={[2.55, 0.011, 16, 100]} />
            <meshBasicMaterial
              color={COLOR_WHITE}
              transparent
              opacity={0.2}
            />
          </mesh>
        </group>

        {/* Six orbiting glass tech tiles with dashed lines */}
        <OrbitTiles reducedMotion={reducedMotion} />
      </group>
    </>
  )
}

export default HeroScene
