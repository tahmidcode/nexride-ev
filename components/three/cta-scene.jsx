'use client';

import { Suspense, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const LIME = '#A3F36B';
const TEAL = '#2DD4BF';

function EnergyWave() {
  const cols = 56;
  const rows = 22;
  const count = cols * rows;
  const points = useRef();
  const knot = useRef();

  const base = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let j = 0; j < rows; j += 1) {
      for (let i = 0; i < cols; i += 1) {
        const idx = j * cols + i;
        arr[idx * 3] = (i / (cols - 1) - 0.5) * 17;
        arr[idx * 3 + 1] = (j / (rows - 1) - 0.5) * 7.5;
        arr[idx * 3 + 2] = 0;
      }
    }
    return arr;
  }, [count]);

  const colors = useMemo(() => {
    const arr = new Float32Array(count * 3);
    const a = new THREE.Color(LIME);
    const b = new THREE.Color(TEAL);
    const c = new THREE.Color();
    for (let j = 0; j < rows; j += 1) {
      for (let i = 0; i < cols; i += 1) {
        const idx = j * cols + i;
        c.copy(a).lerp(b, i / (cols - 1));
        arr[idx * 3] = c.r;
        arr[idx * 3 + 1] = c.g;
        arr[idx * 3 + 2] = c.b;
      }
    }
    return arr;
  }, [count]);

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(base.slice(), 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    return geo;
  }, [base, colors]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const attr = geometry.getAttribute('position');
    for (let i = 0; i < count; i += 1) {
      const x = base[i * 3];
      const y = base[i * 3 + 1];
      attr.array[i * 3 + 2] = Math.sin(x * 0.8 + t * 0.9) * 0.55 + Math.cos(y * 1.3 + t * 0.65) * 0.45;
    }
    attr.needsUpdate = true;

    if (points.current) points.current.rotation.z = Math.sin(t * 0.18) * 0.05;
    if (knot.current) {
      knot.current.rotation.y += delta * 0.25;
      knot.current.rotation.x += delta * 0.12;
    }
  });

  return (
    <>
      <points ref={points} geometry={geometry} position={[0, -0.4, -1.5]} rotation={[-0.72, 0, 0]}>
        <pointsMaterial
          size={0.06}
          sizeAttenuation
          vertexColors
          transparent
          opacity={0.8}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      <mesh ref={knot} position={[5.7, 2.15, -1.8]} scale={1.05}>
        <torusKnotGeometry args={[1.15, 0.3, 120, 16, 2, 3]} />
        <meshBasicMaterial color={LIME} wireframe transparent opacity={0.16} depthWrite={false} blending={THREE.AdditiveBlending} />
      </mesh>
    </>
  );
}

/** Lightweight animated point-wave backdrop for the closing call-to-action. */
export default function CtaScene({ active = true }) {
  return (
    <Canvas
      frameloop={active ? 'always' : 'never'}
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 9], fov: 45 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ pointerEvents: 'none' }}
      fallback={null}
      aria-hidden="true"
    >
      <Suspense fallback={null}>
        <EnergyWave />
      </Suspense>
    </Canvas>
  );
}
