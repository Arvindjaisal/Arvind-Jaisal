/**
 * HeroBackground.tsx
 * ---------------------------------------------------------------------------
 * Lightweight R3F background scene used behind the Hero. Renders a small set
 * of floating rotating shapes + a points/star field. Performance-tuned:
 *  - Capped DPR
 *  - No shadows
 *  - Disabled on prefers-reduced-motion (returns null)
 *  - Mounted as `pointer-events-none` so it never traps clicks
 * ---------------------------------------------------------------------------
 */

import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Points, PointMaterial } from '@react-three/drei';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import useReducedMotion from '@/hooks/useReducedMotion';

function FloatingShape({
  position,
  color,
  geometry,
  speed = 1,
}: {
  position: [number, number, number];
  color: string;
  geometry: 'icosa' | 'torus' | 'octa';
  speed?: number;
}) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.x += delta * 0.2 * speed;
    ref.current.rotation.y += delta * 0.3 * speed;
  });

  return (
    <Float speed={1.5} rotationIntensity={0.5} floatIntensity={1.2}>
      <mesh ref={ref} position={position}>
        {geometry === 'icosa' && <icosahedronGeometry args={[1, 0]} />}
        {geometry === 'torus' && <torusKnotGeometry args={[0.7, 0.22, 80, 12]} />}
        {geometry === 'octa' && <octahedronGeometry args={[1, 0]} />}
        <meshStandardMaterial
          color={color}
          metalness={0.6}
          roughness={0.25}
          emissive={color}
          emissiveIntensity={0.15}
          wireframe={geometry === 'torus'}
        />
      </mesh>
    </Float>
  );
}

function StarField() {
  const positions = useMemo(() => {
    const arr = new Float32Array(800 * 3);
    for (let i = 0; i < 800; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 22;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 14;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 12 - 4;
    }
    return arr;
  }, []);

  const ref = useRef<THREE.Points>(null);
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.02;
  });

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        size={0.025}
        sizeAttenuation
        depthWrite={false}
        color="#7c5cff"
        opacity={0.7}
      />
    </Points>
  );
}

export default function HeroBackground() {
  const reduced = useReducedMotion();
  if (reduced) return null;

  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 6], fov: 55 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ width: '100%', height: '100%' }}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0);
      }}
    >
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 5, 5]} intensity={0.8} color="#22d3ee" />
      <directionalLight position={[-5, -3, 2]} intensity={0.6} color="#7c5cff" />

      <FloatingShape position={[-3.4, 1.4, -1]} color="#7c5cff" geometry="icosa" />
      <FloatingShape position={[3.6, -1, -1.5]} color="#22d3ee" geometry="torus" speed={0.7} />
      <FloatingShape position={[2.2, 2.2, -2]} color="#a78bfa" geometry="octa" speed={1.2} />
      <FloatingShape position={[-2.6, -1.8, -2.5]} color="#22d3ee" geometry="icosa" speed={0.9} />

      <StarField />
    </Canvas>
  );
}
