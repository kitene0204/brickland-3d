// ============================================================================
// 브릭랜드 3D — 브릭 데이터 구조 및 상수 정의
// 실제 레고 비율을 참고하여 1스터드 = 1단위, 플레이트 1장 = 0.4높이, 일반 브릭 = 1.2높이(플레이트 3장)로 맞췄습니다.
// ============================================================================

/** 바닥판 크기 (16 x 16 스터드) */
export const BOARD_SIZE = 16;

/** 높이 단위: 실제 레고처럼 일반 브릭(3유닛) = 납작 플레이트(1유닛) x 3 */
export const UNIT_HEIGHT = 0.4;

/** 도구 모드 종류 */
export type ToolMode = 'build' | 'view' | 'erase' | 'pick';

/** 360도 카메라 원터치 시점 프리셋 */
export type CameraPreset = 'default' | 'wide' | 'front' | 'back' | 'left' | 'right' | 'top';

/** 브릭 카탈로그 항목(설계도) */
export interface BrickType {
  id: string;
  name: string;        // 아이가 이해하기 쉬운 한글 이름
  width: number;       // 가로 스터드 개수 (X축 기준)
  depth: number;       // 세로 스터드 개수 (Z축 기준)
  heightUnits: number; // 높이 단위 (일반 브릭 = 3, 납작 플레이트 = 1)
  category: 'basic' | 'plate';
}

/** 3D 공간에 실제로 놓인 브릭 하나를 나타내는 데이터 */
export interface PlacedBrick {
  id: string;
  typeId: string;       // BrickType의 id
  x: number;            // 바닥판 기준 시작 격자 X (0 ~ BOARD_SIZE - 1)
  y: number;            // 쌓인 높이 층수 (heightUnits 단위, 바닥은 0)
  z: number;            // 바닥판 기준 시작 격자 Z (0 ~ BOARD_SIZE - 1)
  rotation: 0 | 1 | 2 | 3; // 90도 단위 회전 (0=0°, 1=90°, 2=180°, 3=270°)
  color: string;        // 16진수 색상 코드 (예: '#E52521')
  isTransparent?: boolean; // 투명(유리) 브릭 여부
}

/** 색상 팔레트 항목 */
export interface BrickColor {
  id: string;
  name: string;
  hex: string;
  isTransparent?: boolean;
}

/** 1단계 기본 브릭 카탈로그 */
export const BRICK_CATALOG: BrickType[] = [
  { id: '1x1', name: '1×1 꼬마', width: 1, depth: 1, heightUnits: 3, category: 'basic' },
  { id: '1x2', name: '1×2 블록', width: 1, depth: 2, heightUnits: 3, category: 'basic' },
  { id: '1x4', name: '1×4 기둥', width: 1, depth: 4, heightUnits: 3, category: 'basic' },
  { id: '2x2', name: '2×2 네모', width: 2, depth: 2, heightUnits: 3, category: 'basic' },
  { id: '2x4', name: '2×4 대표', width: 2, depth: 4, heightUnits: 3, category: 'basic' },
  { id: '2x6', name: '2×6 긴블록', width: 2, depth: 6, heightUnits: 3, category: 'basic' },
  { id: 'p2x2', name: '2×2 납작', width: 2, depth: 2, heightUnits: 1, category: 'plate' },
  { id: 'p2x4', name: '2×4 납작', width: 2, depth: 4, heightUnits: 1, category: 'plate' },
];

/** 레고 공식 감성의 선명한 색상 팔레트 (공룡·마인크래프트·건물·우주 모두 표현 가능) */
export const BRICK_COLORS: BrickColor[] = [
  { id: 'red', name: '빨강', hex: '#E52521' },
  { id: 'orange', name: '주황', hex: '#FF7A00' },
  { id: 'yellow', name: '노랑', hex: '#FFD500' },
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
  { id: 'glassBlue', name: '투명유리', hex: '#7CE8FF', isTransparent: true },
];

/** 브릭 ID로 카탈로그 정보를 찾는 도우미 함수 */
export function getBrickType(typeId: string): BrickType {
  return BRICK_CATALOG.find((b) => b.id === typeId) ?? BRICK_CATALOG[4]; // 기본값: 2x4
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
