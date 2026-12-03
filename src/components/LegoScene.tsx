import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, type ThreeEvent, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Stars } from '@react-three/drei';
import * as THREE from 'three';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import {
  type BoardColorId,
  type CameraPreset,
  getBoardColorOption,
  getBrickType,
  getRotatedSize,
  gridToWorldCenter,
  type PlacedBrick,
  type PlayMode,
  type SceneBackground,
  UNIT_HEIGHT,
} from '../types/brick';
import { findAvailableY, useBrickStore } from '../store/useBrickStore';
import { getBlueprintById } from '../data/blueprints';
import { LegoBrick } from './LegoBrick';
import { BlueprintGuideBrick } from './BlueprintGuideBrick';
import { Fireworks3D } from './Fireworks3D';
import {
  enqueueCannonShot,
  followCameraTarget,
  generateRaceCheckpoints,
  isControllableActor,
  isVehicleBrick,
  playInputState,
  raceRuntime,
  saveBestRaceTime,
  STATIC_PROP_IDS,
} from '../utils/playState';
import {
  playCheckpointSound,
  playImpactSound,
  playVictoryFanfare,
  stopEngineSound,
  updateEngineSound,
} from '../utils/sound';

/** 바닥판 크기(16/24/32/48/64)에 따라 카메라 거리를 알맞게 계산하는 도우미 함수 */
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

/** 10종 사진/배경 테마별 색상 및 조명 설정 */
function getBackgroundConfig(bg: SceneBackground) {
  switch (bg) {
    case 'sunset':
      return {
        color: '#FDBA74',
        ambient: 0.65,
        hemiSky: '#FED7AA',
        hemiGround: '#FB7185',
        hemiIntensity: 0.55,
        dirIntensity: 1.25,
        showStars: false,
      };
    case 'forest':
      return {
        color: '#A7F3D0',
        ambient: 0.72,
        hemiSky: '#ECFDF5',
        hemiGround: '#059669',
        hemiIntensity: 0.5,
        dirIntensity: 1.1,
        showStars: false,
      };
    case 'snow':
      return {
        color: '#E0F2FE',
        ambient: 0.85,
        hemiSky: '#FFFFFF',
        hemiGround: '#BAE6FD',
        hemiIntensity: 0.6,
        dirIntensity: 1.15,
        showStars: false,
      };
    case 'desert':
      return {
        color: '#FDE68A',
        ambient: 0.76,
        hemiSky: '#FEF3C7',
        hemiGround: '#D97706',
        hemiIntensity: 0.5,
        dirIntensity: 1.3,
        showStars: false,
      };
    case 'sakura':
      return {
        color: '#FCE7F3',
        ambient: 0.8,
        hemiSky: '#FFF1F2',
        hemiGround: '#F9A8D4',
        hemiIntensity: 0.55,
        dirIntensity: 1.1,
        showStars: false,
      };
    case 'studio':
      return {
        color: '#F8FAFC',
        ambient: 0.9,
        hemiSky: '#FFFFFF',
        hemiGround: '#E2E8F0',
        hemiIntensity: 0.65,
        dirIntensity: 1.05,
        showStars: false,
      };
    case 'space':
      return {
        color: '#070B1E',
        ambient: 0.45,
        hemiSky: '#818CF8',
        hemiGround: '#1E1B4B',
        hemiIntensity: 0.35,
        dirIntensity: 1.05,
        showStars: true,
      };
    case 'ocean':
      return {
        color: '#0EA5E9',
        ambient: 0.72,
        hemiSky: '#E0F2FE',
        hemiGround: '#0284C7',
        hemiIntensity: 0.55,
        dirIntensity: 1.1,
        showStars: false,
      };
    case 'night':
      return {
        color: '#0F172A',
        ambient: 0.35,
        hemiSky: '#6366F1',
        hemiGround: '#0F172A',
        hemiIntensity: 0.3,
        dirIntensity: 0.75,
        showStars: true,
      };
    case 'sky':
    default:
      return {
        color: '#DFF2FF',
        ambient: 0.75,
        hemiSky: '#FFFFFF',
        hemiGround: '#B2DFDB',
        hemiIntensity: 0.45,
        dirIntensity: 1.15,
        showStars: false,
      };
  }
}

/**
 * 360도 카메라 회전, 아이패드 터치 줌, 원터치 시점 이동 애니메이션을 담당하는 컴포넌트
 */
const CameraRig: React.FC<{ controlsDisabled?: boolean }> = ({ controlsDisabled = false }) => {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const { camera } = useThree();

  const boardSize = useBrickStore((s) => s.boardSize);
  const toolMode = useBrickStore((s) => s.toolMode);
  const cameraPreset = useBrickStore((s) => s.cameraPreset);
  const cameraTrigger = useBrickStore((s) => s.cameraTrigger);
  const autoRotate = useBrickStore((s) => s.autoRotate);
  const photoModalOpen = useBrickStore((s) => s.photoModalOpen);

  const targetPosRef = useRef<THREE.Vector3 | null>(null);
  const targetLookAtRef = useRef<THREE.Vector3>(new THREE.Vector3(0, 2.5, 0));
  const followDesiredPosRef = useRef(new THREE.Vector3());
  const followDesiredLookRef = useRef(new THREE.Vector3());

  useEffect(() => {
    if (cameraTrigger === 0) return;
    const [x, y, z] = getCameraPositionForPreset(cameraPreset, boardSize);
    targetPosRef.current = new THREE.Vector3(x, y, z);
  }, [cameraPreset, cameraTrigger, boardSize]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);

    // 🎥 따라가는 3인칭 카메라 (운전·레이스·걷기 시 자동차/피규어 뒤를 부드럽게 추적!)
    if (followCameraTarget.enabled && followCameraTarget.active && controlsRef.current) {
      const dist = 9.5;
      const height = 4.8;
      followDesiredPosRef.current.set(
        followCameraTarget.x - Math.sin(followCameraTarget.heading) * dist,
        followCameraTarget.y + height,
        followCameraTarget.z - Math.cos(followCameraTarget.heading) * dist
      );
      followDesiredLookRef.current.set(
        followCameraTarget.x + Math.sin(followCameraTarget.heading) * 2.2,
        followCameraTarget.y + 1.1,
        followCameraTarget.z + Math.cos(followCameraTarget.heading) * 2.2
      );
      const step = Math.min(1, dt * 6.5);
      camera.position.lerp(followDesiredPosRef.current, step);
      controlsRef.current.target.lerp(followDesiredLookRef.current, step);
      controlsRef.current.update();
      return;
    }

    if (targetPosRef.current && controlsRef.current) {
      const step = Math.min(1, dt * 7);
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
  // 사진 찍기 모드(photoModalOpen)에서는 마우스로 자유롭게 회전·높이·확대 조정이 가능합니다.
  const isPanMode = toolMode === 'pan' && !photoModalOpen;

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enabled={!controlsDisabled}
      enableDamping
      dampingFactor={0.08}
      enablePan
      panSpeed={1.25}
      screenSpacePanning={photoModalOpen}
      mouseButtons={{
        LEFT: isPanMode ? THREE.MOUSE.PAN : THREE.MOUSE.ROTATE,
        MIDDLE: THREE.MOUSE.DOLLY,
        RIGHT: isPanMode ? THREE.MOUSE.ROTATE : THREE.MOUSE.PAN,
      }}
      touches={{
        ONE: isPanMode ? THREE.TOUCH.PAN : THREE.TOUCH.ROTATE,
        TWO: THREE.TOUCH.DOLLY_PAN,
      }}
      autoRotate={autoRotate && !followCameraTarget.enabled}
      autoRotateSpeed={2.2}
      minDistance={photoModalOpen ? 3.5 : 6}
      maxDistance={Math.max(58, boardSize * 2.5)}
      maxPolarAngle={photoModalOpen ? Math.PI / 2 - 0.01 : Math.PI / 2 - 0.04}
      target={[0, 2.5, 0]}
      onStart={() => {
        targetPosRef.current = null;
      }}
    />
  );
};

/**
 * 가변 크기(16×16 ~ 64×64) 초록색 레고 바닥판
 * InstancedMesh를 사용해 돌기가 많아도 아이패드에서 부드럽게 60fps로 렌더링됩니다!
 */
const LegoBaseplate: React.FC<{
  boardSize: number;
  boardColor: BoardColorId;
  onPointerDown: (e: ThreeEvent<PointerEvent>) => void;
  onPointerUp: (e: ThreeEvent<PointerEvent>) => void;
  onPointerMove: (e: ThreeEvent<PointerEvent>) => void;
  onPointerOut: () => void;
}> = ({ boardSize, boardColor, onPointerDown, onPointerUp, onPointerMove, onPointerOut }) => {
  const studMeshRef = useRef<THREE.InstancedMesh>(null);
  const totalStuds = boardSize * boardSize;
  const palette = getBoardColorOption(boardColor);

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
        <meshStandardMaterial color={palette.base} roughness={0.4} />
      </mesh>

      {/* 바닥판 테두리 */}
      <mesh position={[0, -0.32, 0]} receiveShadow>
        <boxGeometry args={[boardSize + 0.6, 0.24, boardSize + 0.6]} />
        <meshStandardMaterial color={palette.border} roughness={0.5} />
      </mesh>

      {/* 바닥판 위 레고 스터드 돌기들 */}
      <instancedMesh
        key={boardSize}
        ref={studMeshRef}
        args={[undefined, undefined, totalStuds]}
        receiveShadow
        raycast={() => null}
      >
        <cylinderGeometry args={[0.3, 0.3, 0.14, boardSize >= 48 ? 10 : 14]} />
        <meshStandardMaterial color={palette.stud} roughness={0.35} />
      </instancedMesh>
    </group>
  );
};

interface SmashPhysics {
  vx: number;
  vy: number;
  vz: number;
  rx: number;
  ry: number;
  rz: number;
  px: number;
  py: number;
  pz: number;
  rotX: number;
  rotY: number;
  rotZ: number;
}

interface ActorMotionState {
  x: number;
  z: number;
  y: number;
  vy: number;
  yaw: number;
  speed: number;
  stridePhase: number;
  roarTimer: number;
  walkTime: number;
}

function createInitialActorState(): ActorMotionState {
  return { x: 0, z: 0, y: 0, vy: 0, yaw: 0, speed: 0, stridePhase: 0, roarTimer: 0, walkTime: 0 };
}

/** 🏁 레이스 미션 체크포인트 링 5개를 3D로 렌더링하는 컴포넌트 */
const RaceTrack3D: React.FC<{ boardSize: number }> = ({ boardSize }) => {
  const ringRefs = useRef<(THREE.Group | null)[]>([]);
  const checkpoints = useMemo(() => generateRaceCheckpoints(boardSize), [boardSize]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    ringRefs.current.forEach((g, idx) => {
      if (!g) return;
      const isCurrent = idx === raceRuntime.currentIndex && !raceRuntime.finished;
      const isPassed = idx < raceRuntime.currentIndex || raceRuntime.finished;
      g.position.y = isCurrent ? 1.85 + Math.sin(t * 4) * 0.22 : 1.75;
      g.rotation.y = t * (isCurrent ? 1.6 : 0.45);
      const scale = isCurrent ? 1.12 + Math.sin(t * 6) * 0.06 : isPassed ? 0.8 : 0.95;
      g.scale.setScalar(scale);
    });
  });

  return (
    <group>
      {checkpoints.map((cp, idx) => {
        const isCurrent = idx === raceRuntime.currentIndex && !raceRuntime.finished;
        const isPassed = idx < raceRuntime.currentIndex || raceRuntime.finished;
        const color = isPassed ? '#38BDF8' : isCurrent ? '#22C55E' : '#FACC15';
        return (
          <group
            key={idx}
            position={[cp.x, 1.75, cp.z]}
            ref={(el) => {
              ringRefs.current[idx] = el;
            }}
          >
            <mesh>
              <torusGeometry args={[1.65, 0.18, 12, 28]} />
              <meshStandardMaterial
                color={color}
                emissive={color}
                emissiveIntensity={isCurrent ? 0.9 : 0.35}
                transparent
                opacity={isPassed ? 0.35 : 0.95}
              />
            </mesh>
            {/* 바닥 착지 마커 */}
            <mesh position={[0, -1.65, 0]} rotation={[-Math.PI / 2, 0, 0]}>
              <ringGeometry args={[1.2, 1.65, 24]} />
              <meshBasicMaterial
                color={color}
                transparent
                opacity={isPassed ? 0.15 : 0.55}
                side={THREE.DoubleSide}
              />
            </mesh>
          </group>
        );
      })}
    </group>
  );
};

/**
 * 플레이 모드(운전 / 레이스 / 공룡·피규어 조종 / 로켓 발사 / 대포알 무너뜨리기) 3D 애니메이션 래퍼!
 * - 따라가는 3인칭 카메라, 부드러운 가속·미끄러짐, 브릭 충돌 날아가기, 클릭 지점 대포알 발사 지원!
 */
const PlayableBricksGroup: React.FC<{
  bricks: PlacedBrick[];
  boardSize: number;
  playMode: PlayMode;
  selectedPlayTargetId: string | null;
  selectedBrickIds: string[];
  protectedBrickIds: string[];
  soundEnabled: boolean;
  toolMode: string;
  hoveredEraseId: string | null;
  onBrickPointerDown: (brick: PlacedBrick, e: ThreeEvent<PointerEvent>) => void;
  onBrickPointerUp: (brick: PlacedBrick, e: ThreeEvent<PointerEvent>) => void;
  onBrickPointerMove: (brick: PlacedBrick, e: ThreeEvent<PointerEvent>) => void;
  onBrickPointerOut: (brickId: string) => void;
}> = ({
  bricks,
  boardSize,
  playMode,
  selectedPlayTargetId,
  selectedBrickIds,
  protectedBrickIds,
  soundEnabled,
  toolMode,
  hoveredEraseId,
  onBrickPointerDown,
  onBrickPointerUp,
  onBrickPointerMove,
  onBrickPointerOut,
}) => {
  const buildGroupRef = useRef<THREE.Group>(null);
  const brickWrapperRefs = useRef<(THREE.Group | null)[]>([]);
  const flameRef = useRef<THREE.Group>(null);
  const cannonBallRef = useRef<THREE.Mesh>(null);
  const clickCannonRef = useRef<THREE.Mesh>(null);
  const shockwaveRef = useRef<THREE.Mesh>(null);

  const selectedSet = useMemo(() => new Set(selectedBrickIds), [selectedBrickIds]);
  const protectedSet = useMemo(() => new Set(protectedBrickIds), [protectedBrickIds]);

  // 각 브릭의 초기 중심 좌표(cx, cz), 충돌 반경, 중력 지지 판정용 격자 박스 미리 계산
  const brickPivots = useMemo(() => {
    return bricks.map((brick) => {
      const type = getBrickType(brick.typeId);
      const { w, d, h } = getRotatedSize(type, brick.rotation);
      const { cx, cy, cz } = gridToWorldCenter(brick.x, brick.y, brick.z, w, h, d, boardSize);
      const ringRadius = Math.max(w, d) * 0.52 + 0.22;
      return {
        id: brick.id,
        cx,
        cy,
        cz,
        xGrid: brick.x,
        yGrid: brick.y,
        zGrid: brick.z,
        w,
        d,
        h,
        floorDropY: -brick.y * UNIT_HEIGHT,
        ringRadius,
        radius: Math.max(w, d) * 0.48,
      };
    });
  }, [bricks, boardSize]);

  // 플레이 모드 물리/애니메이션 내부 상태 (리렌더링 없이 60fps 부드럽게 갱신)
  const prevPlayModeRef = useRef<PlayMode>(playMode);
  const lastResetRef = useRef(playInputState.resetSignal);
  const lastRaceResetRef = useRef(playInputState.raceResetSignal);
  const lastJumpRef = useRef(playInputState.jumpSignal);
  const lastRoarRef = useRef(playInputState.roarSignal);
  const wholeStateRef = useRef<ActorMotionState>(createInitialActorState());
  const actorStatesRef = useRef<Map<string, ActorMotionState>>(new Map());
  const aliveAgentsRef = useRef<
    Map<
      string,
      {
        x: number;
        z: number;
        y: number;
        vy: number;
        heading: number;
        targetHeading: number;
        turnTimer: number;
        pauseTimer: number;
        jumpTimer: number;
        phase: number;
        baseSpeed: number;
      }
    >
  >(new Map());
  const knockedMapRef = useRef<Map<string, SmashPhysics>>(new Map());
  const rocketTimeRef = useRef(0);
  const smashActiveRef = useRef(false);
  const cannonProgressRef = useRef(0);
  const smashDataRef = useRef<SmashPhysics[]>([]);
  const clickShotAnimRef = useRef<{
    active: boolean;
    t: number;
    x: number;
    y: number;
    z: number;
    vx: number;
    vy: number;
    vz: number;
  }>({ active: false, t: 0, x: 0, y: 2, z: 0, vx: 0, vy: 0, vz: 0 });
  const lastCrashSoundRef = useRef(0);

  useFrame((_, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);

    const resetAllTransforms = () => {
      wholeStateRef.current = createInitialActorState();
      actorStatesRef.current.clear();
      aliveAgentsRef.current.clear();
      knockedMapRef.current.clear();
      rocketTimeRef.current = 0;
      smashActiveRef.current = false;
      cannonProgressRef.current = 0;
      smashDataRef.current = [];
      clickShotAnimRef.current.active = false;
      followCameraTarget.active = false;
      stopEngineSound();

      if (buildGroupRef.current) {
        buildGroupRef.current.position.set(0, 0, 0);
        buildGroupRef.current.rotation.set(0, 0, 0);
      }
      brickWrapperRefs.current.forEach((g, idx) => {
        const pivot = brickPivots[idx];
        if (g && pivot) {
          g.position.set(pivot.cx, 0, pivot.cz);
          g.rotation.set(0, 0, 0);
        }
      });
      if (flameRef.current) flameRef.current.visible = false;
      if (cannonBallRef.current) cannonBallRef.current.visible = false;
      if (clickCannonRef.current) clickCannonRef.current.visible = false;
      if (shockwaveRef.current) shockwaveRef.current.visible = false;
    };

    const resetRace = () => {
      const cps = generateRaceCheckpoints(boardSize);
      raceRuntime.checkpoints = cps;
      raceRuntime.totalCheckpoints = cps.length;
      raceRuntime.currentIndex = 0;
      raceRuntime.finished = false;
      raceRuntime.active = true;
      raceRuntime.startTime = performance.now();
      raceRuntime.elapsedMs = 0;
    };

    // 🌍 구조 중력 붕괴 판정: 바닥(y=0)과 연결되지 않은(아래 기둥이 무너진) 브릭들을 찾아 중력으로 낙하!
    const triggerGravityCollapse = (targetMap: Map<string, SmashPhysics>, excludeId?: string) => {
      const supported = new Set<number>();
      const queue: number[] = [];

      // 1) 바닥에 붙어 있거나 🛡️ 보호(잠금)된 브릭들을 지지 시작점으로 등록
      for (let i = 0; i < brickPivots.length; i++) {
        const p = brickPivots[i];
        if (p.id === excludeId || targetMap.has(p.id)) continue;
        if (p.yGrid === 0 || protectedSet.has(p.id)) {
          supported.add(i);
          queue.push(i);
        }
      }

      // 2) 위·아래로 맞물린(결합된) 브릭들을 BFS로 모두 지지 판정
      while (queue.length > 0) {
        const currIdx = queue.shift()!;
        const a = brickPivots[currIdx];
        for (let j = 0; j < brickPivots.length; j++) {
          if (supported.has(j)) continue;
          const b = brickPivots[j];
          if (b.id === excludeId || targetMap.has(b.id)) continue;
          const touchesVertically =
            b.yGrid === a.yGrid + a.h || a.yGrid === b.yGrid + b.h;
          if (!touchesVertically) continue;
          const overlapsXZ =
            a.xGrid < b.xGrid + b.w &&
            a.xGrid + a.w > b.xGrid &&
            a.zGrid < b.zGrid + b.d &&
            a.zGrid + a.d > b.zGrid;
          if (overlapsXZ) {
            supported.add(j);
            queue.push(j);
          }
        }
      }

      // 3) 바닥과 연결이 끊긴(지지대 없는) 브릭들은 중력 낙하 시작!
      let droppedCount = 0;
      for (let i = 0; i < brickPivots.length; i++) {
        const p = brickPivots[i];
        if (p.id === excludeId || supported.has(i) || targetMap.has(p.id)) continue;
        targetMap.set(p.id, {
          vx: (Math.random() - 0.5) * 1.4,
          vy: -0.5,
          vz: (Math.random() - 0.5) * 1.4,
          rx: (Math.random() - 0.5) * 2.8,
          ry: (Math.random() - 0.5) * 2.0,
          rz: (Math.random() - 0.5) * 2.8,
          px: 0,
          py: 0,
          pz: 0,
          rotX: 0,
          rotY: 0,
          rotZ: 0,
        });
        droppedCount += 1;
      }
      return droppedCount;
    };

    // 모드 전환 감지 (useEffect 대신 useFrame 안에서 안전하게 처리)
    if (prevPlayModeRef.current !== playMode) {
      prevPlayModeRef.current = playMode;
      if (playMode === 'none' || playMode === 'rocket' || playMode === 'smash') {
        resetAllTransforms();
      }
      if (playMode === 'race') {
        resetRace();
      } else {
        raceRuntime.active = false;
      }
      // 놀기 모드를 켜면 공중에 떠 있는 브릭에 즉시 중력 작용!
      if (playMode === 'drive' || playMode === 'walk' || playMode === 'race' || playMode === 'alive') {
        triggerGravityCollapse(knockedMapRef.current, selectedPlayTargetId ?? undefined);
      } else if (playMode === 'smash') {
        const floatingMap = new Map<string, SmashPhysics>();
        if (triggerGravityCollapse(floatingMap) > 0) {
          smashDataRef.current = bricks.map((b) => {
            const found = floatingMap.get(b.id);
            return (
              found ?? {
                vx: 0,
                vy: 0,
                vz: 0,
                rx: 0,
                ry: 0,
                rz: 0,
                px: 0,
                py: 0,
                pz: 0,
                rotX: 0,
                rotY: 0,
                rotZ: 0,
              }
            );
          });
        }
      }
    }

    // 사용자가 '모두 제자리로' 또는 '마법 복구' 버튼을 눌렀을 때
    if (lastResetRef.current !== playInputState.resetSignal) {
      lastResetRef.current = playInputState.resetSignal;
      resetAllTransforms();
    }

    // 레이스 '다시 달리기' 버튼
    if (lastRaceResetRef.current !== playInputState.raceResetSignal) {
      lastRaceResetRef.current = playInputState.raceResetSignal;
      resetAllTransforms();
      resetRace();
    }

    if (!buildGroupRef.current) return;
    if (playMode === 'none') return;

    // 0) ✨ 살아 움직이기 (도로·신호등·벤치·나무·꽃은 가만히 두고, 자동차·피규어 + 선택한 만든 공룡/작품만 움직임!)
    if (playMode === 'alive') {
      stopEngineSound();
      followCameraTarget.active = false;
      const speedMul = playInputState.aliveSpeed || 1;
      const limit = boardSize * 0.44;

      // A) 직접 조립한 공룡·로봇·작품도 함께 쿵쾅쿵쾅 살아 움직이기! (도로·나무·꽃 등 배경 소품 제외)
      if (playInputState.aliveMoveBuild) {
        const ws = wholeStateRef.current;
        ws.walkTime += dt * speedMul;
        const t = ws.walkTime;
        const radius = Math.min(boardSize * 0.16, 3.2);
        const angle = t * 0.75;
        const dx = Math.cos(angle) * radius - radius;
        const dz = Math.sin(angle) * radius;
        const stompHop = Math.abs(Math.sin(t * 5.5)) * 0.55;
        const waddle = Math.sin(t * 5.5) * 0.06;

        bricks.forEach((brick, idx) => {
          const type = getBrickType(brick.typeId);
          // 도로·신호등·벤치·나무·꽃·개별 피규어/자동차는 제외하고, 조립한 공룡/작품 본체만 함께 이동!
          if (
            isControllableActor(brick.typeId) ||
            STATIC_PROP_IDS.has(brick.typeId) ||
            type.category === 'deco'
          ) {
            return;
          }
          const g = brickWrapperRefs.current[idx];
          const pivot = brickPivots[idx];
          if (!g || !pivot) return;
          g.position.set(pivot.cx + dx, stompHop, pivot.cz + dz);
          g.rotation.set(0, 0, waddle);
        });
      }

      // B) 개별 자동차·헬기·피규어·동물 자율 이동 (도로·신호등·벤치 등은 절대 움직이지 않음!)
      bricks.forEach((brick, idx) => {
        if (!isControllableActor(brick.typeId)) return;
        const g = brickWrapperRefs.current[idx];
        const pivot = brickPivots[idx];
        if (!g || !pivot) return;

        const isVehicle = isVehicleBrick(brick.typeId);
        const isFlyer =
          brick.typeId.includes('heli') ||
          brick.typeId.includes('plane') ||
          brick.typeId.includes('dragon') ||
          brick.typeId.includes('jet');
        const facingOffset = -brick.rotation * (Math.PI / 2);

        let agent = aliveAgentsRef.current.get(brick.id);
        if (!agent) {
          const initialHeading = facingOffset + (Math.random() - 0.5) * 0.6;
          agent = {
            x: 0,
            z: 0,
            y: 0,
            vy: 0,
            heading: initialHeading,
            targetHeading: initialHeading,
            turnTimer: 1.0 + Math.random() * 2.2,
            pauseTimer: 0,
            jumpTimer: 1.5 + Math.random() * 3.5,
            phase: Math.random() * Math.PI * 2,
            baseSpeed: isFlyer ? 5.8 : isVehicle ? 4.4 + Math.random() * 2.2 : 2.3 + Math.random() * 1.2,
          };
          aliveAgentsRef.current.set(brick.id, agent);
        }

        const worldX = pivot.cx + agent.x;
        const worldZ = pivot.cz + agent.z;

        // 방향 전환 타이머
        agent.turnTimer -= dt * speedMul;
        if (agent.turnTimer <= 0) {
          agent.targetHeading += (Math.random() - 0.5) * Math.PI * 1.1;
          agent.turnTimer = (isVehicle ? 1.4 : 1.8) + Math.random() * 2.4;
          // 인물들은 가끔 잠시 멈춰 주변 구경!
          if (!isVehicle && !isFlyer && Math.random() < 0.28) {
            agent.pauseTimer = 0.7 + Math.random() * 0.9;
          }
        }

        // 바닥판 경계에 가까워지면 자연스럽게 중앙 쪽으로 유턴
        if (Math.abs(worldX) > limit || Math.abs(worldZ) > limit) {
          agent.targetHeading = Math.atan2(-worldX, -worldZ) + (Math.random() - 0.5) * 0.4;
          agent.turnTimer = 1.2;
        }

        // 부드러운 각도 보간
        let diff = agent.targetHeading - agent.heading;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        const turnRate = isVehicle ? 3.2 : 4.2;
        agent.heading += Math.max(-turnRate * dt, Math.min(turnRate * dt, diff * 3.5 * dt));

        // 이동 및 점프/호버링 애니메이션
        if (agent.pauseTimer > 0) {
          agent.pauseTimer = Math.max(0, agent.pauseTimer - dt);
        } else {
          const moveStep = agent.baseSpeed * speedMul * dt;
          agent.x += Math.sin(agent.heading) * moveStep;
          agent.z += Math.cos(agent.heading) * moveStep;
          agent.phase += dt * speedMul * (isVehicle ? 16 : 11);
        }

        // 인물들은 가끔 신나게 점프!
        if (!isVehicle && !isFlyer) {
          agent.jumpTimer -= dt * speedMul;
          if (agent.jumpTimer <= 0 && agent.y <= 0.02) {
            agent.vy = 8.2;
            agent.jumpTimer = 2.5 + Math.random() * 4.0;
          }
          if (agent.y > 0 || agent.vy > 0) {
            agent.y += agent.vy * dt;
            agent.vy -= 26 * dt;
            if (agent.y < 0) {
              agent.y = 0;
              agent.vy = 0;
            }
          }
        }

        const hoverY = isFlyer
          ? 2.8 + Math.sin(agent.phase * 0.35) * 0.55
          : isVehicle
            ? Math.abs(Math.sin(agent.phase)) * 0.08
            : agent.y + (agent.pauseTimer > 0 ? 0 : Math.abs(Math.sin(agent.phase)) * 0.36);

        const bankRoll = isFlyer
          ? Math.max(-0.28, Math.min(0.28, -diff * 0.35))
          : !isVehicle && agent.pauseTimer <= 0
            ? Math.sin(agent.phase) * 0.09
            : 0;

        g.position.set(pivot.cx + agent.x, hoverY, pivot.cz + agent.z);
        g.rotation.set(0, agent.heading - facingOffset, bankRoll);
      });
      return;
    }

    // 1) 🚗 운전하기 & 🏁 레이스 & 🦕 공룡·피규어 조종
    if (playMode === 'drive' || playMode === 'race' || playMode === 'walk') {
      const targetIdx = selectedPlayTargetId
        ? bricks.findIndex((b) => b.id === selectedPlayTargetId)
        : -1;
      const isSingleActor = targetIdx !== -1;

      let state: ActorMotionState;
      let targetObj: THREE.Group | null;
      let baseX = 0;
      let baseZ = 0;
      let actorRadius = 1.2;

      if (isSingleActor) {
        const key = bricks[targetIdx].id;
        let existing = actorStatesRef.current.get(key);
        if (!existing) {
          existing = createInitialActorState();
          actorStatesRef.current.set(key, existing);
        }
        state = existing;
        targetObj = brickWrapperRefs.current[targetIdx];
        baseX = brickPivots[targetIdx]?.cx ?? 0;
        baseZ = brickPivots[targetIdx]?.cz ?? 0;
        actorRadius = brickPivots[targetIdx]?.radius ?? 1.0;
      } else {
        state = wholeStateRef.current;
        targetObj = buildGroupRef.current;
      }

      if (!targetObj) return;

      // 🧭 바라보는 방향 보정: 조립할 때 돌린 각도(brick.rotation)를 이동 방향에 반영!
      const headingBrick = isSingleActor
        ? bricks[targetIdx]
        : bricks.find((b) => isControllableActor(b.typeId));
      const facingOffset = headingBrick ? -headingBrick.rotation * (Math.PI / 2) : 0;

      const limit = boardSize * 0.52;

      // 💥 충돌 또는 중력 붕괴로 떨어지는 브릭들의 60fps 물리 업데이트
      if (knockedMapRef.current.size > 0) {
        knockedMapRef.current.forEach((p, id) => {
          const bIdx = bricks.findIndex((b) => b.id === id);
          const g = bIdx >= 0 ? brickWrapperRefs.current[bIdx] : null;
          const pivot = bIdx >= 0 ? brickPivots[bIdx] : null;
          if (!g || !pivot) return;

          p.vy -= 22 * dt;
          p.px += p.vx * dt;
          p.py += p.vy * dt;
          p.pz += p.vz * dt;

          const floorY = pivot.floorDropY;
          if (p.py < floorY) {
            p.py = floorY;
            p.vy = -p.vy * 0.34;
            p.vx *= 0.74;
            p.vz *= 0.74;
            p.rx *= 0.7;
            p.ry *= 0.7;
            p.rz *= 0.7;
          }

          p.rotX += p.rx * dt;
          p.rotY += p.ry * dt;
          p.rotZ += p.rz * dt;

          g.position.set(pivot.cx + p.px, p.py, pivot.cz + p.pz);
          g.rotation.set(p.rotX, p.rotY, p.rotZ);
        });
      }

      // 충돌 체크 도우미 (단일 피규어/자동차 조종 중 다른 브릭과 부딪히면 팡! 날려보내기)
      const checkBrickCollisions = (worldX: number, worldZ: number, impactSpeed: number) => {
        if (!isSingleActor || !playInputState.collisionEnabled) return;
        const activeId = bricks[targetIdx].id;
        let hitAny = false;

        for (let i = 0; i < brickPivots.length; i++) {
          const other = brickPivots[i];
          if (!other || other.id === activeId) continue;
          if (protectedSet.has(other.id)) continue; // 🛡️ 보호된 브릭은 절대 부서지지 않음!
          if (knockedMapRef.current.has(other.id)) continue;
          if (other.yGrid > 8) continue; // 공중에 떠 있는 지붕은 제외
          // 도로·바닥 납작 타일 위는 자동차가 부드럽게 지나가야 하므로 부서지지 않게 제외!
          const otherBrick = bricks[i];
          if (
            otherBrick &&
            (otherBrick.typeId.includes('road') ||
              (other.yGrid === 0 && other.h <= 1))
          ) {
            continue;
          }

          const dx = other.cx - worldX;
          const dz = other.cz - worldZ;
          const dist = Math.hypot(dx, dz);
          const minDist = (actorRadius + other.radius) * 0.85;

          if (dist < minDist) {
            const nx = dist > 0.01 ? dx / dist : Math.sin(state.yaw + facingOffset);
            const nz = dist > 0.01 ? dz / dist : Math.cos(state.yaw + facingOffset);
            const launch = Math.max(5.5, Math.abs(impactSpeed) * 1.15);
            knockedMapRef.current.set(other.id, {
              vx: nx * launch + (Math.random() - 0.5) * 2.5,
              vy: 4.5 + Math.random() * 4.5,
              vz: nz * launch + (Math.random() - 0.5) * 2.5,
              rx: (Math.random() - 0.5) * 10,
              ry: (Math.random() - 0.5) * 10,
              rz: (Math.random() - 0.5) * 10,
              px: 0,
              py: 0,
              pz: 0,
              rotX: 0,
              rotY: 0,
              rotZ: 0,
            });
            hitAny = true;
          }
        }

        if (hitAny) {
          // 아래 기둥이 부딪혀 날아가면 그 위에 올려져 있던 브릭들도 중력에 의해 와르르 낙하!
          triggerGravityCollapse(knockedMapRef.current, activeId);
          state.speed *= 0.72;
          const now = performance.now();
          if (now - lastCrashSoundRef.current > 180) {
            lastCrashSoundRef.current = now;
            playImpactSound(soundEnabled, false);
          }
        }
      };

      if (playMode === 'drive' || playMode === 'race') {
        const turnSpeed = 2.6;
        const accel = 18.0;
        const maxSpeed = 12.5;
        const maxReverse = -6.8;
        const friction = 6.5;

        if (playInputState.left) state.yaw += turnSpeed * dt;
        if (playInputState.right) state.yaw -= turnSpeed * dt;

        // 부드러운 가속 & 자연스러운 미끄러짐(관성 감속)
        if (playInputState.forward) {
          state.speed = Math.min(maxSpeed, state.speed + accel * dt);
        } else if (playInputState.backward) {
          state.speed = Math.max(maxReverse, state.speed - accel * dt);
        } else if (Math.abs(state.speed) > 0.05) {
          const sign = Math.sign(state.speed);
          const nextMag = Math.max(0, Math.abs(state.speed) - friction * dt);
          state.speed = sign * nextMag;
        } else {
          state.speed = 0;
        }

        const driveHeading = state.yaw + facingOffset;
        if (Math.abs(state.speed) > 0.02) {
          state.x += Math.sin(driveHeading) * state.speed * dt;
          state.z += Math.cos(driveHeading) * state.speed * dt;
          state.x = Math.max(-limit - baseX, Math.min(limit - baseX, state.x));
          state.z = Math.max(-limit - baseZ, Math.min(limit - baseZ, state.z));
          checkBrickCollisions(baseX + state.x, baseZ + state.z, state.speed);
        }

        // 🏎️ 엔진 소리 연동
        updateEngineSound(soundEnabled, Math.abs(state.speed) / maxSpeed);

        const engineBounce =
          Math.abs(state.speed) > 0.4 ? Math.abs(Math.sin(performance.now() * 0.024)) * 0.1 : 0;
        targetObj.position.set(baseX + state.x, engineBounce, baseZ + state.z);
        targetObj.rotation.set(0, state.yaw, 0);

        // 🎥 따라가는 3인칭 카메라 타깃 갱신
        followCameraTarget.active = true;
        followCameraTarget.x = baseX + state.x;
        followCameraTarget.y = 0.6;
        followCameraTarget.z = baseZ + state.z;
        followCameraTarget.heading = driveHeading;

        // 🏁 레이스 체크포인트 통과 판정
        if (playMode === 'race' && raceRuntime.active && !raceRuntime.finished) {
          raceRuntime.elapsedMs = performance.now() - raceRuntime.startTime;
          const cp = raceRuntime.checkpoints[raceRuntime.currentIndex];
          if (cp) {
            const dist = Math.hypot(baseX + state.x - cp.x, baseZ + state.z - cp.z);
            if (dist < 2.25) {
              playCheckpointSound(soundEnabled, raceRuntime.currentIndex);
              raceRuntime.currentIndex += 1;
              if (raceRuntime.currentIndex >= raceRuntime.totalCheckpoints) {
                raceRuntime.finished = true;
                playVictoryFanfare(soundEnabled);
                if (
                  raceRuntime.bestTimeMs === null ||
                  raceRuntime.elapsedMs < raceRuntime.bestTimeMs
                ) {
                  raceRuntime.bestTimeMs = raceRuntime.elapsedMs;
                  saveBestRaceTime(raceRuntime.elapsedMs);
                }
              }
            }
          }
        }
        return;
      }

      // playMode === 'walk' (공룡 & 피규어 조종: 걷기 + 점프 + 크앙 포효 + 자동 산책)
      stopEngineSound();

      if (lastJumpRef.current !== playInputState.jumpSignal) {
        lastJumpRef.current = playInputState.jumpSignal;
        if (state.y <= 0.05) {
          state.vy = 11.5;
        }
      }

      if (lastRoarRef.current !== playInputState.roarSignal) {
        lastRoarRef.current = playInputState.roarSignal;
        state.roarTimer = 0.85;
      }

      if (state.y > 0 || state.vy > 0) {
        state.y += state.vy * dt;
        state.vy -= 28 * dt;
        if (state.y <= 0) {
          state.y = 0;
          state.vy = 0;
        }
      }

      let roarPitch = 0;
      let roarShakeX = 0;
      if (state.roarTimer > 0) {
        state.roarTimer = Math.max(0, state.roarTimer - dt);
        roarPitch = -0.22 * Math.sin((state.roarTimer / 0.85) * Math.PI);
        roarShakeX = (Math.random() - 0.5) * 0.16;
      }

      if (playInputState.autoWalk) {
        state.walkTime += dt;
        const t = state.walkTime;
        const radius = isSingleActor ? 2.6 : Math.min(boardSize * 0.22, 4.5);
        const angle = t * 0.95;
        state.x = Math.cos(angle) * radius;
        state.z = Math.sin(angle) * radius;
        state.yaw = -angle - facingOffset;
        const hop = Math.abs(Math.sin(t * 6)) * 0.6;
        const tilt = Math.sin(t * 6) * 0.1;

        targetObj.position.set(baseX + state.x + roarShakeX, state.y + hop, baseZ + state.z);
        targetObj.rotation.set(roarPitch, state.yaw, tilt);
        followCameraTarget.active = true;
        followCameraTarget.x = baseX + state.x;
        followCameraTarget.y = state.y + 1.0;
        followCameraTarget.z = baseZ + state.z;
        followCameraTarget.heading = state.yaw + facingOffset;
        return;
      }

      const turnSpeed = 2.7;
      const walkSpeed = 6.8;
      if (playInputState.left) state.yaw += turnSpeed * dt;
      if (playInputState.right) state.yaw -= turnSpeed * dt;

      let moveDir = 0;
      if (playInputState.forward) moveDir += 1;
      if (playInputState.backward) moveDir -= 1;

      const isMoving = moveDir !== 0 || playInputState.left || playInputState.right;
      const walkHeading = state.yaw + facingOffset;
      if (moveDir !== 0) {
        state.x += Math.sin(walkHeading) * moveDir * walkSpeed * dt;
        state.z += Math.cos(walkHeading) * moveDir * walkSpeed * dt;
        state.x = Math.max(-limit - baseX, Math.min(limit - baseX, state.x));
        state.z = Math.max(-limit - baseZ, Math.min(limit - baseZ, state.z));
        checkBrickCollisions(baseX + state.x, baseZ + state.z, walkSpeed);
      }

      if (isMoving) {
        state.stridePhase += dt * 10;
      }
      const stompHop = isMoving && state.y === 0 ? Math.abs(Math.sin(state.stridePhase)) * 0.5 : 0;
      const waddleRoll = isMoving ? Math.sin(state.stridePhase) * 0.11 : 0;

      targetObj.position.set(baseX + state.x + roarShakeX, state.y + stompHop, baseZ + state.z);
      targetObj.rotation.set(roarPitch, state.yaw, waddleRoll);

      followCameraTarget.active = true;
      followCameraTarget.x = baseX + state.x;
      followCameraTarget.y = state.y + 1.0;
      followCameraTarget.z = baseZ + state.z;
      followCameraTarget.heading = walkHeading;
      return;
    }

    // 2) 🚀 로켓 발사 모드
    if (playMode === 'rocket') {
      if (playInputState.rocketLaunched) {
        rocketTimeRef.current += dt;
        const t = rocketTimeRef.current;
        if (flameRef.current) {
          flameRef.current.visible = true;
          const flicker = 0.85 + Math.sin(t * 45) * 0.25;
          flameRef.current.scale.set(1, flicker * (1 + Math.min(t, 1.5)), 1);
        }
        if (t < 0.7) {
          const shake = (Math.random() - 0.5) * 0.28;
          buildGroupRef.current.position.set(shake, 0, (Math.random() - 0.5) * 0.28);
        } else {
          const flyT = t - 0.7;
          const height = Math.min(85, flyT * flyT * 11);
          const wobble = Math.sin(flyT * 18) * 0.08;
          buildGroupRef.current.position.set(wobble, height, 0);
        }
      } else {
        rocketTimeRef.current = 0;
        buildGroupRef.current.position.set(0, 0, 0);
        if (flameRef.current) flameRef.current.visible = false;
      }
      return;
    }

    // 4) 💥 대포알 무너뜨리기 모드 (마우스 왼쪽 클릭 지점 발사 + 전체 무너뜨리기!)
    if (playMode === 'smash') {
      // A) 사용자가 3D 화면을 왼쪽 클릭해 지정한 지점에서 대포알이 펑! 나오는 처리
      if (playInputState.cannonShots.length > 0) {
        const shot = playInputState.cannonShots.shift()!;
        const [tx, ty, tz] = shot.target;
        const [ox, oy, oz] = shot.origin;
        const dxCam = tx - ox;
        const dyCam = ty - oy;
        const dzCam = tz - oz;
        const len = Math.hypot(dxCam, dyCam, dzCam) || 1;

        // 클릭한 지점에서 대포알이 튀어나오며 충격파 발사!
        clickShotAnimRef.current = {
          active: true,
          t: 0,
          x: tx,
          y: Math.max(1.0, ty + 0.4),
          z: tz,
          vx: (dxCam / len) * 14,
          vy: 6.5,
          vz: (dzCam / len) * 14,
        };
        playImpactSound(soundEnabled, true);

        // 아직 물리 배열이 없으면 제자리 상태로 초기화
        if (smashDataRef.current.length !== bricks.length) {
          smashDataRef.current = bricks.map(() => ({
            vx: 0,
            vy: 0,
            vz: 0,
            rx: 0,
            ry: 0,
            rz: 0,
            px: 0,
            py: 0,
            pz: 0,
            rotX: 0,
            rotY: 0,
            rotZ: 0,
          }));
        }

        // 클릭 지점 반경 8.5 이내의 브릭들을 방사형으로 팡! 날려보내기 (🛡️ 보호된 브릭 제외!)
        smashDataRef.current.forEach((p, idx) => {
          const pivot = brickPivots[idx];
          if (!pivot || protectedSet.has(pivot.id)) return;
          const bx = pivot.cx + p.px;
          const by = pivot.cy + p.py;
          const bz = pivot.cz + p.pz;
          const dist = Math.hypot(bx - tx, by - ty, bz - tz);
          if (dist < 8.5) {
            const strength = Math.max(0.35, 1 - dist / 8.5);
            const nx = dist > 0.05 ? (bx - tx) / dist : (Math.random() - 0.5) * 2;
            const nz = dist > 0.05 ? (bz - tz) / dist : (Math.random() - 0.5) * 2;
            const force = (8 + Math.random() * 7) * strength;
            p.vx += nx * force;
            p.vy += (5.5 + Math.random() * 6.5) * strength;
            p.vz += nz * force;
            p.rx += (Math.random() - 0.5) * 12 * strength;
            p.ry += (Math.random() - 0.5) * 12 * strength;
            p.rz += (Math.random() - 0.5) * 12 * strength;
          }
        });

        // 🌍 아래 기둥이 날아간 위쪽 브릭들도 중력에 의해 와르르 무너져 떨어지도록 연쇄 붕괴 판정!
        const fallenMap = new Map<string, SmashPhysics>();
        smashDataRef.current.forEach((p, idx) => {
          if (p.vx !== 0 || p.vy !== 0 || p.vz !== 0 || p.py !== 0) {
            const pv = brickPivots[idx];
            if (pv) fallenMap.set(pv.id, p);
          }
        });
        triggerGravityCollapse(fallenMap);
        fallenMap.forEach((phys, id) => {
          const idx = brickPivots.findIndex((pv) => pv.id === id);
          if (idx >= 0) {
            const cur = smashDataRef.current[idx];
            if (cur && cur.vx === 0 && cur.vy === 0 && cur.vz === 0) {
              smashDataRef.current[idx] = phys;
            }
          }
        });
      }

      // 클릭 지점 대포알 & 충격파 링 애니메이션
      const anim = clickShotAnimRef.current;
      if (anim.active) {
        anim.t += dt;
        anim.vy -= 18 * dt;
        anim.x += anim.vx * dt;
        anim.y += anim.vy * dt;
        anim.z += anim.vz * dt;
        if (clickCannonRef.current) {
          clickCannonRef.current.visible = anim.t < 1.3;
          clickCannonRef.current.position.set(anim.x, Math.max(0.7, anim.y), anim.z);
        }
        if (shockwaveRef.current) {
          if (anim.t < 0.35) {
            shockwaveRef.current.visible = true;
            shockwaveRef.current.position.set(
              anim.x - anim.vx * anim.t,
              0.25,
              anim.z - anim.vz * anim.t
            );
            const s = 0.6 + anim.t * 14;
            shockwaveRef.current.scale.set(s, s, 1);
          } else {
            shockwaveRef.current.visible = false;
          }
        }
        if (anim.t >= 1.3) {
          anim.active = false;
          if (clickCannonRef.current) clickCannonRef.current.visible = false;
          if (shockwaveRef.current) shockwaveRef.current.visible = false;
        }
      }

      // B) 기존 '전체 대포알 발사!' 버튼
      if (playInputState.smashTriggered) {
        if (!smashActiveRef.current) {
          smashActiveRef.current = true;
          cannonProgressRef.current = 0;
          playImpactSound(soundEnabled, true);
          smashDataRef.current = bricks.map((b) => {
            if (protectedSet.has(b.id)) {
              return {
                vx: 0, vy: 0, vz: 0, rx: 0, ry: 0, rz: 0,
                px: 0, py: 0, pz: 0, rotX: 0, rotY: 0, rotZ: 0,
              };
            }
            const angle = Math.random() * Math.PI * 2;
            const speed = 4 + Math.random() * 10;
            return {
              vx: Math.cos(angle) * speed,
              vy: 4.5 + Math.random() * 9,
              vz: Math.sin(angle) * speed,
              rx: (Math.random() - 0.5) * 9,
              ry: (Math.random() - 0.5) * 9,
              rz: (Math.random() - 0.5) * 9,
              px: 0,
              py: 0,
              pz: 0,
              rotX: 0,
              rotY: 0,
              rotZ: 0,
            };
          });
        }

        cannonProgressRef.current += dt * 3.2;
        if (cannonBallRef.current) {
          if (cannonProgressRef.current < 1.8) {
            cannonBallRef.current.visible = true;
            const zPos = 22 - cannonProgressRef.current * 24;
            cannonBallRef.current.position.set(0, 3.2, zPos);
          } else {
            cannonBallRef.current.visible = false;
          }
        }
      }

      // 날아가는 브릭 물리 갱신 (클릭 발사 또는 전체 발사 모두 공통 적용!)
      const shouldStepPhysics =
        smashDataRef.current.length === bricks.length &&
        (!playInputState.smashTriggered || cannonProgressRef.current >= 0.65);

      if (shouldStepPhysics) {
        smashDataRef.current.forEach((p, idx) => {
          const g = brickWrapperRefs.current[idx];
          const pivot = brickPivots[idx];
          if (!g || !pivot) return;

          const isStationaryIntact =
            p.vx === 0 &&
            p.vy === 0 &&
            p.vz === 0 &&
            p.px === 0 &&
            p.py === 0 &&
            p.pz === 0 &&
            p.rotX === 0 &&
            p.rotZ === 0;
          if (isStationaryIntact) return;

          p.vy -= 22 * dt;
          p.px += p.vx * dt;
          p.py += p.vy * dt;
          p.pz += p.vz * dt;

          const floorY = pivot.floorDropY;
          if (p.py < floorY) {
            p.py = floorY;
            p.vy = Math.abs(p.vy) < 0.8 ? 0 : -p.vy * 0.36;
            p.vx *= 0.72;
            p.vz *= 0.72;
            p.rx *= 0.68;
            p.ry *= 0.68;
            p.rz *= 0.68;
          }

          p.rotX += p.rx * dt;
          p.rotY += p.ry * dt;
          p.rotZ += p.rz * dt;

          g.position.set(pivot.cx + p.px, p.py, pivot.cz + p.pz);
          g.rotation.set(p.rotX, p.rotY, p.rotZ);
        });
      }
    }
  });

  return (
    <>
      <group ref={buildGroupRef}>
        {bricks.map((brick, idx) => {
          const pivot = brickPivots[idx] ?? { cx: 0, cz: 0, ringRadius: 0.8 };
          const isSelectedActor =
            (playMode === 'drive' || playMode === 'walk' || playMode === 'race') &&
            selectedPlayTargetId === brick.id;

          return (
            <group
              key={brick.id}
              position={[pivot.cx, 0, pivot.cz]}
              ref={(el) => {
                brickWrapperRefs.current[idx] = el;
              }}
            >
              {/* 선택된 피규어/자동차 발밑에 반짝이는 레고 황금 선택 링 + 앞쪽 방향 화살표! */}
              {isSelectedActor && (
                <group position={[0, 0.09, 0]} rotation={[0, -brick.rotation * (Math.PI / 2), 0]}>
                  <mesh rotation={[-Math.PI / 2, 0, 0]}>
                    <ringGeometry args={[pivot.ringRadius * 0.78, pivot.ringRadius, 32]} />
                    <meshBasicMaterial color="#FFD502" side={THREE.DoubleSide} />
                  </mesh>
                  <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]}>
                    <ringGeometry args={[pivot.ringRadius, pivot.ringRadius + 0.12, 32]} />
                    <meshBasicMaterial color="#E3000B" side={THREE.DoubleSide} />
                  </mesh>
                  {/* 🧭 이동할 때 어디가 앞(+Z)인지 한눈에 보이는 앞쪽 화살표! */}
                  <group position={[0, 0.08, pivot.ringRadius + 0.45]}>
                    <mesh position={[0, 0, -0.22]} rotation={[Math.PI / 2, 0, 0]}>
                      <cylinderGeometry args={[0.1, 0.1, 0.42, 10]} />
                      <meshBasicMaterial color="#FFD502" />
                    </mesh>
                    <mesh position={[0, 0, 0.18]} rotation={[Math.PI / 2, 0, 0]}>
                      <coneGeometry args={[0.3, 0.52, 12]} />
                      <meshBasicMaterial color="#E3000B" />
                    </mesh>
                  </group>
                </group>
              )}

              {/* 피벗 보정(-cx, 0, -cz)으로 어느 위치의 피규어·자동차든 제자리 회전! */}
              <group position={[-pivot.cx, 0, -pivot.cz]}>
                <LegoBrick
                  brick={brick}
                  boardSize={boardSize}
                  isEraseHover={
                    playMode === 'none' && toolMode === 'erase' && hoveredEraseId === brick.id
                  }
                  isSelected={playMode === 'none' && selectedSet.has(brick.id)}
                  isProtected={playMode !== 'none' && protectedSet.has(brick.id)}
                  onPointerDown={(e) => onBrickPointerDown(brick, e)}
                  onPointerUp={(e) => onBrickPointerUp(brick, e)}
                  onPointerMove={(e) => onBrickPointerMove(brick, e)}
                  onPointerOut={() => onBrickPointerOut(brick.id)}
                />
              </group>
            </group>
          );
        })}

        {/* 로켓 발사 모드 전용 불꽃 추진기 연출 */}
        <group ref={flameRef} position={[0, -0.8, 0]} visible={false}>
          <mesh rotation={[Math.PI, 0, 0]} position={[0, -0.9, 0]}>
            <coneGeometry args={[1.6, 3.8, 12]} />
            <meshBasicMaterial color="#F97316" transparent opacity={0.9} />
          </mesh>
          <mesh rotation={[Math.PI, 0, 0]} position={[0, -0.5, 0]}>
            <coneGeometry args={[0.95, 2.4, 12]} />
            <meshBasicMaterial color="#FEF08A" transparent opacity={0.95} />
          </mesh>
        </group>
      </group>

      {/* 레이스 미션 체크포인트 링 5개 */}
      {playMode === 'race' && <RaceTrack3D boardSize={boardSize} />}

      {/* 무너뜨리기 모드 전용 거대 대포알 (전체 발사) */}
      <mesh ref={cannonBallRef} visible={false} castShadow>
        <sphereGeometry args={[1.4, 24, 24]} />
        <meshStandardMaterial color="#1E293B" metalness={0.85} roughness={0.25} />
      </mesh>

      {/* 무너뜨리기 클릭 지점 발사 대포알 + 충격파 링 */}
      <mesh ref={clickCannonRef} visible={false} castShadow>
        <sphereGeometry args={[0.95, 20, 20]} />
        <meshStandardMaterial
          color="#1E293B"
          emissive="#F97316"
          emissiveIntensity={0.45}
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>
      <mesh ref={shockwaveRef} visible={false} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.5, 0.85, 28]} />
        <meshBasicMaterial color="#F97316" transparent opacity={0.75} side={THREE.DoubleSide} />
      </mesh>
    </>
  );
};

/**
 * 실제 브릭 조립·삭제·미리보기·조립도 가이드·배경 테마·3D 폭죽을 처리하는 3D 월드 내부 컴포넌트
 */
const LegoWorld: React.FC = () => {
  const { camera, gl } = useThree();
  const boardSize = useBrickStore((s) => s.boardSize);
  const boardColor = useBrickStore((s) => s.boardColor);
  const bricks = useBrickStore((s) => s.bricks);
  const selectedTypeId = useBrickStore((s) => s.selectedTypeId);
  const selectedColor = useBrickStore((s) => s.selectedColor);
  const selectedTransparent = useBrickStore((s) => s.selectedTransparent);
  const rotation = useBrickStore((s) => s.rotation);
  const toolMode = useBrickStore((s) => s.toolMode);
  const sceneBackground = useBrickStore((s) => s.sceneBackground);
  const playMode = useBrickStore((s) => s.playMode);
  const selectedPlayTargetId = useBrickStore((s) => s.selectedPlayTargetId);
  const selectedBrickIds = useBrickStore((s) => s.selectedBrickIds);
  const protectedBrickIds = useBrickStore((s) => s.protectedBrickIds);
  const protectPickMode = useBrickStore((s) => s.protectPickMode);
  const soundEnabled = useBrickStore((s) => s.soundEnabled);
  const photoModalOpen = useBrickStore((s) => s.photoModalOpen);
  const setSelectedPlayTargetId = useBrickStore((s) => s.setSelectedPlayTargetId);
  const setPlayMode = useBrickStore((s) => s.setPlayMode);
  const placeBrick = useBrickStore((s) => s.placeBrick);
  const removeBrick = useBrickStore((s) => s.removeBrick);
  const pickBrick = useBrickStore((s) => s.pickBrick);
  const toggleSelectBrick = useBrickStore((s) => s.toggleSelectBrick);
  const toggleProtectBrick = useBrickStore((s) => s.toggleProtectBrick);
  const beginBrickDrag = useBrickStore((s) => s.beginBrickDrag);
  const updateBrickDrag = useBrickStore((s) => s.updateBrickDrag);

  const activeBlueprintId = useBrickStore((s) => s.activeBlueprintId);
  const customBlueprint = useBrickStore((s) => s.customBlueprint);
  const currentStepIndex = useBrickStore((s) => s.currentStepIndex);
  const missionCompleted = useBrickStore((s) => s.missionCompleted);
  const placeCurrentMissionStep = useBrickStore((s) => s.placeCurrentMissionStep);

  // 기본 조립도 또는 전시실 '내 조립도'를 모두 지원!
  const activeBlueprint = customBlueprint ?? getBlueprintById(activeBlueprintId);
  const currentMissionStep =
    activeBlueprint && !missionCompleted
      ? activeBlueprint.steps[currentStepIndex] ?? null
      : null;
  const isMissionBuilding = Boolean(currentMissionStep);
  const isPlaying = playMode !== 'none';

  const [ghostPos, setGhostPos] = useState<{ x: number; y: number; z: number } | null>(null);
  const [hoveredEraseId, setHoveredEraseId] = useState<string | null>(null);
  const [isDraggingBrick, setIsDraggingBrick] = useState(false);
  const pointerDownPos = useRef<{ x: number; y: number } | null>(null);
  const dragSessionRef = useRef<{
    dragIds: string[];
    origins: Record<string, { x: number; z: number }>;
    startWorldX: number;
    startWorldZ: number;
    planeY: number;
    axisLock: boolean;
  } | null>(null);

  // Alt+드래그(복사 이동) & Shift+드래그(수평·수직 직선 이동) 전역 포인터 추적
  useEffect(() => {
    if (!isDraggingBrick) return;
    const raycaster = new THREE.Raycaster();
    const ndc = new THREE.Vector2();
    const hitPoint = new THREE.Vector3();

    const onMove = (ev: PointerEvent) => {
      const session = dragSessionRef.current;
      if (!session) return;
      const rect = gl.domElement.getBoundingClientRect();
      ndc.x = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
      ndc.y = -((ev.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(ndc, camera);
      const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -session.planeY);
      if (!raycaster.ray.intersectPlane(plane, hitPoint)) return;

      let dx = Math.round(hitPoint.x - session.startWorldX);
      let dz = Math.round(hitPoint.z - session.startWorldZ);

      // Shift를 누르고 드래그하면 수평(X) 또는 수직(Z) 선상으로 직선 이동!
      if (session.axisLock || ev.shiftKey) {
        if (Math.abs(dx) >= Math.abs(dz)) {
          dz = 0;
        } else {
          dx = 0;
        }
      }
      updateBrickDrag(session.dragIds, session.origins, dx, dz);
    };

    const onUp = () => {
      dragSessionRef.current = null;
      setIsDraggingBrick(false);
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
    };
  }, [isDraggingBrick, camera, gl, updateBrickDrag]);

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

  const handleBrickPointerDown = (brick: PlacedBrick, e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    pointerDownPos.current = { x: e.clientX, y: e.clientY };

    // Alt + 왼쪽 드래그 = 복사해서 이동 / Shift + 왼쪽 드래그 = 수평·수직 직선 이동!
    if (
      e.button === 0 &&
      !isPlaying &&
      !photoModalOpen &&
      !isMissionBuilding &&
      (e.altKey || e.shiftKey)
    ) {
      const started = beginBrickDrag(brick.id, e.altKey);
      if (started) {
        dragSessionRef.current = {
          dragIds: started.dragIds,
          origins: started.origins,
          startWorldX: e.point.x,
          startWorldZ: e.point.z,
          planeY: e.point.y,
          axisLock: e.shiftKey,
        };
        setIsDraggingBrick(true);
      }
    }
  };

  const handleBoardPointerUp = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    if (!isShortTap(e) || photoModalOpen) return;

    // 💥 무너뜨리기 모드에서 마우스 왼쪽 클릭한 지점에서 대포알 발사!
    if (playMode === 'smash' && e.button === 0) {
      enqueueCannonShot(
        [camera.position.x, camera.position.y, camera.position.z],
        [e.point.x, e.point.y, e.point.z]
      );
      return;
    }

    if (isPlaying || toolMode !== 'build' || isMissionBuilding) return;

    const { x, y, z } = computeTargetGrid(e.point, e.face?.normal);
    placeBrick(x, z, y);
  };

  const handleBoardPointerMove = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    if (isPlaying || photoModalOpen || toolMode !== 'build' || isMissionBuilding || e.pointerType === 'touch') {
      if (ghostPos) setGhostPos(null);
      return;
    }
    const target = computeTargetGrid(e.point, e.face?.normal);
    setGhostPos(target);
  };

  const handleBrickPointerUp = (brick: PlacedBrick, e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    if (!isShortTap(e) || photoModalOpen) return;

    // 🛡️ 놀기 모드에서 '안부서지게 보호' 고르는 중이면 클릭한 브릭(또는 그룹)을 보호 토글!
    if (isPlaying && protectPickMode) {
      toggleProtectBrick(brick.id);
      return;
    }

    // 💥 무너뜨리기 모드에서 브릭을 왼쪽 클릭하면 그 지점에서 대포알 발사!
    if (playMode === 'smash' && e.button === 0) {
      enqueueCannonShot(
        [camera.position.x, camera.position.y, camera.position.z],
        [e.point.x, e.point.y, e.point.z]
      );
      return;
    }

    // 놀기 모드(운전 / 레이스 / 공룡·피규어) 중 3D 화면에서 피규어나 자동차를 톡! 터치하면 바로 조종 대상으로 선택!
    if (playMode === 'drive' || playMode === 'walk' || playMode === 'race') {
      setSelectedPlayTargetId(brick.id);
      if (playMode !== 'race') {
        setPlayMode(isVehicleBrick(brick.typeId) ? 'drive' : 'walk');
      }
      return;
    }

    if (isPlaying || toolMode === 'view' || toolMode === 'pan' || isMissionBuilding) return;
    if (toolMode === 'select') {
      toggleSelectBrick(brick.id);
      return;
    }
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
    if (isPlaying || e.pointerType === 'touch') return;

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
    if (isPlaying || !ghostPos || toolMode !== 'build') return null;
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
  }, [isPlaying, ghostPos, toolMode, selectedTypeId, rotation, selectedColor, selectedTransparent]);

  const bgConfig = getBackgroundConfig(sceneBackground);
  const shadowExtent = boardSize * 0.85;
  const fogNear = Math.max(55, boardSize * 2.4);
  const fogFar = Math.max(130, boardSize * 5.2);

  return (
    <>
      <color attach="background" args={[bgConfig.color]} />
      <fog attach="fog" args={[bgConfig.color, fogNear, fogFar]} />

      {bgConfig.showStars && (
        <Stars radius={90} depth={45} count={1800} factor={4} saturation={0.3} fade speed={1} />
      )}

      <ambientLight intensity={bgConfig.ambient} />
      <hemisphereLight args={[bgConfig.hemiSky, bgConfig.hemiGround, bgConfig.hemiIntensity]} />
      <directionalLight
        position={[boardSize * 1.1, boardSize * 1.6, boardSize * 1.2]}
        intensity={bgConfig.dirIntensity}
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

      <CameraRig controlsDisabled={isDraggingBrick} />

      <LegoBaseplate
        boardSize={boardSize}
        boardColor={boardColor}
        onPointerDown={handlePointerDown}
        onPointerUp={handleBoardPointerUp}
        onPointerMove={handleBoardPointerMove}
        onPointerOut={() => setGhostPos(null)}
      />

      <PlayableBricksGroup
        bricks={bricks}
        boardSize={boardSize}
        playMode={playMode}
        selectedPlayTargetId={selectedPlayTargetId}
        selectedBrickIds={selectedBrickIds}
        protectedBrickIds={protectedBrickIds}
        soundEnabled={soundEnabled}
        toolMode={toolMode}
        hoveredEraseId={hoveredEraseId}
        onBrickPointerDown={handleBrickPointerDown}
        onBrickPointerUp={handleBrickPointerUp}
        onBrickPointerMove={handleBrickPointerMove}
        onBrickPointerOut={(id) => setHoveredEraseId((curr) => (curr === id ? null : curr))}
      />

      {!isPlaying && currentMissionStep && (
        <BlueprintGuideBrick
          step={currentMissionStep}
          boardSize={boardSize}
          bpBoardSize={activeBlueprint?.boardSize ?? 16}
          onPlaceStep={placeCurrentMissionStep}
        />
      )}

      {!isPlaying && !isMissionBuilding && ghostBrick && (
        <LegoBrick brick={ghostBrick} boardSize={boardSize} isGhost />
      )}

      {/* 조립도 미션 완성 시 3D 하늘에 화려하게 터지는 폭죽 연출! */}
      {missionCompleted && <Fireworks3D />}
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
