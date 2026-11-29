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
import { playDeleteSound, playRotateSound, playSnapSound } from '../utils/sound';

// 브라우저(아이패드 포함)에 아이의 작품을 자동 저장할 때 사용하는 키 이름
const STORAGE_KEY = 'brickland_3d_current_build_v1';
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

/** 현재 브릭 목록을 브라우저에 자동 저장하는 함수 */
function saveBricks(bricks: PlacedBrick[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bricks));
  } catch {
    // 저장 공간 부족 등 예외 발생 시 앱이 멈추지 않도록 무시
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
  // 최대 60층까지 빈 자리를 찾아 위로 올립니다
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
      return y; // 겹치는 브릭이 없으므로 이 높이에 놓을 수 있습니다!
    }
    y = conflictTop;
  }
  return y;
}

interface BrickStoreState {
  bricks: PlacedBrick[];
  past: PlacedBrick[][];    // 되돌리기(Undo) 기록
  future: PlacedBrick[][];  // 다시 실행(Redo) 기록

  selectedTypeId: string;
  selectedColor: string;
  selectedTransparent: boolean;
  rotation: 0 | 1 | 2 | 3;
  toolMode: ToolMode;

  soundEnabled: boolean;
  autoRotate: boolean;      // 턴테이블 360도 자동 회전 감상 모드
  cameraPreset: CameraPreset;
  cameraTrigger: number;    // 같은 시점 버튼을 다시 눌러도 카메라가 이동하도록 카운터 사용

  // 액션(기능) 함수들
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
}

export const useBrickStore = create<BrickStoreState>((set, get) => ({
  bricks: loadSavedBricks(),
  past: [],
  future: [],

  selectedTypeId: '2x4',
  selectedColor: BRICK_COLORS[0].hex, // 기본 빨간색
  selectedTransparent: false,
  rotation: 0,
  toolMode: 'build',

  soundEnabled: true,
  autoRotate: false,
  cameraPreset: 'default',
  cameraTrigger: 0,

  selectBrickType: (typeId) =>
    set({
      selectedTypeId: typeId,
      toolMode: 'build', // 브릭을 고르면 자동으로 조립 모드로 전환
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

    // 브릭이 바닥판(0 ~ BOARD_SIZE) 바깥으로 삐져나가지 않도록 자동 보정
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
    const { past, bricks, future, soundEnabled } = get();
    if (past.length === 0) return;
    const previous = past[past.length - 1];
    const nextPast = past.slice(0, -1);

    playDeleteSound(soundEnabled);
    saveBricks(previous);

    set({
      bricks: previous,
      past: nextPast,
      future: [bricks, ...future].slice(0, MAX_HISTORY),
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
    });
  },

  toggleSound: () => set((state) => ({ soundEnabled: !state.soundEnabled })),

  toggleAutoRotate: () => set((state) => ({ autoRotate: !state.autoRotate })),

  setCameraPreset: (preset) =>
    set((state) => ({
      cameraPreset: preset,
      autoRotate: false, // 특정 각도를 직접 선택하면 자동 회전을 잠시 멈춤
      cameraTrigger: state.cameraTrigger + 1,
    })),
}));
