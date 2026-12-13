import { create } from 'zustand';
import {
  BOARD_COLOR_OPTIONS,
  type BoardColorId,
  BOARD_SIZE,
  type BoardSize,
  BRICK_COLORS,
  type CameraPreset,
  getBrickType,
  getRotatedSize,
  type PlacedBrick,
  type PlayMode,
  type SavedCreation,
  type SceneBackground,
  type ToolMode,
} from '../types/brick';
import { type Blueprint, getBlueprintById } from '../data/blueprints';
import {
  buildRescueMegazordBricks,
  buildRescueSquadFormation,
} from '../data/rescueCombinerBlueprints';
import { isControllableActor } from '../utils/playState';
import {
  playDeleteSound,
  playRotateSound,
  playSnapSound,
  playStepSuccessSound,
  playVictoryFanfare,
} from '../utils/sound';
import { speakKorean, stopSpeech } from '../utils/speech';

// 브라우저(아이패드 포함)에 안전하게 영구 저장하는 키 목록
const STORAGE_KEY = 'brickland_3d_current_build_v1';
const COMPLETED_KEY = 'brickland_3d_completed_missions_v1';
const BOARD_SIZE_KEY = 'brickland_3d_board_size_v1';
const BOARD_COLOR_KEY = 'brickland_3d_board_color_v1';
const GALLERY_KEY = 'brickland_3d_gallery_v1';
const DAILY_KEY = 'brickland_3d_daily_challenges_v1';
const REWARDS_KEY = 'brickland_3d_unlocked_rewards_v1';
const STUDENT_KEY = 'brickland_3d_student_profile_v1';

/** 우리반 학생 로그인 정보 (번호 + 이름 + 반 코드) */
export interface StudentProfile {
  studentId: string;
  classCode: string;
  studentNumber: number;
  studentName: string;
}
const MAX_HISTORY = 50;

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function saveJson(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // 저장 공간 부족 시 앱이 멈추지 않도록 무시
  }
}

function loadBoardSize(): BoardSize {
  try {
    const raw = Number(localStorage.getItem(BOARD_SIZE_KEY));
    if (raw === 16 || raw === 24 || raw === 32 || raw === 48 || raw === 64) return raw;
    return 16;
  } catch {
    return 16;
  }
}

function isOverlapping(
  a: { x: number; y: number; z: number; w: number; h: number; d: number },
  b: { x: number; y: number; z: number; w: number; h: number; d: number }
): boolean {
  const overlapX = a.x < b.x + b.w && a.x + a.w > b.x;
  const overlapY = a.y < b.y + b.h && a.y + a.h > b.y;
  const overlapZ = a.z < b.z + b.d && a.z + a.d > b.z;
  return overlapX && overlapY && overlapZ;
}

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

    if (conflictTop === -1) return y;
    y = conflictTop;
  }
  return y;
}

function loadBoardColor(): BoardColorId {
  try {
    const raw = localStorage.getItem(BOARD_COLOR_KEY) as BoardColorId | null;
    if (raw && BOARD_COLOR_OPTIONS.some((c) => c.id === raw)) return raw;
  } catch {
    // 무시
  }
  return 'green';
}

interface BrickStoreState {
  boardSize: BoardSize;
  boardColor: BoardColorId;
  bricks: PlacedBrick[];
  past: PlacedBrick[][];
  future: PlacedBrick[][];

  selectedTypeId: string;
  selectedColor: string;
  selectedTransparent: boolean;
  rotation: 0 | 1 | 2 | 3;
  toolMode: ToolMode;

  soundEnabled: boolean;
  voiceEnabled: boolean;
  autoRotate: boolean;
  cameraPreset: CameraPreset;
  cameraTrigger: number;

  // 배경 테마 & 플레이 모드
  sceneBackground: SceneBackground;
  playMode: PlayMode;
  selectedPlayTargetId: string | null; // null이면 전체 작품, brick.id면 해당 피규어/자동차만 개별 조종!
  protectedBrickIds: string[]; // 놀기 모드에서 부서지지 않게 보호(잠금)한 브릭 ID 목록
  protectPickMode: boolean; // 놀기 모드에서 보호할 브릭을 클릭해서 고르는 중인지 여부

  // 모달 열림 상태
  missionModalOpen: boolean;
  galleryModalOpen: boolean;
  photoModalOpen: boolean;
  rewardsModalOpen: boolean;
  shareModalOpen: boolean;
  classModalOpen: boolean;
  collabModalOpen: boolean;

  // 다중 선택(여러 개 한꺼번에 선택해서 옮기기·복사) & 클립보드(Ctrl+C/V/D/G)
  selectedBrickIds: string[];
  clipboardBricks: PlacedBrick[];
  lastMoveDelta: { dx: number; dy: number; dz: number } | null;

  // 우리반 클라우드(Supabase) 로그인 학생 정보 & 실시간 공동작업 방 상태
  studentProfile: StudentProfile | null;
  classGalleryCount: number;
  collabRoomCode: string | null;
  collabPeers: { peerId: string; name: string; color: string }[];

  // 조립도 미션 (기본 + 내 작품 커스텀 조립도)
  activeBlueprintId: string | null;
  customBlueprint: Blueprint | null;
  currentStepIndex: number;
  missionCompleted: boolean;
  completedBlueprints: string[];

  // 내 전시실 / 오늘의 도전 / 보상 상자
  savedCreations: SavedCreation[];
  completedDailyDates: string[];
  unlockedRewards: string[];

  // 기본 조립 액션
  setBoardSize: (size: BoardSize) => void;
  setBoardColor: (color: BoardColorId) => void;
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
  toggleVoice: () => void;
  toggleAutoRotate: () => void;
  setCameraPreset: (preset: CameraPreset) => void;

  // 배경 & 플레이 모드
  setSceneBackground: (bg: SceneBackground) => void;
  setPlayMode: (mode: PlayMode) => void;
  setSelectedPlayTargetId: (id: string | null) => void;
  toggleProtectPickMode: () => void;
  toggleProtectBrick: (id: string) => void;
  clearProtectedBricks: () => void;

  // 조립도 미션 액션
  openMissionModal: () => void;
  closeMissionModal: () => void;
  startMission: (blueprintId: string) => void;
  placeCurrentMissionStep: () => void;
  exitMission: () => void;
  assembleRescueMecha: (stage: 'squad' | 'combine') => void;

  // 전시실 / 마을 합치기 / 내 조립도 / 사진관 / 보상 상자 액션
  openGalleryModal: () => void;
  closeGalleryModal: () => void;
  saveCurrentCreation: (name: string, thumbnail: string) => void;
  loadCreation: (id: string) => void;
  mergeCreationToBoard: (id: string) => void;
  startCustomBlueprintMission: (id: string) => void;
  deleteCreation: (id: string) => void;

  openPhotoModal: () => void;
  closePhotoModal: () => void;
  openRewardsModal: () => void;
  closeRewardsModal: () => void;
  completeTodayChallenge: (dateKey: string) => void;
  unlockRewardColor: (rewardId: string) => void;

  // 다중 선택 액션
  toggleSelectBrick: (id: string) => void;
  clearSelectedBricks: () => void;
  selectAllBricks: () => void;
  moveSelectedBricks: (dx: number, dy: number, dz: number) => void;
  duplicateSelectedBricks: () => void;
  smartDuplicateBricks: () => void;
  copySelectedBricks: () => void;
  pasteClipboardBricks: () => void;
  toggleGroupSelectedBricks: () => void;
  deleteSelectedBricks: () => void;
  beginBrickDrag: (brickId: string, duplicate: boolean) => {
    dragIds: string[];
    origins: Record<string, { x: number; z: number }>;
  } | null;
  updateBrickDrag: (
    dragIds: string[],
    origins: Record<string, { x: number; z: number }>,
    dx: number,
    dz: number
  ) => void;

  // 작품 공유(URL/QR) & 우리반 클라우드(Supabase)
  openShareModal: () => void;
  closeShareModal: () => void;
  openClassModal: () => void;
  closeClassModal: () => void;
  openCollabModal: () => void;
  closeCollabModal: () => void;
  setCollabState: (
    roomCode: string | null,
    peers: { peerId: string; name: string; color: string }[]
  ) => void;
  applyCollabSync: (bricks: PlacedBrick[], boardSize: BoardSize, boardColor: BoardColorId) => void;
  setStudentProfile: (profile: StudentProfile | null) => void;
  setClassGalleryCount: (count: number) => void;
  loadRemoteBuild: (bricks: PlacedBrick[], boardSize: BoardSize) => void;
  mergeRemoteBuild: (bricks: PlacedBrick[], boardSize: BoardSize) => void;
}

export const useBrickStore = create<BrickStoreState>((set, get) => ({
  boardSize: loadBoardSize(),
  boardColor: loadBoardColor(),
  bricks: loadJson<PlacedBrick[]>(STORAGE_KEY, []),
  past: [],
  future: [],

  selectedTypeId: '2x4',
  selectedColor: BRICK_COLORS[0].hex,
  selectedTransparent: false,
  rotation: 0,
  toolMode: 'build',

  soundEnabled: true,
  voiceEnabled: true,
  autoRotate: false,
  cameraPreset: 'default',
  cameraTrigger: 0,

  sceneBackground: 'sky',
  playMode: 'none',
  selectedPlayTargetId: null,
  protectedBrickIds: [],
  protectPickMode: false,

  missionModalOpen: false,
  galleryModalOpen: false,
  photoModalOpen: false,
  rewardsModalOpen: false,
  shareModalOpen: false,
  classModalOpen: false,
  collabModalOpen: false,

  selectedBrickIds: [],
  clipboardBricks: [],
  lastMoveDelta: null,
  studentProfile: loadJson<StudentProfile | null>(STUDENT_KEY, null),
  classGalleryCount: 0,
  collabRoomCode: null,
  collabPeers: [],

  activeBlueprintId: null,
  customBlueprint: null,
  currentStepIndex: 0,
  missionCompleted: false,
  completedBlueprints: loadJson<string[]>(COMPLETED_KEY, []),

  savedCreations: loadJson<SavedCreation[]>(GALLERY_KEY, []),
  completedDailyDates: loadJson<string[]>(DAILY_KEY, []),
  unlockedRewards: loadJson<string[]>(REWARDS_KEY, []),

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
    try { localStorage.setItem(BOARD_SIZE_KEY, String(newSize)); } catch {}
    saveJson(STORAGE_KEY, shiftedBricks);

    set({
      boardSize: newSize,
      bricks: shiftedBricks,
      cameraPreset: newSize >= 24 ? 'wide' : 'default',
      cameraTrigger: cameraTrigger + 1,
    });
  },

  setBoardColor: (boardColor) => {
    try {
      localStorage.setItem(BOARD_COLOR_KEY, boardColor);
    } catch {
      // 무시
    }
    set({ boardColor });
  },

  selectBrickType: (typeId) => set({ selectedTypeId: typeId, toolMode: 'build' }),

  selectColor: (hex, isTransparent = false) =>
    set({ selectedColor: hex, selectedTransparent: isTransparent, toolMode: 'build' }),

  rotateBrick: () => {
    const { rotation, soundEnabled } = get();
    playRotateSound(soundEnabled);
    set({ rotation: ((rotation + 1) % 4) as 0 | 1 | 2 | 3 });
  },

  setToolMode: (mode) => set({ toolMode: mode }),

  placeBrick: (rawX, rawZ, preferredMinY = 0) => {
    const {
      boardSize, bricks, past, selectedTypeId, selectedColor, selectedTransparent, rotation, soundEnabled,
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
    saveJson(STORAGE_KEY, nextBricks);

    set({ bricks: nextBricks, past: nextPast, future: [] });
    return true;
  },

  removeBrick: (id) => {
    const { bricks, past, soundEnabled } = get();
    const nextBricks = bricks.filter((b) => b.id !== id);
    if (nextBricks.length === bricks.length) return;

    const nextPast = [...past.slice(-(MAX_HISTORY - 1)), bricks];
    playDeleteSound(soundEnabled);
    saveJson(STORAGE_KEY, nextBricks);

    set({ bricks: nextBricks, past: nextPast, future: [] });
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
    const { past, bricks, future, soundEnabled, activeBlueprintId, customBlueprint, currentStepIndex } = get();
    if (past.length === 0) return;
    const previous = past[past.length - 1];
    const nextPast = past.slice(0, -1);

    playDeleteSound(soundEnabled);
    saveJson(STORAGE_KEY, previous);

    let nextStep = currentStepIndex;
    if ((activeBlueprintId || customBlueprint) && currentStepIndex > 0) {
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
    saveJson(STORAGE_KEY, next);

    set({
      bricks: next,
      past: [...past, bricks].slice(-MAX_HISTORY),
      future: nextFuture,
    });
  },

  clearAll: () => {
    const { bricks, past, soundEnabled } = get();
    if (bricks.length === 0) return;

    stopSpeech();
    playDeleteSound(soundEnabled);
    saveJson(STORAGE_KEY, []);

    set({
      bricks: [],
      past: [...past.slice(-(MAX_HISTORY - 1)), bricks],
      future: [],
      activeBlueprintId: null,
      customBlueprint: null,
      currentStepIndex: 0,
      missionCompleted: false,
    });
  },

  toggleSound: () => set((state) => ({ soundEnabled: !state.soundEnabled })),
  toggleVoice: () => {
    const next = !get().voiceEnabled;
    if (!next) stopSpeech();
    set({ voiceEnabled: next });
  },
  toggleAutoRotate: () => set((state) => ({ autoRotate: !state.autoRotate })),

  setCameraPreset: (preset) =>
    set((state) => ({
      cameraPreset: preset,
      autoRotate: false,
      cameraTrigger: state.cameraTrigger + 1,
    })),

  setSceneBackground: (bg) => set({ sceneBackground: bg }),
  setSelectedPlayTargetId: (id) => set({ selectedPlayTargetId: id }),
  toggleProtectPickMode: () => set((s) => ({ protectPickMode: !s.protectPickMode })),
  toggleProtectBrick: (id) => {
    const { bricks, protectedBrickIds, soundEnabled } = get();
    const clicked = bricks.find((b) => b.id === id);
    const targetIds = clicked?.groupId
      ? bricks.filter((b) => b.groupId === clicked.groupId).map((b) => b.id)
      : [id];
    const allProtected = targetIds.every((tid) => protectedBrickIds.includes(tid));
    const next = allProtected
      ? protectedBrickIds.filter((item) => !targetIds.includes(item))
      : Array.from(new Set([...protectedBrickIds, ...targetIds]));
    playRotateSound(soundEnabled);
    set({ protectedBrickIds: next });
  },
  clearProtectedBricks: () => set({ protectedBrickIds: [], protectPickMode: false }),
  setPlayMode: (mode) => {
    if (mode !== 'none') stopSpeech();
    const { bricks, selectedPlayTargetId } = get();
    let nextTarget = mode === 'none' ? null : selectedPlayTargetId;
    const isDriveOrWalk = mode === 'drive' || mode === 'walk' || mode === 'race';
    if (isDriveOrWalk && nextTarget && !bricks.some((b) => b.id === nextTarget)) {
      nextTarget = null;
    }
    if (isDriveOrWalk && nextTarget === null) {
      const firstActor = bricks.find((b) => isControllableActor(b.typeId));
      if (firstActor) nextTarget = firstActor.id;
    }
    set({
      playMode: mode,
      selectedPlayTargetId: nextTarget,
      autoRotate: false,
      selectedBrickIds: [],
  clipboardBricks: [],
  lastMoveDelta: null,
    });
  },

  openMissionModal: () => set({ missionModalOpen: true }),
  closeMissionModal: () => set({ missionModalOpen: false }),

  startMission: (blueprintId) => {
    const blueprint = getBlueprintById(blueprintId);
    if (!blueprint || blueprint.steps.length === 0) return;

    const firstStep = blueprint.steps[0];
    const { bricks, past, cameraTrigger, boardSize, voiceEnabled } = get();
    const requiredSize = blueprint.boardSize ?? 16;
    const nextBoardSize = (boardSize < requiredSize ? requiredSize : boardSize) as BoardSize;

    const nextPast = bricks.length > 0 ? [...past.slice(-(MAX_HISTORY - 1)), bricks] : past;
    saveJson(STORAGE_KEY, []);
    if (nextBoardSize !== boardSize) {
      try { localStorage.setItem(BOARD_SIZE_KEY, String(nextBoardSize)); } catch {}
    }

    speakKorean(`${blueprint.title} 만들기 시작! ${firstStep.hint}`, voiceEnabled);

    set({
      boardSize: nextBoardSize,
      bricks: [],
      past: nextPast,
      future: [],
      missionModalOpen: false,
      playMode: 'none',
      activeBlueprintId: blueprint.id,
      customBlueprint: null,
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

  assembleRescueMecha: (stage) => {
    const { boardSize, bricks, past, cameraTrigger, soundEnabled, voiceEnabled } = get();
    const nextPast = bricks.length > 0 ? [...past.slice(-(MAX_HISTORY - 1)), bricks] : past;
    const nextBoardSize: BoardSize = boardSize < 24 ? 24 : boardSize;

    if (nextBoardSize !== boardSize) {
      try {
        localStorage.setItem(BOARD_SIZE_KEY, String(nextBoardSize));
      } catch {}
    }

    const spawned = stage === 'squad' ? buildRescueSquadFormation() : buildRescueMegazordBricks();
    saveJson(STORAGE_KEY, spawned);

    if (stage === 'squad') {
      playStepSuccessSound(soundEnabled);
      speakKorean(
        '긴급 구조대 다섯 대 차량 출동 완료! 이제 오단 합체 버튼을 눌러 거대 로봇으로 변신해 보세요!',
        voiceEnabled
      );
      set({
        boardSize: nextBoardSize,
        bricks: spawned,
        past: nextPast,
        future: [],
        missionModalOpen: false,
        playMode: 'none',
        activeBlueprintId: null,
        customBlueprint: null,
        currentStepIndex: 0,
        missionCompleted: false,
        autoRotate: false,
        cameraPreset: 'wide',
        cameraTrigger: cameraTrigger + 1,
      });
    } else {
      playVictoryFanfare(soundEnabled);
      speakKorean(
        '긴급 구조 오단 합체 완료! 시티 메가 구조 로봇 출격! 놀기 버튼으로 직접 걸어 다니며 조종해 보세요!',
        voiceEnabled
      );
      set({
        boardSize: nextBoardSize,
        bricks: spawned,
        past: nextPast,
        future: [],
        missionModalOpen: false,
        playMode: 'none',
        activeBlueprintId: null,
        customBlueprint: null,
        currentStepIndex: 0,
        missionCompleted: true,
        autoRotate: true,
        cameraPreset: 'wide',
        cameraTrigger: cameraTrigger + 1,
      });
    }
  },

  placeCurrentMissionStep: () => {
    const {
      boardSize,
      activeBlueprintId,
      customBlueprint,
      currentStepIndex,
      missionCompleted,
      bricks,
      past,
      soundEnabled,
      voiceEnabled,
      completedBlueprints,
    } = get();

    const blueprint = customBlueprint ?? getBlueprintById(activeBlueprintId);
    if (!blueprint || missionCompleted) return;

    const step = blueprint.steps[currentStepIndex];
    if (!step) return;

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

    saveJson(STORAGE_KEY, nextBricks);

    if (isFinished) {
      playVictoryFanfare(soundEnabled);
      speakKorean(`와! 정말 대단해요! ${blueprint.title}을 멋지게 완성했어요!`, voiceEnabled);
      const nextCompleted =
        !customBlueprint && !completedBlueprints.includes(blueprint.id)
          ? [...completedBlueprints, blueprint.id]
          : completedBlueprints;
      saveJson(COMPLETED_KEY, nextCompleted);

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
      speakKorean(nextStep.hint, voiceEnabled);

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

  exitMission: () => {
    stopSpeech();
    set({
      activeBlueprintId: null,
      customBlueprint: null,
      currentStepIndex: 0,
      missionCompleted: false,
      autoRotate: false,
    });
  },

  // --- 내 작품 전시실 & 마을 합치기 & 내 조립도 ---
  openGalleryModal: () => set({ galleryModalOpen: true }),
  closeGalleryModal: () => set({ galleryModalOpen: false }),

  saveCurrentCreation: (name, thumbnail) => {
    const { bricks, boardSize, savedCreations, soundEnabled } = get();
    if (bricks.length === 0) return;

    const now = new Date();
    const dateStr = `${now.getFullYear()}.${now.getMonth() + 1}.${now.getDate()}`;
    const item: SavedCreation = {
      id: `creation_${Date.now()}`,
      name,
      thumbnail,
      bricks: bricks.map((b) => ({ ...b })),
      boardSize,
      createdAt: dateStr,
    };

    const nextList = [item, ...savedCreations].slice(0, 30);
    playStepSuccessSound(soundEnabled);
    saveJson(GALLERY_KEY, nextList);
    set({ savedCreations: nextList });
  },

  loadCreation: (id) => {
    const { savedCreations, bricks, past, cameraTrigger, soundEnabled } = get();
    const item = savedCreations.find((c) => c.id === id);
    if (!item) return;

    const nextPast = bricks.length > 0 ? [...past.slice(-(MAX_HISTORY - 1)), bricks] : past;
    playSnapSound(soundEnabled);
    saveJson(STORAGE_KEY, item.bricks);
    try { localStorage.setItem(BOARD_SIZE_KEY, String(item.boardSize)); } catch {}

    set({
      boardSize: item.boardSize,
      bricks: item.bricks.map((b) => ({ ...b })),
      past: nextPast,
      future: [],
      galleryModalOpen: false,
      activeBlueprintId: null,
      customBlueprint: null,
      missionCompleted: false,
      playMode: 'none',
      cameraPreset: item.boardSize >= 24 ? 'wide' : 'default',
      cameraTrigger: cameraTrigger + 1,
    });
  },

  /** 마을 만들기: 현재 바닥판의 기존 작품을 지우지 않고 저장된 작품을 옆에 추가로 합쳐 배치! */
  mergeCreationToBoard: (id) => {
    const { savedCreations, bricks, past, boardSize, cameraTrigger, soundEnabled } = get();
    const item = savedCreations.find((c) => c.id === id);
    if (!item || item.bricks.length === 0) return;

    // 마을 합치기는 공간이 넉넉해야 하므로 최소 32×32로 자동 확장
    const targetBoard: BoardSize = boardSize < 32 ? 32 : boardSize;
    const shiftExisting = Math.round((targetBoard - boardSize) / 2);
    const baseBricks = bricks.map((b) => ({
      ...b,
      x: b.x + shiftExisting,
      z: b.z + shiftExisting,
    }));

    // 기존 브릭들의 오른쪽 옆자리를 찾아 겹치지 않게 배치!
    let maxExistingX = 2;
    for (const b of baseBricks) {
      const sz = getRotatedSize(getBrickType(b.typeId), b.rotation);
      maxExistingX = Math.max(maxExistingX, b.x + sz.w);
    }

    let minNewX = Infinity;
    let minNewZ = Infinity;
    for (const b of item.bricks) {
      minNewX = Math.min(minNewX, b.x);
      minNewZ = Math.min(minNewZ, b.z);
    }

    const offsetX = baseBricks.length > 0 ? Math.min(targetBoard - 8, maxExistingX + 2) - minNewX : 4 - minNewX;
    const offsetZ = Math.round(targetBoard / 2 - 4) - minNewZ;

    const addedBricks: PlacedBrick[] = item.bricks.map((b, idx) => {
      const sz = getRotatedSize(getBrickType(b.typeId), b.rotation);
      return {
        ...b,
        id: `merged_${Date.now()}_${idx}`,
        x: Math.max(0, Math.min(targetBoard - sz.w, b.x + offsetX)),
        z: Math.max(0, Math.min(targetBoard - sz.d, b.z + offsetZ)),
      };
    });

    const merged = [...baseBricks, ...addedBricks];
    const nextPast = [...past.slice(-(MAX_HISTORY - 1)), bricks];

    playVictoryFanfare(soundEnabled);
    saveJson(STORAGE_KEY, merged);
    try { localStorage.setItem(BOARD_SIZE_KEY, String(targetBoard)); } catch {}

    set({
      boardSize: targetBoard,
      bricks: merged,
      past: nextPast,
      future: [],
      galleryModalOpen: false,
      activeBlueprintId: null,
      customBlueprint: null,
      playMode: 'none',
      cameraPreset: 'wide',
      cameraTrigger: cameraTrigger + 1,
    });
  },

  /** 자유 조립 → 내 조립도 미션으로 변환! (아이가 쌓은 순서 그대로 1단계부터 따라 만들기!) */
  startCustomBlueprintMission: (id) => {
    const { savedCreations, bricks, past, cameraTrigger, voiceEnabled } = get();
    const item = savedCreations.find((c) => c.id === id);
    if (!item || item.bricks.length === 0) return;

    const customBp: Blueprint = {
      id: `custom_${item.id}`,
      title: `[내 조립도] ${item.name}`,
      emoji: '⭐',
      theme: '건물',
      difficulty: 2,
      boardSize: item.boardSize === 24 ? 24 : 16,
      description: '내가 직접 만든 작품을 1단계부터 다시 조립해 보세요!',
      steps: item.bricks.map((b, idx) => ({
        typeId: b.typeId,
        x: b.x,
        y: b.y,
        z: b.z,
        rotation: b.rotation,
        color: b.color,
        isTransparent: b.isTransparent,
        hint: `${idx + 1}번째 브릭! ${getBrickType(b.typeId).name}을 반짝이는 곳에 끼워보세요!`,
      })),
    };

    const first = customBp.steps[0];
    const nextPast = bricks.length > 0 ? [...past.slice(-(MAX_HISTORY - 1)), bricks] : past;
    saveJson(STORAGE_KEY, []);
    speakKorean(`${item.name} 내 조립도 도전 시작! ${first.hint}`, voiceEnabled);

    set({
      boardSize: item.boardSize,
      bricks: [],
      past: nextPast,
      future: [],
      galleryModalOpen: false,
      playMode: 'none',
      activeBlueprintId: customBp.id,
      customBlueprint: customBp,
      currentStepIndex: 0,
      missionCompleted: false,
      autoRotate: false,
      selectedTypeId: first.typeId,
      selectedColor: first.color,
      selectedTransparent: Boolean(first.isTransparent),
      rotation: first.rotation,
      toolMode: 'build',
      cameraPreset: item.boardSize >= 24 ? 'wide' : 'default',
      cameraTrigger: cameraTrigger + 1,
    });
  },

  deleteCreation: (id) => {
    const { savedCreations, soundEnabled } = get();
    const next = savedCreations.filter((c) => c.id !== id);
    playDeleteSound(soundEnabled);
    saveJson(GALLERY_KEY, next);
    set({ savedCreations: next });
  },

  // --- 사진관 & 보상 상자 / 오늘의 도전 ---
  openPhotoModal: () => set({ photoModalOpen: true }),
  closePhotoModal: () => set({ photoModalOpen: false }),
  openRewardsModal: () => set({ rewardsModalOpen: true }),
  closeRewardsModal: () => set({ rewardsModalOpen: false }),

  completeTodayChallenge: (dateKey) => {
    const { completedDailyDates, soundEnabled, voiceEnabled } = get();
    if (completedDailyDates.includes(dateKey)) return;
    const next = [...completedDailyDates, dateKey];
    playVictoryFanfare(soundEnabled);
    speakKorean('오늘의 도전 성공! 별 하나를 받았어요! 정말 잘했어요!', voiceEnabled);
    saveJson(DAILY_KEY, next);
    set({ completedDailyDates: next });
  },

  unlockRewardColor: (rewardId) => {
    const { unlockedRewards, soundEnabled, voiceEnabled } = get();
    if (unlockedRewards.includes(rewardId)) return;
    const next = [...unlockedRewards, rewardId];
    playVictoryFanfare(soundEnabled);
    speakKorean('짜잔! 스페셜 브릭 보상 상자가 열렸어요!', voiceEnabled);
    saveJson(REWARDS_KEY, next);
    set({ unlockedRewards: next });
  },

  // --- 다중 선택(여러 개 한꺼번에 선택해서 옮기기·복사·삭제·그룹화) ---
  toggleSelectBrick: (id) => {
    const { bricks, selectedBrickIds, soundEnabled } = get();
    const clicked = bricks.find((b) => b.id === id);
    // Ctrl+G로 묶인 그룹이면 그룹 전체를 한꺼번에 선택/해제!
    const targetIds =
      clicked?.groupId
        ? bricks.filter((b) => b.groupId === clicked.groupId).map((b) => b.id)
        : [id];

    const allSelected = targetIds.every((tid) => selectedBrickIds.includes(tid));
    const next = allSelected
      ? selectedBrickIds.filter((item) => !targetIds.includes(item))
      : Array.from(new Set([...selectedBrickIds, ...targetIds]));
    playRotateSound(soundEnabled);
    set({ selectedBrickIds: next, lastMoveDelta: null });
  },

  clearSelectedBricks: () => set({ selectedBrickIds: [], lastMoveDelta: null }),

  selectAllBricks: () => {
    const { bricks } = get();
    set({ selectedBrickIds: bricks.map((b) => b.id), lastMoveDelta: null });
  },

  moveSelectedBricks: (dx, dy, dz) => {
    const { bricks, selectedBrickIds, boardSize, past, soundEnabled, lastMoveDelta } = get();
    if (selectedBrickIds.length === 0) return;
    const idSet = new Set(selectedBrickIds);

    // 이동 가능한지 경계 검사 (바닥판 범위 및 y >= 0)
    for (const b of bricks) {
      if (!idSet.has(b.id)) continue;
      const type = getBrickType(b.typeId);
      const { w, d } = getRotatedSize(type, b.rotation);
      const nx = b.x + dx;
      const ny = b.y + dy;
      const nz = b.z + dz;
      if (nx < 0 || nx + w > boardSize || nz < 0 || nz + d > boardSize || ny < 0) {
        return;
      }
    }

    const nextBricks = bricks.map((b) =>
      idSet.has(b.id) ? { ...b, x: b.x + dx, y: b.y + dy, z: b.z + dz } : b
    );
    playSnapSound(soundEnabled);
    saveJson(STORAGE_KEY, nextBricks);
    set({
      bricks: nextBricks,
      lastMoveDelta: {
        dx: (lastMoveDelta?.dx ?? 0) + dx,
        dy: (lastMoveDelta?.dy ?? 0) + dy,
        dz: (lastMoveDelta?.dz ?? 0) + dz,
      },
      past: [...past.slice(-MAX_HISTORY + 1), bricks],
      future: [],
    });
  },

  duplicateSelectedBricks: () => {
    const { bricks, selectedBrickIds, boardSize, past, soundEnabled } = get();
    if (selectedBrickIds.length === 0) return;
    const idSet = new Set(selectedBrickIds);
    const selected = bricks.filter((b) => idSet.has(b.id));
    if (selected.length === 0) return;

    // X+2 칸으로 복사하되 판을 넘으면 Z+2 또는 X-2로 자동 오프셋
    let offsetX = 2;
    let offsetZ = 0;
    const fits = (ox: number, oz: number) =>
      selected.every((b) => {
        const { w, d } = getRotatedSize(getBrickType(b.typeId), b.rotation);
        return b.x + ox >= 0 && b.x + ox + w <= boardSize && b.z + oz >= 0 && b.z + oz + d <= boardSize;
      });
    if (!fits(2, 0)) {
      if (fits(0, 2)) {
        offsetX = 0;
        offsetZ = 2;
      } else if (fits(-2, 0)) {
        offsetX = -2;
        offsetZ = 0;
      } else {
        offsetX = 0;
        offsetZ = 0;
      }
    }

    const newGroupId =
      selected.length > 1 && selected[0].groupId && selected.every((b) => b.groupId === selected[0].groupId)
        ? `grp_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`
        : undefined;

    const copies: PlacedBrick[] = selected.map((b, idx) => ({
      ...b,
      id: `brick_${Date.now()}_${idx}_${Math.random().toString(36).slice(2, 6)}`,
      x: b.x + offsetX,
      z: b.z + offsetZ,
      y: offsetX === 0 && offsetZ === 0 ? b.y + 3 : b.y,
      groupId: newGroupId,
    }));

    const nextBricks = [...bricks, ...copies];
    playSnapSound(soundEnabled);
    saveJson(STORAGE_KEY, nextBricks);
    set({
      bricks: nextBricks,
      selectedBrickIds: copies.map((c) => c.id),
      lastMoveDelta: {
        dx: offsetX,
        dy: offsetX === 0 && offsetZ === 0 ? 3 : 0,
        dz: offsetZ,
      },
      past: [...past.slice(-MAX_HISTORY + 1), bricks],
      future: [],
    });
  },

  /** Ctrl+D 행동 복제: 선택 브릭(없으면 마지막 브릭)을 직전 이동 간격대로 스마트 복제! */
  smartDuplicateBricks: () => {
    const { bricks, selectedBrickIds, lastMoveDelta, boardSize, past, soundEnabled } = get();
    if (bricks.length === 0) return;

    const targetIds =
      selectedBrickIds.length > 0 ? selectedBrickIds : [bricks[bricks.length - 1].id];
    const idSet = new Set(targetIds);
    const selected = bricks.filter((b) => idSet.has(b.id));
    if (selected.length === 0) return;

    const fits = (ox: number, oy: number, oz: number) =>
      selected.every((b) => {
        const { w, d } = getRotatedSize(getBrickType(b.typeId), b.rotation);
        return (
          b.x + ox >= 0 &&
          b.x + ox + w <= boardSize &&
          b.z + oz >= 0 &&
          b.z + oz + d <= boardSize &&
          b.y + oy >= 0
        );
      });

    let ox = lastMoveDelta?.dx ?? 2;
    let oy = lastMoveDelta?.dy ?? 0;
    let oz = lastMoveDelta?.dz ?? 0;
    if (ox === 0 && oy === 0 && oz === 0) ox = 2;

    if (!fits(ox, oy, oz)) {
      if (fits(2, 0, 0)) {
        ox = 2;
        oy = 0;
        oz = 0;
      } else if (fits(0, 0, 2)) {
        ox = 0;
        oy = 0;
        oz = 2;
      } else {
        ox = 0;
        oy = 3;
        oz = 0;
      }
    }

    const newGroupId =
      selected.length > 1 && selected[0].groupId && selected.every((b) => b.groupId === selected[0].groupId)
        ? `grp_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`
        : undefined;

    const copies: PlacedBrick[] = selected.map((b, idx) => ({
      ...b,
      id: `brick_${Date.now()}_${idx}_${Math.random().toString(36).slice(2, 6)}`,
      x: b.x + ox,
      y: b.y + oy,
      z: b.z + oz,
      groupId: newGroupId,
    }));

    const nextBricks = [...bricks, ...copies];
    playSnapSound(soundEnabled);
    saveJson(STORAGE_KEY, nextBricks);
    set({
      bricks: nextBricks,
      selectedBrickIds: copies.map((c) => c.id),
      toolMode: 'select',
      lastMoveDelta: { dx: ox, dy: oy, dz: oz },
      past: [...past.slice(-MAX_HISTORY + 1), bricks],
      future: [],
    });
  },

  /** Ctrl+C: 선택한 브릭들(없으면 마지막 브릭)을 클립보드에 복사 */
  copySelectedBricks: () => {
    const { bricks, selectedBrickIds, soundEnabled } = get();
    if (bricks.length === 0) return;
    const targetIds =
      selectedBrickIds.length > 0 ? selectedBrickIds : [bricks[bricks.length - 1].id];
    const idSet = new Set(targetIds);
    const copied = bricks.filter((b) => idSet.has(b.id)).map((b) => ({ ...b }));
    if (copied.length === 0) return;
    playRotateSound(soundEnabled);
    set({ clipboardBricks: copied });
  },

  /** Ctrl+V: 클립보드에 복사한 브릭들을 붙여넣고 바로 이동 가능하게 선택 */
  pasteClipboardBricks: () => {
    const { bricks, clipboardBricks, boardSize, past, soundEnabled } = get();
    if (clipboardBricks.length === 0) return;

    const fits = (ox: number, oz: number) =>
      clipboardBricks.every((b) => {
        const { w, d } = getRotatedSize(getBrickType(b.typeId), b.rotation);
        return b.x + ox >= 0 && b.x + ox + w <= boardSize && b.z + oz >= 0 && b.z + oz + d <= boardSize;
      });

    let ox = 2;
    let oz = 0;
    if (!fits(2, 0)) {
      if (fits(0, 2)) {
        ox = 0;
        oz = 2;
      } else if (fits(-2, 0)) {
        ox = -2;
        oz = 0;
      } else {
        ox = 0;
        oz = 0;
      }
    }

    const pasted: PlacedBrick[] = clipboardBricks.map((b, idx) => ({
      ...b,
      id: `brick_${Date.now()}_${idx}_${Math.random().toString(36).slice(2, 6)}`,
      x: b.x + ox,
      z: b.z + oz,
      y: ox === 0 && oz === 0 ? b.y + 3 : b.y,
    }));

    const nextBricks = [...bricks, ...pasted];
    playSnapSound(soundEnabled);
    saveJson(STORAGE_KEY, nextBricks);
    set({
      bricks: nextBricks,
      clipboardBricks: pasted.map((b) => ({ ...b })),
      selectedBrickIds: pasted.map((b) => b.id),
      toolMode: 'select',
      past: [...past.slice(-MAX_HISTORY + 1), bricks],
      future: [],
    });
  },

  /** Ctrl+G: 선택한 2개 이상의 브릭을 한 그룹으로 묶기 (이미 같은 그룹이면 해제!) */
  toggleGroupSelectedBricks: () => {
    const { bricks, selectedBrickIds, soundEnabled } = get();
    if (selectedBrickIds.length < 2) return;
    const idSet = new Set(selectedBrickIds);
    const selected = bricks.filter((b) => idSet.has(b.id));
    if (selected.length < 2) return;

    const firstGroup = selected[0].groupId;
    const allSameGroup = Boolean(firstGroup && selected.every((b) => b.groupId === firstGroup));
    const nextGroupId = allSameGroup
      ? undefined
      : `grp_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`;

    const nextBricks = bricks.map((b) =>
      idSet.has(b.id) ? { ...b, groupId: nextGroupId } : b
    );
    playStepSuccessSound(soundEnabled);
    saveJson(STORAGE_KEY, nextBricks);
    set({ bricks: nextBricks });
  },

  deleteSelectedBricks: () => {
    const { bricks, selectedBrickIds, past, soundEnabled } = get();
    if (selectedBrickIds.length === 0) return;
    const idSet = new Set(selectedBrickIds);
    const nextBricks = bricks.filter((b) => !idSet.has(b.id));
    playDeleteSound(soundEnabled);
    saveJson(STORAGE_KEY, nextBricks);
    set({
      bricks: nextBricks,
      selectedBrickIds: [],
      lastMoveDelta: null,
      past: [...past.slice(-MAX_HISTORY + 1), bricks],
      future: [],
    });
  },

  /** Alt+드래그(복사) 또는 Shift+드래그(수평·수직 이동) 시작: 히스토리 1회 저장 + 대상 ID와 원점 반환 */
  beginBrickDrag: (brickId, duplicate) => {
    const { bricks, selectedBrickIds, past, soundEnabled } = get();
    const clicked = bricks.find((b) => b.id === brickId);
    if (!clicked) return null;

    let targetIds: string[];
    if (selectedBrickIds.includes(brickId)) {
      targetIds = [...selectedBrickIds];
    } else if (clicked.groupId) {
      targetIds = bricks.filter((b) => b.groupId === clicked.groupId).map((b) => b.id);
    } else {
      targetIds = [brickId];
    }

    const idSet = new Set(targetIds);
    const targets = bricks.filter((b) => idSet.has(b.id));
    if (targets.length === 0) return null;

    if (duplicate) {
      const newGroupId =
        targets.length > 1 && targets[0].groupId && targets.every((b) => b.groupId === targets[0].groupId)
          ? `grp_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`
          : undefined;
      const copies: PlacedBrick[] = targets.map((b, idx) => ({
        ...b,
        id: `brick_${Date.now()}_${idx}_${Math.random().toString(36).slice(2, 6)}`,
        groupId: newGroupId,
      }));
      const nextBricks = [...bricks, ...copies];
      playSnapSound(soundEnabled);
      saveJson(STORAGE_KEY, nextBricks);
      const origins: Record<string, { x: number; z: number }> = {};
      copies.forEach((c) => {
        origins[c.id] = { x: c.x, z: c.z };
      });
      set({
        bricks: nextBricks,
        selectedBrickIds: copies.map((c) => c.id),
        past: [...past.slice(-MAX_HISTORY + 1), bricks],
        future: [],
      });
      return { dragIds: copies.map((c) => c.id), origins };
    }

    const origins: Record<string, { x: number; z: number }> = {};
    targets.forEach((b) => {
      origins[b.id] = { x: b.x, z: b.z };
    });
    set({
      selectedBrickIds: targetIds,
      past: [...past.slice(-MAX_HISTORY + 1), bricks],
      future: [],
    });
    return { dragIds: targetIds, origins };
  },

  /** Alt/Shift 드래그 중 실시간 격자 스냅 이동 */
  updateBrickDrag: (dragIds, origins, dx, dz) => {
    const { bricks, boardSize } = get();
    const idSet = new Set(dragIds);

    let minAllowedDx = -999;
    let maxAllowedDx = 999;
    let minAllowedDz = -999;
    let maxAllowedDz = 999;

    for (const b of bricks) {
      if (!idSet.has(b.id)) continue;
      const orig = origins[b.id];
      if (!orig) continue;
      const { w, d } = getRotatedSize(getBrickType(b.typeId), b.rotation);
      minAllowedDx = Math.max(minAllowedDx, -orig.x);
      maxAllowedDx = Math.min(maxAllowedDx, boardSize - w - orig.x);
      minAllowedDz = Math.max(minAllowedDz, -orig.z);
      maxAllowedDz = Math.min(maxAllowedDz, boardSize - d - orig.z);
    }

    const clampedDx = Math.max(minAllowedDx, Math.min(maxAllowedDx, dx));
    const clampedDz = Math.max(minAllowedDz, Math.min(maxAllowedDz, dz));

    let changed = false;
    const nextBricks = bricks.map((b) => {
      if (!idSet.has(b.id)) return b;
      const orig = origins[b.id];
      if (!orig) return b;
      const nx = orig.x + clampedDx;
      const nz = orig.z + clampedDz;
      if (nx !== b.x || nz !== b.z) changed = true;
      return { ...b, x: nx, z: nz };
    });

    if (!changed) return;
    saveJson(STORAGE_KEY, nextBricks);
    set({ bricks: nextBricks });
  },

  // --- 작품 공유(URL/QR) & 우리반 클라우드(Supabase) ---
  openShareModal: () => set({ shareModalOpen: true }),
  closeShareModal: () => set({ shareModalOpen: false }),
  openClassModal: () => set({ classModalOpen: true }),
  closeClassModal: () => set({ classModalOpen: false }),
  openCollabModal: () => set({ collabModalOpen: true }),
  closeCollabModal: () => set({ collabModalOpen: false }),
  setCollabState: (collabRoomCode, collabPeers) => set({ collabRoomCode, collabPeers }),
  applyCollabSync: (remoteBricks, remoteBoardSize, remoteBoardColor) => {
    saveJson(STORAGE_KEY, remoteBricks);
    set({
      bricks: remoteBricks,
      boardSize: remoteBoardSize,
      boardColor: remoteBoardColor,
    });
  },

  setStudentProfile: (profile) => {
    saveJson(STUDENT_KEY, profile);
    set({ studentProfile: profile });
  },
  setClassGalleryCount: (classGalleryCount) => set({ classGalleryCount }),

  loadRemoteBuild: (remoteBricks, remoteBoardSize) => {
    const { bricks, past, cameraTrigger, soundEnabled } = get();
    playSnapSound(soundEnabled);
    saveJson(STORAGE_KEY, remoteBricks);
    try {
      localStorage.setItem(BOARD_SIZE_KEY, String(remoteBoardSize));
    } catch {
      // 무시
    }
    set({
      bricks: remoteBricks,
      boardSize: remoteBoardSize,
      past: bricks.length > 0 ? [...past.slice(-MAX_HISTORY + 1), bricks] : past,
      future: [],
      activeBlueprintId: null,
      customBlueprint: null,
      missionCompleted: false,
      playMode: 'none',
      selectedBrickIds: [],
  clipboardBricks: [],
  lastMoveDelta: null,
      cameraPreset: remoteBoardSize >= 24 ? 'wide' : 'default',
      cameraTrigger: cameraTrigger + 1,
    });
  },

  /** 친구 작품을 내 바닥판에 지우지 않고 통째로 복사·합치기! (복사된 브릭은 바로 이동할 수 있게 선택됨) */
  mergeRemoteBuild: (remoteBricks, remoteBoardSize) => {
    const { bricks, boardSize, past, cameraTrigger, soundEnabled } = get();
    if (remoteBricks.length === 0) return;

    const targetBoard: BoardSize = Math.max(boardSize, remoteBoardSize, bricks.length > 0 ? 32 : remoteBoardSize) as BoardSize;
    const minX = Math.min(...remoteBricks.map((b) => b.x));
    const minZ = Math.min(...remoteBricks.map((b) => b.z));
    const maxX = Math.max(...remoteBricks.map((b) => b.x + getRotatedSize(getBrickType(b.typeId), b.rotation).w));
    const maxZ = Math.max(...remoteBricks.map((b) => b.z + getRotatedSize(getBrickType(b.typeId), b.rotation).d));
    const spanW = maxX - minX;
    const spanD = maxZ - minZ;

    // 기존 브릭과 겹치지 않는 빈 구역 탐색
    let offsetX = 0;
    let offsetZ = 0;
    if (bricks.length > 0) {
      const existingMaxX = Math.max(
        ...bricks.map((b) => b.x + getRotatedSize(getBrickType(b.typeId), b.rotation).w)
      );
      if (existingMaxX + 2 + spanW <= targetBoard) {
        offsetX = existingMaxX + 2 - minX;
        offsetZ = Math.max(0, Math.min(targetBoard - spanD, 2)) - minZ;
      } else {
        offsetX = Math.max(0, targetBoard - spanW - 1) - minX;
        offsetZ = Math.max(0, targetBoard - spanD - 1) - minZ;
      }
    }

    const copiedGroupId = `grp_friend_${Date.now()}`;
    const copies: PlacedBrick[] = remoteBricks.map((b, idx) => ({
      ...b,
      id: `friend_${Date.now()}_${idx}_${Math.random().toString(36).slice(2, 6)}`,
      x: Math.max(0, Math.min(targetBoard - 1, b.x + offsetX)),
      z: Math.max(0, Math.min(targetBoard - 1, b.z + offsetZ)),
      groupId: copiedGroupId,
    }));

    const nextBricks = [...bricks, ...copies];
    playSnapSound(soundEnabled);
    saveJson(STORAGE_KEY, nextBricks);
    try {
      localStorage.setItem(BOARD_SIZE_KEY, String(targetBoard));
    } catch {
      // 무시
    }

    set({
      bricks: nextBricks,
      boardSize: targetBoard,
      selectedBrickIds: copies.map((c) => c.id),
      toolMode: 'select',
      past: [...past.slice(-MAX_HISTORY + 1), bricks],
      future: [],
      playMode: 'none',
      cameraPreset: 'wide',
      cameraTrigger: cameraTrigger + 1,
    });
  },
}));
