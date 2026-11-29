import React, { useMemo } from 'react';
import type { ThreeEvent } from '@react-three/fiber';
import { BOARD_SIZE, getBrickType, getRotatedSize, type PlacedBrick, UNIT_HEIGHT } from '../types/brick';

interface LegoBrickProps {
  brick: PlacedBrick;
  isGhost?: boolean;      // 놓기 전 미리보기(반투명) 여부
  isEraseHover?: boolean; // 지우개 모드에서 가리켰을 때 강조 여부
  onPointerDown?: (e: ThreeEvent<PointerEvent>) => void;
  onPointerUp?: (e: ThreeEvent<PointerEvent>) => void;
  onPointerMove?: (e: ThreeEvent<PointerEvent>) => void;
  onPointerOut?: (e: ThreeEvent<PointerEvent>) => void;
}

/**
 * 격자 좌표(x, y, z)를 Three.js 3D 공간의 중심 좌표로 변환하는 함수
 * 바닥판의 정중앙이 (0, 0, 0)이 되도록 좌표를 맞춰줍니다.
 */
export function gridToWorldCenter(x: number, y: number, z: number, w: number, h: number, d: number) {
  const halfBoard = BOARD_SIZE / 2;
  return {
    cx: x - halfBoard + w / 2,
    cy: (y + h / 2) * UNIT_HEIGHT,
    cz: z - halfBoard + d / 2,
  };
}

/**
 * 실제 레고처럼 윗면에 동그란 스터드(돌기)와 플라스틱 광택이 있는 3D 레고 브릭 컴포넌트
 */
export const LegoBrick: React.FC<LegoBrickProps> = ({
  brick,
  isGhost = false,
  isEraseHover = false,
  onPointerDown,
  onPointerUp,
  onPointerMove,
  onPointerOut,
}) => {
  const type = getBrickType(brick.typeId);
  const { w, d, h } = getRotatedSize(type, brick.rotation);

  const worldHeight = h * UNIT_HEIGHT;
  const { cx, cy, cz } = gridToWorldCenter(brick.x, brick.y, brick.z, w, h, d);

  // 브릭 윗면에 배치할 스터드(돌기)들의 상대 좌표 목록을 미리 계산합니다
  const studPositions = useMemo(() => {
    const positions: [number, number, number][] = [];
    const studY = worldHeight / 2 + 0.09;
    for (let ix = 0; ix < w; ix++) {
      for (let iz = 0; iz < d; iz++) {
        positions.push([
          ix - w / 2 + 0.5,
          studY,
          iz - d / 2 + 0.5,
        ]);
      }
    }
    return positions;
  }, [w, d, worldHeight]);

  // 투명 여부와 색상 결정 (지우개 호버 시 빨간빛으로 알려줌)
  const displayColor = isEraseHover ? '#FF3B30' : brick.color;
  const transparent = isGhost || Boolean(brick.isTransparent) || isEraseHover;
  const opacity = isGhost ? 0.52 : isEraseHover ? 0.78 : brick.isTransparent ? 0.58 : 1;

  return (
    <group
      position={[cx, cy, cz]}
      onPointerDown={isGhost ? undefined : onPointerDown}
      onPointerUp={isGhost ? undefined : onPointerUp}
      onPointerMove={isGhost ? undefined : onPointerMove}
      onPointerOut={isGhost ? undefined : onPointerOut}
    >
      {/* 레고 브릭 몸체: 실제 레고처럼 0.985 크기로 아주 미세한 틈을 주어 경계가 선명합니다 */}
      <mesh castShadow={!isGhost} receiveShadow={!isGhost}>
        <boxGeometry args={[w - 0.03, worldHeight - 0.015, d - 0.03]} />
        <meshStandardMaterial
          color={displayColor}
          roughness={brick.isTransparent ? 0.1 : 0.28}
          metalness={brick.isTransparent ? 0.1 : 0.04}
          transparent={transparent}
          opacity={opacity}
        />
      </mesh>

      {/* 브릭 윗면의 동그란 레고 돌기(스터드)들 */}
      {studPositions.map((pos, idx) => (
        <mesh key={idx} position={pos} castShadow={!isGhost} receiveShadow={!isGhost}>
          <cylinderGeometry args={[0.31, 0.31, 0.18, 18]} />
          <meshStandardMaterial
            color={displayColor}
            roughness={brick.isTransparent ? 0.1 : 0.26}
            metalness={brick.isTransparent ? 0.1 : 0.04}
            transparent={transparent}
            opacity={opacity}
          />
        </mesh>
      ))}
    </group>
  );
};
