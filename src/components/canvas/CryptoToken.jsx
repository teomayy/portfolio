import { useGLTF } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useCallback, useMemo, useRef } from 'react'
import * as THREE from 'three'

/* ── Single coin with click-to-punch physics ── */
const CoinModel = ({ path, position, scale = 0.5 }) => {
  const groupRef = useRef()
  const innerRef = useRef()
  const { scene } = useGLTF(path)
  const cloned = useMemo(() => {
    const c = scene.clone()
    // Center geometry so rotation spins in place
    const box = new THREE.Box3().setFromObject(c)
    const center = box.getCenter(new THREE.Vector3())
    c.position.sub(center)
    return c
  }, [scene])

  // Animation state
  const state = useRef({
    // Floating drift — random wandering
    basePos: new THREE.Vector3(...position),
    pos: new THREE.Vector3(...position),
    vel: new THREE.Vector3(
      (Math.random() - 0.5) * 0.4,
      (Math.random() - 0.5) * 0.4,
      (Math.random() - 0.5) * 0.2
    ),
    // Random direction change timer
    dirChangeTimer: Math.random() * 3,
    dirChangeInterval: 2 + Math.random() * 4,
    // Rotation — gentle wobble only, no spinning
    rotY: Math.random() * Math.PI * 2,
    wobble: Math.random() * 10,
    // Punch — flies back on Z axis with spin
    punched: false,
    punchStartPos: new THREE.Vector3(),
    punchTime: 0,
    punchSpin: 0,
  })

  const handleClick = useCallback((e) => {
    e.stopPropagation()
    const s = state.current
    if (s.punched) return

    s.punched = true
    s.punchTime = 0
    s.punchStartPos.copy(s.pos)
  }, [])

  useFrame((_, delta) => {
    if (!groupRef.current) return
    const s = state.current
    const dt = Math.min(delta, 0.05)

    if (s.punched) {
      s.punchTime += dt
      const totalDuration = 2.0

      if (s.punchTime < 0.4) {
        // Phase 1: flip 180° + fly back on Z
        const t = s.punchTime / 0.4
        const easeOut = 1 - (1 - t) * (1 - t)
        s.pos.x = s.punchStartPos.x
        s.pos.y = s.punchStartPos.y
        s.pos.z = s.punchStartPos.z - easeOut * 20
        s.punchSpin = t * Math.PI * 5
      } else if (s.punchTime < totalDuration) {
        const t = (s.punchTime - 0.4) / (totalDuration - 0.4)
        const easeInOut = t * t * (3 - 2 * t)
        s.pos.x = s.punchStartPos.x
        s.pos.y = s.punchStartPos.y
        s.pos.z = (s.punchStartPos.z - 20) + easeInOut * 20
        s.punchSpin = Math.PI * 5 * (1 - easeInOut)
      } else {
        s.punched = false
        s.pos.copy(s.punchStartPos)
        s.punchSpin = 0
      }
    } else {
      // Random wandering — change direction periodically
      s.dirChangeTimer += dt
      if (s.dirChangeTimer > s.dirChangeInterval) {
        s.dirChangeTimer = 0
        s.dirChangeInterval = 2 + Math.random() * 4
        // New random velocity
        s.vel.set(
          (Math.random() - 0.5) * 0.5,
          (Math.random() - 0.5) * 0.5,
          (Math.random() - 0.5) * 0.15
        )
      }

      // Apply velocity
      s.pos.add(s.vel.clone().multiplyScalar(dt))

      // Soft boundary — pull back toward base if too far
      const diff = s.basePos.clone().sub(s.pos)
      const dist = diff.length()
      if (dist > 5) {
        s.vel.add(diff.normalize().multiplyScalar(dt * 0.5))
      }

      // Speed limit
      if (s.vel.length() > 0.35) {
        s.vel.normalize().multiplyScalar(0.35)
      }
    }

    // Gentle wobble rotation (no spinning)
    s.wobble += dt

    groupRef.current.position.set(s.pos.x, s.pos.y, s.pos.z)
    // Outer group: only wobble
    groupRef.current.rotation.set(
      Math.sin(s.wobble * 0.4) * 0.08,
      Math.sin(s.wobble * 0.25) * 0.3,
      Math.cos(s.wobble * 0.3) * 0.06
    )
    // Inner group: base orientation + coin flip spin
    if (innerRef.current) {
      innerRef.current.rotation.set(Math.PI / 2 + s.punchSpin, 0, 0)
    }
  })

  return (
    <group
      ref={groupRef}
      position={position}
      scale={scale}
      onClick={handleClick}
      onPointerOver={(e) => { e.stopPropagation(); document.body.style.cursor = 'pointer' }}
      onPointerOut={() => { document.body.style.cursor = 'auto' }}
    >
      <group ref={innerRef} rotation={[Math.PI / 2, 0, 0]}>
        <primitive object={cloned} />
      </group>
    </group>
  )
}

/* ── All 25 tokens distributed in 3D space ── */
const allTokens = [
  // Main tokens — closer & bigger
  { path: './models/btc.glb',   scale: 1.4 },
  { path: './models/eth.glb',   scale: 1.3 },
  { path: './models/usdt.glb',  scale: 1.2 },
  { path: './models/tron.glb',  scale: 1.1 },
  { path: './models/dot.glb',   scale: 1.0 },
  { path: './models/ton.glb',   scale: 1.1 },
  { path: './models/link.glb',  scale: 1.0 },
  { path: './models/sui.glb',   scale: 1.0 },
  // Medium tokens
  { path: './models/aave.glb',  scale: 0.9 },
  { path: './models/axs.glb',   scale: 0.9 },
  { path: './models/eos.glb',   scale: 0.9 },
  { path: './models/xmr.glb',   scale: 0.9 },
  { path: './models/xlm.glb',   scale: 0.85 },
  { path: './models/theta.glb', scale: 0.85 },
  { path: './models/imx.glb',   scale: 0.85 },
  { path: './models/fet.glb',   scale: 0.85 },
  // Smaller / background tokens
  { path: './models/chz.glb',   scale: 0.75 },
  { path: './models/kcs.glb',   scale: 0.75 },
  { path: './models/ksm.glb',   scale: 0.75 },
  { path: './models/ldo.glb',   scale: 0.75 },
  { path: './models/ar.glb',    scale: 0.7 },
  { path: './models/axl.glb',   scale: 0.7 },
  { path: './models/fxs.glb',   scale: 0.7 },
  { path: './models/trb.glb',   scale: 0.7 },
  { path: './models/xec.glb',   scale: 0.65 },
]

// Distribute tokens evenly across the screen with minimum spacing
function generatePositions(count) {
  const positions = []
  const minDist = 3.5 // minimum distance between any two tokens

  // Seed-based random for consistency
  let seed = 42
  const rand = () => { seed = (seed * 16807 + 0) % 2147483647; return seed / 2147483647 }

  for (let i = 0; i < count; i++) {
    let attempts = 0
    let x, y, z
    // Try to place each token with enough distance from others
    do {
      x = (rand() - 0.5) * 28  // wide horizontal spread
      y = (rand() - 0.5) * 18  // tall vertical spread
      z = -2 + (rand() - 0.5) * 5
      attempts++
      if (attempts > 200) { minDist * 0.8; break } // fallback
    } while (
      positions.some(([px, py]) => {
        const dx = x - px
        const dy = y - py
        return Math.sqrt(dx * dx + dy * dy) < minDist
      })
    )
    positions.push([x, y, z])
  }
  return positions
}

const positions = generatePositions(allTokens.length)

// Preload all models
allTokens.forEach(t => useGLTF.preload(t.path))

const FloatingTokens = () => (
  <group>
    {allTokens.map((token, i) => (
      <CoinModel
        key={token.path}
        path={token.path}
        position={positions[i]}
        scale={token.scale}
      />
    ))}
  </group>
)

export { CoinModel, FloatingTokens }
export default FloatingTokens
