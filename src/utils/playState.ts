import { getBrickType } from '../types/brick';

/** 개별 조종 목록에 자동으로 노출할 피규어·자동차·탈것 카테고리 */
export const CONTROLLABLE_CATEGORIES = new Set([
  'figure',
  'minecraft',
  'hero',
  'animal',
  'cmf',
  'racers',
  'city',
  'ninjago',
  'jurassic',
  'pokemon',
]);

/** 도로·신호등·벤치·표지판 등 바닥에 고정되어야 하는 배경 소품 ID (절대 혼자 움직이지 않음!) */
export const STATIC_PROP_IDS = new Set([
  'city_road_straight',
  'city_road_cross',
  'city_traffic_light',
  'city_streetlight',
  'city_hydrant',
  'city_bench',
  'racer_arch',
  'racer_barrier',
  'nin_dojo_gate',
  'mc_tnt',
  'mc_end_crystal',
  'mc_icicle',
  'mc_soul_shale',
  'jw_incubator',
  'jw_dino_nest',
  'poke_pokeball_open',
  'poke_pokeball',
  'poke_masterball',
  'poke_badge_case',
  'poke_greatball',
  'poke_ultraball',
  'poke_premierball',
  'poke_giant_ball',
  'poke_oak_desk',
]);

/** 실제로 살아 움직이거나 조종할 수 있는 피규어·동물·자동차·탈것인지 판별 */
export function isControllableActor(typeId: string): boolean {
  if (STATIC_PROP_IDS.has(typeId)) return false;
  const cat = getBrickType(typeId).category;
  return CONTROLLABLE_CATEGORIES.has(cat);
}

/** 자동차·탈것 계열인지 판별 (선택 시 자동으로 '운전하기' 모드로 스마트 전환) */
export function isVehicleBrick(typeId: string): boolean {
  if (STATIC_PROP_IDS.has(typeId)) return false;
  if (typeId.includes('driver')) return false;
  if (typeId === 'jw_biosyn_heli' || typeId === 'jw_buggy' || typeId === 'jw_float_heli') return true;
  const cat = getBrickType(typeId).category;
  if (cat === 'racers') return true;
  if (cat === 'city') return true;
  return typeId.startsWith('wheel');
}

/** 클릭 발사 대포알 요청 */
export interface CannonShotRequest {
  id: number;
  origin: [number, number, number];
  target: [number, number, number];
}

/** 레이스 체크포인트 링 좌표 */
export interface RaceCheckpoint {
  x: number;
  z: number;
}

/** 레이스 미션 진행 상태 (UI와 3D 씬이 60fps 지연 없이 공유) */
export interface RaceRuntimeState {
  active: boolean;
  finished: boolean;
  startTime: number;
  elapsedMs: number;
  currentIndex: number;
  totalCheckpoints: number;
  checkpoints: RaceCheckpoint[];
  bestTimeMs: number | null;
}

const BEST_RACE_KEY = 'brickland_3d_best_race_ms_v1';

function loadBestRaceTime(): number | null {
  try {
    const raw = localStorage.getItem(BEST_RACE_KEY);
    const num = raw ? Number(raw) : NaN;
    return Number.isFinite(num) && num > 0 ? num : null;
  } catch {
    return null;
  }
}

export function saveBestRaceTime(ms: number) {
  try {
    localStorage.setItem(BEST_RACE_KEY, String(Math.round(ms)));
  } catch {
    // 저장 공간 부족 무시
  }
}

/** 바닥판 크기에 맞춰 5개의 레이스 체크포인트 코스를 생성 */
export function generateRaceCheckpoints(boardSize: number): RaceCheckpoint[] {
  const r = Math.max(4.5, boardSize * 0.34);
  return [
    { x: 0, z: r },
    { x: r * 0.92, z: r * 0.3 },
    { x: r * 0.58, z: -r * 0.8 },
    { x: -r * 0.65, z: -r * 0.72 },
    { x: -r * 0.88, z: r * 0.35 },
  ];
}

/** 따라가는 3인칭 카메라가 참조하는 현재 조종 대상의 실시간 월드 좌표·방향 */
export const followCameraTarget = {
  enabled: false,
  x: 0,
  y: 1,
  z: 0,
  heading: 0,
  active: false,
};

/** 3D 씬(useFrame)과 컨트롤러 UI가 지연 없이 공유하는 입력 및 이벤트 상태 */
export const playInputState = {
  forward: false,
  backward: false,
  left: false,
  right: false,
  rocketLaunched: false,
  smashTriggered: false,
  autoWalk: false,
  followCamera: false,
  collisionEnabled: true,
  aliveSpeed: 1,
  aliveMoveBuild: false,
  jumpSignal: 0,
  roarSignal: 0,
  resetSignal: 0,
  raceResetSignal: 0,
  cannonShots: [] as CannonShotRequest[],
  nextShotId: 1,
};

/** 레이스 미션 런타임 상태 */
export const raceRuntime: RaceRuntimeState = {
  active: false,
  finished: false,
  startTime: 0,
  elapsedMs: 0,
  currentIndex: 0,
  totalCheckpoints: 5,
  checkpoints: generateRaceCheckpoints(16),
  bestTimeMs: loadBestRaceTime(),
};

/** 클릭한 지점으로 대포알을 발사 큐에 추가 */
export function enqueueCannonShot(
  origin: [number, number, number],
  target: [number, number, number]
) {
  playInputState.cannonShots.push({
    id: playInputState.nextShotId++,
    origin,
    target,
  });
}
