import React, { Suspense, lazy, useMemo } from 'react';
import type { ThreeEvent } from '@react-three/fiber';
import * as THREE from 'three';
import {
  BOARD_SIZE,
  getBrickType,
  getRotatedSize,
  gridToWorldCenter,
  type PlacedBrick,
  UNIT_HEIGHT,
} from '../types/brick';
import { getSpecialColorEffect } from '../data/dailyChallenges';

// 코드 분할: 무거운 3D 피규어·자동차·특수 부품 모델은 실제로 놓을 때 지연 로딩하여 초기 로딩 속도를 크게 개선!
const LegoMinifigure = lazy(() =>
  import('./LegoMinifigure').then((m) => ({ default: m.LegoMinifigure }))
);
const MinecraftFigure = lazy(() =>
  import('./MinecraftFigure').then((m) => ({ default: m.MinecraftFigure }))
);
const HeroFigure = lazy(() =>
  import('./HeroFigure').then((m) => ({ default: m.HeroFigure }))
);
const AnimalCostumeFigure = lazy(() =>
  import('./AnimalCostumeFigure').then((m) => ({ default: m.AnimalCostumeFigure }))
);
const CmfFigure = lazy(() =>
  import('./CmfFigure').then((m) => ({ default: m.CmfFigure }))
);
const LegoRacerItem = lazy(() =>
  import('./LegoRacerItem').then((m) => ({ default: m.LegoRacerItem }))
);
const LegoCityItem = lazy(() =>
  import('./LegoCityItem').then((m) => ({ default: m.LegoCityItem }))
);
const NinjagoItem = lazy(() =>
  import('./NinjagoItem').then((m) => ({ default: m.NinjagoItem }))
);
const JurassicItem = lazy(() =>
  import('./JurassicItem').then((m) => ({ default: m.JurassicItem }))
);
const PokemonItem = lazy(() =>
  import('./PokemonItem').then((m) => ({ default: m.PokemonItem }))
);
const ExtraSpecialBrick = lazy(() =>
  import('./ExtraSpecialBrick').then((m) => ({ default: m.ExtraSpecialBrick }))
);

const DIRECTIONAL_SHAPES = new Set([
  'figure',
  'mc_fig',
  'hero_fig',
  'animal_fig',
  'cmf_fig',
  'racer_item',
  'city_item',
  'ninjago_item',
  'jurassic_item',
  'pokemon_item',
  'slope',
  'eye',
  'console',
]);

interface LegoBrickProps {
  brick: PlacedBrick;
  boardSize?: number;     // 현재 바닥판 크기 (16 | 24 | 32 | 48 | 64)
  isGhost?: boolean;      // 놓기 전 미리보기(반투명) 여부
  isEraseHover?: boolean; // 지우개 모드에서 가리켰을 때 강조 여부
  isSelected?: boolean;   // 여러 개 선택(다중 선택) 모드에서 선택된 브릭 여부
  isProtected?: boolean;  // 놀기 모드에서 부서지지 않게 보호(잠금)된 브릭 여부
  onPointerDown?: (e: ThreeEvent<PointerEvent>) => void;
  onPointerUp?: (e: ThreeEvent<PointerEvent>) => void;
  onPointerMove?: (e: ThreeEvent<PointerEvent>) => void;
  onPointerOut?: (e: ThreeEvent<PointerEvent>) => void;
}

/** 경사(지붕/보닛) 브릭의 직각삼각 프리즘 3D 형상을 생성하는 도우미 함수 */
function createSlopeGeometry(width: number, height: number, depth: number) {
  const shape = new THREE.Shape();
  const halfD = (depth - 0.03) / 2;
  const halfH = (height - 0.015) / 2;
  // 옆면(Z-Y 평면) 단면: 뒤쪽(-Z)이 높고 앞쪽(+Z)으로 비스듬히 내려가는 레고 경사 모양
  shape.moveTo(-halfD, -halfH);
  shape.lineTo(halfD, -halfH);
  shape.lineTo(halfD, -halfH + 0.18); // 앞쪽 끝 얇은 턱
  shape.lineTo(-halfD + 0.88, halfH); // 뒤쪽 1칸 위 평평한 부분 시작
  shape.lineTo(-halfD, halfH);
  shape.closePath();

  const geom = new THREE.ExtrudeGeometry(shape, {
    depth: width - 0.03,
    bevelEnabled: false,
  });
  // Extrude는 +Z로 돌출되므로 -90도 Y회전하여 -Z쪽이 높고 +Z쪽이 경사가 되도록 정렬!
  geom.rotateY(-Math.PI / 2);
  geom.translate((width - 0.03) / 2, 0, 0);
  geom.computeVertexNormals();
  return geom;
}

/**
 * 31종 모든 레고 브릭(기본, 타일, 경사, 꼬깔, 원기둥, 돔, 바퀴, 눈알, 창문, 문, 램프, 나무, 꽃, 안테나, 계기판, 간판)을
 * 진짜 레고처럼 입체적으로 그려주는 컴포넌트
 */
export const LegoBrick: React.FC<LegoBrickProps> = ({
  brick,
  boardSize = BOARD_SIZE,
  isGhost = false,
  isEraseHover = false,
  isSelected = false,
  isProtected = false,
  onPointerDown,
  onPointerUp,
  onPointerMove,
  onPointerOut,
}) => {
  const type = getBrickType(brick.typeId);
  const { w, d, h } = getRotatedSize(type, brick.rotation);

  const worldHeight = h * UNIT_HEIGHT;
  const { cx, cy, cz } = gridToWorldCenter(brick.x, brick.y, brick.z, w, h, d, boardSize);

  // 기본 치수(회전 전) — 내부 그룹을 Y축 회전하여 모든 특수 브릭의 방향을 정확히 맞춥니다
  const bw = type.width;
  const bd = type.depth;

  const displayColor = isEraseHover ? '#FF3B30' : brick.color;
  const transparent = isGhost || Boolean(brick.isTransparent) || isEraseHover;
  const opacity = isGhost ? 0.52 : isEraseHover ? 0.78 : brick.isTransparent ? 0.6 : 1;
  const specialEffect = !isEraseHover ? getSpecialColorEffect(brick.color) : null;
  const matProps = {
    color: displayColor,
    roughness: specialEffect === 'metallic' ? 0.16 : brick.isTransparent ? 0.1 : 0.28,
    metalness: specialEffect === 'metallic' ? 0.85 : brick.isTransparent ? 0.1 : 0.04,
    emissive: specialEffect === 'glow' ? displayColor : '#000000',
    emissiveIntensity: specialEffect === 'glow' ? 0.72 : 0,
    transparent,
    opacity,
  };

  // 경사 브릭 지오메트리 메모이제이션
  const slopeGeom = useMemo(() => {
    if (type.shape !== 'slope' && type.shape !== 'console') return null;
    return createSlopeGeometry(bw, worldHeight, bd);
  }, [type.shape, bw, worldHeight, bd]);

  // 윗면 스터드(돌기) 좌표 계산 (회전 전 로컬 좌표)
  const studPositions = useMemo(() => {
    const positions: [number, number, number][] = [];
    const studY = worldHeight / 2 + 0.09;

    if (type.shape === 'box' || type.shape === 'window' || type.shape === 'door' || type.shape === 'eye' || type.shape === 'sign') {
      for (let ix = 0; ix < bw; ix++) {
        for (let iz = 0; iz < bd; iz++) {
          positions.push([ix - bw / 2 + 0.5, studY, iz - bd / 2 + 0.5]);
        }
      }
    } else if (type.shape === 'slope') {
      // 경사 브릭은 깊이 2칸 이상일 때만 뒤쪽(-Z) 높은 평평한 줄에 스터드가 올라갑니다 (1칸 치즈 경사는 스터드 없음!)
      if (bd >= 2) {
        for (let ix = 0; ix < bw; ix++) {
          positions.push([ix - bw / 2 + 0.5, studY, -bd / 2 + 0.45]);
        }
      }
    } else if (type.shape === 'cylinder') {
      if (bw >= 2 && bd >= 2) {
        for (let ix = 0; ix < bw; ix++) {
          for (let iz = 0; iz < bd; iz++) {
            positions.push([ix - bw / 2 + 0.5, studY, iz - bd / 2 + 0.5]);
          }
        }
      } else {
        positions.push([0, studY, 0]);
      }
    }
    return positions;
  }, [type.shape, bw, bd, worldHeight]);

  // Y축 회전 각도 (rotation 1 = 90도 시계방향)
  const rotY = -brick.rotation * (Math.PI / 2);

  return (
    <group
      position={[cx, cy, cz]}
      rotation={[0, rotY, 0]}
      onPointerDown={isGhost ? undefined : onPointerDown}
      onPointerUp={isGhost ? undefined : onPointerUp}
      onPointerMove={isGhost ? undefined : onPointerMove}
      onPointerOut={isGhost ? undefined : onPointerOut}
    >
      {/* 1. 기본 박스 / 매끈 타일 / 눈알 / 간판 본체 */}
      {(type.shape === 'box' || type.shape === 'tile' || type.shape === 'eye' || type.shape === 'sign') && (
        <mesh castShadow={!isGhost} receiveShadow={!isGhost}>
          <boxGeometry args={[bw - 0.03, worldHeight - 0.015, bd - 0.03]} />
          <meshStandardMaterial {...matProps} />
        </mesh>
      )}

      {/* 2. 눈알 브릭 디테일 (정면 +Z에 귀여운 흰자 + 검은 동공 + 반짝임!) */}
      {type.shape === 'eye' && (
        <group position={[0, 0.02, bd / 2 - 0.005]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.38, 0.38, 0.04, 20]} />
            <meshStandardMaterial color="#FFFFFF" roughness={0.2} transparent={transparent} opacity={opacity} />
          </mesh>
          <mesh position={[0, -0.02, 0.02]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.2, 0.2, 0.04, 18]} />
            <meshStandardMaterial color="#111827" roughness={0.15} transparent={transparent} opacity={opacity} />
          </mesh>
          <mesh position={[0.08, 0.07, 0.035]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.06, 0.06, 0.03, 12]} />
            <meshStandardMaterial color="#FFFFFF" emissive="#FFFFFF" emissiveIntensity={0.4} transparent={transparent} opacity={opacity} />
          </mesh>
        </group>
      )}

      {/* 3. 가게 간판 블록 디테일 (정면 +X/+Z에 하얀 액자판 & 노란 별 포인트!) */}
      {type.shape === 'sign' && (
        <group position={[bw / 2 - 0.005, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
          <mesh>
            <boxGeometry args={[bd - 0.28, worldHeight - 0.28, 0.05]} />
            <meshStandardMaterial color="#FFFFFF" roughness={0.25} transparent={transparent} opacity={opacity} />
          </mesh>
          <mesh position={[0, 0, 0.03]}>
            <boxGeometry args={[bd - 0.55, 0.26, 0.04]} />
            <meshStandardMaterial color="#FFD500" roughness={0.25} transparent={transparent} opacity={opacity} />
          </mesh>
        </group>
      )}

      {/* 4. 경사(지붕/자동차 보닛) 브릭 & 레트로 계기판 */}
      {(type.shape === 'slope' || type.shape === 'console') && slopeGeom && (
        <mesh geometry={slopeGeom} castShadow={!isGhost} receiveShadow={!isGhost}>
          <meshStandardMaterial {...matProps} />
        </mesh>
      )}

      {/* 레트로 계기판 버튼 디테일 */}
      {type.shape === 'console' && (
        <group position={[0, 0.08, 0.16]} rotation={[-0.58, 0, 0]}>
          {/* 초록 액정 화면 */}
          <mesh position={[0, 0.14, 0.02]}>
            <boxGeometry args={[bw - 0.26, 0.34, 0.04]} />
            <meshStandardMaterial color="#7AC70C" emissive="#4CAF50" emissiveIntensity={0.35} />
          </mesh>
          {/* 빨강/노랑/파랑 레트로 버튼 3개 */}
          <mesh position={[-0.24, -0.22, 0.03]}>
            <boxGeometry args={[0.16, 0.16, 0.05]} />
            <meshStandardMaterial color="#E52521" />
          </mesh>
          <mesh position={[0, -0.22, 0.03]}>
            <boxGeometry args={[0.16, 0.16, 0.05]} />
            <meshStandardMaterial color="#FFD500" />
          </mesh>
          <mesh position={[0.24, -0.22, 0.03]}>
            <boxGeometry args={[0.16, 0.16, 0.05]} />
            <meshStandardMaterial color="#29B6F6" />
          </mesh>
        </group>
      )}

      {/* 5. 꼬깔(콘) 브릭 (1×1 및 2×2 큰꼬깔 모두 크기에 맞게 자동 조절!) */}
      {type.shape === 'cone' && (
        <group>
          <mesh castShadow={!isGhost} receiveShadow={!isGhost}>
            <cylinderGeometry
              args={[Math.min(bw, bd) * 0.16, Math.min(bw, bd) * 0.47, worldHeight - 0.02, 22]}
            />
            <meshStandardMaterial {...matProps} />
          </mesh>
          <mesh position={[0, worldHeight / 2 + 0.04, 0]}>
            <cylinderGeometry
              args={[Math.min(bw, bd) * 0.16, Math.min(bw, bd) * 0.16, 0.1, 16]}
            />
            <meshStandardMaterial {...matProps} />
          </mesh>
        </group>
      )}

      {/* 6. 원기둥 브릭 (1×1 및 2×2 큰기둥 모두 크기에 맞게 자동 조절!) */}
      {type.shape === 'cylinder' && (
        <mesh castShadow={!isGhost} receiveShadow={!isGhost}>
          <cylinderGeometry
            args={[Math.min(bw, bd) * 0.47, Math.min(bw, bd) * 0.47, worldHeight - 0.015, 24]}
          />
          <meshStandardMaterial {...matProps} />
        </mesh>
      )}

      {/* 7. 둥근 돔(반구) 브릭 (1×1 둥근캡 & 2×2 둥근돔 모두 바닥에 딱 밀착!) */}
      {type.shape === 'dome' && (
        <group>
          <mesh position={[0, -worldHeight / 2 + 0.12, 0]} castShadow={!isGhost} receiveShadow={!isGhost}>
            <cylinderGeometry args={[Math.min(bw, bd) * 0.48, Math.min(bw, bd) * 0.48, 0.24, 24]} />
            <meshStandardMaterial {...matProps} />
          </mesh>
          <mesh position={[0, -worldHeight / 2 + 0.2, 0]} castShadow={!isGhost} receiveShadow={!isGhost}>
            <sphereGeometry
              args={[Math.min(bw, bd) * 0.47, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2]}
            />
            <meshStandardMaterial {...matProps} />
          </mesh>
        </group>
      )}

      {/* 8. 자동차 바퀴 블록 (타이어 바닥이 항상 바닥판에 100% 딱 붙도록 계산!) */}
      {type.shape === 'wheel' && (() => {
        const wheelR = Math.min(worldHeight * 0.42, bd * 0.28);
        const wheelY = -worldHeight / 2 + wheelR;
        const axleZ = bd * 0.25;
        return (
          <group>
            {/* 위쪽 연결 차대 블록 */}
            <mesh position={[0, worldHeight / 2 - worldHeight * 0.2, 0]} castShadow={!isGhost} receiveShadow={!isGhost}>
              <boxGeometry args={[bw - 0.06, worldHeight * 0.4, bd - 0.06]} />
              <meshStandardMaterial {...matProps} />
            </mesh>
            {/* 앞뒤 2개의 검은 고무 타이어 + 은색 휠 */}
            {[-axleZ, axleZ].map((zOff, i) => (
              <group key={i} position={[0, wheelY, zOff]}>
                <mesh rotation={[0, 0, Math.PI / 2]} castShadow={!isGhost}>
                  <cylinderGeometry args={[wheelR, wheelR, bw + 0.12, 22]} />
                  <meshStandardMaterial color="#1F2429" roughness={0.75} transparent={transparent} opacity={opacity} />
                </mesh>
                <mesh rotation={[0, 0, Math.PI / 2]}>
                  <cylinderGeometry args={[wheelR * 0.54, wheelR * 0.54, bw + 0.16, 16]} />
                  <meshStandardMaterial color="#CBD5E1" metalness={0.5} roughness={0.25} transparent={transparent} opacity={opacity} />
                </mesh>
              </group>
            ))}
          </group>
        );
      })()}

      {/* 9. 유리 창문 브릭 (창틀 + 투명 유리) */}
      {type.shape === 'window' && (
        <group>
          {/* 상·하·좌·우 창틀 */}
          <mesh position={[0, worldHeight / 2 - 0.1, 0]} castShadow={!isGhost}>
            <boxGeometry args={[bw - 0.04, 0.2, bd - 0.04]} />
            <meshStandardMaterial {...matProps} />
          </mesh>
          <mesh position={[0, -worldHeight / 2 + 0.1, 0]} castShadow={!isGhost}>
            <boxGeometry args={[bw - 0.04, 0.2, bd - 0.04]} />
            <meshStandardMaterial {...matProps} />
          </mesh>
          <mesh position={[0, 0, -bd / 2 + 0.12]} castShadow={!isGhost}>
            <boxGeometry args={[bw - 0.04, worldHeight - 0.02, 0.22]} />
            <meshStandardMaterial {...matProps} />
          </mesh>
          <mesh position={[0, 0, bd / 2 - 0.12]} castShadow={!isGhost}>
            <boxGeometry args={[bw - 0.04, worldHeight - 0.02, 0.22]} />
            <meshStandardMaterial {...matProps} />
          </mesh>
          {/* 반짝이는 투명 유리판 */}
          <mesh>
            <boxGeometry args={[0.14, worldHeight - 0.24, bd - 0.28]} />
            <meshStandardMaterial color="#8BE9FD" transparent opacity={0.5} roughness={0.08} metalness={0.15} />
          </mesh>
        </group>
      )}

      {/* 10. 2층 높이 출입문 브릭 (문틀 + 문짝 + 작은 유리 + 금색 손잡이!) */}
      {type.shape === 'door' && (
        <group>
          {/* 문틀 상단 & 양 기둥 */}
          <mesh position={[0, worldHeight / 2 - 0.12, 0]} castShadow={!isGhost}>
            <boxGeometry args={[bw - 0.04, 0.24, bd - 0.04]} />
            <meshStandardMaterial color="#E2E8F0" roughness={0.35} transparent={transparent} opacity={opacity} />
          </mesh>
          <mesh position={[0, 0, -bd / 2 + 0.11]} castShadow={!isGhost}>
            <boxGeometry args={[bw - 0.04, worldHeight - 0.02, 0.2]} />
            <meshStandardMaterial color="#E2E8F0" roughness={0.35} transparent={transparent} opacity={opacity} />
          </mesh>
          <mesh position={[0, 0, bd / 2 - 0.11]} castShadow={!isGhost}>
            <boxGeometry args={[bw - 0.04, worldHeight - 0.02, 0.2]} />
            <meshStandardMaterial color="#E2E8F0" roughness={0.35} transparent={transparent} opacity={opacity} />
          </mesh>
          {/* 문짝 하단 */}
          <mesh position={[0, -worldHeight * 0.22, 0]} castShadow={!isGhost}>
            <boxGeometry args={[0.26, worldHeight * 0.52, bd - 0.26]} />
            <meshStandardMaterial {...matProps} />
          </mesh>
          {/* 문짝 상단 유리 */}
          <mesh position={[0, worldHeight * 0.22, 0]}>
            <boxGeometry args={[0.14, worldHeight * 0.38, bd - 0.34]} />
            <meshStandardMaterial color="#8BE9FD" transparent opacity={0.5} roughness={0.08} />
          </mesh>
          {/* 금색 문손잡이 */}
          <mesh position={[0.18, -0.05, 0.42]}>
            <sphereGeometry args={[0.09, 12, 12]} />
            <meshStandardMaterial color="#FACC15" metalness={0.6} roughness={0.2} />
          </mesh>
          <mesh position={[-0.18, -0.05, 0.42]}>
            <sphereGeometry args={[0.09, 12, 12]} />
            <meshStandardMaterial color="#FACC15" metalness={0.6} roughness={0.2} />
          </mesh>
        </group>
      )}

      {/* 11. 반짝이는 경광등 / 램프 */}
      {type.shape === 'lamp' && (
        <group>
          <mesh position={[0, -worldHeight / 2 + 0.12, 0]} castShadow={!isGhost}>
            <cylinderGeometry args={[0.42, 0.44, 0.24, 18]} />
            <meshStandardMaterial color="#CBD5E1" roughness={0.3} transparent={transparent} opacity={opacity} />
          </mesh>
          <mesh position={[0, 0.08, 0]} castShadow={!isGhost}>
            <cylinderGeometry args={[0.32, 0.36, worldHeight - 0.24, 18]} />
            <meshStandardMaterial
              color={displayColor}
              emissive={displayColor}
              emissiveIntensity={0.45}
              transparent
              opacity={isGhost ? 0.45 : 0.78}
              roughness={0.1}
            />
          </mesh>
        </group>
      )}

      {/* 12. 미니 나무 장식 */}
      {type.shape === 'tree' && (
        <group>
          {/* 갈색 줄기 */}
          <mesh position={[0, -worldHeight / 2 + 0.35, 0]} castShadow={!isGhost}>
            <cylinderGeometry args={[0.18, 0.22, 0.7, 14]} />
            <meshStandardMaterial color="#7C4A27" roughness={0.6} transparent={transparent} opacity={opacity} />
          </mesh>
          {/* 3단 소나무 잎 (선택한 색으로 벚꽃나무·가을나무·초록나무 모두 표현 가능!) */}
          <mesh position={[0, -0.1, 0]} castShadow={!isGhost}>
            <coneGeometry args={[0.56, 0.75, 16]} />
            <meshStandardMaterial {...matProps} />
          </mesh>
          <mesh position={[0, 0.32, 0]} castShadow={!isGhost}>
            <coneGeometry args={[0.45, 0.68, 16]} />
            <meshStandardMaterial {...matProps} />
          </mesh>
          <mesh position={[0, 0.7, 0]} castShadow={!isGhost}>
            <coneGeometry args={[0.3, 0.55, 16]} />
            <meshStandardMaterial {...matProps} />
          </mesh>
        </group>
      )}

      {/* 13. 꽃 장식 */}
      {type.shape === 'flower' && (
        <group>
          <mesh position={[0, -worldHeight / 2 + 0.2, 0]} castShadow={!isGhost}>
            <cylinderGeometry args={[0.12, 0.16, 0.4, 12]} />
            <meshStandardMaterial color="#2E7D32" roughness={0.5} transparent={transparent} opacity={opacity} />
          </mesh>
          {/* 가운데 노란 꽃술 */}
          <mesh position={[0, 0.12, 0]} castShadow={!isGhost}>
            <cylinderGeometry args={[0.16, 0.16, 0.18, 14]} />
            <meshStandardMaterial color="#FFD500" roughness={0.3} transparent={transparent} opacity={opacity} />
          </mesh>
          {/* 5개 꽃잎 */}
          {[0, 1, 2, 3, 4].map((idx) => {
            const angle = (idx * Math.PI * 2) / 5;
            return (
              <mesh
                key={idx}
                position={[Math.cos(angle) * 0.26, 0.1, Math.sin(angle) * 0.26]}
                castShadow={!isGhost}
              >
                <sphereGeometry args={[0.16, 12, 12]} />
                <meshStandardMaterial {...matProps} />
              </mesh>
            );
          })}
        </group>
      )}

      {/* 14. 레이더 안테나 */}
      {type.shape === 'antenna' && (
        <group>
          <mesh position={[0, -worldHeight / 2 + 0.16, 0]} castShadow={!isGhost}>
            <boxGeometry args={[0.85, 0.32, 0.85]} />
            <meshStandardMaterial {...matProps} />
          </mesh>
          <mesh position={[0, 0.12, 0]} castShadow={!isGhost}>
            <cylinderGeometry args={[0.07, 0.1, worldHeight - 0.4, 12]} />
            <meshStandardMaterial color="#CBD5E1" metalness={0.5} roughness={0.25} transparent={transparent} opacity={opacity} />
          </mesh>
          <mesh position={[0, worldHeight / 2 - 0.12, 0]} castShadow={!isGhost}>
            <sphereGeometry args={[0.2, 14, 14]} />
            <meshStandardMaterial color={displayColor} emissive={displayColor} emissiveIntensity={0.35} transparent={transparent} opacity={opacity} />
          </mesh>
        </group>
      )}

      {/* 15~23. 코드 분할된 3D 피규어·자동차·특수 부품들 */}
      <Suspense fallback={null}>
        {/* 15. 상황별 3D 레고 미니피규어 10종! */}
        {type.shape === 'figure' && (
          <LegoMinifigure
            typeId={brick.typeId}
            customColor={brick.color}
            isGhost={isGhost}
            isEraseHover={isEraseHover}
          />
        )}

        {/* 16. 마인크래프트 레고 피규어 · 몹 · 동물 · TNT 24종! */}
        {type.shape === 'mc_fig' && (
          <MinecraftFigure
            typeId={brick.typeId}
            isGhost={isGhost}
            isEraseHover={isEraseHover}
          />
        )}

        {/* 17. 슈퍼히어로 레고 미니피규어 10종! */}
        {type.shape === 'hero_fig' && (
          <HeroFigure
            typeId={brick.typeId}
            isGhost={isGhost}
            isEraseHover={isEraseHover}
          />
        )}

        {/* 18. 동물 코스튬 레고 미니피규어 12종! */}
        {type.shape === 'animal_fig' && (
          <AnimalCostumeFigure
            typeId={brick.typeId}
            isGhost={isGhost}
            isEraseHover={isEraseHover}
          />
        )}

        {/* 19. 레고 미니피겨 시리즈(CMF) 레전드 16종 (레슬링 챔피언 포함!) */}
        {type.shape === 'cmf_fig' && (
          <CmfFigure
            typeId={brick.typeId}
            isGhost={isGhost}
            isEraseHover={isEraseHover}
          />
        )}

        {/* 20. 레고 레이서 (LEGO Racers) 10종! */}
        {type.shape === 'racer_item' && (
          <LegoRacerItem
            typeId={brick.typeId}
            isGhost={isGhost}
            isEraseHover={isEraseHover}
          />
        )}

        {/* 21. 레고 시티 (LEGO City) 12종! */}
        {type.shape === 'city_item' && (
          <LegoCityItem
            typeId={brick.typeId}
            isGhost={isGhost}
            isEraseHover={isEraseHover}
          />
        )}

        {/* 22. 레고 닌자고 (LEGO Ninjago) 22종! */}
        {type.shape === 'ninjago_item' && (
          <NinjagoItem
            typeId={brick.typeId}
            isGhost={isGhost}
            isEraseHover={isEraseHover}
          />
        )}

        {/* 22-2. 레고 쥬라기 월드 도미니언 22종! */}
        {type.shape === 'jurassic_item' && (
          <JurassicItem
            typeId={brick.typeId}
            isGhost={isGhost}
            isEraseHover={isEraseHover}
          />
        )}

        {/* 22-3. 레고 포켓몬 시리즈 16종! */}
        {type.shape === 'pokemon_item' && (
          <PokemonItem
            typeId={brick.typeId}
            isGhost={isGhost}
            isEraseHover={isEraseHover}
          />
        )}

        {/* 23. 확장 경사·탈것·꾸미기 특수 브릭 18종! */}
        {type.shape === 'extra_part' && (
          <ExtraSpecialBrick
            typeId={brick.typeId}
            color={displayColor}
            bw={bw}
            bd={bd}
            worldHeight={worldHeight}
            isGhost={isGhost}
            isEraseHover={isEraseHover}
          />
        )}
      </Suspense>

      {/* 🧭 방향 화살표: 피규어·자동차·눈알·경사 브릭을 놓을 때 앞(+Z) 방향을 미리보기로 표시! */}
      {isGhost && DIRECTIONAL_SHAPES.has(type.shape) && (
        <group position={[0, -worldHeight / 2 + 0.12, bd / 2 + 0.55]}>
          {/* 화살표 몸통 */}
          <mesh position={[0, 0, -0.18]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.1, 0.1, 0.45, 10]} />
            <meshBasicMaterial color="#FFD502" />
          </mesh>
          {/* 화살표 머리 (+Z 앞쪽을 가리킴) */}
          <mesh position={[0, 0, 0.22]} rotation={[Math.PI / 2, 0, 0]}>
            <coneGeometry args={[0.28, 0.48, 12]} />
            <meshBasicMaterial color="#E3000B" />
          </mesh>
        </group>
      )}

      {/* ✨ 다중 선택(여러 개 선택) 모드에서 선택된 브릭을 밝은 하늘색 테두리로 강조! */}
      {isSelected && !isGhost && (
        <mesh>
          <boxGeometry args={[bw + 0.08, worldHeight + 0.08, bd + 0.08]} />
          <meshBasicMaterial color="#38BDF8" wireframe />
        </mesh>
      )}

      {/* 🛡️ 놀기 모드에서 부서지지 않게 보호(잠금)된 브릭을 에메랄드 방패 테두리로 표시! */}
      {isProtected && !isGhost && (
        <mesh>
          <boxGeometry args={[bw + 0.1, worldHeight + 0.1, bd + 0.1]} />
          <meshBasicMaterial color="#10B981" wireframe />
        </mesh>
      )}

      {/* 브릭 윗면의 동그란 레고 돌기(스터드)들 */}
      {studPositions.map((pos, idx) => (
        <mesh key={idx} position={pos} castShadow={!isGhost} receiveShadow={!isGhost}>
          <cylinderGeometry args={[0.31, 0.31, 0.18, 18]} />
          <meshStandardMaterial {...matProps} />
        </mesh>
      ))}
    </group>
  );
};
