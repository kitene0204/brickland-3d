import React, { useMemo, useRef } from 'react';
import { type ThreeEvent, useFrame } from '@react-three/fiber';
import { Edges } from '@react-three/drei';
import * as THREE from 'three';
import { BOARD_SIZE, getBrickType, getRotatedSize, UNIT_HEIGHT } from '../types/brick';
import type { BlueprintStep } from '../data/blueprints';
import { gridToWorldCenter } from './LegoBrick';

interface BlueprintGuideBrickProps {
  step: BlueprintStep;
  boardSize: number;
  bpBoardSize?: number;
  onPlaceStep: () => void;
}

/**
 * 조립도 미션에서 "지금 여기에 끼우세요!"라고 반짝반짝 알려주는 3D 홀로그램 가이드 브릭
 * 바닥판 크기가 16, 24, 32, 48, 64 중 무엇이든 도안이 정중앙에 맞춰 표시됩니다.
 */
export const BlueprintGuideBrick: React.FC<BlueprintGuideBrickProps> = ({
  step,
  boardSize,
  bpBoardSize = BOARD_SIZE,
  onPlaceStep,
}) => {
  const matRef = useRef<THREE.MeshStandardMaterial>(null);
  const pointerDownPos = useRef<{ x: number; y: number } | null>(null);

  const type = getBrickType(step.typeId);
  const { w, d, h } = getRotatedSize(type, step.rotation);
  const worldHeight = h * UNIT_HEIGHT;

  // 바닥판 크기에 따른 중앙 정렬 오프셋 계산
  const centerOffset = Math.round((boardSize - bpBoardSize) / 2);
  const { cx, cy, cz } = gridToWorldCenter(
    step.x + centerOffset,
    step.y,
    step.z + centerOffset,
    w,
    h,
    d,
    boardSize
  );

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

  useFrame(({ clock }) => {
    if (!matRef.current) return;
    const pulse = (Math.sin(clock.getElapsedTime() * 4.2) + 1) / 2;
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
