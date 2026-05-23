/**
 * ThreeScene.tsx
 * ---------------------------------------------------------------------------
 * Larger interactive 3D showcase section using react-three-fiber + drei.
 * Features:
 *  - Mouse-follow rotation (subtle parallax)
 *  - Distorted material shader (drei MeshDistortMaterial)
 *  - OrbitControls disabled — scene is decorative
 *  - WebGL detection: graceful CSS-only fallback if unsupported
 *  - Disabled on prefers-reduced-motion → static fallback shown instead
 * ---------------------------------------------------------------------------
 */

import { useEffect, useRef, useState, Suspense, type ReactNode } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Environment, ContactShadows } from '@react-three/drei';
import { motion } from 'framer-motion';
import * as THREE from 'three';
import SectionHeader from './SectionHeader';
import useReducedMotion from '@/hooks/useReducedMotion';

/* ------------------------------ WebGL probe ------------------------------ */

function detectWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

/* --------------------------------- Scene --------------------------------- */

function ParallaxRig({ children }: { children: ReactNode }) {
  const group = useRef<THREE.Group>(null);
  const { mouse } = useThree();

  useFrame((_, delta) => {
    if (!group.current) return;
    // Smooth lerp toward mouse position
    group.current.rotation.y = THREE.MathUtils.damp(
      group.current.rotation.y,
      mouse.x * 0.4,
      4,
      delta
    );
    group.current.rotation.x = THREE.MathUtils.damp(
      group.current.rotation.x,
      -mouse.y * 0.25,
      4,
      delta
    );
  });

  return <group ref={group}>{children}</group>;
}

function CenterBlob() {
  return (
    <Float speed={1.4} rotationIntensity={0.6} floatIntensity={1}>
      <mesh castShadow>
        <icosahedronGeometry args={[1.5, 6]} />
        <MeshDistortMaterial
          color="#7c5cff"
          roughness={0.15}
          metalness={0.4}
          distort={0.42}
          speed={2}
          emissive="#7c5cff"
          emissiveIntensity={0.25}
        />
      </mesh>
    </Float>
  );
}

function OrbitingShape({
  position,
  color,
  scale = 1,
  type = 'icosa',
}: {
  position: [number, number, number];
  color: string;
  scale?: number;
  type?: 'icosa' | 'torus' | 'sphere';
}) {
  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={1.4}>
      <mesh position={position} scale={scale}>
        {type === 'icosa' && <icosahedronGeometry args={[0.55, 0]} />}
        {type === 'torus' && <torusGeometry args={[0.5, 0.18, 24, 64]} />}
        {type === 'sphere' && <sphereGeometry args={[0.45, 32, 32]} />}
        <meshStandardMaterial
          color={color}
          roughness={0.2}
          metalness={0.7}
          emissive={color}
          emissiveIntensity={0.2}
        />
      </mesh>
    </Float>
  );
}

function Scene() {
  return (
    <>
      <color attach="background" args={['#0b0b12']} />
      <fog attach="fog" args={['#0b0b12', 6, 14]} />
      <ambientLight intensity={0.45} />
      <directionalLight position={[4, 4, 5]} intensity={1.1} color="#22d3ee" />
      <directionalLight position={[-4, -2, 3]} intensity={0.7} color="#7c5cff" />
      <pointLight position={[0, 2, 3]} intensity={0.6} color="#ffffff" />

      <ParallaxRig>
        <CenterBlob />
        <OrbitingShape position={[2.6, 0.8, -0.5]} color="#22d3ee" type="torus" />
        <OrbitingShape position={[-2.6, -0.6, -0.5]} color="#a78bfa" type="icosa" />
        <OrbitingShape position={[1.6, -1.6, 0.4]} color="#22d3ee" scale={0.7} type="sphere" />
        <OrbitingShape
          position={[-2, 1.8, 0.4]}
          color="#7c5cff"
          scale={0.8}
          type="sphere"
        />
      </ParallaxRig>

      <ContactShadows
        position={[0, -2, 0]}
        opacity={0.4}
        scale={10}
        blur={2.5}
        far={4}
        color="#000000"
      />

      <Environment preset="city" />
    </>
  );
}

/* ------------------------------- Component ------------------------------- */

export default function ThreeScene() {
  const reduced = useReducedMotion();
  const [supported, setSupported] = useState<boolean | null>(null);

  useEffect(() => {
    setSupported(detectWebGL());
  }, []);

  return (
    <div>
      <SectionHeader
        eyebrow="Interactive"
        title="A 3D playground"
        subtitle="Move your cursor — the scene reacts in real time. Built with Three.js and React Three Fiber."
      />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-10%' }}
        transition={{ duration: 0.7 }}
        className="relative mt-12 overflow-hidden rounded-3xl border border-white/10 bg-bg-card/50"
      >
        <div className="aspect-[16/9] w-full">
          {supported && !reduced ? (
            <Canvas
              dpr={[1, 1.5]}
              camera={{ position: [0, 0, 6], fov: 45 }}
              gl={{ antialias: true, powerPreference: 'high-performance' }}
              shadows={false}
            >
              <Suspense fallback={null}>
                <Scene />
              </Suspense>
            </Canvas>
          ) : (
            <FallbackVisual reason={reduced ? 'reduced' : 'webgl'} />
          )}
        </div>

        {/* Hint chip */}
        <div className="pointer-events-none absolute bottom-4 left-4 chip">
          <span className="font-mono">Move cursor → parallax</span>
        </div>
      </motion.div>
    </div>
  );
}

/* -------------------------------- Fallback ------------------------------- */

function FallbackVisual({ reason }: { reason: 'reduced' | 'webgl' }) {
  return (
    <div className="relative grid h-full w-full place-items-center bg-bg-soft">
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="absolute inset-0 bg-radial-glow" />
      <div className="relative text-center">
        <div className="mx-auto h-32 w-32 animate-float rounded-full bg-brand-gradient opacity-80 shadow-glow-lg" />
        <p className="mt-6 text-sm text-ink-muted">
          {reason === 'reduced'
            ? 'Reduced-motion mode is on — animations disabled for accessibility.'
            : 'WebGL is unavailable — showing a static visual fallback.'}
        </p>
      </div>
    </div>
  );
}
