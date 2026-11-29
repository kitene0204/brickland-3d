import React, { useMemo, useRef } from 'react';
import { type ThreeEvent, useFrame } from '@react-three/fiber';
import { Edges } from '@react-three/drei';
import * as THREE from 'three';
import { getBrickType, getRotatedSize, UNIT_HEIGHT } from '../types/brick';
import type { BlueprintStep } from '../data/blueprints';
import { gridToWorldCenter } from './LegoBrick';

interface BlueprintGuideBrickProps {
  step: BlueprintStep;
  onPlaceStep: () => void;
}

/**
 * 조립도 미션에서 "지금 여기에 끼우세요!"라고 반짝반짝 알려주는 3D 홀로그램 가이드 브릭
 * 아이가 손가락으로 이 반짝이는 블록을 톡! 누르면 정확히 그 자리에 "딩동!" 조립됩니다.
 */
export const BlueprintGuideBrick: React.FC<BlueprintGuideBrickProps> = ({
  step,
  onPlaceStep,
}) => {
  const matRef = useRef<THREE.MeshStandardMaterial>(null);
  const pointerDownPos = useRef<{ x: number; y: number } | null>(null);

  const type = getBrickType(step.typeId);
  const { w, d, h } = getRotatedSize(type, step.rotation);
  const worldHeight = h * UNIT_HEIGHT;
  const { cx, cy, cz } = gridToWorldCenter(step.x, step.y, step.z, w, h, d);

  // 윗면 스터드(돌기) 위치 계산
  const studPositions = useMemo(() => {
    const positions: [number, number, number][] = [];
    const studY = worldHeight / 2 + 0.09;
    for (let ix = 0; ix < w; ix++) {
      for (let iz = 0; iz < d; iz++) {
        positions.push([ix - w / 2 + 0.5, studY, iz - d / 2 + 0.5]);
      }
    }
    return positions;
  }, [w, d, worldHeight]);

  // 은은하게 맥박처럼 반짝이는 애니메이션 (8살 아이 눈에도 한눈에 쏙 들어옵니다!)
  useFrame(({ clock }) => {
    if (!matRef.current) return;
    const pulse = (Math.sin(clock.getElapsedTime() * 4.2) + 1) / 2; // 0 ~ 1 반복
    matRef.current.opacity = 0.35 + pulse * 0.35;
    matRef.current.emissiveIntensity = 0.25 + pulse * 0.55;
  });

  const handlePointerDown = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    pointerDownPos.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerUp = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    if (!pointerDownPos.current) return;
    const dist = Math.hypot(
      e.clientX - pointerDownPos.current.x,
      e.clientY - pointerDownPos.current.y
    );
    // 드래그 회전과 구분하기 위해 10px 이하 짧은 탭일 때만 끼우기 실행!
    if (dist <= 10) {
      onPlaceStep();
    }
  };

  return (
    <group
      position={[cx, cy, cz]}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
    >
      {/* 반짝이는 가이드 몸체 + 노란 네온 테두리 */}
      <mesh>
        <boxGeometry args={[w - 0.02, worldHeight - 0.01, d - 0.02]} />
        <meshStandardMaterial
          ref={matRef}
          color={step.color}
          emissive={step.color}
          emissiveIntensity={0.45}
          transparent
          opacity={0.55}
          roughness={0.2}
        />
        <Edges scale={1.03} threshold={15} color="#FFE066" />
      </mesh>

      {/* 가이드 윗면 돌기 */}
      {studPositions.map((pos, idx) => (
        <mesh key={idx} position={pos}>
          <cylinderGeometry args={[0.31, 0.31, 0.18, 16]} />
          <meshStandardMaterial
            color={step.color}
            emissive="#FFE066"
            emissiveIntensity={0.35}
            transparent
            opacity={0.55}
          />
        </mesh>
      ))}
    </group>
  );
};
