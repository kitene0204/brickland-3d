import { create } from 'zustand';
import {
  BOARD_SIZE,
  type BoardSize,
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

// 브라우저(아이패드 포함)에 아이의 작품, 바닥판 크기, 클리어 도장을 자동 저장하는 키 이름
const STORAGE_KEY = 'brickland_3d_current_build_v1';
const COMPLETED_KEY = 'brickland_3d_completed_missions_v1';
const BOARD_SIZE_KEY = 'brickland_3d_board_size_v1';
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

/** 저장된 바닥판 크기를 불러오는 함수 */
function loadBoardSize(): BoardSize {
  try {
    const raw = Number(localStorage.getItem(BOARD_SIZE_KEY));
    if (raw === 16 || raw === 24 || raw === 32 || raw === 48 || raw === 64) return raw;
    return 16;
  } catch {
    return 16;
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

function saveBricks(bricks: PlacedBrick[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bricks));
  } catch {
    // 무시
  }
}

function saveBoardSize(size: BoardSize) {
  try {
    localStorage.setItem(BOARD_SIZE_KEY, String(size));
  } catch {
    // 무시
  }
}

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
  boardSize: BoardSize; // 16 | 24 | 32 선택 가능한 바닥판 크기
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
  setBoardSize: (size: BoardSize) => void;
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
  boardSize: loadBoardSize(),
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

  /** 바닥판 크기를 변경할 때 기존 브릭들을 새 바닥판 정중앙으로 자연스럽게 옮겨줍니다 */
  setBoardSize: (newSize) => {
    const { boardSize: oldSize, bricks, cameraTrigger, soundEnabled } = get();
    if (newSize === oldSize) return;

    const shift = Math.round((newSize - oldSize) / 2);
    const shiftedBricks = bricks.map((b) => {
      const type = getBrickType(b.typeId);
      const { w, d } = getRotatedSize(type, b.rotation);
      const nx = Math.max(0, Math.min(newSize - w, b.x + shift));
      const nz = Math.max(0, Math.min(newSize - d, b.z + shift));
      return { ...b, x: nx, z: nz };
    });

    playRotateSound(soundEnabled);
    saveBoardSize(newSize);
    saveBricks(shiftedBricks);

    set({
      boardSize: newSize,
      bricks: shiftedBricks,
      cameraPreset: newSize >= 24 ? 'wide' : 'default',
      cameraTrigger: cameraTrigger + 1,
    });
  },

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
    const {
      boardSize,
      bricks,
      past,
      selectedTypeId,
      selectedColor,
      selectedTransparent,
      rotation,
      soundEnabled,
    } = get();
    const type = getBrickType(selectedTypeId);
    const { w, d, h } = getRotatedSize(type, rotation);

    const x = Math.max(0, Math.min(boardSize - w, Math.round(rawX)));
    const z = Math.max(0, Math.min(boardSize - d, Math.round(rawZ)));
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

  openMissionModal: () => set({ missionModalOpen: true }),
  closeMissionModal: () => set({ missionModalOpen: false }),

  startMission: (blueprintId) => {
    const blueprint = getBlueprintById(blueprintId);
    if (!blueprint || blueprint.steps.length === 0) return;

    const firstStep = blueprint.steps[0];
    const { bricks, past, cameraTrigger, boardSize } = get();
    const requiredSize = blueprint.boardSize ?? 16;
    const nextBoardSize = (boardSize < requiredSize ? requiredSize : boardSize) as BoardSize;

    const nextPast = bricks.length > 0 ? [...past.slice(-(MAX_HISTORY - 1)), bricks] : past;
    saveBricks([]);
    if (nextBoardSize !== boardSize) {
      saveBoardSize(nextBoardSize);
    }

    set({
      boardSize: nextBoardSize,
      bricks: [],
      past: nextPast,
      future: [],
      missionModalOpen: false,
      activeBlueprintId: blueprint.id,
      currentStepIndex: 0,
      missionCompleted: false,
      autoRotate: false,
      selectedTypeId: firstStep.typeId,
      selectedColor: firstStep.color,
      selectedTransparent: Boolean(firstStep.isTransparent),
      rotation: firstStep.rotation,
      toolMode: 'build',
      cameraPreset: blueprint.difficulty === 4 || nextBoardSize >= 24 ? 'wide' : 'default',
      cameraTrigger: cameraTrigger + 1,
    });
  },

  placeCurrentMissionStep: () => {
    const {
      boardSize,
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

    // 도안 기준 판 크기(16 또는 24)와 현재 바닥판 크기의 차이만큼 자동 중앙 정렬!
    const bpBaseSize = blueprint.boardSize ?? BOARD_SIZE;
    const centerOffset = Math.round((boardSize - bpBaseSize) / 2);

    const newBrick: PlacedBrick = {
      id: `mission_${blueprint.id}_${currentStepIndex}_${Date.now()}`,
      typeId: step.typeId,
      x: step.x + centerOffset,
      y: step.y,
      z: step.z + centerOffset,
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
