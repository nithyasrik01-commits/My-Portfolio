"use client"

import { Canvas, useFrame } from "@react-three/fiber"
import { 
  Float, 
  MeshDistortMaterial, 
  Sphere, 
  Torus, 
  Icosahedron,
  Stars,
  Sparkles,
  MeshWobbleMaterial,
  Trail
} from "@react-three/drei"
import { useRef, useMemo, Suspense } from "react"
import * as THREE from "three"

function MainSphere() {
  const meshRef = useRef<THREE.Mesh>(null)
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.1
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.15
    }
  })

  return (
    <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
      <Sphere ref={meshRef} args={[2, 100, 100]} position={[0, 0, -2]}>
        <MeshDistortMaterial
          color="#14b8a6"
          distort={0.5}
          speed={2}
          roughness={0}
          metalness={1}
        />
      </Sphere>
    </Float>
  )
}

function FloatingGeometry({ 
  position, 
  color, 
  scale = 1,
  speed = 1 
}: { 
  position: [number, number, number]
  color: string
  scale?: number
  speed?: number
}) {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.3 * speed
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.2 * speed
    }
  })

  return (
    <Float speed={speed} rotationIntensity={0.5} floatIntensity={1}>
      <Icosahedron ref={meshRef} args={[1, 1]} position={position} scale={scale}>
        <MeshWobbleMaterial
          color={color}
          factor={0.4}
          speed={2}
          metalness={0.8}
          roughness={0.2}
        />
      </Icosahedron>
    </Float>
  )
}

function FloatingTorus({ 
  position, 
  color, 
  scale = 1,
  speed = 1 
}: { 
  position: [number, number, number]
  color: string
  scale?: number
  speed?: number
}) {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.2 * speed
      meshRef.current.rotation.z = state.clock.elapsedTime * 0.3 * speed
    }
  })

  return (
    <Float speed={speed} rotationIntensity={0.4} floatIntensity={0.8}>
      <Torus ref={meshRef} args={[1, 0.4, 32, 64]} position={position} scale={scale}>
        <MeshDistortMaterial
          color={color}
          distort={0.3}
          speed={3}
          metalness={0.9}
          roughness={0.1}
        />
      </Torus>
    </Float>
  )
}

function OrbitingRings() {
  const ring1Ref = useRef<THREE.Mesh>(null)
  const ring2Ref = useRef<THREE.Mesh>(null)
  const ring3Ref = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    const t = state.clock.elapsedTime
    if (ring1Ref.current) {
      ring1Ref.current.rotation.x = t * 0.3
      ring1Ref.current.rotation.y = t * 0.2
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.x = -t * 0.2
      ring2Ref.current.rotation.z = t * 0.3
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.y = t * 0.25
      ring3Ref.current.rotation.z = -t * 0.15
    }
  })

  return (
    <group position={[0, 0, -2]}>
      <Torus ref={ring1Ref} args={[3.5, 0.02, 16, 100]}>
        <meshBasicMaterial color="#5eead4" transparent opacity={0.6} />
      </Torus>
      <Torus ref={ring2Ref} args={[4.2, 0.015, 16, 100]}>
        <meshBasicMaterial color="#14b8a6" transparent opacity={0.4} />
      </Torus>
      <Torus ref={ring3Ref} args={[4.9, 0.01, 16, 100]}>
        <meshBasicMaterial color="#0d9488" transparent opacity={0.3} />
      </Torus>
    </group>
  )
}

function WireframeBackground() {
  const groupRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.x = state.clock.elapsedTime * 0.02
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.03
    }
  })

  return (
    <group ref={groupRef} position={[0, 0, -10]}>
      <Icosahedron args={[8, 1]}>
        <meshBasicMaterial color="#14b8a6" wireframe transparent opacity={0.15} />
      </Icosahedron>
      <mesh rotation={[Math.PI / 4, Math.PI / 4, 0]}>
        <octahedronGeometry args={[6, 0]} />
        <meshBasicMaterial color="#5eead4" wireframe transparent opacity={0.1} />
      </mesh>
    </group>
  )
}

function GlowingOrbs() {
  const orbs = useMemo(() => [
    { position: [-6, 3, -5] as [number, number, number], color: "#5eead4", size: 0.2 },
    { position: [6, -2, -4] as [number, number, number], color: "#14b8a6", size: 0.15 },
    { position: [-4, -4, -3] as [number, number, number], color: "#2dd4bf", size: 0.12 },
    { position: [5, 4, -6] as [number, number, number], color: "#99f6e4", size: 0.22 },
    { position: [-7, 0, -4] as [number, number, number], color: "#0d9488", size: 0.18 },
    { position: [7, 1, -5] as [number, number, number], color: "#5eead4", size: 0.14 },
    { position: [0, 5, -4] as [number, number, number], color: "#14b8a6", size: 0.16 },
    { position: [-3, -5, -6] as [number, number, number], color: "#2dd4bf", size: 0.2 },
    { position: [4, -4, -5] as [number, number, number], color: "#5eead4", size: 0.13 },
    { position: [-5, 5, -7] as [number, number, number], color: "#14b8a6", size: 0.17 },
  ], [])

  return (
    <>
      {orbs.map((orb, i) => (
        <Float key={i} speed={1.5 + i * 0.1} rotationIntensity={0} floatIntensity={2}>
          <Sphere position={orb.position} args={[orb.size, 32, 32]}>
            <meshBasicMaterial color={orb.color} />
          </Sphere>
          <pointLight position={orb.position} color={orb.color} intensity={0.5} distance={4} />
        </Float>
      ))}
    </>
  )
}

function MovingParticles() {
  const pointsRef = useRef<THREE.Points>(null)
  
  const [positions] = useMemo(() => {
    const count = 800
    const pos = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 50
      pos[i * 3 + 1] = (Math.random() - 0.5) * 50
      pos[i * 3 + 2] = (Math.random() - 0.5) * 50
    }
    return [pos]
  }, [])

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.02
      pointsRef.current.rotation.x = state.clock.elapsedTime * 0.01
    }
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial size={0.08} color="#5eead4" transparent opacity={0.8} sizeAttenuation />
    </points>
  )
}

function TrailingOrb() {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (meshRef.current) {
      const t = state.clock.elapsedTime
      meshRef.current.position.x = Math.sin(t * 0.5) * 5
      meshRef.current.position.y = Math.cos(t * 0.3) * 3
      meshRef.current.position.z = Math.sin(t * 0.4) * 2 - 3
    }
  })

  return (
    <Trail
      width={2}
      length={8}
      color="#14b8a6"
      attenuation={(t) => t * t}
    >
      <Sphere ref={meshRef} args={[0.15, 32, 32]}>
        <meshBasicMaterial color="#5eead4" />
      </Sphere>
    </Trail>
  )
}

function GridPlane() {
  return (
    <group position={[0, -8, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <gridHelper args={[80, 80, "#14b8a6", "#0a2a2a"]} rotation={[Math.PI / 2, 0, 0]} />
    </group>
  )
}

function Scene() {
  return (
    <>
      <color attach="background" args={["#050816"]} />
      <fog attach="fog" args={["#050816", 10, 50]} />
      
      <ambientLight intensity={0.4} />
      <directionalLight position={[10, 10, 5]} intensity={1.2} color="#ffffff" />
      <pointLight position={[-10, -10, -10]} color="#5eead4" intensity={1.5} />
      <pointLight position={[10, 5, 5]} color="#14b8a6" intensity={1} />
      
      <Stars radius={100} depth={80} count={8000} factor={5} saturation={0} fade speed={1.5} />
      
      <Sparkles count={200} scale={25} size={4} speed={0.5} color="#5eead4" />
      <Sparkles count={100} scale={20} size={6} speed={0.3} color="#14b8a6" />
      
      <MainSphere />
      <OrbitingRings />
      <WireframeBackground />
      <GlowingOrbs />
      <MovingParticles />
      <TrailingOrb />
      <GridPlane />
      
      <FloatingGeometry position={[-5, 2.5, 0]} color="#5eead4" scale={0.7} speed={0.8} />
      <FloatingGeometry position={[5.5, -1.5, -1]} color="#14b8a6" scale={0.6} speed={1.2} />
      <FloatingGeometry position={[-6, -3, 1]} color="#2dd4bf" scale={0.5} speed={0.6} />
      <FloatingGeometry position={[6, 3.5, -2]} color="#0d9488" scale={0.55} speed={1} />
      
      <FloatingTorus position={[-4, -2, 2]} color="#5eead4" scale={0.5} speed={0.7} />
      <FloatingTorus position={[4, 2, 1]} color="#14b8a6" scale={0.45} speed={0.9} />
      <FloatingTorus position={[0, -4, -1]} color="#2dd4bf" scale={0.4} speed={0.5} />
      
      <FloatingGeometry position={[-8, 5, -8]} color="#5eead4" scale={0.35} speed={0.4} />
      <FloatingGeometry position={[8, -4, -9]} color="#14b8a6" scale={0.3} speed={0.5} />
      <FloatingGeometry position={[0, 6, -7]} color="#2dd4bf" scale={0.4} speed={0.35} />
      <FloatingTorus position={[-7, -5, -6]} color="#0d9488" scale={0.35} speed={0.45} />
      <FloatingTorus position={[7, 5, -7]} color="#99f6e4" scale={0.3} speed={0.55} />
    </>
  )
}

export default function ThreeScene() {
  return (
    <div className="fixed inset-0 -z-10" style={{ backgroundColor: "#050816" }}>
      <Suspense fallback={null}>
        <Canvas 
          camera={{ position: [0, 0, 12], fov: 60 }}
          gl={{ antialias: true, alpha: false }}
          dpr={[1, 2]}
        >
          <Scene />
        </Canvas>
      </Suspense>
    </div>
  )
}
