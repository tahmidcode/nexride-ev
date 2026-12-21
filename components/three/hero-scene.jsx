'use client';

import { Suspense, useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

const LIME = '#A3F36B';
const LIME_SOFT = '#C8FF9F';
const TEAL = '#3DE0C8';

function Particles({ count = 750 }) {
  const ref = useRef();

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      const radius = 3 + Math.random() * 6;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = radius * Math.cos(phi) * 0.7;
      arr[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta) * 0.55;
    }
    return arr;
  }, [count]);

  const colors = useMemo(() => {
    const arr = new Float32Array(count * 3);
    const palette = [new THREE.Color(LIME), new THREE.Color(TEAL), new THREE.Color('#e9fff2')];
    for (let i = 0; i < count; i += 1) {
      const pick = Math.random();
      const c = pick < 0.5 ? palette[0] : pick < 0.86 ? palette[1] : palette[2];
      arr[i * 3] = c.r;
      arr[i * 3 + 1] = c.g;
      arr[i * 3 + 2] = c.b;
    }
    return arr;
  }, [count]);

  useFrame((state, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.03;
    ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.11) * 0.09;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        sizeAttenuation
        vertexColors
        transparent
        opacity={0.85}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function EnergyCore() {
  const group = useRef();
  const core = useRef();
  const ringA = useRef();
  const ringB = useRef();
  const ringC = useRef();
  const orbs = useRef([]);
  const pointer = useRef({ x: 0, y: 0 });
  const { size } = useThree();
  const desktop = size.width >= 768;

  useEffect(() => {
    const onMove = (event) => {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (event.clientY / window.innerHeight) * 2 - 1;
    };
    const onLeave = () => {
      pointer.current.x = 0;
      pointer.current.y = 0;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const g = group.current;
    if (!g) return;

    const targetX = desktop ? 2.65 : 0;
    const targetY = desktop ? 0.15 : 0.2;
    g.position.x = THREE.MathUtils.lerp(g.position.x, targetX + pointer.current.x * 0.4, 0.045);
    g.position.y = THREE.MathUtils.lerp(g.position.y, targetY - pointer.current.y * 0.28, 0.045);
    g.rotation.y += delta * 0.2;
    g.rotation.x = Math.sin(t * 0.3) * 0.12 + pointer.current.y * 0.22;

    if (core.current) {
      const beat = 1 + Math.sin(t * 1.7) * 0.045;
      core.current.scale.setScalar(beat);
      core.current.rotation.y -= delta * 0.45;
      core.current.rotation.x += delta * 0.2;
    }
    if (ringA.current) ringA.current.rotation.z = t * 0.32;
    if (ringB.current) {
      ringB.current.rotation.x = Math.PI / 2.3 + Math.sin(t * 0.4) * 0.22;
      ringB.current.rotation.z = -t * 0.26;
    }
    if (ringC.current) {
      ringC.current.rotation.y = t * 0.38;
      ringC.current.rotation.x = Math.PI / 3;
    }
    orbs.current.forEach((orb, i) => {
      if (!orb) return;
      const angle = t * (0.5 + i * 0.16) + i * 2.1;
      const radius = 2.4 + i * 0.3;
      orb.position.set(Math.cos(angle) * radius, Math.sin(angle * 1.3) * (0.65 + i * 0.2), Math.sin(angle) * radius * 0.7);
    });
  });

  return (
    <group ref={group} position={[desktop ? 2.65 : 0, 0.15, 0]} scale={desktop ? 1 : 0.58}>
      {/* Outer wireframe shell */}
      <mesh>
        <icosahedronGeometry args={[2.2, 1]} />
        <meshBasicMaterial color={LIME} wireframe transparent opacity={0.15} depthWrite={false} blending={THREE.AdditiveBlending} />
      </mesh>

      {/* Pulsing energy core */}
      <mesh ref={core}>
        <icosahedronGeometry args={[1.02, 1]} />
        <meshBasicMaterial color={LIME} wireframe transparent opacity={0.85} depthWrite={false} blending={THREE.AdditiveBlending} />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.55, 24, 24]} />
        <meshBasicMaterial color={LIME_SOFT} transparent opacity={0.5} depthWrite={false} blending={THREE.AdditiveBlending} />
      </mesh>
      <mesh>
        <sphereGeometry args={[1.2, 32, 32]} />
        <meshBasicMaterial color={TEAL} transparent opacity={0.055} depthWrite={false} blending={THREE.AdditiveBlending} />
      </mesh>

      {/* Orbit rings */}
      <mesh ref={ringA} rotation={[Math.PI / 2.6, 0.2, 0]}>
        <torusGeometry args={[2.8, 0.012, 8, 140]} />
        <meshBasicMaterial color={LIME} transparent opacity={0.62} depthWrite={false} blending={THREE.AdditiveBlending} />
      </mesh>
      <mesh ref={ringB} rotation={[Math.PI / 2.2, 0.5, 0]}>
        <torusGeometry args={[3.3, 0.008, 8, 140]} />
        <meshBasicMaterial color={TEAL} transparent opacity={0.5} depthWrite={false} blending={THREE.AdditiveBlending} />
      </mesh>
      <mesh ref={ringC} rotation={[Math.PI / 3, 0, 0.4]}>
        <torusGeometry args={[3.8, 0.006, 8, 140]} />
        <meshBasicMaterial color={LIME} transparent opacity={0.26} depthWrite={false} blending={THREE.AdditiveBlending} />
      </mesh>

      {/* Orbiting sparks */}
      {[0, 1, 2, 3].map((i) => (
        <mesh
          key={i}
          ref={(el) => {
            orbs.current[i] = el;
          }}
        >
          <sphereGeometry args={[0.05 + (i % 2) * 0.035, 12, 12]} />
          <meshBasicMaterial
            color={i % 2 ? TEAL : LIME_SOFT}
            transparent
            opacity={0.95}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      ))}
    </group>
  );
}

/**
 * Three.js hero overlay: a drifting particle field and a pulsing wireframe
 * energy core that follows the pointer. Paused by the parent when off-screen.
 */
export default function HeroScene({ active = true }) {
  return (
    <Canvas
      frameloop={active ? 'always' : 'never'}
      dpr={[1, 1.6]}
      camera={{ position: [0, 0, 9], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ pointerEvents: 'none' }}
      fallback={null}
      aria-hidden="true"
    >
      <Suspense fallback={null}>
        <Particles />
        <EnergyCore />
      </Suspense>
    </Canvas>
  );
}
