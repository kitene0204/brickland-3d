import { create } from 'zustand';
import {
  BOARD_SIZE,
  BRICK_COLORS,
  type CameraPreset,
  getBrickType,
  getRotatedSize,
  type PlacedBrick,
  type ToolMode,
} from '../types/brick';
import { getBlueprintById } from '../data/blueprints';
import {
  playDeleteSound,
  playRotateSound,
  playSnapSound,
  playStepSuccessSound,
  playVictoryFanfare,
} from '../utils/sound';

// 브라우저(아이패드 포함)에 아이의 작품과 클리어한 도장을 자동 저장하는 키 이름
const STORAGE_KEY = 'brickland_3d_current_build_v1';
const COMPLETED_KEY = 'brickland_3d_completed_missions_v1';
const MAX_HISTORY = 50;

/** 저장된 브릭 데이터를 안전하게 불러오는 함수 */
function loadSavedBricks(): PlacedBrick[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

/** 클리어한 도안 ID 목록을 불러오는 함수 */
function loadCompletedBlueprints(): string[] {
  try {
    const raw = localStorage.getItem(COMPLETED_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

/** 현재 브릭 목록을 브라우저에 자동 저장하는 함수 */
function saveBricks(bricks: PlacedBrick[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bricks));
  } catch {
    // 저장 공간 부족 등 예외 발생 시 앱이 멈추지 않도록 무시
  }
}

/** 클리어한 도안 목록을 브라우저에 저장하는 함수 */
function saveCompletedBlueprints(ids: string[]) {
  try {
    localStorage.setItem(COMPLETED_KEY, JSON.stringify(ids));
  } catch {
    // 무시
  }
}

/** 두 브릭이 3차원 공간에서 서로 겹치는지 검사하는 함수 */
function isOverlapping(
  a: { x: number; y: number; z: number; w: number; h: number; d: number },
  b: { x: number; y: number; z: number; w: number; h: number; d: number }
): boolean {
  const overlapX = a.x < b.x + b.w && a.x + a.w > b.x;
  const overlapY = a.y < b.y + b.h && a.y + a.h > b.y;
  const overlapZ = a.z < b.z + b.d && a.z + a.d > b.z;
  return overlapX && overlapY && overlapZ;
}

/** 특정 (x, z) 위치에 새 브릭을 놓을 때, 기존 브릭들과 겹치지 않는 가장 낮은 높이(y)를 계산합니다 */
export function findAvailableY(
  bricks: PlacedBrick[],
  x: number,
  z: number,
  w: number,
  h: number,
  d: number,
  preferredMinY = 0
): number {
  let y = Math.max(0, preferredMinY);
  for (let attempt = 0; attempt < 60; attempt++) {
    const candidate = { x, y, z, w, h, d };
    let conflictTop = -1;

    for (const existing of bricks) {
      const existingType = getBrickType(existing.typeId);
      const size = getRotatedSize(existingType, existing.rotation);
      const box = {
        x: existing.x,
        y: existing.y,
        z: existing.z,
        w: size.w,
        h: size.h,
        d: size.d,
      };
      if (isOverlapping(candidate, box)) {
        conflictTop = Math.max(conflictTop, existing.y + size.h);
      }
    }

    if (conflictTop === -1) {
      return y;
    }
    y = conflictTop;
  }
  return y;
}

interface BrickStoreState {
  bricks: PlacedBrick[];
  past: PlacedBrick[][];
  future: PlacedBrick[][];

  selectedTypeId: string;
  selectedColor: string;
  selectedTransparent: boolean;
  rotation: 0 | 1 | 2 | 3;
  toolMode: ToolMode;

  soundEnabled: boolean;
  autoRotate: boolean;
  cameraPreset: CameraPreset;
  cameraTrigger: number;

  // 조립도 미션 관련 상태
  missionModalOpen: boolean;
  activeBlueprintId: string | null;
  currentStepIndex: number;
  missionCompleted: boolean;
  completedBlueprints: string[];

  // 기본 조립 액션
  selectBrickType: (typeId: string) => void;
  selectColor: (hex: string, isTransparent?: boolean) => void;
  rotateBrick: () => void;
  setToolMode: (mode: ToolMode) => void;
  placeBrick: (x: number, z: number, preferredMinY?: number) => boolean;
  removeBrick: (id: string) => void;
  pickBrick: (brick: PlacedBrick) => void;
  undo: () => void;
  redo: () => void;
  clearAll: () => void;
  toggleSound: () => void;
  toggleAutoRotate: () => void;
  setCameraPreset: (preset: CameraPreset) => void;

  // 조립도 미션 액션
  openMissionModal: () => void;
  closeMissionModal: () => void;
  startMission: (blueprintId: string) => void;
  placeCurrentMissionStep: () => void;
  exitMission: () => void;
}

export const useBrickStore = create<BrickStoreState>((set, get) => ({
  bricks: loadSavedBricks(),
  past: [],
  future: [],

  selectedTypeId: '2x4',
  selectedColor: BRICK_COLORS[0].hex,
  selectedTransparent: false,
  rotation: 0,
  toolMode: 'build',

  soundEnabled: true,
  autoRotate: false,
  cameraPreset: 'default',
  cameraTrigger: 0,

  missionModalOpen: false,
  activeBlueprintId: null,
  currentStepIndex: 0,
  missionCompleted: false,
  completedBlueprints: loadCompletedBlueprints(),

  selectBrickType: (typeId) =>
    set({
      selectedTypeId: typeId,
      toolMode: 'build',
    }),

  selectColor: (hex, isTransparent = false) =>
    set({
      selectedColor: hex,
      selectedTransparent: isTransparent,
      toolMode: 'build',
    }),

  rotateBrick: () => {
    const { rotation, soundEnabled } = get();
    playRotateSound(soundEnabled);
    set({ rotation: ((rotation + 1) % 4) as 0 | 1 | 2 | 3 });
  },

  setToolMode: (mode) => set({ toolMode: mode }),

  placeBrick: (rawX, rawZ, preferredMinY = 0) => {
    const { bricks, past, selectedTypeId, selectedColor, selectedTransparent, rotation, soundEnabled } = get();
    const type = getBrickType(selectedTypeId);
    const { w, d, h } = getRotatedSize(type, rotation);

    const x = Math.max(0, Math.min(BOARD_SIZE - w, Math.round(rawX)));
    const z = Math.max(0, Math.min(BOARD_SIZE - d, Math.round(rawZ)));
    const y = findAvailableY(bricks, x, z, w, h, d, preferredMinY);

    const newBrick: PlacedBrick = {
      id: `brick_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      typeId: selectedTypeId,
      x,
      y,
      z,
      rotation,
      color: selectedColor,
      isTransparent: selectedTransparent,
    };

    const nextBricks = [...bricks, newBrick];
    const nextPast = [...past.slice(-(MAX_HISTORY - 1)), bricks];

    playSnapSound(soundEnabled);
    saveBricks(nextBricks);

    set({
      bricks: nextBricks,
      past: nextPast,
      future: [],
    });
    return true;
  },

  removeBrick: (id) => {
    const { bricks, past, soundEnabled } = get();
    const nextBricks = bricks.filter((b) => b.id !== id);
    if (nextBricks.length === bricks.length) return;

    const nextPast = [...past.slice(-(MAX_HISTORY - 1)), bricks];
    playDeleteSound(soundEnabled);
    saveBricks(nextBricks);

    set({
      bricks: nextBricks,
      past: nextPast,
      future: [],
    });
  },

  pickBrick: (brick) => {
    const { soundEnabled } = get();
    playRotateSound(soundEnabled);
    set({
      selectedTypeId: brick.typeId,
      selectedColor: brick.color,
      selectedTransparent: Boolean(brick.isTransparent),
      rotation: brick.rotation,
      toolMode: 'build',
    });
  },

  undo: () => {
    const { past, bricks, future, soundEnabled, activeBlueprintId, currentStepIndex } = get();
    if (past.length === 0) return;
    const previous = past[past.length - 1];
    const nextPast = past.slice(0, -1);

    playDeleteSound(soundEnabled);
    saveBricks(previous);

    // 미션 도중 되돌리기를 누르면 단계도 한 칸 뒤로 안전하게 맞춰줍니다
    let nextStep = currentStepIndex;
    if (activeBlueprintId && currentStepIndex > 0) {
      nextStep = Math.max(0, currentStepIndex - 1);
    }

    set({
      bricks: previous,
      past: nextPast,
      future: [bricks, ...future].slice(0, MAX_HISTORY),
      currentStepIndex: nextStep,
      missionCompleted: false,
    });
  },

  redo: () => {
    const { past, bricks, future, soundEnabled } = get();
    if (future.length === 0) return;
    const next = future[0];
    const nextFuture = future.slice(1);

    playSnapSound(soundEnabled);
    saveBricks(next);

    set({
      bricks: next,
      past: [...past, bricks].slice(-MAX_HISTORY),
      future: nextFuture,
    });
  },

  clearAll: () => {
    const { bricks, past, soundEnabled } = get();
    if (bricks.length === 0) return;

    playDeleteSound(soundEnabled);
    saveBricks([]);

    set({
      bricks: [],
      past: [...past.slice(-(MAX_HISTORY - 1)), bricks],
      future: [],
      activeBlueprintId: null,
      currentStepIndex: 0,
      missionCompleted: false,
    });
  },

  toggleSound: () => set((state) => ({ soundEnabled: !state.soundEnabled })),

  toggleAutoRotate: () => set((state) => ({ autoRotate: !state.autoRotate })),

  setCameraPreset: (preset) =>
    set((state) => ({
      cameraPreset: preset,
      autoRotate: false,
      cameraTrigger: state.cameraTrigger + 1,
    })),

  // --- 조립도 미션 관련 액션들 ---
  openMissionModal: () => set({ missionModalOpen: true }),
  closeMissionModal: () => set({ missionModalOpen: false }),

  startMission: (blueprintId) => {
    const blueprint = getBlueprintById(blueprintId);
    if (!blueprint || blueprint.steps.length === 0) return;

    const firstStep = blueprint.steps[0];
    const { bricks, past, cameraTrigger } = get();

    // 이전 자유 창작물이 있었다면 Undo로 복구할 수 있게 기록에 남겨둡니다
    const nextPast = bricks.length > 0 ? [...past.slice(-(MAX_HISTORY - 1)), bricks] : past;
    saveBricks([]);

    set({
      bricks: [],
      past: nextPast,
      future: [],
      missionModalOpen: false,
      activeBlueprintId: blueprint.id,
      currentStepIndex: 0,
      missionCompleted: false,
      autoRotate: false,
      // 첫 번째 단계에 필요한 브릭 모양·색상·회전을 자동으로 준비해 줍니다!
      selectedTypeId: firstStep.typeId,
      selectedColor: firstStep.color,
      selectedTransparent: Boolean(firstStep.isTransparent),
      rotation: firstStep.rotation,
      toolMode: 'build',
      // Lv.4 초대형 마스터 대작은 전체가 시원하게 보이도록 와이드 카메라로 자동 전환!
      cameraPreset: blueprint.difficulty === 4 ? 'wide' : 'default',
      cameraTrigger: cameraTrigger + 1,
    });
  },

  placeCurrentMissionStep: () => {
    const {
      activeBlueprintId,
      currentStepIndex,
      missionCompleted,
      bricks,
      past,
      soundEnabled,
      completedBlueprints,
    } = get();

    const blueprint = getBlueprintById(activeBlueprintId);
    if (!blueprint || missionCompleted) return;

    const step = blueprint.steps[currentStepIndex];
    if (!step) return;

    // 현재 단계의 정확한 위치에 브릭을 끼웁니다
    const newBrick: PlacedBrick = {
      id: `mission_${blueprint.id}_${currentStepIndex}_${Date.now()}`,
      typeId: step.typeId,
      x: step.x,
      y: step.y,
      z: step.z,
      rotation: step.rotation,
      color: step.color,
      isTransparent: step.isTransparent,
    };

    const nextBricks = [...bricks, newBrick];
    const nextPast = [...past.slice(-(MAX_HISTORY - 1)), bricks];
    const nextIndex = currentStepIndex + 1;
    const isFinished = nextIndex >= blueprint.steps.length;

    saveBricks(nextBricks);

    if (isFinished) {
      // 모든 단계 완성! 축하 팡파르 + 360도 턴테이블 자동 회전 + 완성 도장 저장!
      playVictoryFanfare(soundEnabled);
      const nextCompleted = completedBlueprints.includes(blueprint.id)
        ? completedBlueprints
        : [...completedBlueprints, blueprint.id];
      saveCompletedBlueprints(nextCompleted);

      set({
        bricks: nextBricks,
        past: nextPast,
        future: [],
        currentStepIndex: nextIndex,
        missionCompleted: true,
        completedBlueprints: nextCompleted,
        autoRotate: true,
      });
    } else {
      // 다음 단계로 자동 이동 & 다음 브릭 자동 준비!
      playStepSuccessSound(soundEnabled);
      const nextStep = blueprint.steps[nextIndex];
      set({
        bricks: nextBricks,
        past: nextPast,
        future: [],
        currentStepIndex: nextIndex,
        selectedTypeId: nextStep.typeId,
        selectedColor: nextStep.color,
        selectedTransparent: Boolean(nextStep.isTransparent),
        rotation: nextStep.rotation,
        toolMode: 'build',
      });
    }
  },

  exitMission: () =>
    set({
      activeBlueprintId: null,
      currentStepIndex: 0,
      missionCompleted: false,
      autoRotate: false,
    }),
}));
