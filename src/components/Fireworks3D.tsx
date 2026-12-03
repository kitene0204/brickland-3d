import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface Particle {
  burstCenter: [number, number, number];
  velocity: [number, number, number];
  color: string;
  delay: number;
}

/**
 * 조립도 미션을 완성했을 때 3D 하늘에서 형형색색의 폭죽이 팡! 팡! 터지는 화려한 축하 연출 컴포넌트
 */
export const Fireworks3D: React.FC = () => {
  const groupRef = useRef<THREE.Group>(null);
  const startTimeRef = useRef<number | null>(null);

  const particles = useMemo<Particle[]>(() => {
    const colors = ['#FF3B30', '#FFD500', '#38BDF8', '#4ADE80', '#F472B6', '#A855F7', '#FF9500'];
    const bursts: [number, number, number][] = [
      [-6, 13, -4],
      [6, 15, -2],
      [0, 17, 3],
      [-4, 14, 5],
      [5, 13, 5],
    ];
    const list: Particle[] = [];

    bursts.forEach((center, bIdx) => {
      for (let i = 0; i < 24; i++) {
        // 순수 렌더링 보장을 위한 결정적 난수 (매 렌더마다 일관된 폭죽 궤적)
        const seed = bIdx * 101 + i * 37 + 13;
        const r1 = Math.abs(Math.sin(seed * 12.9898) * 43758.5453) % 1;
        const r2 = Math.abs(Math.sin((seed + 1) * 78.233) * 43758.5453) % 1;
        const r3 = Math.abs(Math.sin((seed + 2) * 39.425) * 43758.5453) % 1;
        const theta = r1 * Math.PI * 2;
        const phi = Math.acos(2 * r2 - 1);
        const speed = 3.2 + r3 * 4.2;
        list.push({
          burstCenter: center,
          velocity: [
            Math.sin(phi) * Math.cos(theta) * speed,
            Math.cos(phi) * speed + 1.5,
            Math.sin(phi) * Math.sin(theta) * speed,
          ],
          color: colors[(bIdx * 3 + i) % colors.length],
          delay: bIdx * 0.45,
        });
      }
    });
    return list;
  }, []);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    if (startTimeRef.current === null) {
      startTimeRef.current = clock.getElapsedTime();
    }
    const elapsed = clock.getElapsedTime() - startTimeRef.current;

    groupRef.current.children.forEach((child, idx) => {
      const p = particles[idx];
      if (!p) return;
      // 3.2초 주기로 계속 폭죽이 반복해서 터지도록 연출
      const localT = ((elapsed - p.delay) % 3.2 + 3.2) % 3.2;
      if (elapsed < p.delay || localT > 1.8) {
        child.visible = false;
        return;
      }
      child.visible = true;
      const x = p.burstCenter[0] + p.velocity[0] * localT;
      const y = p.burstCenter[1] + p.velocity[1] * localT - 3.2 * localT * localT;
      const z = p.burstCenter[2] + p.velocity[2] * localT;
      child.position.set(x, y, z);

      const scale = Math.max(0.01, 1 - localT / 1.8);
      child.scale.setScalar(scale);
    });
  });

  return (
    <group ref={groupRef}>
      {particles.map((p, idx) => (
        <mesh key={idx}>
          <sphereGeometry args={[0.24, 8, 8]} />
          <meshStandardMaterial
            color={p.color}
            emissive={p.color}
            emissiveIntensity={1.2}
          />
        </mesh>
      ))}
    </group>
  );
};
