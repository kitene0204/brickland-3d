import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, type ThreeEvent, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Stars } from '@react-three/drei';
import * as THREE from 'three';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import {
  type CameraPreset,
  getBrickType,
  getRotatedSize,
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
import { playInputState } from './PlayController';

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

/** 4종 사진/배경 테마별 색상 및 조명 설정 */
function getBackgroundConfig(bg: SceneBackground) {
  switch (bg) {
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
 * 가변 크기(16×16 ~ 64×64) 초록색 레고 바닥판
 * InstancedMesh를 사용해 돌기가 많아도 아이패드에서 부드럽게 60fps로 렌더링됩니다!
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

      {/* 바닥판 위 레고 스터드 돌기들 */}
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

/**
 * 플레이 모드(운전 / 로켓 발사 / 공룡 걷기 / 대포알 무너뜨리기) 3D 애니메이션을 담당하는 브릭 그룹 래퍼!
 * 평상시(playMode === 'none')에는 모든 변환을 (0, 0, 0)으로 유지해 정확한 조립이 가능합니다.
 */
const PlayableBricksGroup: React.FC<{
  bricks: PlacedBrick[];
  boardSize: number;
  playMode: PlayMode;
  toolMode: string;
  hoveredEraseId: string | null;
  onPointerDown: (e: ThreeEvent<PointerEvent>) => void;
  onBrickPointerUp: (brick: PlacedBrick, e: ThreeEvent<PointerEvent>) => void;
  onBrickPointerMove: (brick: PlacedBrick, e: ThreeEvent<PointerEvent>) => void;
  onBrickPointerOut: (brickId: string) => void;
}> = ({
  bricks,
  boardSize,
  playMode,
  toolMode,
  hoveredEraseId,
  onPointerDown,
  onBrickPointerUp,
  onBrickPointerMove,
  onBrickPointerOut,
}) => {
  const buildGroupRef = useRef<THREE.Group>(null);
  const brickWrapperRefs = useRef<(THREE.Group | null)[]>([]);
  const flameRef = useRef<THREE.Group>(null);
  const cannonBallRef = useRef<THREE.Mesh>(null);

  // 플레이 모드 물리/애니메이션 내부 상태 (리렌더링 없이 60fps 부드럽게 갱신)
  const lastResetRef = useRef(playInputState.resetSignal);
  const lastJumpRef = useRef(playInputState.jumpSignal);
  const lastRoarRef = useRef(playInputState.roarSignal);
  const driveStateRef = useRef({ x: 0, z: 0, yaw: 0 });
  const dinoStateRef = useRef({
    x: 0,
    z: 0,
    y: 0,
    vy: 0,
    yaw: 0,
    stridePhase: 0,
    roarTimer: 0,
  });
  const rocketTimeRef = useRef(0);
  const walkTimeRef = useRef(0);
  const smashActiveRef = useRef(false);
  const cannonProgressRef = useRef(0);
  const smashDataRef = useRef<SmashPhysics[]>([]);

  // 모든 브릭과 그룹을 처음 자리로 즉시 원상 복구하는 함수
  const resetAllTransforms = () => {
    driveStateRef.current = { x: 0, z: 0, yaw: 0 };
    dinoStateRef.current = { x: 0, z: 0, y: 0, vy: 0, yaw: 0, stridePhase: 0, roarTimer: 0 };
    rocketTimeRef.current = 0;
    walkTimeRef.current = 0;
    smashActiveRef.current = false;
    cannonProgressRef.current = 0;
    smashDataRef.current = [];

    if (buildGroupRef.current) {
      buildGroupRef.current.position.set(0, 0, 0);
      buildGroupRef.current.rotation.set(0, 0, 0);
    }
    brickWrapperRefs.current.forEach((g) => {
      if (g) {
        g.position.set(0, 0, 0);
        g.rotation.set(0, 0, 0);
      }
    });
    if (flameRef.current) {
      flameRef.current.visible = false;
    }
    if (cannonBallRef.current) {
      cannonBallRef.current.visible = false;
    }
  };

  // playMode가 바뀔 때마다 위치 초기화
  useEffect(() => {
    resetAllTransforms();
  }, [playMode]);

  useFrame((_, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);

    // 사용자가 '처음 위치로' 또는 '마법 복구' 버튼을 눌렀을 때
    if (lastResetRef.current !== playInputState.resetSignal) {
      lastResetRef.current = playInputState.resetSignal;
      resetAllTransforms();
    }

    if (!buildGroupRef.current) return;

    // 0) 평상시 조립 모드
    if (playMode === 'none') {
      return;
    }

    // 1) 🚗 자동차 운전하기 모드
    if (playMode === 'drive') {
      const ds = driveStateRef.current;
      const turnSpeed = 2.4;
      const moveSpeed = 9.5;
      if (playInputState.left) ds.yaw += turnSpeed * dt;
      if (playInputState.right) ds.yaw -= turnSpeed * dt;

      let forwardDir = 0;
      if (playInputState.forward) forwardDir += 1;
      if (playInputState.backward) forwardDir -= 1;

      if (forwardDir !== 0) {
        ds.x += Math.sin(ds.yaw) * forwardDir * moveSpeed * dt;
        ds.z += Math.cos(ds.yaw) * forwardDir * moveSpeed * dt;
        const limit = boardSize * 0.55;
        ds.x = Math.max(-limit, Math.min(limit, ds.x));
        ds.z = Math.max(-limit, Math.min(limit, ds.z));
      }

      const engineBounce = forwardDir !== 0 ? Math.abs(Math.sin(performance.now() * 0.02)) * 0.12 : 0;
      buildGroupRef.current.position.set(ds.x, engineBounce, ds.z);
      buildGroupRef.current.rotation.set(0, ds.yaw, 0);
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
          // 발사 직전 부르르 진동!
          const shake = (Math.random() - 0.5) * 0.28;
          buildGroupRef.current.position.set(shake, 0, (Math.random() - 0.5) * 0.28);
        } else {
          // 하늘 높이 가속 발사!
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

    // 3) 🦕 공룡/로봇 직접 조종 모드 (방향키 걷기 + 점프! + 크앙! 포효 + 자동 산책)
    if (playMode === 'walk') {
      const dino = dinoStateRef.current;

      // 점프 버튼 감지 (바닥에 있을 때 힘차게 점프!)
      if (lastJumpRef.current !== playInputState.jumpSignal) {
        lastJumpRef.current = playInputState.jumpSignal;
        if (dino.y <= 0.05) {
          dino.vy = 11.5;
        }
      }

      // 크앙! 포효 버튼 감지
      if (lastRoarRef.current !== playInputState.roarSignal) {
        lastRoarRef.current = playInputState.roarSignal;
        dino.roarTimer = 0.85;
      }

      // 점프 중력 계산
      if (dino.y > 0 || dino.vy > 0) {
        dino.y += dino.vy * dt;
        dino.vy -= 28 * dt;
        if (dino.y <= 0) {
          dino.y = 0;
          dino.vy = 0;
        }
      }

      // 포효 연출 (몸을 뒤로 살짝 치켜들고 부르르 떨림!)
      let roarPitch = 0;
      let roarShakeX = 0;
      if (dino.roarTimer > 0) {
        dino.roarTimer = Math.max(0, dino.roarTimer - dt);
        roarPitch = -0.22 * Math.sin((dino.roarTimer / 0.85) * Math.PI);
        roarShakeX = (Math.random() - 0.5) * 0.18;
      }

      if (playInputState.autoWalk) {
        // 자동 산책 토글이 켜졌을 때
        walkTimeRef.current += dt;
        const t = walkTimeRef.current;
        const radius = Math.min(boardSize * 0.22, 4.5);
        const angle = t * 0.85;
        dino.x = Math.cos(angle) * radius;
        dino.z = Math.sin(angle) * radius;
        dino.yaw = -angle;
        const hop = Math.abs(Math.sin(t * 6)) * 0.7;
        const tilt = Math.sin(t * 6) * 0.1;

        buildGroupRef.current.position.set(dino.x + roarShakeX, dino.y + hop, dino.z);
        buildGroupRef.current.rotation.set(roarPitch, dino.yaw, tilt);
        return;
      }

      // 직접 조종: 방향키로 쿵쾅쿵쾅 걷고 회전!
      const turnSpeed = 2.6;
      const walkSpeed = 6.8;
      if (playInputState.left) dino.yaw += turnSpeed * dt;
      if (playInputState.right) dino.yaw -= turnSpeed * dt;

      let moveDir = 0;
      if (playInputState.forward) moveDir += 1;
      if (playInputState.backward) moveDir -= 1;

      const isMoving = moveDir !== 0 || playInputState.left || playInputState.right;
      if (moveDir !== 0) {
        dino.x += Math.sin(dino.yaw) * moveDir * walkSpeed * dt;
        dino.z += Math.cos(dino.yaw) * moveDir * walkSpeed * dt;
        const limit = boardSize * 0.55;
        dino.x = Math.max(-limit, Math.min(limit, dino.x));
        dino.z = Math.max(-limit, Math.min(limit, dino.z));
      }

      // 걸을 때 공룡 특유의 쿵쾅 뒤뚱뒤뚱 걸음걸이!
      if (isMoving) {
        dino.stridePhase += dt * 10;
      }
      const stompHop = isMoving && dino.y === 0 ? Math.abs(Math.sin(dino.stridePhase)) * 0.55 : 0;
      const waddleRoll = isMoving ? Math.sin(dino.stridePhase) * 0.11 : 0;

      buildGroupRef.current.position.set(dino.x + roarShakeX, dino.y + stompHop, dino.z);
      buildGroupRef.current.rotation.set(roarPitch, dino.yaw, waddleRoll);
      return;
    }

    // 4) 💥 대포알 무너뜨리기 모드
    if (playMode === 'smash') {
      if (playInputState.smashTriggered) {
        if (!smashActiveRef.current) {
          smashActiveRef.current = true;
          cannonProgressRef.current = 0;
          // 각 브릭마다 신나는 폭발 속도 벡터 생성!
          smashDataRef.current = bricks.map(() => {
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

        // 거대한 검은 대포알이 정면에서 쾅 날아오는 연출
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

        // 대포알이 작품에 닿은 순간(0.65초 경과) 브릭들이 사방팔방 와르르!
        if (cannonProgressRef.current >= 0.65) {
          smashDataRef.current.forEach((p, idx) => {
            const g = brickWrapperRefs.current[idx];
            if (!g) return;

            p.vy -= 18 * dt; // 중력
            p.px += p.vx * dt;
            p.py += p.vy * dt;
            p.pz += p.vz * dt;

            // 바닥에 닿으면 통통 튕기며 마찰로 감속
            if (p.py < -0.5) {
              p.py = -0.5;
              p.vy = -p.vy * 0.42;
              p.vx *= 0.78;
              p.vz *= 0.78;
              p.rx *= 0.75;
              p.ry *= 0.75;
              p.rz *= 0.75;
            }

            p.rotX += p.rx * dt;
            p.rotY += p.ry * dt;
            p.rotZ += p.rz * dt;

            g.position.set(p.px, p.py, p.pz);
            g.rotation.set(p.rotX, p.rotY, p.rotZ);
          });
        }
      }
    }
  });

  return (
    <>
      <group ref={buildGroupRef}>
        {bricks.map((brick, idx) => (
          <group
            key={brick.id}
            ref={(el) => {
              brickWrapperRefs.current[idx] = el;
            }}
          >
            <LegoBrick
              brick={brick}
              boardSize={boardSize}
              isEraseHover={playMode === 'none' && toolMode === 'erase' && hoveredEraseId === brick.id}
              onPointerDown={onPointerDown}
              onPointerUp={(e) => onBrickPointerUp(brick, e)}
              onPointerMove={(e) => onBrickPointerMove(brick, e)}
              onPointerOut={() => onBrickPointerOut(brick.id)}
            />
          </group>
        ))}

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

      {/* 무너뜨리기 모드 전용 거대 대포알 */}
      <mesh ref={cannonBallRef} visible={false} castShadow>
        <sphereGeometry args={[1.4, 24, 24]} />
        <meshStandardMaterial color="#1E293B" metalness={0.85} roughness={0.25} />
      </mesh>
    </>
  );
};

/**
 * 실제 브릭 조립·삭제·미리보기·조립도 가이드·배경 테마·3D 폭죽을 처리하는 3D 월드 내부 컴포넌트
 */
const LegoWorld: React.FC = () => {
  const boardSize = useBrickStore((s) => s.boardSize);
  const bricks = useBrickStore((s) => s.bricks);
  const selectedTypeId = useBrickStore((s) => s.selectedTypeId);
  const selectedColor = useBrickStore((s) => s.selectedColor);
  const selectedTransparent = useBrickStore((s) => s.selectedTransparent);
  const rotation = useBrickStore((s) => s.rotation);
  const toolMode = useBrickStore((s) => s.toolMode);
  const sceneBackground = useBrickStore((s) => s.sceneBackground);
  const playMode = useBrickStore((s) => s.playMode);
  const placeBrick = useBrickStore((s) => s.placeBrick);
  const removeBrick = useBrickStore((s) => s.removeBrick);
  const pickBrick = useBrickStore((s) => s.pickBrick);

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
    if (isPlaying || toolMode !== 'build' || isMissionBuilding) return;

    const { x, y, z } = computeTargetGrid(e.point, e.face?.normal);
    placeBrick(x, z, y);
  };

  const handleBoardPointerMove = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    if (isPlaying || toolMode !== 'build' || isMissionBuilding || e.pointerType === 'touch') {
      if (ghostPos) setGhostPos(null);
      return;
    }
    const target = computeTargetGrid(e.point, e.face?.normal);
    setGhostPos(target);
  };

  const handleBrickPointerUp = (brick: PlacedBrick, e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    if (!isShortTap(e)) return;

    if (isPlaying || toolMode === 'view' || toolMode === 'pan' || isMissionBuilding) return;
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

      <CameraRig />

      <LegoBaseplate
        boardSize={boardSize}
        onPointerDown={handlePointerDown}
        onPointerUp={handleBoardPointerUp}
        onPointerMove={handleBoardPointerMove}
        onPointerOut={() => setGhostPos(null)}
      />

      <PlayableBricksGroup
        bricks={bricks}
        boardSize={boardSize}
        playMode={playMode}
        toolMode={toolMode}
        hoveredEraseId={hoveredEraseId}
        onPointerDown={handlePointerDown}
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
