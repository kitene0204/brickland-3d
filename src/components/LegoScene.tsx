import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, type ThreeEvent, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import {
  BOARD_SIZE,
  type CameraPreset,
  getBrickType,
  getRotatedSize,
  type PlacedBrick,
  UNIT_HEIGHT,
} from '../types/brick';
import { findAvailableY, useBrickStore } from '../store/useBrickStore';
import { getBlueprintById } from '../data/blueprints';
import { LegoBrick } from './LegoBrick';
import { BlueprintGuideBrick } from './BlueprintGuideBrick';

/** 원터치 시점 버튼별 카메라 목표 위치 (앞/뒤/좌/우/위/기본/대작용 와이드) */
const CAMERA_PRESETS: Record<CameraPreset, [number, number, number]> = {
  default: [15, 14, 15],
  wide: [21, 19, 21],
  front: [0, 9, 24],
  back: [0, 9, -24],
  left: [-24, 9, 0],
  right: [24, 9, 0],
  top: [0.01, 28, 0.01],
};

/**
 * 360도 카메라 회전, 아이패드 터치 줌, 원터치 시점 이동 애니메이션을 담당하는 컴포넌트
 */
const CameraRig: React.FC = () => {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const { camera } = useThree();

  const cameraPreset = useBrickStore((s) => s.cameraPreset);
  const cameraTrigger = useBrickStore((s) => s.cameraTrigger);
  const autoRotate = useBrickStore((s) => s.autoRotate);

  // 부드러운 카메라 이동 목표 좌표
  const targetPosRef = useRef<THREE.Vector3 | null>(null);
  const targetLookAtRef = useRef<THREE.Vector3>(new THREE.Vector3(0, 1.5, 0));

  useEffect(() => {
    if (cameraTrigger === 0) return; // 초기 로딩 시에는 기본 위치 유지
    const [x, y, z] = CAMERA_PRESETS[cameraPreset];
    targetPosRef.current = new THREE.Vector3(x, y, z);
  }, [cameraPreset, cameraTrigger]);

  useFrame((_, delta) => {
    if (targetPosRef.current && controlsRef.current) {
      // 시점 버튼을 누르면 카메라가 부드럽게 미끄러지듯 이동합니다
      const step = Math.min(1, delta * 7);
      camera.position.lerp(targetPosRef.current, step);
      controlsRef.current.target.lerp(targetLookAtRef.current, step);
      controlsRef.current.update();

      if (camera.position.distanceTo(targetPosRef.current) < 0.08) {
        camera.position.copy(targetPosRef.current);
        targetPosRef.current = null;
      }
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enableDamping
      dampingFactor={0.08}
      autoRotate={autoRotate}
      autoRotateSpeed={2.2}
      minDistance={6}
      maxDistance={58}
      maxPolarAngle={Math.PI / 2 - 0.04} // 바닥 아래로 카메라가 파고들지 않게 제한
      target={[0, 2.5, 0]}
      onStart={() => {
        // 사용자가 직접 손가락/마우스로 돌리기 시작하면 시점 이동 애니메이션을 즉시 양보합니다
        targetPosRef.current = null;
      }}
    />
  );
};

/**
 * 16x16 초록색 레고 바닥판 (InstancedMesh로 256개 돌기를 아이패드에서도 가볍게 렌더링!)
 */
const LegoBaseplate: React.FC<{
  onPointerDown: (e: ThreeEvent<PointerEvent>) => void;
  onPointerUp: (e: ThreeEvent<PointerEvent>) => void;
  onPointerMove: (e: ThreeEvent<PointerEvent>) => void;
  onPointerOut: () => void;
}> = ({ onPointerDown, onPointerUp, onPointerMove, onPointerOut }) => {
  const studMeshRef = useRef<THREE.InstancedMesh>(null);

  const totalStuds = BOARD_SIZE * BOARD_SIZE;

  useEffect(() => {
    if (!studMeshRef.current) return;
    const dummy = new THREE.Object3D();
    const half = BOARD_SIZE / 2;
    let index = 0;

    for (let x = 0; x < BOARD_SIZE; x++) {
      for (let z = 0; z < BOARD_SIZE; z++) {
        dummy.position.set(x - half + 0.5, 0.07, z - half + 0.5);
        dummy.updateMatrix();
        studMeshRef.current.setMatrixAt(index++, dummy.matrix);
      }
    }
    studMeshRef.current.instanceMatrix.needsUpdate = true;
  }, []);

  return (
    <group>
      {/* 초록색 기본 바닥판 */}
      <mesh
        position={[0, -0.2, 0]}
        receiveShadow
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerMove={onPointerMove}
        onPointerOut={onPointerOut}
      >
        <boxGeometry args={[BOARD_SIZE, 0.4, BOARD_SIZE]} />
        <meshStandardMaterial color="#4CAF50" roughness={0.4} />
      </mesh>

      {/* 바닥판 테두리 (깔끔한 장난감 받침대 느낌) */}
      <mesh position={[0, -0.32, 0]} receiveShadow>
        <boxGeometry args={[BOARD_SIZE + 0.5, 0.24, BOARD_SIZE + 0.5]} />
        <meshStandardMaterial color="#388E3C" roughness={0.5} />
      </mesh>

      {/* 바닥판 위의 256개 레고 스터드 돌기 (클릭 이벤트를 통과시켜 바닥판이 정확히 감지하도록 함) */}
      <instancedMesh
        ref={studMeshRef}
        args={[undefined, undefined, totalStuds]}
        receiveShadow
        raycast={() => null}
      >
        <cylinderGeometry args={[0.3, 0.3, 0.14, 14]} />
        <meshStandardMaterial color="#57BC5B" roughness={0.35} />
      </instancedMesh>
    </group>
  );
};

/**
 * 실제 브릭 조립·삭제·미리보기를 처리하는 3D 월드 내부 컴포넌트
 */
const LegoWorld: React.FC = () => {
  const bricks = useBrickStore((s) => s.bricks);
  const selectedTypeId = useBrickStore((s) => s.selectedTypeId);
  const selectedColor = useBrickStore((s) => s.selectedColor);
  const selectedTransparent = useBrickStore((s) => s.selectedTransparent);
  const rotation = useBrickStore((s) => s.rotation);
  const toolMode = useBrickStore((s) => s.toolMode);
  const placeBrick = useBrickStore((s) => s.placeBrick);
  const removeBrick = useBrickStore((s) => s.removeBrick);
  const pickBrick = useBrickStore((s) => s.pickBrick);

  // 조립도 미션 상태 구독
  const activeBlueprintId = useBrickStore((s) => s.activeBlueprintId);
  const currentStepIndex = useBrickStore((s) => s.currentStepIndex);
  const missionCompleted = useBrickStore((s) => s.missionCompleted);
  const placeCurrentMissionStep = useBrickStore((s) => s.placeCurrentMissionStep);

  const activeBlueprint = getBlueprintById(activeBlueprintId);
  const currentMissionStep =
    activeBlueprint && !missionCompleted
      ? activeBlueprint.steps[currentStepIndex] ?? null
      : null;
  const isMissionBuilding = Boolean(currentMissionStep);

  // PC 마우스 호버 시 반투명 미리보기(고스트 브릭) 위치 상태
  const [ghostPos, setGhostPos] = useState<{ x: number; y: number; z: number } | null>(null);
  // 지우개 모드에서 가리킨 브릭 ID
  const [hoveredEraseId, setHoveredEraseId] = useState<string | null>(null);

  // 아이패드 터치 오작동 방지: 손가락이 닿은 시작 좌표를 기억합니다
  const pointerDownPos = useRef<{ x: number; y: number } | null>(null);

  /** 클릭/터치한 3D 좌표(point)와 표면 방향(normal)을 바탕으로 새 브릭의 격자(x, y, z) 계산 */
  const computeTargetGrid = (point: THREE.Vector3, normal?: THREE.Vector3) => {
    const type = getBrickType(selectedTypeId);
    const { w, d, h } = getRotatedSize(type, rotation);
    const half = BOARD_SIZE / 2;

    // 표면에서 바깥쪽으로 아주 살짝 밀어내어 옆면이나 윗면에 자연스럽게 붙도록 계산
    const offsetPoint = point.clone();
    if (normal) {
      offsetPoint.addScaledVector(normal, 0.08);
    }

    const rawX = Math.floor(offsetPoint.x + half - w / 2 + 0.5);
    const rawZ = Math.floor(offsetPoint.z + half - d / 2 + 0.5);
    const x = Math.max(0, Math.min(BOARD_SIZE - w, rawX));
    const z = Math.max(0, Math.min(BOARD_SIZE - d, rawZ));

    const preferredMinY = Math.max(0, Math.floor(offsetPoint.y / UNIT_HEIGHT));
    const y = findAvailableY(bricks, x, z, w, h, d, preferredMinY);

    return { x, y, z };
  };

  /** 짧은 탭(Tap)인지, 화면 회전 드래그(Drag)인지 판별합니다 (8px 이내만 탭으로 인정) */
  const isShortTap = (e: ThreeEvent<PointerEvent>) => {
    if (!pointerDownPos.current) return false;
    const dx = e.clientX - pointerDownPos.current.x;
    const dy = e.clientY - pointerDownPos.current.y;
    return Math.hypot(dx, dy) <= 8;
  };

  const handlePointerDown = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    pointerDownPos.current = { x: e.clientX, y: e.clientY };
  };

  /** 바닥판 탭 시 브릭 놓기 */
  const handleBoardPointerUp = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    if (!isShortTap(e)) return;
    if (toolMode !== 'build' || isMissionBuilding) return;

    const { x, y, z } = computeTargetGrid(e.point, e.face?.normal);
    placeBrick(x, z, y);
  };

  /** 바닥판 위 마우스 이동 시 반투명 미리보기 표시 (터치 기기에서는 불필요하므로 mouse일 때만) */
  const handleBoardPointerMove = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    if (toolMode !== 'build' || isMissionBuilding || e.pointerType === 'touch') {
      if (ghostPos) setGhostPos(null);
      return;
    }
    const target = computeTargetGrid(e.point, e.face?.normal);
    setGhostPos(target);
  };

  /** 이미 놓인 브릭을 탭했을 때 (조립 / 지우개 / 스포이드 모드별 동작) */
  const handleBrickPointerUp = (brick: PlacedBrick, e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    if (!isShortTap(e)) return;

    if (toolMode === 'view' || isMissionBuilding) return; // 구경 모드 또는 미션 진행 중에는 실수 방지
    if (toolMode === 'erase') {
      removeBrick(brick.id);
      setHoveredEraseId(null);
      return;
    }
    if (toolMode === 'pick') {
      pickBrick(brick);
      return;
    }
    if (toolMode === 'build') {
      const worldNormal = e.face?.normal
        ? e.face.normal.clone().transformDirection(e.object.matrixWorld)
        : new THREE.Vector3(0, 1, 0);
      const { x, y, z } = computeTargetGrid(e.point, worldNormal);
      placeBrick(x, z, y);
    }
  };

  const handleBrickPointerMove = (brick: PlacedBrick, e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    if (e.pointerType === 'touch') return;

    if (toolMode === 'erase') {
      setHoveredEraseId(brick.id);
      setGhostPos(null);
      return;
    }
    if (toolMode === 'build') {
      setHoveredEraseId(null);
      const worldNormal = e.face?.normal
        ? e.face.normal.clone().transformDirection(e.object.matrixWorld)
        : new THREE.Vector3(0, 1, 0);
      const target = computeTargetGrid(e.point, worldNormal);
      setGhostPos(target);
    }
  };

  const ghostBrick: PlacedBrick | null = useMemo(() => {
    if (!ghostPos || toolMode !== 'build') return null;
    return {
      id: 'ghost_preview',
      typeId: selectedTypeId,
      x: ghostPos.x,
      y: ghostPos.y,
      z: ghostPos.z,
      rotation,
      color: selectedColor,
      isTransparent: selectedTransparent,
    };
  }, [ghostPos, toolMode, selectedTypeId, rotation, selectedColor, selectedTransparent]);

  return (
    <>
      {/* 밝고 화사한 하늘빛 배경 */}
      <color attach="background" args={['#DFF2FF']} />
      <fog attach="fog" args={['#DFF2FF', 36, 75]} />

      {/* 레고 색감을 선명하고 입체적으로 살려주는 3점 조명 */}
      <ambientLight intensity={0.75} />
      <hemisphereLight args={['#FFFFFF', '#B2DFDB', 0.45]} />
      <directionalLight
        position={[14, 24, 16]}
        intensity={1.15}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-near={1}
        shadow-camera-far={60}
        shadow-camera-left={-14}
        shadow-camera-right={14}
        shadow-camera-top={14}
        shadow-camera-bottom={-14}
        shadow-bias={-0.0005}
      />
      <directionalLight position={[-12, 10, -10]} intensity={0.35} />

      {/* 360도 카메라 컨트롤 및 시점 프리셋 애니메이션 */}
      <CameraRig />

      {/* 16x16 레고 바닥판 */}
      <LegoBaseplate
        onPointerDown={handlePointerDown}
        onPointerUp={handleBoardPointerUp}
        onPointerMove={handleBoardPointerMove}
        onPointerOut={() => setGhostPos(null)}
      />

      {/* 아이가 조립한 모든 3D 레고 브릭들 */}
      {bricks.map((brick) => (
        <LegoBrick
          key={brick.id}
          brick={brick}
          isEraseHover={toolMode === 'erase' && hoveredEraseId === brick.id}
          onPointerDown={handlePointerDown}
          onPointerUp={(e) => handleBrickPointerUp(brick, e)}
          onPointerMove={(e) => handleBrickPointerMove(brick, e)}
          onPointerOut={() => setHoveredEraseId((curr) => (curr === brick.id ? null : curr))}
        />
      ))}

      {/* 조립도 미션 진행 중일 때 반짝이는 3D 가이드 브릭 표시 */}
      {currentMissionStep && (
        <BlueprintGuideBrick
          step={currentMissionStep}
          onPlaceStep={placeCurrentMissionStep}
        />
      )}

      {/* PC 마우스 호버 시 반투명 미리보기 브릭 (자유 조립 모드 전용) */}
      {!isMissionBuilding && ghostBrick && <LegoBrick brick={ghostBrick} isGhost />}
    </>
  );
};

/**
 * 전체 화면을 채우는 3D 캔버스 래퍼 (아이패드 터치 스크롤 차단 적용)
 */
export const LegoScene: React.FC = () => {
  return (
    <div className="w-full h-full touch-none">
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [15, 14, 15], fov: 42, near: 0.1, far: 120 }}
        gl={{ antialias: true, preserveDrawingBuffer: true }}
      >
        <LegoWorld />
      </Canvas>
    </div>
  );
};
