import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, type ThreeEvent, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import {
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

/** 바닥판 크기(16/24/32)에 따라 카메라 거리를 알맞게 계산하는 도우미 함수 */
function getCameraPositionForPreset(preset: CameraPreset, boardSize: number): [number, number, number] {
  const scale = boardSize / 16; // 16->1.0, 24->1.5, 32->2.0
  switch (preset) {
    case 'wide':
      return [20 * Math.max(1, scale * 0.85), 18 * Math.max(1, scale * 0.85), 20 * Math.max(1, scale * 0.85)];
    case 'front':
      return [0, 9 * scale, 23 * scale];
    case 'back':
      return [0, 9 * scale, -23 * scale];
    case 'left':
      return [-23 * scale, 9 * scale, 0];
    case 'right':
      return [23 * scale, 9 * scale, 0];
    case 'top':
      return [0.01, 27 * scale, 0.01];
    case 'default':
    default:
      return [15 * scale, 14 * scale, 15 * scale];
  }
}

/**
 * 360도 카메라 회전, 아이패드 터치 줌, 원터치 시점 이동 애니메이션을 담당하는 컴포넌트
 */
const CameraRig: React.FC = () => {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const { camera } = useThree();

  const boardSize = useBrickStore((s) => s.boardSize);
  const toolMode = useBrickStore((s) => s.toolMode);
  const cameraPreset = useBrickStore((s) => s.cameraPreset);
  const cameraTrigger = useBrickStore((s) => s.cameraTrigger);
  const autoRotate = useBrickStore((s) => s.autoRotate);

  const targetPosRef = useRef<THREE.Vector3 | null>(null);
  const targetLookAtRef = useRef<THREE.Vector3>(new THREE.Vector3(0, 2.5, 0));

  useEffect(() => {
    if (cameraTrigger === 0) return;
    const [x, y, z] = getCameraPositionForPreset(cameraPreset, boardSize);
    targetPosRef.current = new THREE.Vector3(x, y, z);
  }, [cameraPreset, cameraTrigger, boardSize]);

  useFrame((_, delta) => {
    if (targetPosRef.current && controlsRef.current) {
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

  // '이동(pan)' 모드일 때는 한 손가락 드래그 / 마우스 왼쪽 드래그로 지도처럼 패닝(상하좌우 이동)!
  const isPanMode = toolMode === 'pan';

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enableDamping
      dampingFactor={0.08}
      enablePan
      panSpeed={1.25}
      screenSpacePanning={false}
      mouseButtons={{
        LEFT: isPanMode ? THREE.MOUSE.PAN : THREE.MOUSE.ROTATE,
        MIDDLE: THREE.MOUSE.DOLLY,
        RIGHT: isPanMode ? THREE.MOUSE.ROTATE : THREE.MOUSE.PAN,
      }}
      touches={{
        ONE: isPanMode ? THREE.TOUCH.PAN : THREE.TOUCH.ROTATE,
        TWO: THREE.TOUCH.DOLLY_PAN,
      }}
      autoRotate={autoRotate}
      autoRotateSpeed={2.2}
      minDistance={6}
      maxDistance={Math.max(58, boardSize * 2.5)}
      maxPolarAngle={Math.PI / 2 - 0.04}
      target={[0, 2.5, 0]}
      onStart={() => {
        targetPosRef.current = null;
      }}
    />
  );
};

/**
 * 가변 크기(16×16 / 24×24 / 32×32) 초록색 레고 바닥판
 * InstancedMesh를 사용해 32×32(돌기 1,024개)도 아이패드에서 부드럽게 60fps로 렌더링됩니다!
 */
const LegoBaseplate: React.FC<{
  boardSize: number;
  onPointerDown: (e: ThreeEvent<PointerEvent>) => void;
  onPointerUp: (e: ThreeEvent<PointerEvent>) => void;
  onPointerMove: (e: ThreeEvent<PointerEvent>) => void;
  onPointerOut: () => void;
}> = ({ boardSize, onPointerDown, onPointerUp, onPointerMove, onPointerOut }) => {
  const studMeshRef = useRef<THREE.InstancedMesh>(null);
  const totalStuds = boardSize * boardSize;

  useEffect(() => {
    if (!studMeshRef.current) return;
    const dummy = new THREE.Object3D();
    const half = boardSize / 2;
    let index = 0;

    for (let x = 0; x < boardSize; x++) {
      for (let z = 0; z < boardSize; z++) {
        dummy.position.set(x - half + 0.5, 0.07, z - half + 0.5);
        dummy.updateMatrix();
        studMeshRef.current.setMatrixAt(index++, dummy.matrix);
      }
    }
    studMeshRef.current.instanceMatrix.needsUpdate = true;
  }, [boardSize]);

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
        <boxGeometry args={[boardSize, 0.4, boardSize]} />
        <meshStandardMaterial color="#4CAF50" roughness={0.4} />
      </mesh>

      {/* 바닥판 테두리 */}
      <mesh position={[0, -0.32, 0]} receiveShadow>
        <boxGeometry args={[boardSize + 0.6, 0.24, boardSize + 0.6]} />
        <meshStandardMaterial color="#388E3C" roughness={0.5} />
      </mesh>

      {/* 바닥판 위 레고 스터드 돌기들 (48x48, 64x64에서도 가볍게 세그먼트 최적화!) */}
      <instancedMesh
        key={boardSize}
        ref={studMeshRef}
        args={[undefined, undefined, totalStuds]}
        receiveShadow
        raycast={() => null}
      >
        <cylinderGeometry args={[0.3, 0.3, 0.14, boardSize >= 48 ? 10 : 14]} />
        <meshStandardMaterial color="#57BC5B" roughness={0.35} />
      </instancedMesh>
    </group>
  );
};

/**
 * 실제 브릭 조립·삭제·미리보기·조립도 가이드를 처리하는 3D 월드 내부 컴포넌트
 */
const LegoWorld: React.FC = () => {
  const boardSize = useBrickStore((s) => s.boardSize);
  const bricks = useBrickStore((s) => s.bricks);
  const selectedTypeId = useBrickStore((s) => s.selectedTypeId);
  const selectedColor = useBrickStore((s) => s.selectedColor);
  const selectedTransparent = useBrickStore((s) => s.selectedTransparent);
  const rotation = useBrickStore((s) => s.rotation);
  const toolMode = useBrickStore((s) => s.toolMode);
  const placeBrick = useBrickStore((s) => s.placeBrick);
  const removeBrick = useBrickStore((s) => s.removeBrick);
  const pickBrick = useBrickStore((s) => s.pickBrick);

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

  const [ghostPos, setGhostPos] = useState<{ x: number; y: number; z: number } | null>(null);
  const [hoveredEraseId, setHoveredEraseId] = useState<string | null>(null);
  const pointerDownPos = useRef<{ x: number; y: number } | null>(null);

  /** 클릭/터치한 3D 좌표를 현재 바닥판 크기 기준 격자(x, y, z)로 변환 */
  const computeTargetGrid = (point: THREE.Vector3, normal?: THREE.Vector3) => {
    const type = getBrickType(selectedTypeId);
    const { w, d, h } = getRotatedSize(type, rotation);
    const half = boardSize / 2;

    const offsetPoint = point.clone();
    if (normal) {
      offsetPoint.addScaledVector(normal, 0.08);
    }

    const rawX = Math.floor(offsetPoint.x + half - w / 2 + 0.5);
    const rawZ = Math.floor(offsetPoint.z + half - d / 2 + 0.5);
    const x = Math.max(0, Math.min(boardSize - w, rawX));
    const z = Math.max(0, Math.min(boardSize - d, rawZ));

    const preferredMinY = Math.max(0, Math.floor(offsetPoint.y / UNIT_HEIGHT));
    const y = findAvailableY(bricks, x, z, w, h, d, preferredMinY);

    return { x, y, z };
  };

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

  const handleBoardPointerUp = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    if (!isShortTap(e)) return;
    if (toolMode !== 'build' || isMissionBuilding) return;

    const { x, y, z } = computeTargetGrid(e.point, e.face?.normal);
    placeBrick(x, z, y);
  };

  const handleBoardPointerMove = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    if (toolMode !== 'build' || isMissionBuilding || e.pointerType === 'touch') {
      if (ghostPos) setGhostPos(null);
      return;
    }
    const target = computeTargetGrid(e.point, e.face?.normal);
    setGhostPos(target);
  };

  const handleBrickPointerUp = (brick: PlacedBrick, e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    if (!isShortTap(e)) return;

    if (toolMode === 'view' || toolMode === 'pan' || isMissionBuilding) return;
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

  // 바닥판 크기에 맞춰 그림자 범위와 안개 거리를 동적으로 넓혀줍니다
  const shadowExtent = boardSize * 0.85;
  const fogNear = Math.max(55, boardSize * 2.4);
  const fogFar = Math.max(130, boardSize * 5.2);

  return (
    <>
      <color attach="background" args={['#DFF2FF']} />
      <fog attach="fog" args={['#DFF2FF', fogNear, fogFar]} />

      <ambientLight intensity={0.75} />
      <hemisphereLight args={['#FFFFFF', '#B2DFDB', 0.45]} />
      <directionalLight
        position={[boardSize * 1.1, boardSize * 1.6, boardSize * 1.2]}
        intensity={1.15}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-near={1}
        shadow-camera-far={boardSize * 5}
        shadow-camera-left={-shadowExtent}
        shadow-camera-right={shadowExtent}
        shadow-camera-top={shadowExtent}
        shadow-camera-bottom={-shadowExtent}
        shadow-bias={-0.0005}
      />
      <directionalLight position={[-14, 12, -12]} intensity={0.35} />

      <CameraRig />

      <LegoBaseplate
        boardSize={boardSize}
        onPointerDown={handlePointerDown}
        onPointerUp={handleBoardPointerUp}
        onPointerMove={handleBoardPointerMove}
        onPointerOut={() => setGhostPos(null)}
      />

      {bricks.map((brick) => (
        <LegoBrick
          key={brick.id}
          brick={brick}
          boardSize={boardSize}
          isEraseHover={toolMode === 'erase' && hoveredEraseId === brick.id}
          onPointerDown={handlePointerDown}
          onPointerUp={(e) => handleBrickPointerUp(brick, e)}
          onPointerMove={(e) => handleBrickPointerMove(brick, e)}
          onPointerOut={() => setHoveredEraseId((curr) => (curr === brick.id ? null : curr))}
        />
      ))}

      {currentMissionStep && (
        <BlueprintGuideBrick
          step={currentMissionStep}
          boardSize={boardSize}
          bpBoardSize={activeBlueprint?.boardSize ?? 16}
          onPlaceStep={placeCurrentMissionStep}
        />
      )}

      {!isMissionBuilding && ghostBrick && (
        <LegoBrick brick={ghostBrick} boardSize={boardSize} isGhost />
      )}
    </>
  );
};

export const LegoScene: React.FC = () => {
  return (
    <div className="w-full h-full touch-none">
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [15, 14, 15], fov: 42, near: 0.1, far: 380 }}
        gl={{ antialias: true, preserveDrawingBuffer: true }}
      >
        <LegoWorld />
      </Canvas>
    </div>
  );
};
