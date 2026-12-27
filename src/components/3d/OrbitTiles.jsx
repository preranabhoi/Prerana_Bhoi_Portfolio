import { Html, Line } from '@react-three/drei'
import { useFrame, useThree } from '@react-three/fiber'
import { useRef } from 'react'
import {
  SiExpress,
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiNodedotjs,
  SiReact,
} from 'react-icons/si'

// Subtle Midnight Slate & Brand hex / rgba constants for 3D scene elements.
const COLOR_LINE = '#38bdf8'
const COLOR_LABEL = '#f8fafc'
const COLOR_TILE_BG = 'rgba(15, 23, 42, 0.9)'
const COLOR_TILE_BORDER = 'rgba(56, 189, 248, 0.35)'

// Subtle brand accents for the six core stack tiles.
const COLOR_REACT = '#38bdf8'
const COLOR_NODE = '#4ade80'
const COLOR_MONGO = '#34d399'
const COLOR_EXPRESS = '#e2e8f0'
const COLOR_MYSQL = '#60a5fa'
const COLOR_JS = '#facc15'

// Ellipse radii tuned to fit the hero canvas frustum without clipping tiles or lines.
const DESKTOP_RADIUS_X = 2.65
const DESKTOP_RADIUS_Y = 2.5
const MOBILE_RADIUS_X = 2.0
const MOBILE_RADIUS_Y = 1.95
const ORBIT_SPEED = 0.14

// Metadata and individual float timing for each orbiting tech tile.
const TILES = [
  {
    id: 'react',
    label: 'React',
    color: COLOR_REACT,
    icon: SiReact,
    floatSpeed: 1.3,
    floatAmp: 0.1,
    phase: 0,
  },
  {
    id: 'node',
    label: 'Node.js',
    color: COLOR_NODE,
    icon: SiNodedotjs,
    floatSpeed: 1.05,
    floatAmp: 0.12,
    phase: 1.1,
  },
  {
    id: 'mongodb',
    label: 'MongoDB',
    color: COLOR_MONGO,
    icon: SiMongodb,
    floatSpeed: 1.2,
    floatAmp: 0.09,
    phase: 2.2,
  },
  {
    id: 'express',
    label: 'Express',
    color: COLOR_EXPRESS,
    icon: SiExpress,
    floatSpeed: 0.95,
    floatAmp: 0.11,
    phase: 3.3,
  },
  {
    id: 'mysql',
    label: 'MySQL',
    color: COLOR_MYSQL,
    icon: SiMysql,
    floatSpeed: 1.4,
    floatAmp: 0.08,
    phase: 4.4,
  },
  {
    id: 'javascript',
    label: 'JavaScript',
    color: COLOR_JS,
    icon: SiJavascript,
    floatSpeed: 1.15,
    floatAmp: 0.1,
    phase: 5.5,
  },
]

// Helper to compute a tile's position along the ellipse at a given elapsed time.
function getTilePosition(index, elapsed, radiusX, radiusY, reducedMotion) {
  const baseAngle = (index / TILES.length) * Math.PI * 2 + Math.PI / 6
  const angle = reducedMotion ? baseAngle : baseAngle + elapsed * ORBIT_SPEED
  const tile = TILES[index]
  const bob = reducedMotion
    ? 0
    : Math.sin(elapsed * tile.floatSpeed + tile.phase) * tile.floatAmp

  return [
    Math.cos(angle) * radiusX,
    Math.sin(angle) * radiusY + bob,
    0.05,
  ]
}

// Renders six orbiting glass tech tiles with dashed glowing lines to the sphere.
function OrbitTiles({ reducedMotion = false }) {
  // Read canvas pixel width to adapt ellipse size and line visibility on mobile.
  const size = useThree((state) => state.size)
  const isMobile = size.width < 520
  const radiusX = isMobile ? MOBILE_RADIUS_X : DESKTOP_RADIUS_X
  const radiusY = isMobile ? MOBILE_RADIUS_Y : DESKTOP_RADIUS_Y

  // Refs to update each tile's group position and dashed line endpoints every frame.
  const tileRefs = useRef([])
  const lineRefs = useRef([])

  // Animates tiles smoothly along the ellipse with individual vertical float offsets.
  useFrame((state) => {
    if (reducedMotion) return

    const elapsed = state.clock.elapsedTime

    for (let i = 0; i < TILES.length; i += 1) {
      const [x, y, z] = getTilePosition(i, elapsed, radiusX, radiusY, false)
      const tileGroup = tileRefs.current[i]
      if (tileGroup) {
        tileGroup.position.set(x, y, z)
      }

      // Update the dashed Line2 geometry in place without triggering React re-renders.
      const lineObj = lineRefs.current[i]
      if (
        lineObj &&
        lineObj.geometry &&
        typeof lineObj.geometry.setPositions === 'function'
      ) {
        lineObj.geometry.setPositions([0, 0, 0, x, y, z])
        lineObj.computeLineDistances()
      }
    }
  })

  return (
    <group>
      {TILES.map((tile, index) => {
        const Icon = tile.icon
        const initialPos = getTilePosition(
          index,
          0,
          radiusX,
          radiusY,
          reducedMotion,
        )

        return (
          <group key={tile.id}>
            {/* Thin dashed glowing connector from the sphere center to each tile (hidden on mobile) */}
            {!isMobile && (
              <Line
                ref={(el) => {
                  lineRefs.current[index] = el
                }}
                points={[[0, 0, 0], initialPos]}
                color={COLOR_LINE}
                lineWidth={1}
                dashed
                dashSize={0.14}
                gapSize={0.12}
                transparent
                opacity={0.45}
              />
            )}

            {/* Tile position group; Html center stays upright and never rotates */}
            <group
              ref={(el) => {
                tileRefs.current[index] = el
              }}
              position={initialPos}
            >
              <Html center>
                <div
                  role="img"
                  aria-label={`${tile.label} technology`}
                  style={{
                    backgroundColor: COLOR_TILE_BG,
                    borderColor: COLOR_TILE_BORDER,
                    color: COLOR_LABEL,
                    fontFamily: '"DM Sans", system-ui, sans-serif',
                    '--tile-glow': `${tile.color}55`,
                    '--tile-glow-hover': `${tile.color}bf`,
                  }}
                  className="flex h-[74px] w-[74px] flex-col items-center justify-center gap-1 rounded-2xl border shadow-[0_0_18px_var(--tile-glow)] backdrop-blur-md transition-all duration-300 ease-out hover:scale-110 hover:shadow-[0_0_30px_var(--tile-glow-hover)] motion-reduce:transition-none motion-reduce:hover:scale-100 sm:h-[90px] sm:w-[90px] sm:gap-1.5"
                >
                  <Icon
                    size={isMobile ? 30 : 40}
                    color={tile.color}
                    aria-hidden="true"
                  />
                  <span className="text-[11px] leading-none font-medium tracking-wide sm:text-[13px]">
                    {tile.label}
                  </span>
                </div>
              </Html>
            </group>
          </group>
        )
      })}
    </group>
  )
}

export default OrbitTiles
