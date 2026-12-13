// ============================================================================
// 브릭랜드 3D — 31종 브릭 데이터 구조, 20가지 색상 팔레트 및 바닥판 크기 정의
// 실제 레고 비율: 1스터드 = 1단위, 플레이트 1장 = 0.4높이, 일반 브릭 = 1.2높이(3유닛)
// ============================================================================

/** 기본 바닥판 크기 (호환성 유지용 상수) */
export const BOARD_SIZE = 16;

/** 선택 가능한 레고 바닥판 크기 (16×16 ~ 64×64 초거대 월드!) */
export type BoardSize = 16 | 24 | 32 | 48 | 64;

export const BOARD_SIZE_OPTIONS: { size: BoardSize; label: string; desc: string }[] = [
  { size: 16, label: '16×16', desc: '기본 판' },
  { size: 24, label: '24×24', desc: '넓은 판' },
  { size: 32, label: '32×32', desc: '대형 시티' },
  { size: 48, label: '48×48', desc: '메가 시티' },
  { size: 64, label: '64×64', desc: '초거대 월드' },
];

/** 선택 가능한 레고 바닥판 색깔 테마 8종 */
export type BoardColorId = 'green' | 'blue' | 'sand' | 'gray' | 'white' | 'dark' | 'red' | 'pink';

export interface BoardColorOption {
  id: BoardColorId;
  label: string;
  emoji: string;
  base: string;
  border: string;
  stud: string;
}

export const BOARD_COLOR_OPTIONS: BoardColorOption[] = [
  { id: 'green', label: '초록 잔디', emoji: '🌿', base: '#4CAF50', border: '#388E3C', stud: '#57BC5B' },
  { id: 'blue', label: '파랑 바다', emoji: '🌊', base: '#0284C7', border: '#0369A1', stud: '#0EA5E9' },
  { id: 'sand', label: '노랑 모래', emoji: '🏖️', base: '#E5B965', border: '#C49642', stud: '#F0C878' },
  { id: 'gray', label: '회색 도로', emoji: '🛣️', base: '#64748B', border: '#475569', stud: '#7C8EA6' },
  { id: 'white', label: '하양 눈밭', emoji: '❄️', base: '#E2E8F0', border: '#CBD5E1', stud: '#F1F5F9' },
  { id: 'dark', label: '검정 우주', emoji: '🌌', base: '#1E293B', border: '#0F172A', stud: '#334155' },
  { id: 'red', label: '빨강 화산', emoji: '🌋', base: '#DC2626', border: '#991B1B', stud: '#EF4444' },
  { id: 'pink', label: '분홍 동산', emoji: '🌸', base: '#F472B6', border: '#DB2777', stud: '#F9A8D4' },
];

export function getBoardColorOption(id: BoardColorId): BoardColorOption {
  return BOARD_COLOR_OPTIONS.find((c) => c.id === id) ?? BOARD_COLOR_OPTIONS[0];
}

/** 높이 단위: 일반 브릭(3유닛) = 납작 플레이트(1유닛) x 3 */
export const UNIT_HEIGHT = 0.4;

/** 도구 모드 종류 (pan: 이동, select: 여러 브릭 한꺼번에 선택해서 옮기기·복사) */
export type ToolMode = 'build' | 'view' | 'pan' | 'erase' | 'pick' | 'select';

/** 360도 카메라 원터치 시점 프리셋 */
export type CameraPreset = 'default' | 'wide' | 'front' | 'back' | 'left' | 'right' | 'top';

/** 3D 배경 테마 10종 (사진관 & 분위기 전환) */
export type SceneBackground =
  | 'sky'
  | 'sunset'
  | 'forest'
  | 'ocean'
  | 'snow'
  | 'desert'
  | 'sakura'
  | 'space'
  | 'night'
  | 'studio';

/** 내 작품 전시실(보관함) 저장 항목 */
export interface SavedCreation {
  id: string;
  name: string;
  thumbnail: string; // 3D 캔버스 캡처 이미지 (data URL)
  bricks: PlacedBrick[];
  boardSize: BoardSize;
  createdAt: string;
}

/** 플레이 모드 종류 (alive: 모든 자동차·피규어가 자유롭게 살아 움직이는 가상 애니메이션!) */
export type PlayMode = 'none' | 'alive' | 'drive' | 'race' | 'rocket' | 'walk' | 'smash';

/** 브릭 카테고리 (하단 15개 탭) */
export type BrickCategory =
  | 'basic'
  | 'plate'
  | 'slope'
  | 'special'
  | 'deco'
  | 'figure'
  | 'minecraft'
  | 'hero'
  | 'animal'
  | 'cmf'
  | 'racers'
  | 'city'
  | 'ninjago'
  | 'jurassic'
  | 'pokemon';

/** 3D 렌더링 모양 종류 */
export type BrickShape =
  | 'box'          // 일반 네모 블록 & 납작 플레이트 (윗면 돌기 있음)
  | 'tile'         // 매끈 타일 (윗면 돌기 없음)
  | 'slope'        // 경사(지붕/자동차 보닛) 브릭
  | 'cone'         // 꼬깔(원뿔) 브릭
  | 'cylinder'     // 둥근 원기둥 브릭
  | 'dome'         // 둥근 돔(반구) 브릭
  | 'wheel'        // 타이어 + 은색 휠 자동차 바퀴
  | 'eye'          // 귀여운 눈알 브릭
  | 'window'       // 창틀 + 투명 유리 창문 브릭
  | 'door'         // 문틀 + 손잡이 2층 높이 출입문 브릭
  | 'lamp'         // 반짝이는 둥근 램프/경광등
  | 'tree'         // 소나무/풀숲 장식
  | 'flower'       // 알록달록 꽃 장식
  | 'antenna'      // 우주선/로봇/옥상 레이더 안테나
  | 'console'      // 레트로 게임기/조종석 버튼 계기판
  | 'sign'         // 피자집/다이소/병원/경찰서용 입체 간판 블록
  | 'figure'       // 3D 레고 미니피규어
  | 'mc_fig'       // 마인크래프트 레고 피규어·몹·TNT
  | 'hero_fig'     // 슈퍼히어로 레고 미니피규어
  | 'animal_fig'   // 동물 코스튬 레고 미니피규어
  | 'cmf_fig'      // 레고 미니피겨 시리즈(CMF) 올스타
  | 'racer_item'   // 레고 레이서(LEGO Racers) 자동차·드라이버·서킷
  | 'city_item'    // 레고 시티(LEGO City) 소방차·구급차·헬기·열차·도로판
  | 'ninjago_item' // 레고 닌자고(LEGO Ninjago) 6대 닌자·드래곤·메카·수도원!
  | 'jurassic_item'// 레고 쥬라기 월드 도미니언 (공룡 7종 + 인물 4종 + 차량/부화기 3종!)
  | 'pokemon_item' // 레고 포켓몬 시리즈 (72151·72152·72153·40892 16종!)
  | 'extra_part';  // 확장 특수 브릭 (아치·앞유리·날개·프로펠러·핸들·사다리·계단·야자수·울타리·가로등·신호등·깃발·보물상자·보석·횃불·벤치)

/** 브릭 카탈로그 항목(설계도) */
export interface BrickType {
  id: string;
  name: string;
  width: number;       // 가로 스터드 개수 (X축 기준)
  depth: number;       // 세로 스터드 개수 (Z축 기준)
  heightUnits: number; // 높이 단위 (일반=3, 납작=1, 문=6)
  category: BrickCategory;
  shape: BrickShape;
  icon?: string;       // 특수 브릭 버튼에 표시할 직관적인 이모지
}

/** 3D 공간에 실제로 놓인 브릭 하나를 나타내는 데이터 */
export interface PlacedBrick {
  id: string;
  typeId: string;
  x: number;
  y: number;
  z: number;
  rotation: 0 | 1 | 2 | 3;
  color: string;
  isTransparent?: boolean;
  groupId?: string;
}

/** 색상 팔레트 항목 */
export interface BrickColor {
  id: string;
  name: string;
  hex: string;
  isTransparent?: boolean;
}

/** 하단 15개 카테고리 탭 정보 */
export const BRICK_CATEGORIES: { id: BrickCategory; label: string; emoji: string }[] = [
  { id: 'basic', label: '기본', emoji: '🧱' },
  { id: 'plate', label: '납작', emoji: '📏' },
  { id: 'slope', label: '경사·둥근', emoji: '📐' },
  { id: 'special', label: '탈것·눈알', emoji: '🚗' },
  { id: 'deco', label: '꾸미기', emoji: '🌿' },
  { id: 'figure', label: '피규어', emoji: '🧑' },
  { id: 'minecraft', label: '마크 피규어', emoji: '🟩' },
  { id: 'hero', label: '히어로', emoji: '🦸' },
  { id: 'animal', label: '동물 피규어', emoji: '🐾' },
  { id: 'cmf', label: '미니피겨', emoji: '🌟' },
  { id: 'racers', label: '레이서', emoji: '🏎️' },
  { id: 'city', label: '레고 시티', emoji: '🏙️' },
  { id: 'ninjago', label: '닌자고', emoji: '🐉' },
  { id: 'jurassic', label: '쥬라기 월드', emoji: '🦖' },
  { id: 'pokemon', label: '포켓몬', emoji: '⚡' },
];

/** 브릭 카탈로그 */
export const BRICK_CATALOG: BrickType[] = [
  // 1. 기본 블록 (27종) — 실제 레고에서 파는 기본 브릭 크기
  { id: '1x1', name: '1×1 꼬마', width: 1, depth: 1, heightUnits: 3, category: 'basic', shape: 'box' },
  { id: '1x2', name: '1×2 블록', width: 1, depth: 2, heightUnits: 3, category: 'basic', shape: 'box' },
  { id: '1x3', name: '1×3 블록', width: 1, depth: 3, heightUnits: 3, category: 'basic', shape: 'box' },
  { id: '1x4', name: '1×4 기둥', width: 1, depth: 4, heightUnits: 3, category: 'basic', shape: 'box' },
  { id: '1x6', name: '1×6 긴막대', width: 1, depth: 6, heightUnits: 3, category: 'basic', shape: 'box' },
  { id: '1x8', name: '1×8 긴벽돌', width: 1, depth: 8, heightUnits: 3, category: 'basic', shape: 'box' },
  { id: '1x10', name: '1×10 쭉벽돌', width: 1, depth: 10, heightUnits: 3, category: 'basic', shape: 'box' },
  { id: '1x12', name: '1×12 왕긴막대', width: 1, depth: 12, heightUnits: 3, category: 'basic', shape: 'box' },
  { id: '1x16', name: '1×16 초긴막대', width: 1, depth: 16, heightUnits: 3, category: 'basic', shape: 'box' },
  { id: '2x2', name: '2×2 네모', width: 2, depth: 2, heightUnits: 3, category: 'basic', shape: 'box' },
  { id: '2x3', name: '2×3 블록', width: 2, depth: 3, heightUnits: 3, category: 'basic', shape: 'box' },
  { id: '2x4', name: '2×4 대표', width: 2, depth: 4, heightUnits: 3, category: 'basic', shape: 'box' },
  { id: '2x6', name: '2×6 긴블록', width: 2, depth: 6, heightUnits: 3, category: 'basic', shape: 'box' },
  { id: '2x8', name: '2×8 초대형', width: 2, depth: 8, heightUnits: 3, category: 'basic', shape: 'box' },
  { id: '2x10', name: '2×10 왕블록', width: 2, depth: 10, heightUnits: 3, category: 'basic', shape: 'box' },
  { id: '2x12', name: '2×12 대왕블록', width: 2, depth: 12, heightUnits: 3, category: 'basic', shape: 'box' },
  { id: '2x16', name: '2×16 초대왕', width: 2, depth: 16, heightUnits: 3, category: 'basic', shape: 'box' },
  { id: '4x4', name: '4×4 큰네모', width: 4, depth: 4, heightUnits: 3, category: 'basic', shape: 'box' },
  { id: '4x6', name: '4×6 넓은블록', width: 4, depth: 6, heightUnits: 3, category: 'basic', shape: 'box' },
  { id: '4x8', name: '4×8 바닥블록', width: 4, depth: 8, heightUnits: 3, category: 'basic', shape: 'box' },
  { id: '4x10', name: '4×10 큰바닥', width: 4, depth: 10, heightUnits: 3, category: 'basic', shape: 'box' },
  { id: '4x12', name: '4×12 왕바닥', width: 4, depth: 12, heightUnits: 3, category: 'basic', shape: 'box' },
  { id: 't1x1', name: '1×1 높은기둥', width: 1, depth: 1, heightUnits: 6, category: 'basic', shape: 'box', icon: '🗼' },
  { id: 't1x2', name: '1×2 높은벽', width: 1, depth: 2, heightUnits: 6, category: 'basic', shape: 'box', icon: '🧱' },
  { id: 't2x2', name: '2×2 높은기둥', width: 2, depth: 2, heightUnits: 6, category: 'basic', shape: 'box', icon: '🏛️' },
  { id: 'tt1x1', name: '1×1 왕높은기둥', width: 1, depth: 1, heightUnits: 9, category: 'basic', shape: 'box', icon: '🕯️' },
  { id: 'tt2x2', name: '2×2 탑기둥', width: 2, depth: 2, heightUnits: 9, category: 'basic', shape: 'box', icon: '🗿' },

  // 2. 납작 & 매끈 타일 (14종)
  { id: 'p1x1', name: '1×1 납작', width: 1, depth: 1, heightUnits: 1, category: 'plate', shape: 'box' },
  { id: 'p1x2', name: '1×2 납작', width: 1, depth: 2, heightUnits: 1, category: 'plate', shape: 'box' },
  { id: 'p1x3', name: '1×3 납작', width: 1, depth: 3, heightUnits: 1, category: 'plate', shape: 'box' },
  { id: 'p1x4', name: '1×4 납작', width: 1, depth: 4, heightUnits: 1, category: 'plate', shape: 'box' },
  { id: 'p1x6', name: '1×6 긴납작', width: 1, depth: 6, heightUnits: 1, category: 'plate', shape: 'box' },
  { id: 'p2x2', name: '2×2 납작', width: 2, depth: 2, heightUnits: 1, category: 'plate', shape: 'box' },
  { id: 'p2x3', name: '2×3 납작', width: 2, depth: 3, heightUnits: 1, category: 'plate', shape: 'box' },
  { id: 'p2x4', name: '2×4 납작', width: 2, depth: 4, heightUnits: 1, category: 'plate', shape: 'box' },
  { id: 'p2x6', name: '2×6 긴납작', width: 2, depth: 6, heightUnits: 1, category: 'plate', shape: 'box' },
  { id: 'p4x4', name: '4×4 넓은판', width: 4, depth: 4, heightUnits: 1, category: 'plate', shape: 'box' },
  { id: 'p4x6', name: '4×6 대형판', width: 4, depth: 6, heightUnits: 1, category: 'plate', shape: 'box' },
  { id: 'tile2x2', name: '2×2 매끈타일', width: 2, depth: 2, heightUnits: 1, category: 'plate', shape: 'tile', icon: '⬜' },
  { id: 'tile1x2', name: '1×2 매끈타일', width: 1, depth: 2, heightUnits: 1, category: 'plate', shape: 'tile', icon: '▭' },
  { id: 'tile1x4', name: '1×4 긴타일', width: 1, depth: 4, heightUnits: 1, category: 'plate', shape: 'tile', icon: '➖' },
  // 납작 추가 — 실제 레고 플레이트·타일 크기
  { id: 'p1x8', name: '1×8 긴납작', width: 1, depth: 8, heightUnits: 1, category: 'plate', shape: 'box' },
  { id: 'p1x10', name: '1×10 쭉납작', width: 1, depth: 10, heightUnits: 1, category: 'plate', shape: 'box' },
  { id: 'p1x12', name: '1×12 왕긴납작', width: 1, depth: 12, heightUnits: 1, category: 'plate', shape: 'box' },
  { id: 'p2x8', name: '2×8 긴판', width: 2, depth: 8, heightUnits: 1, category: 'plate', shape: 'box' },
  { id: 'p2x10', name: '2×10 왕긴판', width: 2, depth: 10, heightUnits: 1, category: 'plate', shape: 'box' },
  { id: 'p2x12', name: '2×12 대왕긴판', width: 2, depth: 12, heightUnits: 1, category: 'plate', shape: 'box' },
  { id: 'p4x8', name: '4×8 넓은판', width: 4, depth: 8, heightUnits: 1, category: 'plate', shape: 'box' },
  { id: 'p4x10', name: '4×10 큰판', width: 4, depth: 10, heightUnits: 1, category: 'plate', shape: 'box' },
  { id: 'p4x12', name: '4×12 왕판', width: 4, depth: 12, heightUnits: 1, category: 'plate', shape: 'box' },
  { id: 'p6x6', name: '6×6 네모판', width: 6, depth: 6, heightUnits: 1, category: 'plate', shape: 'box' },
  { id: 'p6x8', name: '6×8 마당판', width: 6, depth: 8, heightUnits: 1, category: 'plate', shape: 'box' },
  { id: 'p8x8', name: '8×8 큰마당판', width: 8, depth: 8, heightUnits: 1, category: 'plate', shape: 'box' },
  { id: 'p8x16', name: '8×16 왕마당판', width: 8, depth: 16, heightUnits: 1, category: 'plate', shape: 'box' },
  { id: 'tile1x1', name: '1×1 매끈타일', width: 1, depth: 1, heightUnits: 1, category: 'plate', shape: 'tile', icon: '▫️' },
  { id: 'tile1x3', name: '1×3 매끈타일', width: 1, depth: 3, heightUnits: 1, category: 'plate', shape: 'tile', icon: '➰' },
  { id: 'tile1x6', name: '1×6 긴타일', width: 1, depth: 6, heightUnits: 1, category: 'plate', shape: 'tile', icon: '〰️' },
  { id: 'tile1x8', name: '1×8 왕긴타일', width: 1, depth: 8, heightUnits: 1, category: 'plate', shape: 'tile', icon: '🛤️' },
  { id: 'tile2x4', name: '2×4 매끈타일', width: 2, depth: 4, heightUnits: 1, category: 'plate', shape: 'tile', icon: '🔲' },
  { id: 'tile2x6', name: '2×6 매끈판', width: 2, depth: 6, heightUnits: 1, category: 'plate', shape: 'tile', icon: '🟫' },
  { id: 'tile4x4', name: '4×4 매끈바닥', width: 4, depth: 4, heightUnits: 1, category: 'plate', shape: 'tile', icon: '⏹️' },

  // 3. 경사 & 둥근 브릭 (14종)
  { id: 'slope1x1', name: '1×1 치즈경사', width: 1, depth: 1, heightUnits: 2, category: 'slope', shape: 'slope', icon: '🧀' },
  { id: 'slope1x2', name: '1×2 경사', width: 1, depth: 2, heightUnits: 3, category: 'slope', shape: 'slope', icon: '📐' },
  { id: 'slope1x3', name: '1×3 완만경사', width: 1, depth: 3, heightUnits: 3, category: 'slope', shape: 'slope', icon: '🛷' },
  { id: 'slope2x2', name: '2×2 지붕', width: 2, depth: 2, heightUnits: 3, category: 'slope', shape: 'slope', icon: '🏠' },
  { id: 'slope2x3', name: '2×3 긴경사', width: 2, depth: 3, heightUnits: 3, category: 'slope', shape: 'slope', icon: '🏎️' },
  { id: 'slope2x4', name: '2×4 큰지붕', width: 2, depth: 4, heightUnits: 3, category: 'slope', shape: 'slope', icon: '🏡' },
  { id: 'cone1x1', name: '꼬깔 콘', width: 1, depth: 1, heightUnits: 3, category: 'slope', shape: 'cone', icon: '🔺' },
  { id: 'cone2x2', name: '2×2 큰꼬깔', width: 2, depth: 2, heightUnits: 4, category: 'slope', shape: 'cone', icon: '🚀' },
  { id: 'cyl1x1', name: '원기둥', width: 1, depth: 1, heightUnits: 3, category: 'slope', shape: 'cylinder', icon: '🛢️' },
  { id: 'cyl2x2', name: '2×2 큰기둥', width: 2, depth: 2, heightUnits: 3, category: 'slope', shape: 'cylinder', icon: '🏰' },
  { id: 'dome1x1', name: '1×1 둥근캡', width: 1, depth: 1, heightUnits: 2, category: 'slope', shape: 'dome', icon: '🔘' },
  { id: 'dome2x2', name: '2×2 둥근돔', width: 2, depth: 2, heightUnits: 3, category: 'slope', shape: 'dome', icon: '🛸' },
  { id: 'arch1x3', name: '1×3 아치문', width: 1, depth: 3, heightUnits: 4, category: 'slope', shape: 'extra_part', icon: '⛩️' },
  { id: 'arch1x4', name: '1×4 큰아치', width: 1, depth: 4, heightUnits: 4, category: 'slope', shape: 'extra_part', icon: '🌉' },
  // 경사·둥근 추가
  { id: 'slope1x2low', name: '1×2 낮은경사', width: 1, depth: 2, heightUnits: 2, category: 'slope', shape: 'slope', icon: '📏' },
  { id: 'slope2x1', name: '2×1 납작치즈', width: 2, depth: 1, heightUnits: 2, category: 'slope', shape: 'slope', icon: '🍰' },
  { id: 'slope1x4', name: '1×4 긴경사', width: 1, depth: 4, heightUnits: 3, category: 'slope', shape: 'slope', icon: '🛝' },
  { id: 'slope4x2', name: '4×2 넓은지붕', width: 4, depth: 2, heightUnits: 3, category: 'slope', shape: 'slope', icon: '⛺' },
  { id: 'slope4x3', name: '4×3 큰경사', width: 4, depth: 3, heightUnits: 3, category: 'slope', shape: 'slope', icon: '🏔️' },
  { id: 'slope4x4', name: '4×4 뾰족지붕', width: 4, depth: 4, heightUnits: 6, category: 'slope', shape: 'slope', icon: '🏯' },
  { id: 'slope2x2tall', name: '2×2 가파른경사', width: 2, depth: 2, heightUnits: 6, category: 'slope', shape: 'slope', icon: '⛰️' },
  { id: 'cyl1x1tall', name: '높은 원기둥', width: 1, depth: 1, heightUnits: 6, category: 'slope', shape: 'cylinder', icon: '🕯️' },
  { id: 'cyl1x1low', name: '납작 동그라미', width: 1, depth: 1, heightUnits: 1, category: 'slope', shape: 'cylinder', icon: '🪙' },
  { id: 'cone1x1tall', name: '뾰족탑 꼬깔', width: 1, depth: 1, heightUnits: 6, category: 'slope', shape: 'cone', icon: '🗼' },

  // 4. 탈것 & 캐릭터 특수 브릭 (14종)
  { id: 'wheel1x2', name: '자동차 바퀴', width: 1, depth: 2, heightUnits: 3, category: 'special', shape: 'wheel', icon: '⭕' },
  { id: 'wheel2x2', name: '오프로드 바퀴', width: 2, depth: 2, heightUnits: 4, category: 'special', shape: 'wheel', icon: '🚜' },
  { id: 'windshield2x2', name: '자동차 앞유리', width: 2, depth: 2, heightUnits: 3, category: 'special', shape: 'extra_part', icon: '🚘' },
  { id: 'steering2x2', name: '레이싱 핸들', width: 2, depth: 2, heightUnits: 3, category: 'special', shape: 'extra_part', icon: '🎮' },
  { id: 'headlight1x2', name: '헤드라이트', width: 1, depth: 2, heightUnits: 2, category: 'special', shape: 'extra_part', icon: '💡' },
  { id: 'wing2x3', name: '비행기 날개', width: 2, depth: 3, heightUnits: 1, category: 'special', shape: 'extra_part', icon: '✈️' },
  { id: 'propeller3x3', name: '헬기 프로펠러', width: 3, depth: 3, heightUnits: 2, category: 'special', shape: 'extra_part', icon: '🚁' },
  { id: 'eye1x1', name: '귀여운 눈알', width: 1, depth: 1, heightUnits: 3, category: 'special', shape: 'eye', icon: '👀' },
  { id: 'window1x2', name: '유리 창문', width: 1, depth: 2, heightUnits: 3, category: 'special', shape: 'window', icon: '🟦' },
  { id: 'window1x4', name: '큰 유리창', width: 1, depth: 4, heightUnits: 3, category: 'special', shape: 'window', icon: '🪟' },
  { id: 'door1x2', name: '출입문', width: 1, depth: 2, heightUnits: 6, category: 'special', shape: 'door', icon: '🚪' },
  { id: 'lamp1x1', name: '경광등·램프', width: 1, depth: 1, heightUnits: 2, category: 'special', shape: 'lamp', icon: '🚨' },
  { id: 'ladder1x2', name: '사다리', width: 1, depth: 2, heightUnits: 6, category: 'special', shape: 'extra_part', icon: '🪜' },
  { id: 'stairs2x3', name: '계단 블록', width: 2, depth: 3, heightUnits: 4, category: 'special', shape: 'extra_part', icon: '📶' },
  // 탈것·눈알 추가
  { id: 'seat2x2', name: '운전석 의자', width: 2, depth: 2, heightUnits: 3, category: 'special', shape: 'extra_part', icon: '💺' },
  { id: 'exhaust1x1', name: '배기구', width: 1, depth: 1, heightUnits: 3, category: 'special', shape: 'extra_part', icon: '💨' },
  { id: 'spoiler1x4', name: '레이싱 스포일러', width: 1, depth: 4, heightUnits: 3, category: 'special', shape: 'extra_part', icon: '🏁' },
  { id: 'engine2x2', name: '로켓 엔진', width: 2, depth: 2, heightUnits: 3, category: 'special', shape: 'extra_part', icon: '🔥' },
  { id: 'jet1x2', name: '제트 분사기', width: 1, depth: 2, heightUnits: 2, category: 'special', shape: 'extra_part', icon: '🛩️' },
  { id: 'window1x3', name: '작은 창문', width: 1, depth: 3, heightUnits: 3, category: 'special', shape: 'window', icon: '🔷' },
  { id: 'window1x6tall', name: '통유리 벽', width: 1, depth: 6, heightUnits: 6, category: 'special', shape: 'window', icon: '🏢' },
  { id: 'door1x4', name: '양문 출입문', width: 1, depth: 4, heightUnits: 6, category: 'special', shape: 'door', icon: '🏬' },
  { id: 'lamp1x1tall', name: '큰 경광등', width: 1, depth: 1, heightUnits: 3, category: 'special', shape: 'lamp', icon: '🚥' },

  // 5. 꾸미기 & 레트로 브릭 (14종)
  { id: 'tree1x1', name: '미니 나무', width: 1, depth: 1, heightUnits: 5, category: 'deco', shape: 'tree', icon: '🌲' },
  { id: 'palm1x1', name: '야자수 나무', width: 1, depth: 1, heightUnits: 6, category: 'deco', shape: 'extra_part', icon: '🌴' },
  { id: 'flower1x1', name: '꽃 장식', width: 1, depth: 1, heightUnits: 2, category: 'deco', shape: 'flower', icon: '🌸' },
  { id: 'fence1x3', name: '울타리', width: 1, depth: 3, heightUnits: 3, category: 'deco', shape: 'extra_part', icon: '🚧' },
  { id: 'streetlight1x1', name: '가로등', width: 1, depth: 1, heightUnits: 6, category: 'deco', shape: 'extra_part', icon: '🏮' },
  { id: 'trafficlight1x1', name: '신호등', width: 1, depth: 1, heightUnits: 6, category: 'deco', shape: 'extra_part', icon: '🚦' },
  { id: 'flag1x1', name: '깃발', width: 1, depth: 1, heightUnits: 5, category: 'deco', shape: 'extra_part', icon: '🚩' },
  { id: 'bench1x3', name: '공원 벤치', width: 1, depth: 3, heightUnits: 3, category: 'deco', shape: 'extra_part', icon: '🪑' },
  { id: 'chest1x2', name: '보물상자', width: 1, depth: 2, heightUnits: 3, category: 'deco', shape: 'extra_part', icon: '🧰' },
  { id: 'crystal1x1', name: '빛나는 보석', width: 1, depth: 1, heightUnits: 3, category: 'deco', shape: 'extra_part', icon: '💎' },
  { id: 'torch1x1', name: '횃불', width: 1, depth: 1, heightUnits: 4, category: 'deco', shape: 'extra_part', icon: '🔥' },
  { id: 'antenna1x1', name: '레이더 안테나', width: 1, depth: 1, heightUnits: 5, category: 'deco', shape: 'antenna', icon: '📡' },
  { id: 'console1x2', name: '레트로 계기판', width: 1, depth: 2, heightUnits: 3, category: 'deco', shape: 'console', icon: '🎛️' },
  { id: 'sign1x2', name: '가게 간판', width: 1, depth: 2, heightUnits: 3, category: 'deco', shape: 'sign', icon: '🏷️' },
  // 꾸미기 추가
  { id: 'bush1x2', name: '동글 덤불', width: 1, depth: 2, heightUnits: 3, category: 'deco', shape: 'extra_part', icon: '🌳' },
  { id: 'rock2x2', name: '울퉁불퉁 바위', width: 2, depth: 2, heightUnits: 3, category: 'deco', shape: 'extra_part', icon: '🪨' },
  { id: 'mushroom1x1', name: '빨간 버섯', width: 1, depth: 1, heightUnits: 3, category: 'deco', shape: 'extra_part', icon: '🍄' },
  { id: 'mailbox1x1', name: '우체통', width: 1, depth: 1, heightUnits: 4, category: 'deco', shape: 'extra_part', icon: '📮' },
  { id: 'hydrant1x1', name: '소화전', width: 1, depth: 1, heightUnits: 3, category: 'deco', shape: 'extra_part', icon: '🧯' },
  { id: 'umbrella1x1', name: '파라솔', width: 1, depth: 1, heightUnits: 6, category: 'deco', shape: 'extra_part', icon: '⛱️' },
  { id: 'snowman1x1', name: '눈사람', width: 1, depth: 1, heightUnits: 5, category: 'deco', shape: 'extra_part', icon: '⛄' },
  { id: 'trashcan1x1', name: '쓰레기통', width: 1, depth: 1, heightUnits: 3, category: 'deco', shape: 'extra_part', icon: '🗑️' },

  // 6. 상황별 3D 레고 미니피규어 (10종)
  { id: 'fig_police', name: '경찰관', width: 1, depth: 1, heightUnits: 6, category: 'figure', shape: 'figure', icon: '👮' },
  { id: 'fig_fire', name: '소방관', width: 1, depth: 1, heightUnits: 6, category: 'figure', shape: 'figure', icon: '👩‍🚒' },
  { id: 'fig_doctor', name: '의사 선생님', width: 1, depth: 1, heightUnits: 6, category: 'figure', shape: 'figure', icon: '👨‍⚕️' },
  { id: 'fig_chef', name: '피자 요리사', width: 1, depth: 1, heightUnits: 6, category: 'figure', shape: 'figure', icon: '👨‍🍳' },
  { id: 'fig_mart', name: '마트 점원', width: 1, depth: 1, heightUnits: 6, category: 'figure', shape: 'figure', icon: '🏪' },
  { id: 'fig_astro', name: '우주비행사', width: 1, depth: 1, heightUnits: 6, category: 'figure', shape: 'figure', icon: '🧑‍🚀' },
  { id: 'fig_explorer', name: '공룡 탐험가', width: 1, depth: 1, heightUnits: 6, category: 'figure', shape: 'figure', icon: '🤠' },
  { id: 'fig_pixel', name: '픽셀 용사', width: 1, depth: 1, heightUnits: 6, category: 'figure', shape: 'figure', icon: '🗡️' },
  { id: 'fig_robot', name: '미니 로봇', width: 1, depth: 1, heightUnits: 6, category: 'figure', shape: 'figure', icon: '🤖' },
  { id: 'fig_kid', name: '꼬마 손님', width: 1, depth: 1, heightUnits: 6, category: 'figure', shape: 'figure', icon: '👦' },
  // 피규어 추가
  { id: 'fig_builder', name: '건설 기사', width: 1, depth: 1, heightUnits: 6, category: 'figure', shape: 'figure', icon: '👷' },
  { id: 'fig_farmer', name: '농부 아저씨', width: 1, depth: 1, heightUnits: 6, category: 'figure', shape: 'figure', icon: '🧑‍🌾' },
  { id: 'fig_pilot', name: '비행기 조종사', width: 1, depth: 1, heightUnits: 6, category: 'figure', shape: 'figure', icon: '🧑‍✈️' },
  { id: 'fig_teacher', name: '선생님', width: 1, depth: 1, heightUnits: 6, category: 'figure', shape: 'figure', icon: '🧑‍🏫' },
  { id: 'fig_soccer', name: '축구 선수', width: 1, depth: 1, heightUnits: 6, category: 'figure', shape: 'figure', icon: '⚽' },
  { id: 'fig_pirate', name: '해적 선장', width: 1, depth: 1, heightUnits: 6, category: 'figure', shape: 'figure', icon: '🏴‍☠️' },
  { id: 'fig_knight', name: '성 기사', width: 1, depth: 1, heightUnits: 6, category: 'figure', shape: 'figure', icon: '🛡️' },
  { id: 'fig_scientist', name: '과학자', width: 1, depth: 1, heightUnits: 6, category: 'figure', shape: 'figure', icon: '🧑‍🔬' },
  { id: 'fig_mail', name: '집배원', width: 1, depth: 1, heightUnits: 6, category: 'figure', shape: 'figure', icon: '📬' },
  { id: 'fig_diver', name: '잠수부', width: 1, depth: 1, heightUnits: 6, category: 'figure', shape: 'figure', icon: '🤿' },

  // 7. 마인크래프트 레고 피규어 · 몹 · 동물 · TNT 올스타 (20종!)
  { id: 'mc_diamond_steve', name: '다이아 스티브', width: 1, depth: 1, heightUnits: 6, category: 'minecraft', shape: 'mc_fig', icon: '💎' },
  { id: 'mc_gold_steve', name: '황금 스티브', width: 1, depth: 1, heightUnits: 6, category: 'minecraft', shape: 'mc_fig', icon: '⚔️' },
  { id: 'mc_alex', name: '알렉스(활)', width: 1, depth: 1, heightUnits: 6, category: 'minecraft', shape: 'mc_fig', icon: '🏹' },
  { id: 'mc_herobrine', name: '히로빈', width: 1, depth: 1, heightUnits: 6, category: 'minecraft', shape: 'mc_fig', icon: '👻' },
  { id: 'mc_creeper', name: '크리퍼', width: 1, depth: 1, heightUnits: 6, category: 'minecraft', shape: 'mc_fig', icon: '🟩' },
  { id: 'mc_zombie', name: '좀비', width: 1, depth: 1, heightUnits: 6, category: 'minecraft', shape: 'mc_fig', icon: '🧟' },
  { id: 'mc_skeleton', name: '스켈레톤', width: 1, depth: 1, heightUnits: 6, category: 'minecraft', shape: 'mc_fig', icon: '💀' },
  { id: 'mc_enderman', name: '엔더맨', width: 1, depth: 1, heightUnits: 8, category: 'minecraft', shape: 'mc_fig', icon: '🖤' },
  { id: 'mc_wither', name: '위더 보스', width: 2, depth: 1, heightUnits: 7, category: 'minecraft', shape: 'mc_fig', icon: '☠️' },
  { id: 'mc_iron_golem', name: '철 골렘', width: 2, depth: 1, heightUnits: 7, category: 'minecraft', shape: 'mc_fig', icon: '🦾' },
  { id: 'mc_snow_golem', name: '눈 골렘', width: 1, depth: 1, heightUnits: 6, category: 'minecraft', shape: 'mc_fig', icon: '⛄' },
  { id: 'mc_witch', name: '마녀', width: 1, depth: 1, heightUnits: 6, category: 'minecraft', shape: 'mc_fig', icon: '🧙' },
  { id: 'mc_villager', name: '주민', width: 1, depth: 1, heightUnits: 6, category: 'minecraft', shape: 'mc_fig', icon: '🧑‍🌾' },
  { id: 'mc_blaze', name: '블레이즈', width: 1, depth: 1, heightUnits: 6, category: 'minecraft', shape: 'mc_fig', icon: '🔥' },
  { id: 'mc_pig', name: '돼지', width: 1, depth: 2, heightUnits: 3, category: 'minecraft', shape: 'mc_fig', icon: '🐷' },
  { id: 'mc_chicken', name: '닭', width: 1, depth: 1, heightUnits: 3, category: 'minecraft', shape: 'mc_fig', icon: '🐔' },
  { id: 'mc_wolf', name: '늑대', width: 1, depth: 2, heightUnits: 3, category: 'minecraft', shape: 'mc_fig', icon: '🐺' },
  { id: 'mc_cow', name: '소', width: 1, depth: 2, heightUnits: 4, category: 'minecraft', shape: 'mc_fig', icon: '🐄' },
  { id: 'mc_spider', name: '거미', width: 2, depth: 2, heightUnits: 2, category: 'minecraft', shape: 'mc_fig', icon: '🕷️' },
  { id: 'mc_horse', name: '말', width: 1, depth: 2, heightUnits: 5, category: 'minecraft', shape: 'mc_fig', icon: '🐴' },
  { id: 'mc_pigman', name: '좀비 피그맨', width: 1, depth: 1, heightUnits: 6, category: 'minecraft', shape: 'mc_fig', icon: '🪓' },
  { id: 'mc_wither_skeleton', name: '위더 스켈레톤', width: 1, depth: 1, heightUnits: 6, category: 'minecraft', shape: 'mc_fig', icon: '🦴' },
  { id: 'mc_iron_archer', name: '철갑옷 궁수', width: 1, depth: 1, heightUnits: 6, category: 'minecraft', shape: 'mc_fig', icon: '🛡️' },
  { id: 'mc_tnt', name: 'TNT 폭탄', width: 2, depth: 2, heightUnits: 3, category: 'minecraft', shape: 'mc_fig', icon: '🧨' },
  // 26.4 겨울 업데이트(Deep Freeze) & 엔더드래곤 신규 7종!
  { id: 'mc_ender_dragon', name: '엔더드래곤', width: 4, depth: 5, heightUnits: 6, category: 'minecraft', shape: 'mc_fig', icon: '🐉' },
  { id: 'mc_end_crystal', name: '엔드 수정', width: 1, depth: 1, heightUnits: 4, category: 'minecraft', shape: 'mc_fig', icon: '💎' },
  { id: 'mc_frostbite', name: '프로스트바이트', width: 1, depth: 1, heightUnits: 6, category: 'minecraft', shape: 'mc_fig', icon: '🧊' },
  { id: 'mc_stray', name: '스트레이', width: 1, depth: 1, heightUnits: 6, category: 'minecraft', shape: 'mc_fig', icon: '🏹' },
  { id: 'mc_sulfur_cube', name: '유황 큐브', width: 1, depth: 1, heightUnits: 3, category: 'minecraft', shape: 'mc_fig', icon: '🟦' },
  { id: 'mc_icicle', name: '고드름·얼음수정', width: 1, depth: 1, heightUnits: 4, category: 'minecraft', shape: 'mc_fig', icon: '❄️' },
  { id: 'mc_soul_shale', name: '영혼 셰일', width: 1, depth: 1, heightUnits: 3, category: 'minecraft', shape: 'mc_fig', icon: '🗿' },

  // 8. 슈퍼히어로 레고 미니피규어 10종!
  { id: 'hero_falcon_cap', name: '팔콘 캡틴', width: 1, depth: 1, heightUnits: 6, category: 'hero', shape: 'hero_fig', icon: '🦅' },
  { id: 'hero_thor_storm', name: '번개 토르', width: 1, depth: 1, heightUnits: 6, category: 'hero', shape: 'hero_fig', icon: '⚡' },
  { id: 'hero_panther', name: '블랙 팬서', width: 1, depth: 1, heightUnits: 6, category: 'hero', shape: 'hero_fig', icon: '🐾' },
  { id: 'hero_doom', name: '닥터 둠', width: 1, depth: 1, heightUnits: 6, category: 'hero', shape: 'hero_fig', icon: '🟢' },
  { id: 'hero_magic_doom', name: '그린 매직', width: 1, depth: 1, heightUnits: 6, category: 'hero', shape: 'hero_fig', icon: '💚' },
  { id: 'hero_dark_axe', name: '다크 워리어', width: 1, depth: 1, heightUnits: 6, category: 'hero', shape: 'hero_fig', icon: '🪓' },
  { id: 'hero_dual_thor', name: '쌍무기 토르', width: 1, depth: 1, heightUnits: 6, category: 'hero', shape: 'hero_fig', icon: '🔨' },
  { id: 'hero_loki', name: '뿔투구 로키', width: 1, depth: 1, heightUnits: 6, category: 'hero', shape: 'hero_fig', icon: '👑' },
  { id: 'hero_ironman', name: '아이언맨', width: 1, depth: 1, heightUnits: 6, category: 'hero', shape: 'hero_fig', icon: '🔴' },
  { id: 'hero_spiderman', name: '스파이더맨', width: 1, depth: 1, heightUnits: 6, category: 'hero', shape: 'hero_fig', icon: '🕷️' },

  // 9. 동물 코스튬 레고 미니피규어 12종!
  { id: 'ani_parrot', name: '앵무새', width: 1, depth: 1, heightUnits: 6, category: 'animal', shape: 'animal_fig', icon: '🦜' },
  { id: 'ani_lion', name: '사자', width: 1, depth: 1, heightUnits: 6, category: 'animal', shape: 'animal_fig', icon: '🦁' },
  { id: 'ani_frog', name: '개구리', width: 1, depth: 1, heightUnits: 6, category: 'animal', shape: 'animal_fig', icon: '🐸' },
  { id: 'ani_croc', name: '악어', width: 1, depth: 1, heightUnits: 6, category: 'animal', shape: 'animal_fig', icon: '🐊' },
  { id: 'ani_dalmatian', name: '달마시안', width: 1, depth: 1, heightUnits: 6, category: 'animal', shape: 'animal_fig', icon: '🐶' },
  { id: 'ani_goldfish', name: '금붕어', width: 1, depth: 1, heightUnits: 6, category: 'animal', shape: 'animal_fig', icon: '🐠' },
  { id: 'ani_bunny', name: '토끼', width: 1, depth: 1, heightUnits: 6, category: 'animal', shape: 'animal_fig', icon: '🐰' },
  { id: 'ani_peacock', name: '공작새', width: 1, depth: 1, heightUnits: 6, category: 'animal', shape: 'animal_fig', icon: '🦚' },
  { id: 'ani_cat', name: '하얀 고양이', width: 1, depth: 1, heightUnits: 6, category: 'animal', shape: 'animal_fig', icon: '🐱' },
  { id: 'ani_koala', name: '코알라', width: 1, depth: 1, heightUnits: 6, category: 'animal', shape: 'animal_fig', icon: '🐨' },
  { id: 'ani_dolphin', name: '돌고래', width: 1, depth: 1, heightUnits: 6, category: 'animal', shape: 'animal_fig', icon: '🐬' },
  { id: 'ani_monkey', name: '원숭이', width: 1, depth: 1, heightUnits: 6, category: 'animal', shape: 'animal_fig', icon: '🐵' },

  // 10. 레고 미니피겨 시리즈(CMF) 레전드 16종 (레슬링 챔피언 포함!)
  { id: 'cmf_wrestler', name: '레슬링 챔피언', width: 1, depth: 1, heightUnits: 6, category: 'cmf', shape: 'cmf_fig', icon: '🏆' },
  { id: 'cmf_hotdog', name: '핫도그 맨', width: 1, depth: 1, heightUnits: 6, category: 'cmf', shape: 'cmf_fig', icon: '🌭' },
  { id: 'cmf_banana', name: '바나나 맨', width: 1, depth: 1, heightUnits: 6, category: 'cmf', shape: 'cmf_fig', icon: '🍌' },
  { id: 'cmf_shark', name: '상어 수트', width: 1, depth: 1, heightUnits: 6, category: 'cmf', shape: 'cmf_fig', icon: '🦈' },
  { id: 'cmf_ninja', name: '블랙 닌자', width: 1, depth: 1, heightUnits: 6, category: 'cmf', shape: 'cmf_fig', icon: '🥷' },
  { id: 'cmf_pirate', name: '해적 선장', width: 1, depth: 1, heightUnits: 6, category: 'cmf', shape: 'cmf_fig', icon: '🏴‍☠️' },
  { id: 'cmf_knight', name: '중세 기사', width: 1, depth: 1, heightUnits: 6, category: 'cmf', shape: 'cmf_fig', icon: '⚔️' },
  { id: 'cmf_wizard', name: '마법사', width: 1, depth: 1, heightUnits: 6, category: 'cmf', shape: 'cmf_fig', icon: '🧙‍♂️' },
  { id: 'cmf_cowboy', name: '카우보이', width: 1, depth: 1, heightUnits: 6, category: 'cmf', shape: 'cmf_fig', icon: '🤠' },
  { id: 'cmf_alien', name: '외계인', width: 1, depth: 1, heightUnits: 6, category: 'cmf', shape: 'cmf_fig', icon: '👽' },
  { id: 'cmf_vampire', name: '드라큘라', width: 1, depth: 1, heightUnits: 6, category: 'cmf', shape: 'cmf_fig', icon: '🧛' },
  { id: 'cmf_king', name: '황금 왕', width: 1, depth: 1, heightUnits: 6, category: 'cmf', shape: 'cmf_fig', icon: '🤴' },
  { id: 'cmf_princess', name: '공주님', width: 1, depth: 1, heightUnits: 6, category: 'cmf', shape: 'cmf_fig', icon: '👸' },
  { id: 'cmf_clown', name: '서커스 광대', width: 1, depth: 1, heightUnits: 6, category: 'cmf', shape: 'cmf_fig', icon: '🤡' },
  { id: 'cmf_skater', name: '스케이터', width: 1, depth: 1, heightUnits: 6, category: 'cmf', shape: 'cmf_fig', icon: '🛹' },
  { id: 'cmf_ghost', name: '야광 유령', width: 1, depth: 1, heightUnits: 6, category: 'cmf', shape: 'cmf_fig', icon: '👻' },

  // 11. 레고 레이서 (LEGO Racers) 10종 (F1·슈퍼카·몬스터트럭·바이크·드라이버·서킷!)
  { id: 'racer_f1_red', name: '레드 F1 머신', width: 2, depth: 4, heightUnits: 3, category: 'racers', shape: 'racer_item', icon: '🏎️' },
  { id: 'racer_super_blue', name: '블루 터보카', width: 2, depth: 4, heightUnits: 3, category: 'racers', shape: 'racer_item', icon: '🚙' },
  { id: 'racer_rally_yellow', name: '옐로우 랠리카', width: 2, depth: 4, heightUnits: 3, category: 'racers', shape: 'racer_item', icon: '🚕' },
  { id: 'racer_monster', name: '몬스터 트럭', width: 3, depth: 4, heightUnits: 5, category: 'racers', shape: 'racer_item', icon: '🚚' },
  { id: 'racer_bike', name: '레이싱 바이크', width: 1, depth: 3, heightUnits: 3, category: 'racers', shape: 'racer_item', icon: '🏍️' },
  { id: 'racer_police', name: '경찰 인터셉터', width: 2, depth: 4, heightUnits: 3, category: 'racers', shape: 'racer_item', icon: '🚓' },
  { id: 'racer_driver_red', name: '레드 드라이버', width: 1, depth: 1, heightUnits: 6, category: 'racers', shape: 'racer_item', icon: '🏆' },
  { id: 'racer_driver_blue', name: '블루 드라이버', width: 1, depth: 1, heightUnits: 6, category: 'racers', shape: 'racer_item', icon: '🏁' },
  { id: 'racer_arch', name: '결승선 아치', width: 4, depth: 1, heightUnits: 6, category: 'racers', shape: 'racer_item', icon: '🚦' },
  { id: 'racer_barrier', name: '서킷 배리어', width: 2, depth: 1, heightUnits: 2, category: 'racers', shape: 'racer_item', icon: '🚧' },

  // 12. 레고 시티 (LEGO City) 12종 (소방차·구급차·버스·헬기·포크레인·고속열차·도로판·거리소품!)
  { id: 'city_firetruck', name: '소방 사다리차', width: 2, depth: 4, heightUnits: 4, category: 'city', shape: 'city_item', icon: '🚒' },
  { id: 'city_ambulance', name: '119 구급차', width: 2, depth: 4, heightUnits: 4, category: 'city', shape: 'city_item', icon: '🚑' },
  { id: 'city_bus', name: '시티 버스', width: 2, depth: 5, heightUnits: 4, category: 'city', shape: 'city_item', icon: '🚌' },
  { id: 'city_heli', name: '경찰 헬리콥터', width: 3, depth: 5, heightUnits: 5, category: 'city', shape: 'city_item', icon: '🚁' },
  { id: 'city_excavator', name: '공사 포크레인', width: 2, depth: 4, heightUnits: 4, category: 'city', shape: 'city_item', icon: '🚜' },
  { id: 'city_train', name: '시티 고속열차', width: 2, depth: 5, heightUnits: 4, category: 'city', shape: 'city_item', icon: '🚆' },
  { id: 'city_road_straight', name: '직선 도로(4×4)', width: 4, depth: 4, heightUnits: 1, category: 'city', shape: 'city_item', icon: '🛣️' },
  { id: 'city_road_cross', name: '사거리 도로(4×4)', width: 4, depth: 4, heightUnits: 1, category: 'city', shape: 'city_item', icon: '➕' },
  { id: 'city_traffic_light', name: '신호등', width: 1, depth: 1, heightUnits: 6, category: 'city', shape: 'city_item', icon: '🚦' },
  { id: 'city_streetlight', name: '시티 가로등', width: 1, depth: 1, heightUnits: 6, category: 'city', shape: 'city_item', icon: '💡' },
  { id: 'city_hydrant', name: '빨간 소화전', width: 1, depth: 1, heightUnits: 3, category: 'city', shape: 'city_item', icon: '🧯' },
  { id: 'city_bench', name: '공원 벤치', width: 2, depth: 1, heightUnits: 2, category: 'city', shape: 'city_item', icon: '🪑' },

  // 13. 레고 닌자고 (LEGO Ninjago) 12종 (6대 닌자 + 마스터 우 + 가마돈 + 황금 드래곤 + 파이어 메카!)
  { id: 'nin_lloyd', name: '로이드(그린)', width: 1, depth: 1, heightUnits: 6, category: 'ninjago', shape: 'ninjago_item', icon: '🟢' },
  { id: 'nin_kai', name: '카이(불)', width: 1, depth: 1, heightUnits: 6, category: 'ninjago', shape: 'ninjago_item', icon: '🔥' },
  { id: 'nin_jay', name: '제이(번개)', width: 1, depth: 1, heightUnits: 6, category: 'ninjago', shape: 'ninjago_item', icon: '⚡' },
  { id: 'nin_zane', name: '쟌(얼음)', width: 1, depth: 1, heightUnits: 6, category: 'ninjago', shape: 'ninjago_item', icon: '❄️' },
  { id: 'nin_cole', name: '콜(흙)', width: 1, depth: 1, heightUnits: 6, category: 'ninjago', shape: 'ninjago_item', icon: '🪨' },
  { id: 'nin_nya', name: '니야(물)', width: 1, depth: 1, heightUnits: 6, category: 'ninjago', shape: 'ninjago_item', icon: '💧' },
  { id: 'nin_wu', name: '마스터 우', width: 1, depth: 1, heightUnits: 6, category: 'ninjago', shape: 'ninjago_item', icon: '👒' },
  { id: 'nin_garmadon', name: '가마돈(4팔)', width: 1, depth: 1, heightUnits: 6, category: 'ninjago', shape: 'ninjago_item', icon: '😈' },
  { id: 'nin_dragon', name: '황금 드래곤', width: 3, depth: 5, heightUnits: 5, category: 'ninjago', shape: 'ninjago_item', icon: '🐉' },
  { id: 'nin_mech', name: '파이어 메카', width: 2, depth: 2, heightUnits: 8, category: 'ninjago', shape: 'ninjago_item', icon: '🤖' },
  { id: 'nin_spinner', name: '스핀짓주 팽이', width: 2, depth: 2, heightUnits: 3, category: 'ninjago', shape: 'ninjago_item', icon: '🌀' },
  { id: 'nin_dojo_gate', name: '수도원 대문', width: 4, depth: 1, heightUnits: 6, category: 'ninjago', shape: 'ninjago_item', icon: '⛩️' },
  // 2027 드래곤 퓨리 & 닌자고 레전드(불씨와 재) 신규 10종!
  { id: 'nin_arin', name: '아린(정규)', width: 1, depth: 1, heightUnits: 6, category: 'ninjago', shape: 'ninjago_item', icon: '🦊' },
  { id: 'nin_sora', name: '소라(정규)', width: 1, depth: 1, heightUnits: 6, category: 'ninjago', shape: 'ninjago_item', icon: '🐱' },
  { id: 'nin_ras', name: '라스(최종전)', width: 1, depth: 1, heightUnits: 6, category: 'ninjago', shape: 'ninjago_item', icon: '🐯' },
  { id: 'nin_evil_kai', name: '사악한 카이', width: 1, depth: 1, heightUnits: 6, category: 'ninjago', shape: 'ninjago_item', icon: '👿' },
  { id: 'nin_evil_zane', name: '사악한 쟌', width: 1, depth: 1, heightUnits: 6, category: 'ninjago', shape: 'ninjago_item', icon: '🥶' },
  { id: 'nin_evil_cole', name: '사악한 콜', width: 1, depth: 1, heightUnits: 6, category: 'ninjago', shape: 'ninjago_item', icon: '💀' },
  { id: 'nin_future_zane', name: '미래 마스터 쟌', width: 1, depth: 1, heightUnits: 6, category: 'ninjago', shape: 'ninjago_item', icon: '🤖' },
  { id: 'nin_imperator', name: '도깨비 임페라토르', width: 1, depth: 1, heightUnits: 6, category: 'ninjago', shape: 'ninjago_item', icon: '👹' },
  { id: 'nin_gardoz', name: '변신드래곤 가르도즈', width: 4, depth: 5, heightUnits: 6, category: 'ninjago', shape: 'ninjago_item', icon: '🐉' },
  { id: 'nin_oni_mech', name: '오니 데몬 로봇', width: 2, depth: 2, heightUnits: 8, category: 'ninjago', shape: 'ninjago_item', icon: '😈' },

  // 14. 레고 쥬라기 월드 도미니언 (76949·76956·76950 등 공룡 7종 + 인물 4종 + 차량/부화기 3종!)
  { id: 'jw_giganotosaurus', name: '기가노토사우루스', width: 2, depth: 5, heightUnits: 6, category: 'jurassic', shape: 'jurassic_item', icon: '🦖' },
  { id: 'jw_therizinosaurus', name: '테리지노사우루스', width: 2, depth: 4, heightUnits: 6, category: 'jurassic', shape: 'jurassic_item', icon: '🦅' },
  { id: 'jw_trex', name: '티라노사우루스', width: 2, depth: 5, heightUnits: 6, category: 'jurassic', shape: 'jurassic_item', icon: '🦖' },
  { id: 'jw_triceratops', name: '트리케라톱스', width: 2, depth: 4, heightUnits: 4, category: 'jurassic', shape: 'jurassic_item', icon: '🦕' },
  { id: 'jw_raptor_blue', name: '벨로시랩터 블루', width: 1, depth: 3, heightUnits: 4, category: 'jurassic', shape: 'jurassic_item', icon: '🦎' },
  { id: 'jw_dilophosaurus', name: '딜로포사우루스', width: 1, depth: 3, heightUnits: 4, category: 'jurassic', shape: 'jurassic_item', icon: '🐉' },
  { id: 'jw_brachiosaurus', name: '브라키오사우루스', width: 2, depth: 4, heightUnits: 9, category: 'jurassic', shape: 'jurassic_item', icon: '🦕' },
  { id: 'jw_owen', name: '오웬 그레디', width: 1, depth: 1, heightUnits: 6, category: 'jurassic', shape: 'jurassic_item', icon: '🤠' },
  { id: 'jw_claire', name: '클레어 디어링', width: 1, depth: 1, heightUnits: 6, category: 'jurassic', shape: 'jurassic_item', icon: '👩' },
  { id: 'jw_grant', name: '그랜트 박사', width: 1, depth: 1, heightUnits: 6, category: 'jurassic', shape: 'jurassic_item', icon: '🎩' },
  { id: 'jw_kayla', name: '카일라 조종사', width: 1, depth: 1, heightUnits: 6, category: 'jurassic', shape: 'jurassic_item', icon: '✈️' },
  { id: 'jw_biosyn_heli', name: '바이오신 헬기', width: 3, depth: 5, heightUnits: 5, category: 'jurassic', shape: 'jurassic_item', icon: '🚁' },
  { id: 'jw_buggy', name: '쥬라기 버기카', width: 2, depth: 3, heightUnits: 3, category: 'jurassic', shape: 'jurassic_item', icon: '🚙' },
  { id: 'jw_incubator', name: '공룡 알 부화기', width: 2, depth: 2, heightUnits: 4, category: 'jurassic', shape: 'jurassic_item', icon: '🥚' },
  // 쥬라기 월드: 새로운 시작 (76976 스피노·케찰코아툴루스 & 77983 모사사우루스) 신규 8종!
  { id: 'jw_spinosaurus', name: '스피노사우루스', width: 2, depth: 5, heightUnits: 7, category: 'jurassic', shape: 'jurassic_item', icon: '🦖' },
  { id: 'jw_quetzalcoatlus', name: '케찰코아툴루스', width: 4, depth: 4, heightUnits: 5, category: 'jurassic', shape: 'jurassic_item', icon: '🦅' },
  { id: 'jw_mosasaurus', name: '모사사우루스', width: 3, depth: 6, heightUnits: 4, category: 'jurassic', shape: 'jurassic_item', icon: '🐋' },
  { id: 'jw_zora', name: '조라 베넷', width: 1, depth: 1, heightUnits: 6, category: 'jurassic', shape: 'jurassic_item', icon: '👱' },
  { id: 'jw_loomis', name: '루미스 박사', width: 1, depth: 1, heightUnits: 6, category: 'jurassic', shape: 'jurassic_item', icon: '👓' },
  { id: 'jw_duncan', name: '덩컨 킨케이드', width: 1, depth: 1, heightUnits: 6, category: 'jurassic', shape: 'jurassic_item', icon: '🧢' },
  { id: 'jw_float_heli', name: '수상 부표 헬기', width: 3, depth: 4, heightUnits: 5, category: 'jurassic', shape: 'jurassic_item', icon: '🚁' },
  { id: 'jw_dino_nest', name: '고대 둥지 & 알', width: 2, depth: 2, heightUnits: 2, category: 'jurassic', shape: 'jurassic_item', icon: '🪺' },

  // 15. 레고 포켓몬 시리즈 (72151 이브이 · 72152 피카츄 & 몬스터볼 · 72153 3대장 · 40892 관동 배지 컬렉션!)
  { id: 'poke_pikachu', name: '피카츄', width: 2, depth: 2, heightUnits: 5, category: 'pokemon', shape: 'pokemon_item', icon: '⚡' },
  { id: 'poke_eevee', name: '이브이', width: 2, depth: 2, heightUnits: 5, category: 'pokemon', shape: 'pokemon_item', icon: '🦊' },
  { id: 'poke_charizard', name: '리자몽', width: 3, depth: 4, heightUnits: 7, category: 'pokemon', shape: 'pokemon_item', icon: '🔥' },
  { id: 'poke_blastoise', name: '거북왕', width: 3, depth: 3, heightUnits: 6, category: 'pokemon', shape: 'pokemon_item', icon: '🐢' },
  { id: 'poke_venusaur', name: '이상해꽃', width: 3, depth: 4, heightUnits: 6, category: 'pokemon', shape: 'pokemon_item', icon: '🌺' },
  { id: 'poke_charmander', name: '파이리', width: 1, depth: 2, heightUnits: 4, category: 'pokemon', shape: 'pokemon_item', icon: '🔥' },
  { id: 'poke_squirtle', name: '꼬부기', width: 1, depth: 2, heightUnits: 4, category: 'pokemon', shape: 'pokemon_item', icon: '💧' },
  { id: 'poke_bulbasaur', name: '이상해씨', width: 2, depth: 2, heightUnits: 3, category: 'pokemon', shape: 'pokemon_item', icon: '🌱' },
  { id: 'poke_mewtwo', name: '전설의 뮤츠', width: 2, depth: 2, heightUnits: 7, category: 'pokemon', shape: 'pokemon_item', icon: '🔮' },
  { id: 'poke_snorlax', name: '잠만보', width: 3, depth: 3, heightUnits: 5, category: 'pokemon', shape: 'pokemon_item', icon: '😴' },
  { id: 'poke_trainer_red', name: '트레이너 레드', width: 1, depth: 1, heightUnits: 6, category: 'pokemon', shape: 'pokemon_item', icon: '🧢' },
  { id: 'poke_trainer_misty', name: '관장 이슬이', width: 1, depth: 1, heightUnits: 6, category: 'pokemon', shape: 'pokemon_item', icon: '💧' },
  { id: 'poke_pokeball_open', name: '열린 몬스터볼', width: 2, depth: 2, heightUnits: 4, category: 'pokemon', shape: 'pokemon_item', icon: '⚡' },
  { id: 'poke_pokeball', name: '몬스터볼', width: 2, depth: 2, heightUnits: 3, category: 'pokemon', shape: 'pokemon_item', icon: '🔴' },
  { id: 'poke_masterball', name: '마스터볼', width: 2, depth: 2, heightUnits: 3, category: 'pokemon', shape: 'pokemon_item', icon: '🟣' },
  { id: 'poke_badge_case', name: '관동 배지케이스', width: 3, depth: 2, heightUnits: 4, category: 'pokemon', shape: 'pokemon_item', icon: '🏅' },
  // 레고 포켓몬 72154 트레이너 저니 & 30729/30730 몬스터볼 컬렉션 추가 7종!
  { id: 'poke_greatball', name: '슈퍼볼', width: 2, depth: 2, heightUnits: 3, category: 'pokemon', shape: 'pokemon_item', icon: '🔵' },
  { id: 'poke_ultraball', name: '하이퍼볼', width: 2, depth: 2, heightUnits: 3, category: 'pokemon', shape: 'pokemon_item', icon: '🟡' },
  { id: 'poke_premierball', name: '프리미어볼', width: 2, depth: 2, heightUnits: 3, category: 'pokemon', shape: 'pokemon_item', icon: '⚪' },
  { id: 'poke_giant_ball', name: '대형 몬스터볼 72154', width: 4, depth: 4, heightUnits: 6, category: 'pokemon', shape: 'pokemon_item', icon: '🔴' },
  { id: 'poke_prof_oak', name: '오박사', width: 1, depth: 1, heightUnits: 6, category: 'pokemon', shape: 'pokemon_item', icon: '🥼' },
  { id: 'poke_picnicker', name: '피크닉걸', width: 1, depth: 1, heightUnits: 6, category: 'pokemon', shape: 'pokemon_item', icon: '👒' },
  { id: 'poke_oak_desk', name: '오박사 3볼 연구대', width: 3, depth: 2, heightUnits: 3, category: 'pokemon', shape: 'pokemon_item', icon: '🔬' },
];

/** 20가지 선명한 레고 색상 팔레트 (투명 5종 포함!) */
export const BRICK_COLORS: BrickColor[] = [
  { id: 'red', name: '레고 빨강', hex: '#E3000B' },
  { id: 'orange', name: '주황', hex: '#FF7A00' },
  { id: 'yellow', name: '레고 노랑', hex: '#FFD502' },
  { id: 'lime', name: '연두', hex: '#7AC70C' },
  { id: 'green', name: '초록', hex: '#1B8A3D' },
  { id: 'sky', name: '하늘', hex: '#29B6F6' },
  { id: 'blue', name: '파랑', hex: '#0055BF' },
  { id: 'purple', name: '보라', hex: '#7B3FE4' },
  { id: 'pink', name: '분홍', hex: '#FF66B2' },
  { id: 'brown', name: '갈색', hex: '#7C4A27' },
  { id: 'tan', name: '베이지', hex: '#E6C280' },
  { id: 'white', name: '하양', hex: '#F7F8FA' },
  { id: 'lightGray', name: '밝은회색', hex: '#B4BCC4' },
  { id: 'darkGray', name: '진한회색', hex: '#545E68' },
  { id: 'black', name: '검정', hex: '#22262B' },
  // 투명 브릭 5종 (유리, 사이렌, 로켓 불꽃, 헤드라이트, UFO 에너지!)
  { id: 'glassBlue', name: '투명 유리', hex: '#7CE8FF', isTransparent: true },
  { id: 'glassRed', name: '투명 빨강', hex: '#FF3B4E', isTransparent: true },
  { id: 'glassOrange', name: '투명 불꽃', hex: '#FF9500', isTransparent: true },
  { id: 'glassYellow', name: '투명 노랑', hex: '#FFE94D', isTransparent: true },
  { id: 'glassGreen', name: '투명 에메랄드', hex: '#39E68B', isTransparent: true },
];

/** 브릭 ID로 카탈로그 정보를 찾는 도우미 함수 */
export function getBrickType(typeId: string): BrickType {
  return (
    BRICK_CATALOG.find((b) => b.id === typeId) ??
    BRICK_CATALOG.find((b) => b.id === '2x4')! // 기본값: 2x4 (목록 순서가 바뀌어도 안전)
  );
}

/** 회전(0, 1, 2, 3)에 따라 실제 X/Z 차지 크기를 반환하는 함수 */
export function getRotatedSize(type: BrickType, rotation: 0 | 1 | 2 | 3) {
  const isOdd = rotation % 2 === 1;
  return {
    w: isOdd ? type.depth : type.width,
    d: isOdd ? type.width : type.depth,
    h: type.heightUnits,
  };
}

/**
 * 격자 좌표(x, y, z)를 Three.js 3D 공간의 중심 좌표로 변환하는 함수
 * 바닥판 크기가 16, 24, 32, 48, 64 중 무엇이든 바닥판 정중앙이 (0, 0, 0)이 되도록 맞춥니다.
 */
export function gridToWorldCenter(
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  d: number,
  boardSize = BOARD_SIZE
) {
  const halfBoard = boardSize / 2;
  return {
    cx: x - halfBoard + w / 2,
    cy: (y + h / 2) * UNIT_HEIGHT,
    cz: z - halfBoard + d / 2,
  };
}
