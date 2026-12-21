'use client';

import { Suspense, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const LIME = '#A3F36B';
const LIME_SOFT = '#C8FF9F';
const TEAL = '#2DD4BF';

function Sparks({ count = 260 }) {
  const ref = useRef();
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      const radius = 1.4 + Math.random() * 3;
      const angle = Math.random() * Math.PI * 2;
      const height = (Math.random() - 0.5) * 6;
      arr[i * 3] = Math.cos(angle) * radius;
      arr[i * 3 + 1] = height;
      arr[i * 3 + 2] = Math.sin(angle) * radius;
    }
    return arr;
  }, [count]);

  useFrame((state, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.08;
    ref.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.15;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.045}
        sizeAttenuation
        color={TEAL}
        transparent
        opacity={0.8}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function BatteryStack() {
  const group = useRef();
  const rings = useRef([]);
  const cells = [0, 1, 2, 3, 4];

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const g = group.current;
    if (!g) return;
    g.rotation.y += delta * 0.32;
    g.position.y = Math.sin(t * 0.8) * 0.14;
    rings.current.forEach((ring, i) => {
      if (!ring) return;
      ring.rotation.z = t * (0.35 + i * 0.12) * (i % 2 ? -1 : 1);
      ring.rotation.x = Math.PI / 2 + Math.sin(t * 0.5 + i) * 0.22;
    });
  });

  return (
    <group ref={group} rotation={[0.12, 0.5, -0.08]}>
      {/* Outer protective casing */}
      <mesh>
        <cylinderGeometry args={[1.55, 1.55, 5.1, 10, 1, true]} />
        <meshBasicMaterial color={LIME} wireframe transparent opacity={0.14} depthWrite={false} blending={THREE.AdditiveBlending} />
      </mesh>

      {/* Stacked cells */}
      {cells.map((i) => {
        const y = (i - 2) * 0.82;
        const size = 0.66 - Math.abs(i - 2) * 0.025;
        return (
          <group key={i} position={[0, y, 0]} rotation={[0, i * 0.55, 0]}>
            <mesh>
              <boxGeometry args={[size * 1.5, 0.5, size * 1.5]} />
              <meshBasicMaterial
                color={i === 2 ? LIME_SOFT : LIME}
                wireframe
                transparent
                opacity={i === 2 ? 0.95 : 0.6}
                depthWrite={false}
                blending={THREE.AdditiveBlending}
              />
            </mesh>
            <mesh>
              <boxGeometry args={[size * 1.12, 0.3, size * 1.12]} />
              <meshBasicMaterial
                color={TEAL}
                transparent
                opacity={i === 2 ? 0.35 : 0.14}
                depthWrite={false}
                blending={THREE.AdditiveBlending}
              />
            </mesh>
          </group>
        );
      })}

      {/* Glowing core */}
      <mesh>
        <sphereGeometry args={[0.4, 20, 20]} />
        <meshBasicMaterial color={LIME_SOFT} transparent opacity={0.65} depthWrite={false} blending={THREE.AdditiveBlending} />
      </mesh>

      {/* Energy rings */}
      {[0, 1, 2].map((i) => (
        <mesh key={i} ref={(el) => { rings.current[i] = el; }} position={[0, (i - 1) * 1.45, 0]}>
          <torusGeometry args={[2.1 + i * 0.22, 0.012, 8, 120]} />
          <meshBasicMaterial
            color={i === 1 ? TEAL : LIME}
            transparent
            opacity={0.62 - i * 0.12}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      ))}
    </group>
  );
}

/** Secondary Three.js scene for the technology section: a glowing battery stack. */
export default function TechScene({ active = true }) {
  return (
    <Canvas
      frameloop={active ? 'always' : 'never'}
      dpr={[1, 1.6]}
      camera={{ position: [0, 0, 8.6], fov: 40 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ pointerEvents: 'none' }}
      fallback={null}
      aria-hidden="true"
    >
      <Suspense fallback={null}>
        <Sparks />
        <BatteryStack />
      </Suspense>
    </Canvas>
  );
}
