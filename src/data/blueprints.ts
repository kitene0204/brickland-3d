// ============================================================================
// 브릭랜드 3D — 아드님 맞춤 12개 테마 61종 조립도(도안) 데이터
// 각 단계(step)는 바닥(y=0)부터 위로 차곡차곡 겹치지 않게 설계되었습니다.
// ============================================================================

import { EXTRA_BLUEPRINTS } from './extraBlueprints';
import { BONUS_BLUEPRINTS } from './bonusBlueprints';
import { ENDER_FREEZE_BLUEPRINTS } from './enderFreezeBlueprints';
import { RESCUE_COMBINER_BLUEPRINTS } from './rescueCombinerBlueprints';
import { NINJAGO_2027_BLUEPRINTS } from './ninjago2027Blueprints';
import { JURASSIC_BLUEPRINTS } from './jurassicBlueprints';
import { POKEMON_BLUEPRINTS } from './pokemonBlueprints';
import { GUARDIAN_BLUEPRINTS } from './guardianBlueprints';

export interface BlueprintStep {
  typeId: string;
  x: number;
  y: number;
  z: number;
  rotation: 0 | 1 | 2 | 3;
  color: string;
  isTransparent?: boolean;
  hint: string; // 아이에게 보여줄 친절한 한글 안내 문구
}

export interface Blueprint {
  id: string;
  title: string;
  emoji: string;
  theme:
    | '포켓몬'
    | '공룡'
    | '마인크래프트'
    | '우주'
    | '자동차'
    | '로봇'
    | '레트로'
    | '건물'
    | '레고 시티'
    | '닌자고'
    | '히어로'
    | '레이서'
    | '해적·성';
  difficulty: 1 | 2 | 3 | 4; // 1: 초급, 2: 중급, 3: 고급, 4: 마스터 대작
  boardSize?: 16 | 24;       // 24: 도로·건물·차량·피규어가 어우러지는 24×24 시티/월드 디오라마!
  description: string;
  steps: BlueprintStep[];
}

/** 완성한 작품 수에 따라 아드님의 레고 빌더 등급(칭호)을 계산합니다 */
export function getBuilderRank(completedCount: number) {
  if (completedCount >= 24) return { emoji: '👑', title: '전설의 레고 킹', next: null };
  if (completedCount >= 16) return { emoji: '🏆', title: '마스터 빌더', next: 24 };
  if (completedCount >= 10) return { emoji: '🌟', title: '프로 빌더', next: 16 };
  if (completedCount >= 4) return { emoji: '🧱', title: '주니어 빌더', next: 10 };
  return { emoji: '🐣', title: '새싹 빌더', next: 4 };
}

// 도안에서 자주 쓰는 레고 색상 상수
const C = {
  red: '#E52521',
  orange: '#FF7A00',
  yellow: '#FFD500',
  lime: '#7AC70C',
  green: '#1B8A3D',
  sky: '#29B6F6',
  blue: '#0055BF',
  purple: '#7B3FE4',
  pink: '#FF66B2',
  brown: '#7C4A27',
  tan: '#E6C280',
  white: '#F7F8FA',
  lightGray: '#B4BCC4',
  darkGray: '#545E68',
  black: '#22262B',
  glass: '#7CE8FF',
  flame: '#FF9500',
};

export const BLUEPRINTS: Blueprint[] = [
  // --------------------------------------------------------------------------
  // 1. 공룡 — 꼬마 티라노 공룡 (초급)
  // --------------------------------------------------------------------------
  {
    id: 'dino-trex',
    title: '꼬마 티라노 공룡',
    emoji: '🦕',
    theme: '공룡',
    difficulty: 1,
    description: '튼튼한 두 다리와 긴 꼬리를 가진 초록색 티라노사우루스!',
    steps: [
      { typeId: '1x2', x: 6, y: 0, z: 7, rotation: 0, color: C.green, hint: '왼쪽 공룡 발을 놓아주세요!' },
      { typeId: '1x2', x: 9, y: 0, z: 7, rotation: 0, color: C.green, hint: '오른쪽 공룡 발을 놓아주세요!' },
      { typeId: '2x4', x: 6, y: 3, z: 7, rotation: 1, color: C.green, hint: '다리 위에 튼튼한 몸통을 올려요!' },
      { typeId: '2x2', x: 7, y: 3, z: 5, rotation: 0, color: C.green, hint: '뒤쪽에 꼬리 시작 부분을 붙여요!' },
      { typeId: '1x2', x: 7, y: 6, z: 4, rotation: 1, color: C.lime, hint: '연두색 꼬리 끝을 올려주세요!' },
      { typeId: '1x2', x: 7, y: 6, z: 8, rotation: 1, color: C.yellow, hint: '앞쪽에 노란 공룡 배를 붙여요!' },
      { typeId: '2x4', x: 6, y: 6, z: 6, rotation: 1, color: C.green, hint: '초록색 등 몸통을 쌓아요!' },
      { typeId: '1x1', x: 6, y: 9, z: 8, rotation: 0, color: C.lime, hint: '귀여운 왼쪽 앞발을 붙여요!' },
      { typeId: '1x1', x: 9, y: 9, z: 8, rotation: 0, color: C.lime, hint: '귀여운 오른쪽 앞발을 붙여요!' },
      { typeId: '2x2', x: 7, y: 9, z: 7, rotation: 0, color: C.green, hint: '공룡 목을 올려주세요!' },
      { typeId: '2x4', x: 7, y: 12, z: 7, rotation: 0, color: C.green, hint: '크앙! 커다란 티라노 머리를 올려요!' },
      { typeId: '1x1', x: 7, y: 15, z: 9, rotation: 0, color: C.yellow, hint: '반짝이는 왼쪽 눈을 붙여요!' },
      { typeId: '1x1', x: 8, y: 15, z: 9, rotation: 0, color: C.yellow, hint: '반짝이는 오른쪽 눈을 붙여요!' },
      { typeId: '1x2', x: 7, y: 15, z: 7, rotation: 1, color: C.lime, hint: '마지막으로 머리 위 연두 볏을 올리면 완성!' },
    ],
  },

  // --------------------------------------------------------------------------
  // 2. 마인크래프트 — 크리퍼 (초급)
  // --------------------------------------------------------------------------
  {
    id: 'mc-creeper',
    title: '마인크래프트 크리퍼',
    emoji: '🟩',
    theme: '마인크래프트',
    difficulty: 1,
    description: '치이이익~ 픽셀 모양의 귀여운 초록색 크리퍼를 만들어요!',
    steps: [
      { typeId: '1x4', x: 6, y: 0, z: 8, rotation: 1, color: C.green, hint: '크리퍼 앞발을 놓아주세요!' },
      { typeId: '1x4', x: 6, y: 0, z: 6, rotation: 1, color: C.green, hint: '크리퍼 뒷발을 놓아주세요!' },
      { typeId: '2x2', x: 7, y: 3, z: 7, rotation: 0, color: C.lime, hint: '연두색 다리 몸통을 올려요!' },
      { typeId: '2x2', x: 7, y: 6, z: 7, rotation: 0, color: C.green, hint: '초록색 허리를 쌓아요!' },
      { typeId: '2x2', x: 7, y: 9, z: 7, rotation: 0, color: C.lime, hint: '연두색 가슴을 올려요!' },
      { typeId: '2x4', x: 6, y: 12, z: 6, rotation: 1, color: C.green, hint: '머리 뒤쪽 아래를 받쳐주세요!' },
      { typeId: '1x1', x: 6, y: 12, z: 8, rotation: 0, color: C.green, hint: '얼굴 왼쪽 턱을 붙여요!' },
      { typeId: '1x2', x: 7, y: 12, z: 8, rotation: 1, color: C.black, hint: '검은색 크리퍼 입을 만들어요!' },
      { typeId: '1x1', x: 9, y: 12, z: 8, rotation: 0, color: C.green, hint: '얼굴 오른쪽 턱을 붙여요!' },
      { typeId: '2x4', x: 6, y: 15, z: 6, rotation: 1, color: C.green, hint: '머리 뒤쪽 중간을 쌓아요!' },
      { typeId: '1x1', x: 6, y: 15, z: 8, rotation: 0, color: C.black, hint: '검은색 왼쪽 눈을 끼워요!' },
      { typeId: '1x2', x: 7, y: 15, z: 8, rotation: 1, color: C.lime, hint: '눈 사이를 연두색으로 채워요!' },
      { typeId: '1x1', x: 9, y: 15, z: 8, rotation: 0, color: C.black, hint: '검은색 오른쪽 눈을 끼워요!' },
      { typeId: '2x4', x: 6, y: 18, z: 6, rotation: 1, color: C.green, hint: '머리 윗부분 뒤쪽을 덮어요!' },
      { typeId: '1x4', x: 6, y: 18, z: 8, rotation: 1, color: C.lime, hint: '마지막 이마를 올리면 크리퍼 완성!' },
    ],
  },

  // --------------------------------------------------------------------------
  // 3. 우주 — 우주 로켓 (초급)
  // --------------------------------------------------------------------------
  {
    id: 'space-rocket',
    title: '우주 로켓',
    emoji: '🚀',
    theme: '우주',
    difficulty: 1,
    description: '3, 2, 1 발사! 주황 불꽃과 투명 유리창이 멋진 우주 로켓!',
    steps: [
      { typeId: '2x2', x: 7, y: 0, z: 7, rotation: 0, color: C.orange, hint: '화르륵! 로켓 발사 불꽃을 놓아요!' },
      { typeId: '2x2', x: 7, y: 3, z: 7, rotation: 0, color: C.white, hint: '불꽃 위에 하얀 1단 동체를 올려요!' },
      { typeId: '1x2', x: 6, y: 3, z: 7, rotation: 0, color: C.red, hint: '왼쪽 빨간 날개를 붙여요!' },
      { typeId: '1x2', x: 9, y: 3, z: 7, rotation: 0, color: C.red, hint: '오른쪽 빨간 날개를 붙여요!' },
      { typeId: '1x2', x: 7, y: 3, z: 9, rotation: 1, color: C.red, hint: '앞쪽 빨간 날개를 붙여요!' },
      { typeId: '1x2', x: 7, y: 3, z: 6, rotation: 1, color: C.red, hint: '뒤쪽 빨간 날개를 붙여요!' },
      { typeId: '2x2', x: 7, y: 6, z: 7, rotation: 0, color: C.white, hint: '하얀 2단 몸통을 쌓아 올려요!' },
      { typeId: '1x2', x: 7, y: 9, z: 8, rotation: 1, color: C.glass, isTransparent: true, hint: '투명 유리로 우주 조종석 창문을 만들어요!' },
      { typeId: '1x2', x: 7, y: 9, z: 7, rotation: 1, color: C.blue, hint: '창문 뒤쪽을 파란색으로 받쳐요!' },
      { typeId: '2x2', x: 7, y: 12, z: 7, rotation: 0, color: C.white, hint: '하얀 3단 몸통을 올려요!' },
      { typeId: '2x2', x: 7, y: 15, z: 7, rotation: 0, color: C.red, hint: '멋진 빨간 로켓 머리를 올려요!' },
      { typeId: 'p2x2', x: 7, y: 18, z: 7, rotation: 0, color: C.red, hint: '납작 빨간 뚜껑을 덮어요!' },
      { typeId: '1x1', x: 7, y: 19, z: 7, rotation: 0, color: C.yellow, hint: '꼭대기 노란 안테나를 꽂으면 발사 준비 끝!' },
    ],
  },

  // --------------------------------------------------------------------------
  // 4. 자동차 — 출동! 소방차 (중급)
  // --------------------------------------------------------------------------
  {
    id: 'car-firetruck',
    title: '출동! 소방차',
    emoji: '🚒',
    theme: '자동차',
    difficulty: 2,
    description: '삐뽀삐뽀! 사다리와 경광등이 달린 빨간 소방차를 만들어요!',
    steps: [
      { typeId: '1x4', x: 6, y: 0, z: 9, rotation: 1, color: C.black, hint: '검은색 앞바퀴 축을 놓아주세요!' },
      { typeId: '1x4', x: 6, y: 0, z: 5, rotation: 1, color: C.black, hint: '검은색 뒷바퀴 축을 놓아주세요!' },
      { typeId: '2x4', x: 6, y: 3, z: 8, rotation: 1, color: C.red, hint: '앞쪽 빨간 차체를 올려요!' },
      { typeId: '2x4', x: 6, y: 3, z: 5, rotation: 1, color: C.red, hint: '뒤쪽 빨간 차체를 올려요!' },
      { typeId: '1x4', x: 6, y: 3, z: 7, rotation: 1, color: C.lightGray, hint: '중간에 은색 소방 호스 칸을 끼워요!' },
      { typeId: '1x4', x: 6, y: 6, z: 9, rotation: 1, color: C.glass, isTransparent: true, hint: '투명 유리 앞유리창을 붙여요!' },
      { typeId: '1x4', x: 6, y: 6, z: 8, rotation: 1, color: C.red, hint: '운전석 뒤쪽 벽을 세워요!' },
      { typeId: '2x4', x: 6, y: 6, z: 5, rotation: 1, color: C.red, hint: '뒤쪽 커다란 물탱크를 올려요!' },
      { typeId: 'p2x4', x: 6, y: 9, z: 8, rotation: 1, color: C.white, hint: '하얀 운전석 지붕을 덮어주세요!' },
      { typeId: '1x1', x: 6, y: 10, z: 9, rotation: 0, color: C.blue, hint: '파란색 경광등을 올려요!' },
      { typeId: '1x1', x: 9, y: 10, z: 9, rotation: 0, color: C.red, hint: '빨간색 경광등을 올려요!' },
      { typeId: '2x2', x: 7, y: 9, z: 5, rotation: 0, color: C.yellow, hint: '노란 사다리 받침대를 올려요!' },
      { typeId: '1x2', x: 7, y: 12, z: 5, rotation: 0, color: C.lightGray, hint: '마지막으로 사다리를 올리면 출동 완료!' },
    ],
  },

  // --------------------------------------------------------------------------
  // 5. 로봇 — 꼬마 변신 로봇 (중급)
  // --------------------------------------------------------------------------
  {
    id: 'mecha-robot',
    title: '꼬마 변신 로봇',
    emoji: '🤖',
    theme: '로봇',
    difficulty: 2,
    description: '빛나는 가슴 코어와 노란 눈이 멋진 파란색 변신 로봇!',
    steps: [
      { typeId: '1x2', x: 6, y: 0, z: 7, rotation: 0, color: C.darkGray, hint: '튼튼한 왼쪽 로봇 발을 놓아요!' },
      { typeId: '1x2', x: 9, y: 0, z: 7, rotation: 0, color: C.darkGray, hint: '튼튼한 오른쪽 로봇 발을 놓아요!' },
      { typeId: '1x2', x: 6, y: 3, z: 7, rotation: 0, color: C.blue, hint: '파란색 왼쪽 다리를 올려요!' },
      { typeId: '1x2', x: 9, y: 3, z: 7, rotation: 0, color: C.blue, hint: '파란색 오른쪽 다리를 올려요!' },
      { typeId: '2x4', x: 6, y: 6, z: 7, rotation: 1, color: C.lightGray, hint: '다리 위에 은색 허리를 연결해요!' },
      { typeId: '2x4', x: 6, y: 9, z: 7, rotation: 1, color: C.blue, hint: '멋진 파란색 로봇 가슴을 올려요!' },
      { typeId: '1x2', x: 7, y: 9, z: 9, rotation: 1, color: C.glass, isTransparent: true, hint: '가슴 앞에 반짝이는 에너지 코어를 붙여요!' },
      { typeId: '1x2', x: 5, y: 9, z: 7, rotation: 0, color: C.red, hint: '빨간색 왼팔을 붙여요!' },
      { typeId: '1x2', x: 10, y: 9, z: 7, rotation: 0, color: C.red, hint: '빨간색 오른팔을 붙여요!' },
      { typeId: '2x2', x: 7, y: 12, z: 7, rotation: 0, color: C.lightGray, hint: '은색 로봇 머리를 올려주세요!' },
      { typeId: '1x1', x: 7, y: 12, z: 9, rotation: 0, color: C.yellow, hint: '노란 왼쪽 눈을 붙여요!' },
      { typeId: '1x1', x: 8, y: 12, z: 9, rotation: 0, color: C.yellow, hint: '노란 오른쪽 눈을 붙여요!' },
      { typeId: '1x2', x: 7, y: 15, z: 7, rotation: 1, color: C.red, hint: '머리 위 빨간 안테나를 달면 로봇 완성!' },
    ],
  },

  // --------------------------------------------------------------------------
  // 6. 레트로 — 레트로 휴대용 게임기 (중급)
  // --------------------------------------------------------------------------
  {
    id: 'retro-gameboy',
    title: '레트로 게임기',
    emoji: '🕹️',
    theme: '레트로',
    difficulty: 2,
    description: '십자키와 빨간 A/B 버튼이 달린 옛날 클래식 휴대용 게임기!',
    steps: [
      { typeId: '2x4', x: 6, y: 0, z: 7, rotation: 1, color: C.lightGray, hint: '게임기 아랫부분 본체를 놓아요!' },
      { typeId: '1x4', x: 6, y: 3, z: 7, rotation: 1, color: C.lightGray, hint: '버튼 층 뒤쪽 본체를 쌓아요!' },
      { typeId: '1x1', x: 6, y: 3, z: 8, rotation: 0, color: C.black, hint: '검은색 십자키 버튼을 끼워요!' },
      { typeId: '1x1', x: 7, y: 3, z: 8, rotation: 0, color: C.lightGray, hint: '가운데 회색 빈칸을 채워요!' },
      { typeId: '1x1', x: 8, y: 3, z: 8, rotation: 0, color: C.pink, hint: '분홍색 B 버튼을 끼워요!' },
      { typeId: '1x1', x: 9, y: 3, z: 8, rotation: 0, color: C.red, hint: '빨간색 A 버튼을 끼워요!' },
      { typeId: '2x4', x: 6, y: 6, z: 7, rotation: 1, color: C.darkGray, hint: '진한 회색 화면 테두리 아래를 올려요!' },
      { typeId: '1x1', x: 6, y: 9, z: 8, rotation: 0, color: C.darkGray, hint: '화면 왼쪽 테두리를 세워요!' },
      { typeId: '1x2', x: 7, y: 9, z: 8, rotation: 1, color: C.lime, hint: '옛날 게임기 특유의 연두색 액정 화면!' },
      { typeId: '1x1', x: 9, y: 9, z: 8, rotation: 0, color: C.darkGray, hint: '화면 오른쪽 테두리를 세워요!' },
      { typeId: '1x4', x: 6, y: 9, z: 7, rotation: 1, color: C.lightGray, hint: '화면 뒤쪽 본체를 쌓아요!' },
      { typeId: '2x4', x: 6, y: 12, z: 7, rotation: 1, color: C.lightGray, hint: '게임기 윗부분을 덮으면 레트로 게임기 완성!' },
    ],
  },

  // --------------------------------------------------------------------------
  // 7. 건물 — 우리 동네 피자집 (고급)
  // --------------------------------------------------------------------------
  {
    id: 'shop-pizza',
    title: '우리 동네 피자집',
    emoji: '🍕',
    theme: '건물',
    difficulty: 3,
    description: '빨강·하양 줄무늬 차양과 치즈 피자 간판이 있는 맛있는 피자집!',
    steps: [
      { typeId: '2x6', x: 5, y: 0, z: 6, rotation: 1, color: C.tan, hint: '피자집 1층 뒷벽을 세워요!' },
      { typeId: '1x2', x: 5, y: 0, z: 8, rotation: 0, color: C.tan, hint: '1층 왼쪽 기둥을 세워요!' },
      { typeId: '1x2', x: 10, y: 0, z: 8, rotation: 0, color: C.tan, hint: '1층 오른쪽 기둥을 세워요!' },
      { typeId: '1x4', x: 6, y: 0, z: 9, rotation: 1, color: C.glass, isTransparent: true, hint: '안이 잘 보이는 1층 유리창을 끼워요!' },
      { typeId: '2x6', x: 5, y: 3, z: 6, rotation: 1, color: C.tan, hint: '피자집 2층 뒷벽을 올려요!' },
      { typeId: '1x2', x: 5, y: 3, z: 8, rotation: 0, color: C.tan, hint: '2층 왼쪽 기둥을 올려요!' },
      { typeId: '1x2', x: 10, y: 3, z: 8, rotation: 0, color: C.tan, hint: '2층 오른쪽 기둥을 올려요!' },
      { typeId: '1x4', x: 6, y: 3, z: 9, rotation: 1, color: C.glass, isTransparent: true, hint: '2층 유리창도 반짝이게 끼워요!' },
      { typeId: '1x2', x: 5, y: 6, z: 9, rotation: 1, color: C.red, hint: '빨간색 피자집 차양(왼쪽)을 달아요!' },
      { typeId: '1x2', x: 7, y: 6, z: 9, rotation: 1, color: C.white, hint: '가운데 하얀색 차양을 달아요!' },
      { typeId: '1x2', x: 9, y: 6, z: 9, rotation: 1, color: C.red, hint: '빨간색 피자집 차양(오른쪽)을 달아요!' },
      { typeId: '2x6', x: 5, y: 6, z: 6, rotation: 1, color: C.orange, hint: '주황색 지붕 뒤쪽을 덮어요!' },
      { typeId: '1x4', x: 5, y: 6, z: 8, rotation: 1, color: C.orange, hint: '지붕 중간 왼쪽을 채워요!' },
      { typeId: '1x2', x: 9, y: 6, z: 8, rotation: 1, color: C.orange, hint: '지붕 중간 오른쪽을 채워요!' },
      { typeId: '2x2', x: 7, y: 9, z: 7, rotation: 0, color: C.yellow, hint: '지붕 위에 노란 치즈 피자 간판을 올려요!' },
      { typeId: '1x1', x: 7, y: 12, z: 8, rotation: 0, color: C.red, hint: '피자 위 빨간 토마토 토핑을 올리면 완성!' },
    ],
  },

  // --------------------------------------------------------------------------
  // 8. 건물 — 다이소 스타일 마트 (고급)
  // --------------------------------------------------------------------------
  {
    id: 'shop-daiso',
    title: '다이소 스타일 마트',
    emoji: '🏪',
    theme: '건물',
    difficulty: 3,
    description: '하얀 건물에 시그니처 빨간 간판! 없는 게 없는 우리 동네 마트!',
    steps: [
      { typeId: '2x6', x: 5, y: 0, z: 6, rotation: 1, color: C.white, hint: '깔끔한 하얀 1층 뒷벽을 세워요!' },
      { typeId: '1x2', x: 5, y: 0, z: 8, rotation: 0, color: C.white, hint: '1층 왼쪽 벽을 세워요!' },
      { typeId: '1x2', x: 10, y: 0, z: 8, rotation: 0, color: C.white, hint: '1층 오른쪽 벽을 세워요!' },
      { typeId: '1x2', x: 6, y: 0, z: 8, rotation: 1, color: C.yellow, hint: '가게 안에 노란 물건 진열대를 놓아요!' },
      { typeId: '1x2', x: 8, y: 0, z: 8, rotation: 1, color: C.pink, hint: '옆에 분홍 물건 진열대도 놓아요!' },
      { typeId: '1x4', x: 6, y: 0, z: 9, rotation: 1, color: C.glass, isTransparent: true, hint: '진열대가 보이는 1층 통유리를 끼워요!' },
      { typeId: '2x6', x: 5, y: 3, z: 6, rotation: 1, color: C.white, hint: '2층 뒷벽을 올려주세요!' },
      { typeId: '1x2', x: 5, y: 3, z: 8, rotation: 0, color: C.white, hint: '2층 왼쪽 벽을 올려요!' },
      { typeId: '1x2', x: 10, y: 3, z: 8, rotation: 0, color: C.white, hint: '2층 오른쪽 벽을 올려요!' },
      { typeId: '1x4', x: 6, y: 3, z: 9, rotation: 1, color: C.glass, isTransparent: true, hint: '2층 넓은 유리창을 끼워요!' },
      { typeId: '2x6', x: 5, y: 6, z: 8, rotation: 1, color: C.red, hint: '짜잔! 앞쪽에 커다란 빨간 간판 지붕을 올려요!' },
      { typeId: '2x6', x: 5, y: 6, z: 6, rotation: 1, color: C.red, hint: '뒤쪽 빨간 지붕도 덮어주세요!' },
      { typeId: '1x2', x: 7, y: 9, z: 9, rotation: 1, color: C.white, hint: '빨간 간판 위에 하얀 글씨 로고를 올리면 완성!' },
    ],
  },

  // --------------------------------------------------------------------------
  // 9. 건물 — 우리 동네 병원 (중급)
  // --------------------------------------------------------------------------
  {
    id: 'shop-hospital',
    title: '우리 동네 병원',
    emoji: '🏥',
    theme: '건물',
    difficulty: 2,
    description: '하얀 병원 건물 정면에 커다란 빨간 십자가(➕)가 반짝여요!',
    steps: [
      { typeId: '2x6', x: 5, y: 0, z: 6, rotation: 1, color: C.white, hint: '하얀 병원 1층 뒷벽을 세워요!' },
      { typeId: '1x2', x: 5, y: 0, z: 8, rotation: 1, color: C.white, hint: '1층 왼쪽 벽을 세워요!' },
      { typeId: '1x2', x: 7, y: 0, z: 8, rotation: 1, color: C.glass, isTransparent: true, hint: '병원 자동 유리문을 끼워요!' },
      { typeId: '1x2', x: 9, y: 0, z: 8, rotation: 1, color: C.white, hint: '1층 오른쪽 벽을 세워요!' },
      { typeId: '2x6', x: 5, y: 3, z: 6, rotation: 1, color: C.white, hint: '2층 뒷벽을 올려요!' },
      { typeId: '1x2', x: 5, y: 3, z: 8, rotation: 1, color: C.white, hint: '2층 왼쪽 벽을 올려요!' },
      { typeId: '1x2', x: 7, y: 3, z: 8, rotation: 1, color: C.red, hint: '빨간 십자가(➕) 아랫부분을 끼워요!' },
      { typeId: '1x2', x: 9, y: 3, z: 8, rotation: 1, color: C.white, hint: '2층 오른쪽 벽을 올려요!' },
      { typeId: '2x6', x: 5, y: 6, z: 6, rotation: 1, color: C.white, hint: '3층 뒷벽을 올려요!' },
      { typeId: '1x1', x: 5, y: 6, z: 8, rotation: 0, color: C.white, hint: '3층 왼쪽 끝을 채워요!' },
      { typeId: '1x4', x: 6, y: 6, z: 8, rotation: 1, color: C.red, hint: '빨간 십자가(➕) 가로줄을 쭉 끼워요!' },
      { typeId: '1x1', x: 10, y: 6, z: 8, rotation: 0, color: C.white, hint: '3층 오른쪽 끝을 채워요!' },
      { typeId: '2x6', x: 5, y: 9, z: 6, rotation: 1, color: C.white, hint: '4층 지붕 뒤쪽을 덮어요!' },
      { typeId: '1x2', x: 5, y: 9, z: 8, rotation: 1, color: C.white, hint: '지붕 앞 왼쪽을 채워요!' },
      { typeId: '1x2', x: 7, y: 9, z: 8, rotation: 1, color: C.red, hint: '빨간 십자가(➕) 윗부분을 끼워요!' },
      { typeId: '1x2', x: 9, y: 9, z: 8, rotation: 1, color: C.white, hint: '마지막 지붕 앞 오른쪽을 채우면 병원 완성!' },
    ],
  },

  // --------------------------------------------------------------------------
  // 10. 건물 — 우리 동네 경찰서 (중급)
  // --------------------------------------------------------------------------
  {
    id: 'shop-police',
    title: '우리 동네 경찰서',
    emoji: '🚓',
    theme: '건물',
    difficulty: 2,
    description: '파란 지붕과 노란 경찰 배지, 경광등이 달린 듬직한 경찰서!',
    steps: [
      { typeId: '2x6', x: 5, y: 0, z: 6, rotation: 1, color: C.white, hint: '경찰서 1층 뒷벽을 세워요!' },
      { typeId: '1x2', x: 5, y: 0, z: 8, rotation: 1, color: C.blue, hint: '파란색 1층 왼쪽 벽을 세워요!' },
      { typeId: '1x2', x: 7, y: 0, z: 8, rotation: 1, color: C.glass, isTransparent: true, hint: '경찰서 유리 출입문을 끼워요!' },
      { typeId: '1x2', x: 9, y: 0, z: 8, rotation: 1, color: C.blue, hint: '파란색 1층 오른쪽 벽을 세워요!' },
      { typeId: '2x6', x: 5, y: 3, z: 6, rotation: 1, color: C.white, hint: '2층 하얀 뒷벽을 올려요!' },
      { typeId: '1x2', x: 5, y: 3, z: 8, rotation: 1, color: C.white, hint: '2층 왼쪽 벽을 올려요!' },
      { typeId: '1x2', x: 7, y: 3, z: 8, rotation: 1, color: C.glass, isTransparent: true, hint: '2층 전망 유리창을 끼워요!' },
      { typeId: '1x2', x: 9, y: 3, z: 8, rotation: 1, color: C.white, hint: '2층 오른쪽 벽을 올려요!' },
      { typeId: '2x6', x: 5, y: 6, z: 6, rotation: 1, color: C.blue, hint: '파란색 지붕 뒤쪽을 덮어요!' },
      { typeId: '1x2', x: 5, y: 6, z: 8, rotation: 1, color: C.blue, hint: '파란 지붕 앞 왼쪽을 올려요!' },
      { typeId: '1x2', x: 7, y: 6, z: 8, rotation: 1, color: C.yellow, hint: '가운데 번쩍이는 노란 경찰 배지 간판!' },
      { typeId: '1x2', x: 9, y: 6, z: 8, rotation: 1, color: C.blue, hint: '파란 지붕 앞 오른쪽을 올려요!' },
      { typeId: '1x1', x: 6, y: 9, z: 8, rotation: 0, color: C.blue, hint: '지붕 위 파란 경광등을 올려요!' },
      { typeId: '1x1', x: 9, y: 9, z: 8, rotation: 0, color: C.red, hint: '지붕 위 빨간 경광등을 올리면 경찰서 완성!' },
    ],
  },

  // ==========================================================================
  // 👑 Lv.4 마스터 대작 시리즈 (30~36단계 초대형·고디테일 작품!)
  // ==========================================================================

  // --------------------------------------------------------------------------
  // 11. 마스터 공룡 — 쥬라기 공룡 탐험 공원 디오라마 (24×24, 37단계)
  // --------------------------------------------------------------------------
  {
    id: 'master-king-trex',
    title: '쥬라기 공룡 탐험 공원',
    emoji: '🦖',
    theme: '공룡',
    difficulty: 4,
    boardSize: 24,
    description: '정글 나무 숲과 탐험 도로, 몬스터 탐험 트럭, 공룡 탐험가와 초대형 킹 티라노까지!',
    steps: [
      { typeId: 'city_road_straight', x: 4, y: 0, z: 16, rotation: 1, color: C.darkGray, hint: '쥬라기 공원 탐험 도로 1번을 깔아요!' },
      { typeId: 'city_road_straight', x: 8, y: 0, z: 16, rotation: 1, color: C.darkGray, hint: '공원 탐험 도로 2번을 연결해요!' },
      { typeId: 'city_road_straight', x: 12, y: 0, z: 16, rotation: 1, color: C.darkGray, hint: '공원 탐험 도로 3번을 연결해요!' },
      { typeId: 'city_road_straight', x: 16, y: 0, z: 16, rotation: 1, color: C.darkGray, hint: '공원 탐험 도로 4번을 연결해요!' },
      { typeId: 'tree1x1', x: 4, y: 0, z: 6, rotation: 0, color: C.green, hint: '정글 왼쪽 소나무를 심어요!' },
      { typeId: 'tree1x1', x: 5, y: 0, z: 12, rotation: 0, color: C.lime, hint: '정글 앞쪽 연두 나무를 심어요!' },
      { typeId: 'tree1x1', x: 18, y: 0, z: 7, rotation: 0, color: C.green, hint: '정글 오른쪽 소나무를 심어요!' },
      { typeId: 'tree1x1', x: 17, y: 0, z: 12, rotation: 0, color: C.lime, hint: '정글 오른쪽 앞 나무를 심어요!' },
      { typeId: 'flower1x1', x: 6, y: 0, z: 14, rotation: 0, color: C.yellow, hint: '정글에 노란 야생화를 심어요!' },
      { typeId: 'flower1x1', x: 16, y: 0, z: 14, rotation: 0, color: C.pink, hint: '정글에 분홍 야생화를 심어요!' },
      { typeId: '1x2', x: 8, y: 0, z: 11, rotation: 1, color: C.white, hint: '킹 티라노 왼쪽 하얀 발톱!' },
      { typeId: '2x2', x: 8, y: 0, z: 9, rotation: 0, color: C.green, hint: '튼튼한 왼쪽 공룡 발!' },
      { typeId: '1x2', x: 12, y: 0, z: 11, rotation: 1, color: C.white, hint: '킹 티라노 오른쪽 하얀 발톱!' },
      { typeId: '2x2', x: 12, y: 0, z: 9, rotation: 0, color: C.green, hint: '튼튼한 오른쪽 공룡 발!' },
      { typeId: '2x2', x: 8, y: 3, z: 9, rotation: 0, color: C.green, hint: '굵은 왼쪽 공룡 다리!' },
      { typeId: '2x2', x: 12, y: 3, z: 9, rotation: 0, color: C.green, hint: '굵은 오른쪽 공룡 다리!' },
      { typeId: '2x6', x: 8, y: 6, z: 8, rotation: 1, color: C.green, hint: '거대한 공룡 몸통을 올려요!' },
      { typeId: '1x4', x: 9, y: 6, z: 10, rotation: 1, color: C.yellow, hint: '앞쪽에 노란 공룡 배!' },
      { typeId: '2x4', x: 10, y: 6, z: 4, rotation: 0, color: C.green, hint: '뒤로 길게 뻗은 티라노 꼬리!' },
      { typeId: '1x2', x: 10, y: 9, z: 3, rotation: 1, color: C.lime, hint: '꼬리 끝 연두색 가시!' },
      { typeId: '2x6', x: 8, y: 9, z: 8, rotation: 1, color: C.green, hint: '몸통을 한 층 더 크게 쌓아요!' },
      { typeId: '1x4', x: 9, y: 9, z: 10, rotation: 1, color: C.yellow, hint: '노란 배 2단!' },
      { typeId: '2x4', x: 9, y: 12, z: 8, rotation: 1, color: C.green, hint: '단단한 공룡 가슴!' },
      { typeId: '1x2', x: 8, y: 12, z: 10, rotation: 0, color: C.lime, hint: '귀여운 왼쪽 티라노 팔!' },
      { typeId: '1x2', x: 13, y: 12, z: 10, rotation: 0, color: C.lime, hint: '귀여운 오른쪽 티라노 팔!' },
      { typeId: '2x4', x: 9, y: 15, z: 9, rotation: 1, color: C.green, hint: '굵은 공룡 목!' },
      { typeId: '2x4', x: 9, y: 15, z: 11, rotation: 1, color: C.green, hint: '커다란 아래턱!' },
      { typeId: '2x4', x: 9, y: 18, z: 9, rotation: 1, color: C.red, hint: '크앙! 쩍 벌린 빨간 입 안쪽!' },
      { typeId: '1x1', x: 9, y: 18, z: 12, rotation: 0, color: C.white, hint: '왼쪽 날카로운 송곳니!' },
      { typeId: '1x1', x: 12, y: 18, z: 12, rotation: 0, color: C.white, hint: '오른쪽 날카로운 송곳니!' },
      { typeId: '2x4', x: 9, y: 21, z: 9, rotation: 1, color: C.green, hint: '거대한 공룡 머리 뒤쪽!' },
      { typeId: '2x4', x: 9, y: 21, z: 11, rotation: 1, color: C.green, hint: '묵직한 위턱을 덮어요!' },
      { typeId: 'eye1x1', x: 9, y: 24, z: 11, rotation: 0, color: C.yellow, hint: '매서운 왼쪽 눈알 브릭!' },
      { typeId: 'eye1x1', x: 12, y: 24, z: 11, rotation: 0, color: C.yellow, hint: '매서운 오른쪽 눈알 브릭!' },
      { typeId: '2x2', x: 10, y: 24, z: 9, rotation: 0, color: C.lime, hint: '머리 위 연두 볏을 올려요!' },
      { typeId: 'racer_monster', x: 14, y: 1, z: 16, rotation: 1, color: C.green, hint: '탐험 도로 위에 몬스터 탐험 트럭을 배치해요!' },
      { typeId: 'fig_explorer', x: 7, y: 0, z: 15, rotation: 0, color: C.tan, hint: '공룡 탐험가 피규어를 세우면 쥬라기 공원 완성!' },
    ],
  },

  // --------------------------------------------------------------------------
  // 12. 마스터 로봇 — 슈퍼 합체 타이탄 로봇 (33단계)
  // --------------------------------------------------------------------------
  {
    id: 'master-titan-robot',
    title: '슈퍼 합체 타이탄 로봇',
    emoji: '🤖',
    theme: '로봇',
    difficulty: 4,
    description: '오른손 레이저 캐논, 왼손 방패, 등 제트팩과 황금 V자 뿔을 가진 최강 거대 로봇!',
    steps: [
      { typeId: '2x2', x: 5, y: 0, z: 7, rotation: 0, color: C.darkGray, hint: '거대한 왼쪽 로봇 발을 놓아요!' },
      { typeId: '2x2', x: 9, y: 0, z: 7, rotation: 0, color: C.darkGray, hint: '거대한 오른쪽 로봇 발을 놓아요!' },
      { typeId: '1x2', x: 5, y: 0, z: 9, rotation: 1, color: C.red, hint: '왼발 앞쪽 빨간 장갑을 붙여요!' },
      { typeId: '1x2', x: 9, y: 0, z: 9, rotation: 1, color: C.red, hint: '오른발 앞쪽 빨간 장갑을 붙여요!' },
      { typeId: '2x2', x: 5, y: 3, z: 7, rotation: 0, color: C.blue, hint: '파란색 왼쪽 다리를 쌓아 올려요!' },
      { typeId: '2x2', x: 9, y: 3, z: 7, rotation: 0, color: C.blue, hint: '파란색 오른쪽 다리를 쌓아 올려요!' },
      { typeId: '2x2', x: 5, y: 6, z: 7, rotation: 0, color: C.lightGray, hint: '은색 왼쪽 무릎 관절을 올려요!' },
      { typeId: '2x2', x: 9, y: 6, z: 7, rotation: 0, color: C.lightGray, hint: '은색 오른쪽 무릎 관절을 올려요!' },
      { typeId: '1x2', x: 5, y: 6, z: 9, rotation: 1, color: C.yellow, hint: '왼쪽 무릎에 황금 방어판을 붙여요!' },
      { typeId: '1x2', x: 9, y: 6, z: 9, rotation: 1, color: C.yellow, hint: '오른쪽 무릎에 황금 방어판을 붙여요!' },
      { typeId: '2x6', x: 5, y: 9, z: 7, rotation: 1, color: C.darkGray, hint: '양 다리를 합체하는 강철 허리를 올려요!' },
      { typeId: '1x2', x: 7, y: 9, z: 9, rotation: 1, color: C.yellow, hint: '가운데 빛나는 황금 벨트 버클을 달아요!' },
      { typeId: '2x6', x: 5, y: 12, z: 7, rotation: 1, color: C.blue, hint: '웅장한 파란색 가슴 갑옷을 올려요!' },
      { typeId: '1x2', x: 7, y: 12, z: 9, rotation: 1, color: C.glass, isTransparent: true, hint: '가슴 중앙에 빛나는 에너지 코어를 끼워요!' },
      { typeId: '1x4', x: 6, y: 12, z: 6, rotation: 1, color: C.darkGray, hint: '등 뒤에 하늘을 나는 제트팩 본체를 달아요!' },
      { typeId: '2x6', x: 5, y: 15, z: 7, rotation: 1, color: C.red, hint: '상체 위쪽 빨간 가슴 장갑을 올려요!' },
      { typeId: '1x2', x: 5, y: 15, z: 6, rotation: 1, color: C.white, hint: '제트팩 왼쪽 하얀 날개를 펼쳐요!' },
      { typeId: '1x2', x: 9, y: 15, z: 6, rotation: 1, color: C.white, hint: '제트팩 오른쪽 하얀 날개를 펼쳐요!' },
      { typeId: '2x2', x: 3, y: 15, z: 7, rotation: 0, color: C.yellow, hint: '황금 왼쪽 어깨 갑옷을 장착해요!' },
      { typeId: '2x2', x: 11, y: 15, z: 7, rotation: 0, color: C.yellow, hint: '황금 오른쪽 어깨 갑옷을 장착해요!' },
      { typeId: '2x2', x: 3, y: 12, z: 7, rotation: 0, color: C.lightGray, hint: '튼튼한 강철 왼팔을 연결해요!' },
      { typeId: '2x2', x: 11, y: 12, z: 7, rotation: 0, color: C.lightGray, hint: '튼튼한 강철 오른팔을 연결해요!' },
      { typeId: '1x2', x: 3, y: 12, z: 9, rotation: 1, color: C.blue, hint: '왼손에 파란 방패를 장착해요!' },
      { typeId: '1x2', x: 3, y: 15, z: 9, rotation: 1, color: C.white, hint: '방패 위 하얀 문양을 붙여요!' },
      { typeId: '1x2', x: 11, y: 12, z: 9, rotation: 0, color: C.black, hint: '오른손에 강력한 레이저 캐논을 달아요!' },
      { typeId: '1x1', x: 11, y: 12, z: 11, rotation: 0, color: C.glass, isTransparent: true, hint: '캐논 끝에 빛나는 레이저 포구를 끼워요!' },
      { typeId: '2x2', x: 7, y: 18, z: 7, rotation: 0, color: C.darkGray, hint: '강철 목 관절을 올려요!' },
      { typeId: '2x4', x: 6, y: 21, z: 7, rotation: 1, color: C.white, hint: '멋진 하얀 타이탄 얼굴을 올려요!' },
      { typeId: '1x2', x: 7, y: 21, z: 9, rotation: 1, color: C.glass, isTransparent: true, hint: '반짝이는 투명 고글 눈을 끼워요!' },
      { typeId: '2x4', x: 6, y: 24, z: 7, rotation: 1, color: C.blue, hint: '파란색 사령관 헬멧을 씌워요!' },
      { typeId: '1x2', x: 7, y: 24, z: 9, rotation: 1, color: C.yellow, hint: '이마에 황금 뿔 중앙을 붙여요!' },
      { typeId: '1x1', x: 6, y: 27, z: 9, rotation: 0, color: C.yellow, hint: '왼쪽 황금 V자 뿔을 올려요!' },
      { typeId: '1x1', x: 9, y: 27, z: 9, rotation: 0, color: C.yellow, hint: '오른쪽 황금 V자 뿔을 올리면 타이탄 로봇 합체 완료!' },
    ],
  },

  // --------------------------------------------------------------------------
  // 13. 마스터 우주 — 아폴로 우주 발사대 & 로켓 (29단계)
  // --------------------------------------------------------------------------
  {
    id: 'master-apollo-launch',
    title: '아폴로 발사대 & 로켓',
    emoji: '🚀',
    theme: '우주',
    difficulty: 4,
    description: '거대한 철골 발사 타워와 보조 부스터 2기를 장착한 초대형 3단 우주 로켓!',
    steps: [
      { typeId: '2x4', x: 4, y: 0, z: 6, rotation: 0, color: C.darkGray, hint: '발사장 왼쪽 콘크리트 패드를 깔아요!' },
      { typeId: '2x4', x: 6, y: 0, z: 6, rotation: 0, color: C.lightGray, hint: '발사장 중앙 패드를 깔아요!' },
      { typeId: '2x4', x: 8, y: 0, z: 6, rotation: 0, color: C.darkGray, hint: '발사장 오른쪽 패드를 깔아요!' },
      { typeId: '2x2', x: 11, y: 0, z: 7, rotation: 0, color: C.red, hint: '옆에 빨간 발사 타워 기단을 세워요!' },
      { typeId: '2x2', x: 11, y: 3, z: 7, rotation: 0, color: C.lightGray, hint: '발사 타워 1층 철골을 올려요!' },
      { typeId: '2x2', x: 11, y: 6, z: 7, rotation: 0, color: C.red, hint: '발사 타워 2층을 높이 쌓아요!' },
      { typeId: '2x2', x: 11, y: 9, z: 7, rotation: 0, color: C.lightGray, hint: '발사 타워 3층 철골을 올려요!' },
      { typeId: '2x2', x: 11, y: 12, z: 7, rotation: 0, color: C.red, hint: '발사 타워 4층을 올려요!' },
      { typeId: '2x2', x: 11, y: 15, z: 7, rotation: 0, color: C.lightGray, hint: '발사 타워 5층을 올려요!' },
      { typeId: '2x2', x: 9, y: 15, z: 7, rotation: 0, color: C.yellow, hint: '우주인이 건너가는 노란 탑승 다리를 연결해요!' },
      { typeId: '2x2', x: 11, y: 18, z: 7, rotation: 0, color: C.yellow, hint: '타워 꼭대기 관제 크레인을 올려요!' },
      { typeId: '2x2', x: 6, y: 3, z: 7, rotation: 0, color: C.orange, hint: '화르륵! 메인 로켓 발사 불꽃을 놓아요!' },
      { typeId: '1x2', x: 4, y: 3, z: 7, rotation: 0, color: C.yellow, hint: '왼쪽 보조 부스터 불꽃을 놓아요!' },
      { typeId: '1x2', x: 9, y: 3, z: 7, rotation: 0, color: C.yellow, hint: '오른쪽 보조 부스터 불꽃을 놓아요!' },
      { typeId: '1x2', x: 4, y: 6, z: 7, rotation: 0, color: C.white, hint: '왼쪽 보조 부스터 1단을 올려요!' },
      { typeId: '1x2', x: 4, y: 9, z: 7, rotation: 0, color: C.white, hint: '왼쪽 보조 부스터 2단을 올려요!' },
      { typeId: '1x2', x: 4, y: 12, z: 7, rotation: 0, color: C.red, hint: '왼쪽 부스터 빨간 머리를 덮어요!' },
      { typeId: '1x2', x: 9, y: 6, z: 7, rotation: 0, color: C.white, hint: '오른쪽 보조 부스터 1단을 올려요!' },
      { typeId: '1x2', x: 9, y: 9, z: 7, rotation: 0, color: C.white, hint: '오른쪽 보조 부스터 2단을 올려요!' },
      { typeId: '1x2', x: 9, y: 12, z: 7, rotation: 0, color: C.red, hint: '오른쪽 부스터 빨간 머리를 덮어요!' },
      { typeId: '2x2', x: 6, y: 6, z: 7, rotation: 0, color: C.black, hint: '메인 로켓 1단 검은 띠를 올려요!' },
      { typeId: '2x2', x: 6, y: 9, z: 7, rotation: 0, color: C.white, hint: '메인 로켓 1단 하얀 동체를 쌓아요!' },
      { typeId: '2x2', x: 6, y: 12, z: 7, rotation: 0, color: C.white, hint: '메인 로켓 2단 동체를 쌓아요!' },
      { typeId: '2x2', x: 6, y: 15, z: 7, rotation: 0, color: C.red, hint: '메인 로켓 2단 빨간 띠를 올려요!' },
      { typeId: '1x2', x: 6, y: 18, z: 8, rotation: 1, color: C.glass, isTransparent: true, hint: '우주를 내다보는 투명 조종석 창문!' },
      { typeId: '1x2', x: 6, y: 18, z: 7, rotation: 1, color: C.blue, hint: '조종석 뒤쪽 파란 동체를 받쳐요!' },
      { typeId: '2x2', x: 6, y: 21, z: 7, rotation: 0, color: C.white, hint: '메인 로켓 3단 상단을 올려요!' },
      { typeId: '2x2', x: 6, y: 24, z: 7, rotation: 0, color: C.red, hint: '빨간 로켓 캡슐 머리를 올려요!' },
      { typeId: '1x1', x: 6, y: 27, z: 7, rotation: 0, color: C.yellow, hint: '꼭대기 안테나를 꽂으면 3, 2, 1 발사 준비 완료!' },
    ],
  },

  // --------------------------------------------------------------------------
  // 14. 마스터 건물 — 2층 초대형 소방서 본부 (35단계)
  // --------------------------------------------------------------------------
  {
    id: 'master-fire-hq',
    title: '2층 초대형 소방서 본부',
    emoji: '🚒',
    theme: '건물',
    difficulty: 4,
    description: '1층 대형 차고와 2층 파노라마 지휘실, 옥상 헬기장과 사이렌 타워까지 갖춘 초대형 소방서!',
    steps: [
      { typeId: '2x6', x: 3, y: 0, z: 5, rotation: 1, color: C.red, hint: '1층 뒷벽 왼쪽을 튼튼하게 세워요!' },
      { typeId: '2x4', x: 9, y: 0, z: 5, rotation: 1, color: C.red, hint: '1층 뒷벽 오른쪽을 연결해요!' },
      { typeId: '1x2', x: 3, y: 0, z: 7, rotation: 0, color: C.red, hint: '1층 차고 왼쪽 벽을 세워요!' },
      { typeId: '1x2', x: 8, y: 0, z: 7, rotation: 0, color: C.white, hint: '차고와 지휘실 사이 하얀 기둥을 세워요!' },
      { typeId: '1x2', x: 12, y: 0, z: 7, rotation: 0, color: C.red, hint: '1층 오른쪽 끝 벽을 세워요!' },
      { typeId: '1x2', x: 5, y: 0, z: 7, rotation: 1, color: C.yellow, hint: '차고 안에 대기 중인 소방차 헤드라이트!' },
      { typeId: '1x4', x: 4, y: 0, z: 8, rotation: 1, color: C.glass, isTransparent: true, hint: '소방차가 보이는 차고 투명 셔터문을 달아요!' },
      { typeId: '1x2', x: 9, y: 0, z: 8, rotation: 1, color: C.glass, isTransparent: true, hint: '지휘실 유리 출입문을 끼워요!' },
      { typeId: '1x1', x: 11, y: 0, z: 8, rotation: 0, color: C.red, hint: '출입문 옆 빨간 벽을 채워요!' },
      { typeId: '2x6', x: 3, y: 3, z: 5, rotation: 1, color: C.red, hint: '1층 상단 뒷벽 왼쪽을 쌓아요!' },
      { typeId: '2x4', x: 9, y: 3, z: 5, rotation: 1, color: C.red, hint: '1층 상단 뒷벽 오른쪽을 쌓아요!' },
      { typeId: '1x2', x: 3, y: 3, z: 7, rotation: 0, color: C.red, hint: '왼쪽 벽을 한 층 더 올려요!' },
      { typeId: '1x2', x: 8, y: 3, z: 7, rotation: 0, color: C.white, hint: '가운데 하얀 기둥을 올려요!' },
      { typeId: '1x2', x: 12, y: 3, z: 7, rotation: 0, color: C.red, hint: '오른쪽 벽을 한 층 더 올려요!' },
      { typeId: '1x4', x: 4, y: 3, z: 8, rotation: 1, color: C.lightGray, hint: '은색 차고 셔터 윗부분을 달아요!' },
      { typeId: '1x2', x: 9, y: 3, z: 8, rotation: 1, color: C.glass, isTransparent: true, hint: '지휘실 위쪽 유리창을 끼워요!' },
      { typeId: '1x1', x: 11, y: 3, z: 8, rotation: 0, color: C.red, hint: '오른쪽 벽 마감을 채워요!' },
      { typeId: '2x6', x: 3, y: 6, z: 5, rotation: 1, color: C.white, hint: '2층 하얀 바닥 뒤쪽 왼쪽을 덮어요!' },
      { typeId: '2x4', x: 9, y: 6, z: 5, rotation: 1, color: C.white, hint: '2층 하얀 바닥 뒤쪽 오른쪽을 덮어요!' },
      { typeId: '2x6', x: 3, y: 6, z: 7, rotation: 1, color: C.white, hint: '2층 하얀 바닥 앞쪽 왼쪽을 덮어요!' },
      { typeId: '2x4', x: 9, y: 6, z: 7, rotation: 1, color: C.white, hint: '2층 하얀 바닥 앞쪽 오른쪽을 덮어요!' },
      { typeId: '2x6', x: 3, y: 9, z: 5, rotation: 1, color: C.red, hint: '2층 지휘실 뒷벽 왼쪽을 세워요!' },
      { typeId: '2x4', x: 9, y: 9, z: 5, rotation: 1, color: C.red, hint: '2층 지휘실 뒷벽 오른쪽을 세워요!' },
      { typeId: '1x2', x: 3, y: 9, z: 7, rotation: 0, color: C.red, hint: '2층 왼쪽 벽을 세워요!' },
      { typeId: '1x2', x: 12, y: 9, z: 7, rotation: 0, color: C.red, hint: '2층 오른쪽 벽을 세워요!' },
      { typeId: '1x4', x: 4, y: 9, z: 8, rotation: 1, color: C.glass, isTransparent: true, hint: '2층 파노라마 유리창 왼쪽을 끼워요!' },
      { typeId: '1x4', x: 8, y: 9, z: 8, rotation: 1, color: C.glass, isTransparent: true, hint: '2층 파노라마 유리창 오른쪽을 끼워요!' },
      { typeId: '2x6', x: 3, y: 12, z: 5, rotation: 1, color: C.darkGray, hint: '튼튼한 옥상 지붕 뒤쪽 왼쪽을 덮어요!' },
      { typeId: '2x4', x: 9, y: 12, z: 5, rotation: 1, color: C.darkGray, hint: '옥상 지붕 뒤쪽 오른쪽을 덮어요!' },
      { typeId: '2x6', x: 3, y: 12, z: 7, rotation: 1, color: C.darkGray, hint: '옥상 지붕 앞쪽 왼쪽을 덮어요!' },
      { typeId: '2x4', x: 9, y: 12, z: 7, rotation: 1, color: C.darkGray, hint: '옥상 지붕 앞쪽 오른쪽을 덮어요!' },
      { typeId: 'p2x4', x: 4, y: 15, z: 6, rotation: 1, color: C.yellow, hint: '옥상 위에 노란 소방 헬기 착륙장을 깔아요!' },
      { typeId: '2x2', x: 10, y: 15, z: 6, rotation: 0, color: C.red, hint: '옥상 오른쪽에 사이렌 타워를 세워요!' },
      { typeId: '1x1', x: 10, y: 18, z: 7, rotation: 0, color: C.blue, hint: '타워 위 파란 사이렌을 달아요!' },
      { typeId: '1x1', x: 11, y: 18, z: 7, rotation: 0, color: C.red, hint: '타워 위 빨간 사이렌을 달면 소방서 본부 완성!' },
    ],
  },

  // --------------------------------------------------------------------------
  // 15. 마스터 건물 — 2층 피자 레스토랑 & 배달 스쿠터 (30단계)
  // --------------------------------------------------------------------------
  {
    id: 'master-pizza-palace',
    title: '2층 피자 레스토랑 & 스쿠터',
    emoji: '🍕',
    theme: '건물',
    difficulty: 4,
    description: '초록·하양·빨강 3색 차양과 옥상 거대 치즈 피자 간판, 옆에 빨간 배달 스쿠터까지!',
    steps: [
      { typeId: '2x6', x: 3, y: 0, z: 5, rotation: 1, color: C.tan, hint: '피자 레스토랑 1층 뒷벽을 세워요!' },
      { typeId: '1x2', x: 3, y: 0, z: 7, rotation: 0, color: C.tan, hint: '1층 왼쪽 벽을 세워요!' },
      { typeId: '1x2', x: 8, y: 0, z: 7, rotation: 0, color: C.tan, hint: '1층 오른쪽 벽을 세워요!' },
      { typeId: '1x4', x: 4, y: 0, z: 8, rotation: 1, color: C.glass, isTransparent: true, hint: '1층 넓은 레스토랑 통유리를 끼워요!' },
      { typeId: '2x6', x: 3, y: 3, z: 5, rotation: 1, color: C.tan, hint: '1층 위쪽 뒷벽을 쌓아요!' },
      { typeId: '1x2', x: 3, y: 3, z: 7, rotation: 0, color: C.tan, hint: '1층 위쪽 왼쪽 벽을 올려요!' },
      { typeId: '1x2', x: 8, y: 3, z: 7, rotation: 0, color: C.tan, hint: '1층 위쪽 오른쪽 벽을 올려요!' },
      { typeId: '1x4', x: 4, y: 3, z: 8, rotation: 1, color: C.glass, isTransparent: true, hint: '1층 위쪽 통유리를 완성해요!' },
      { typeId: '2x6', x: 3, y: 6, z: 5, rotation: 1, color: C.brown, hint: '2층 나무 바닥 뒤쪽을 덮어요!' },
      { typeId: '2x6', x: 3, y: 6, z: 7, rotation: 1, color: C.brown, hint: '2층 나무 바닥 앞쪽을 덮어요!' },
      { typeId: '1x2', x: 3, y: 6, z: 9, rotation: 1, color: C.green, hint: '이탈리안 3색 차양 — 초록색을 달아요!' },
      { typeId: '1x2', x: 5, y: 6, z: 9, rotation: 1, color: C.white, hint: '이탈리안 3색 차양 — 하얀색을 달아요!' },
      { typeId: '1x2', x: 7, y: 6, z: 9, rotation: 1, color: C.red, hint: '이탈리안 3색 차양 — 빨간색을 달아요!' },
      { typeId: '2x6', x: 3, y: 9, z: 5, rotation: 1, color: C.orange, hint: '2층 따뜻한 주황색 뒷벽을 세워요!' },
      { typeId: '1x2', x: 3, y: 9, z: 7, rotation: 0, color: C.orange, hint: '2층 왼쪽 벽을 세워요!' },
      { typeId: '1x2', x: 8, y: 9, z: 7, rotation: 0, color: C.orange, hint: '2층 오른쪽 벽을 세워요!' },
      { typeId: '1x4', x: 4, y: 9, z: 7, rotation: 1, color: C.glass, isTransparent: true, hint: '2층 전망 좋은 큰 창문을 끼워요!' },
      { typeId: '1x4', x: 4, y: 9, z: 8, rotation: 1, color: C.white, hint: '창문 앞 하얀 테라스 난간을 세워요!' },
      { typeId: '2x6', x: 3, y: 12, z: 5, rotation: 1, color: C.red, hint: '빨간 지붕 뒤쪽을 덮어요!' },
      { typeId: '2x6', x: 3, y: 12, z: 7, rotation: 1, color: C.red, hint: '빨간 지붕 앞쪽을 덮어요!' },
      { typeId: '2x4', x: 4, y: 15, z: 6, rotation: 1, color: C.tan, hint: '옥상 위 커다란 피자 도우 간판을 올려요!' },
      { typeId: 'p2x4', x: 4, y: 18, z: 6, rotation: 1, color: C.yellow, hint: '노릇노릇 노란 치즈를 듬뿍 올려요!' },
      { typeId: '1x1', x: 4, y: 19, z: 6, rotation: 0, color: C.red, hint: '빨간 페퍼로니 토핑 1개를 올려요!' },
      { typeId: '1x1', x: 6, y: 19, z: 7, rotation: 0, color: C.red, hint: '빨간 페퍼로니 토핑 2개를 올려요!' },
      { typeId: '1x1', x: 7, y: 19, z: 6, rotation: 0, color: C.green, hint: '향긋한 초록 바질 잎을 올려요!' },
      { typeId: '1x1', x: 11, y: 0, z: 7, rotation: 0, color: C.black, hint: '가게 옆에 배달 스쿠터 뒷바퀴를 놓아요!' },
      { typeId: '1x1', x: 11, y: 0, z: 10, rotation: 0, color: C.black, hint: '배달 스쿠터 앞바퀴를 놓아요!' },
      { typeId: '1x4', x: 11, y: 3, z: 7, rotation: 0, color: C.red, hint: '빨간 배달 스쿠터 차체를 올려요!' },
      { typeId: '1x2', x: 11, y: 6, z: 7, rotation: 0, color: C.yellow, hint: '뒤에 따뜻한 노란 피자 배달통을 실어요!' },
      { typeId: '1x1', x: 11, y: 6, z: 10, rotation: 0, color: C.lightGray, hint: '스쿠터 핸들을 달면 피자 레스토랑 완성!' },
    ],
  },

  // --------------------------------------------------------------------------
  // 16. 마스터 마인크래프트 — 비밀 요새 마을 & 동물 농장 디오라마 (24×24, 34단계)
  // --------------------------------------------------------------------------
  {
    id: 'master-mc-fortress',
    title: '마인크래프트 비밀 요새 마을',
    emoji: '🏰',
    theme: '마인크래프트',
    difficulty: 4,
    boardSize: 24,
    description: '2층 나무 요새와 횃불, 오른쪽 동물 농장(돼지·소·닭), 왼쪽 TNT & 스티브 vs 크리퍼 대결!',
    steps: [
      { typeId: '1x1', x: 7, y: 0, z: 11, rotation: 0, color: C.brown, hint: '요새 앞 왼쪽 통나무 기둥!' },
      { typeId: '1x1', x: 14, y: 0, z: 11, rotation: 0, color: C.brown, hint: '요새 앞 오른쪽 통나무 기둥!' },
      { typeId: '1x1', x: 7, y: 0, z: 6, rotation: 0, color: C.brown, hint: '요새 뒤 왼쪽 통나무 기둥!' },
      { typeId: '1x1', x: 14, y: 0, z: 6, rotation: 0, color: C.brown, hint: '요새 뒤 오른쪽 통나무 기둥!' },
      { typeId: '1x6', x: 8, y: 0, z: 6, rotation: 1, color: C.tan, hint: '1층 뒤쪽 나무 판자 벽!' },
      { typeId: '1x4', x: 7, y: 0, z: 7, rotation: 0, color: C.tan, hint: '1층 왼쪽 나무 벽!' },
      { typeId: '1x4', x: 14, y: 0, z: 7, rotation: 0, color: C.tan, hint: '1층 오른쪽 나무 벽!' },
      { typeId: '1x2', x: 8, y: 0, z: 11, rotation: 1, color: C.tan, hint: '1층 앞 왼쪽 나무 벽!' },
      { typeId: 'door1x2', x: 10, y: 0, z: 11, rotation: 1, color: C.brown, hint: '요새 정문 출입문을 달아요!' },
      { typeId: '1x2', x: 12, y: 0, z: 11, rotation: 1, color: C.tan, hint: '1층 앞 오른쪽 나무 벽!' },
      { typeId: '1x1', x: 8, y: 0, z: 12, rotation: 0, color: C.brown, hint: '정문 왼쪽 횃불 기둥!' },
      { typeId: '1x1', x: 13, y: 0, z: 12, rotation: 0, color: C.brown, hint: '정문 오른쪽 횃불 기둥!' },
      { typeId: '1x1', x: 7, y: 3, z: 11, rotation: 0, color: C.brown, hint: '2단 앞 왼쪽 통나무 기둥!' },
      { typeId: '1x1', x: 14, y: 3, z: 11, rotation: 0, color: C.brown, hint: '2단 앞 오른쪽 통나무 기둥!' },
      { typeId: '1x6', x: 8, y: 3, z: 6, rotation: 1, color: C.tan, hint: '2단 뒤쪽 나무 벽!' },
      { typeId: '1x4', x: 7, y: 3, z: 7, rotation: 0, color: C.glass, isTransparent: true, hint: '왼쪽 마인크래프트 유리창!' },
      { typeId: '1x4', x: 14, y: 3, z: 7, rotation: 0, color: C.glass, isTransparent: true, hint: '오른쪽 마인크래프트 유리창!' },
      { typeId: '1x2', x: 8, y: 3, z: 11, rotation: 1, color: C.tan, hint: '2단 앞 왼쪽 벽!' },
      { typeId: '1x2', x: 12, y: 3, z: 11, rotation: 1, color: C.tan, hint: '2단 앞 오른쪽 벽!' },
      { typeId: '1x1', x: 8, y: 3, z: 12, rotation: 0, color: C.flame, isTransparent: true, hint: '활활! 왼쪽 횃불 불꽃!' },
      { typeId: '1x1', x: 13, y: 3, z: 12, rotation: 0, color: C.flame, isTransparent: true, hint: '활활! 오른쪽 횃불 불꽃!' },
      { typeId: '2x4', x: 7, y: 6, z: 10, rotation: 1, color: C.brown, hint: '2층 나무 천장 앞 왼쪽!' },
      { typeId: '2x4', x: 11, y: 6, z: 10, rotation: 1, color: C.brown, hint: '2층 나무 천장 앞 오른쪽!' },
      { typeId: '2x4', x: 7, y: 6, z: 6, rotation: 1, color: C.brown, hint: '2층 나무 천장 뒤 왼쪽!' },
      { typeId: '2x4', x: 11, y: 6, z: 6, rotation: 1, color: C.brown, hint: '2층 나무 천장 뒤 오른쪽!' },
      { typeId: '2x4', x: 7, y: 6, z: 8, rotation: 1, color: C.lightGray, hint: '옥상 중앙 조약돌 왼쪽!' },
      { typeId: '2x4', x: 11, y: 6, z: 8, rotation: 1, color: C.lightGray, hint: '옥상 중앙 조약돌 오른쪽!' },
      { typeId: '1x2', x: 7, y: 9, z: 11, rotation: 1, color: C.darkGray, hint: '옥상 앞 왼쪽 돌 성벽!' },
      { typeId: '1x2', x: 13, y: 9, z: 11, rotation: 1, color: C.darkGray, hint: '옥상 앞 오른쪽 돌 성벽!' },
      { typeId: 'mc_pig', x: 17, y: 0, z: 8, rotation: 0, color: C.pink, hint: '오른쪽 농장에 귀여운 마크 돼지!' },
      { typeId: 'mc_cow', x: 19, y: 0, z: 11, rotation: 0, color: C.brown, hint: '농장에 마크 얼룩 소!' },
      { typeId: 'mc_tnt', x: 4, y: 0, z: 13, rotation: 0, color: C.red, hint: '왼쪽에 위험한 TNT 폭탄 배치!' },
      { typeId: 'mc_diamond_steve', x: 10, y: 0, z: 15, rotation: 0, color: C.sky, hint: '요새를 지키는 다이아 스티브!' },
      { typeId: 'mc_creeper', x: 6, y: 0, z: 16, rotation: 0, color: C.green, hint: '다가오는 크리퍼까지 놓으면 마크 요새 마을 완성!' },
    ],
  },

  // ==========================================================================
  // 🏙️ 레고 시티 (LEGO City) 24×24 풀 시티 디오라마 조립도 4종!
  // ==========================================================================

  // --------------------------------------------------------------------------
  // 17. 레고 시티 — 버거 광장 & 드라이브스루 거리 (24×24, 고급 26단계)
  // --------------------------------------------------------------------------
  {
    id: 'city-bp-burger-truck',
    title: '시티 버거 광장 & 드라이브스루',
    emoji: '🍔',
    theme: '레고 시티',
    difficulty: 3,
    boardSize: 24,
    description: '사거리 아스팔트 도로, 신호등·가로등, 공원 벤치, 2층 버거 매장, 자동차와 요리사까지 한 판에!',
    steps: [
      { typeId: 'city_road_straight', x: 4, y: 0, z: 14, rotation: 1, color: C.darkGray, hint: '버거 거리 왼쪽 아스팔트 도로를 깔아요!' },
      { typeId: 'city_road_cross', x: 8, y: 0, z: 14, rotation: 0, color: C.darkGray, hint: '가운데 횡단보도 사거리 도로를 깔아요!' },
      { typeId: 'city_road_straight', x: 12, y: 0, z: 14, rotation: 1, color: C.darkGray, hint: '오른쪽 아스팔트 도로를 연결해요!' },
      { typeId: 'city_road_straight', x: 16, y: 0, z: 14, rotation: 1, color: C.darkGray, hint: '끝까지 도로를 쭉 이어줘요!' },
      { typeId: 'city_traffic_light', x: 7, y: 0, z: 13, rotation: 0, color: C.darkGray, hint: '횡단보도 앞에 신호등을 세워요!' },
      { typeId: 'city_streetlight', x: 16, y: 0, z: 13, rotation: 0, color: C.darkGray, hint: '거리 오른쪽에 시티 가로등을 세워요!' },
      { typeId: 'city_hydrant', x: 12, y: 0, z: 13, rotation: 0, color: C.red, hint: '길가에 귀여운 빨간 소화전을 놓아요!' },
      { typeId: '2x6', x: 5, y: 0, z: 6, rotation: 1, color: C.tan, hint: '버거 매장 1층 뒷벽을 세워요!' },
      { typeId: '1x2', x: 5, y: 0, z: 8, rotation: 0, color: C.tan, hint: '매장 왼쪽 벽을 세워요!' },
      { typeId: '1x2', x: 10, y: 0, z: 8, rotation: 0, color: C.tan, hint: '매장 오른쪽 벽을 세워요!' },
      { typeId: 'door1x2', x: 6, y: 0, z: 9, rotation: 1, color: C.red, hint: '버거 매장 빨간 출입문을 달아요!' },
      { typeId: 'window1x2', x: 8, y: 0, z: 9, rotation: 1, color: C.white, hint: '버거 주문 유리 창문을 달아요!' },
      { typeId: '2x6', x: 5, y: 3, z: 6, rotation: 1, color: C.tan, hint: '매장 2단 뒷벽을 올려요!' },
      { typeId: '1x2', x: 5, y: 3, z: 8, rotation: 0, color: C.tan, hint: '2단 왼쪽 벽!' },
      { typeId: '1x2', x: 10, y: 3, z: 8, rotation: 0, color: C.tan, hint: '2단 오른쪽 벽!' },
      { typeId: 'window1x2', x: 8, y: 3, z: 9, rotation: 1, color: C.white, hint: '2단 유리 창문!' },
      { typeId: '2x6', x: 5, y: 6, z: 6, rotation: 1, color: C.red, hint: '버거 매장 빨간 지붕 뒤쪽!' },
      { typeId: '2x6', x: 5, y: 6, z: 8, rotation: 1, color: C.red, hint: '버거 매장 빨간 지붕 앞쪽!' },
      { typeId: 'p2x2', x: 7, y: 9, z: 7, rotation: 0, color: C.tan, hint: '지붕 위 거대 햄버거 간판 — 아랫빵!' },
      { typeId: 'p2x2', x: 7, y: 10, z: 7, rotation: 0, color: C.brown, hint: '두툼한 고기 패티!' },
      { typeId: 'dome2x2', x: 7, y: 11, z: 7, rotation: 0, color: C.orange, hint: '노릇한 햄버거 윗빵 간판 완성!' },
      { typeId: 'tree1x1', x: 14, y: 0, z: 7, rotation: 0, color: C.green, hint: '오른쪽 광장 공원에 소나무를 심어요!' },
      { typeId: 'city_bench', x: 16, y: 0, z: 8, rotation: 0, color: C.brown, hint: '손님이 쉬는 공원 벤치를 놓아요!' },
      { typeId: 'racer_super_blue', x: 14, y: 1, z: 15, rotation: 1, color: C.blue, hint: '도로 위에 파란 드라이브스루 스포츠카!' },
      { typeId: 'fig_chef', x: 9, y: 0, z: 11, rotation: 0, color: C.white, hint: '매장 앞에 요리사 피규어를 세워요!' },
      { typeId: 'fig_kid', x: 16, y: 0, z: 10, rotation: 0, color: C.yellow, hint: '광장에 꼬마 손님을 세우면 버거 광장 완성!' },
    ],
  },

  // --------------------------------------------------------------------------
  // 18. 레고 시티 — 중앙역 & 고속열차 타운 (24×24, 고급 26단계)
  // --------------------------------------------------------------------------
  {
    id: 'city-bp-express-train',
    title: '시티 중앙역 & 고속열차 타운',
    emoji: '🚆',
    theme: '레고 시티',
    difficulty: 3,
    boardSize: 24,
    description: '2량 편성 시티 고속열차, 중앙 기차역사 건물, 앞쪽 도심 도로와 시티 버스·신호등까지!',
    steps: [
      { typeId: 'city_road_straight', x: 4, y: 0, z: 15, rotation: 1, color: C.darkGray, hint: '역 앞 도심 도로 1번을 깔아요!' },
      { typeId: 'city_road_straight', x: 8, y: 0, z: 15, rotation: 1, color: C.darkGray, hint: '역 앞 도심 도로 2번을 연결해요!' },
      { typeId: 'city_road_straight', x: 12, y: 0, z: 15, rotation: 1, color: C.darkGray, hint: '역 앞 도심 도로 3번을 연결해요!' },
      { typeId: 'city_road_straight', x: 16, y: 0, z: 15, rotation: 1, color: C.darkGray, hint: '역 앞 도심 도로 4번을 연결해요!' },
      { typeId: 'city_traffic_light', x: 8, y: 0, z: 14, rotation: 0, color: C.darkGray, hint: '역 광장 앞 신호등을 세워요!' },
      { typeId: 'city_streetlight', x: 15, y: 0, z: 14, rotation: 0, color: C.darkGray, hint: '역 광장 가로등을 세워요!' },
      { typeId: 'city_bench', x: 11, y: 0, z: 13, rotation: 0, color: C.brown, hint: '승객 대기 공원 벤치를 놓아요!' },
      { typeId: '2x6', x: 8, y: 0, z: 8, rotation: 1, color: C.white, hint: '시티 중앙역사 1층 하얀 뒷벽!' },
      { typeId: '1x2', x: 8, y: 0, z: 10, rotation: 0, color: C.white, hint: '역사 왼쪽 벽!' },
      { typeId: '1x2', x: 13, y: 0, z: 10, rotation: 0, color: C.white, hint: '역사 오른쪽 벽!' },
      { typeId: 'door1x2', x: 10, y: 0, z: 11, rotation: 1, color: C.blue, hint: '중앙역 유리 출입문을 달아요!' },
      { typeId: '1x1', x: 9, y: 0, z: 11, rotation: 0, color: C.white, hint: '출입문 왼쪽 벽!' },
      { typeId: '1x1', x: 12, y: 0, z: 11, rotation: 0, color: C.white, hint: '출입문 오른쪽 벽!' },
      { typeId: '2x6', x: 8, y: 3, z: 8, rotation: 1, color: C.white, hint: '역사 2단 뒷벽!' },
      { typeId: '1x2', x: 8, y: 3, z: 10, rotation: 0, color: C.white, hint: '역사 2단 왼쪽 벽!' },
      { typeId: '1x2', x: 13, y: 3, z: 10, rotation: 0, color: C.white, hint: '역사 2단 오른쪽 벽!' },
      { typeId: '2x6', x: 8, y: 6, z: 8, rotation: 1, color: C.blue, hint: '파란색 중앙역 지붕 뒤쪽!' },
      { typeId: '2x6', x: 8, y: 6, z: 10, rotation: 1, color: C.blue, hint: '파란색 중앙역 지붕 앞쪽!' },
      { typeId: 'sign1x2', x: 10, y: 9, z: 11, rotation: 1, color: C.blue, hint: '역사 지붕에 중앙역 간판을 올려요!' },
      { typeId: 'city_train', x: 5, y: 0, z: 4, rotation: 1, color: C.white, hint: '뒤쪽 철길에 시티 고속열차 1호차!' },
      { typeId: 'city_train', x: 12, y: 0, z: 4, rotation: 1, color: C.white, hint: '연결되는 고속열차 2호차!' },
      { typeId: 'city_bus', x: 14, y: 1, z: 16, rotation: 1, color: C.yellow, hint: '역 앞 도로에 노란 시티 버스를 세워요!' },
      { typeId: 'racer_police', x: 5, y: 1, z: 16, rotation: 1, color: C.black, hint: '도로 순찰 중인 경찰 인터셉터!' },
      { typeId: 'tree1x1', x: 5, y: 0, z: 10, rotation: 0, color: C.green, hint: '역사 왼쪽에 가로수 나무!' },
      { typeId: 'fig_police', x: 9, y: 0, z: 13, rotation: 0, color: C.blue, hint: '역 앞을 지키는 경찰관 피규어!' },
      { typeId: 'fig_kid', x: 14, y: 0, z: 13, rotation: 0, color: C.sky, hint: '기차 타러 온 꼬마 승객을 놓으면 중앙역 타운 완성!' },
    ],
  },

  // --------------------------------------------------------------------------
  // 19. 레고 시티 — 해안 구조 본부 & 항구 타운 (24×24, 마스터 28단계)
  // --------------------------------------------------------------------------
  {
    id: 'city-bp-fire-boat',
    title: '시티 해안 구조 본부 & 항구',
    emoji: '🚤',
    theme: '레고 시티',
    difficulty: 4,
    boardSize: 24,
    description: '푸른 바다 위 소방 구조선, 2층 해상 관제탑, 경찰 헬기, 해안 도로 위 119 구급차까지!',
    steps: [
      { typeId: 'p2x4', x: 4, y: 0, z: 15, rotation: 1, color: C.sky, hint: '푸른 앞바다 물결 1번을 깔아요!' },
      { typeId: 'p2x4', x: 8, y: 0, z: 15, rotation: 1, color: C.sky, hint: '푸른 앞바다 물결 2번을 깔아요!' },
      { typeId: 'p2x4', x: 12, y: 0, z: 15, rotation: 1, color: C.sky, hint: '푸른 앞바다 물결 3번을 깔아요!' },
      { typeId: 'p2x4', x: 4, y: 0, z: 17, rotation: 1, color: C.blue, hint: '깊은 파란 바다 1번!' },
      { typeId: 'p2x4', x: 8, y: 0, z: 17, rotation: 1, color: C.blue, hint: '깊은 파란 바다 2번!' },
      { typeId: 'p2x4', x: 12, y: 0, z: 17, rotation: 1, color: C.blue, hint: '깊은 파란 바다 3번!' },
      { typeId: 'city_road_straight', x: 12, y: 0, z: 10, rotation: 1, color: C.darkGray, hint: '항구 해안 도로 1번을 깔아요!' },
      { typeId: 'city_road_straight', x: 16, y: 0, z: 10, rotation: 1, color: C.darkGray, hint: '항구 해안 도로 2번을 연결해요!' },
      { typeId: '2x4', x: 5, y: 0, z: 6, rotation: 1, color: C.white, hint: '해상 구조 관제탑 1층 본체!' },
      { typeId: 'window1x2', x: 6, y: 0, z: 8, rotation: 1, color: C.red, hint: '관제탑 1층 붉은 유리창!' },
      { typeId: '2x4', x: 5, y: 3, z: 6, rotation: 1, color: C.red, hint: '관제탑 2층 빨간 본체!' },
      { typeId: 'window1x2', x: 6, y: 3, z: 8, rotation: 1, color: C.white, hint: '관제탑 2층 바다 전망창!' },
      { typeId: 'p2x4', x: 5, y: 6, z: 6, rotation: 1, color: C.white, hint: '관제탑 옥상 지붕!' },
      { typeId: 'lamp1x1', x: 5, y: 7, z: 7, rotation: 0, color: C.blue, hint: '관제탑 파란 구조 경광등!' },
      { typeId: 'lamp1x1', x: 8, y: 7, z: 7, rotation: 0, color: C.red, hint: '관제탑 빨간 구조 경광등!' },
      { typeId: 'antenna1x1', x: 7, y: 7, z: 6, rotation: 0, color: C.yellow, hint: '해상 레이더 통신 안테나!' },
      { typeId: '2x4', x: 6, y: 1, z: 16, rotation: 1, color: C.red, hint: '바다 위 빨간 소방 구조선 선체!' },
      { typeId: '2x4', x: 6, y: 4, z: 16, rotation: 1, color: C.white, hint: '구조선 하얀 갑판!' },
      { typeId: '1x2', x: 7, y: 7, z: 16, rotation: 1, color: C.glass, isTransparent: true, hint: '구조선 투명 조타실 유리!' },
      { typeId: '1x2', x: 10, y: 4, z: 16, rotation: 1, color: C.glass, isTransparent: true, hint: '쏴아아! 발사되는 파란 소방 물대포!' },
      { typeId: 'p2x4', x: 13, y: 0, z: 5, rotation: 1, color: C.yellow, hint: '오른쪽 부두에 노란 헬기 착륙장!' },
      { typeId: 'city_heli', x: 13, y: 1, z: 5, rotation: 1, color: C.blue, hint: '착륙장 위 경찰 구조 헬리콥터!' },
      { typeId: 'city_ambulance', x: 14, y: 1, z: 11, rotation: 1, color: C.white, hint: '해안 도로에 출동 대기 119 구급차!' },
      { typeId: 'city_streetlight', x: 11, y: 0, z: 10, rotation: 0, color: C.darkGray, hint: '부두를 밝히는 가로등!' },
      { typeId: 'city_hydrant', x: 10, y: 0, z: 8, rotation: 0, color: C.red, hint: '관제탑 앞 빨간 소화전!' },
      { typeId: 'tree1x1', x: 3, y: 0, z: 7, rotation: 0, color: C.green, hint: '해안 공원 소나무!' },
      { typeId: 'fig_fire', x: 9, y: 0, z: 11, rotation: 0, color: C.red, hint: '출동 준비 중인 소방관 피규어!' },
      { typeId: 'fig_doctor', x: 13, y: 0, z: 9, rotation: 0, color: C.white, hint: '의사 선생님까지 세우면 해안 구조 본부 완성!' },
    ],
  },

  // --------------------------------------------------------------------------
  // 20. 레고 시티 — 메가 경찰서 & 도심 사거리 (24×24, 마스터 34단계)
  // --------------------------------------------------------------------------
  {
    id: 'city-bp-police-hq',
    title: '시티 메가 경찰서 & 도심 사거리',
    emoji: '🚔',
    theme: '레고 시티',
    difficulty: 4,
    boardSize: 24,
    description: '4×4 아스팔트 도로 5장 교차로, 신호등·가로등, 2층 경찰서 & 감옥, 경찰차·소방차·헬기 풀세트!',
    steps: [
      { typeId: 'city_road_straight', x: 4, y: 0, z: 14, rotation: 1, color: C.darkGray, hint: '도심 가로 도로 1번을 깔아요!' },
      { typeId: 'city_road_straight', x: 8, y: 0, z: 14, rotation: 1, color: C.darkGray, hint: '도심 가로 도로 2번을 연결해요!' },
      { typeId: 'city_road_cross', x: 12, y: 0, z: 14, rotation: 0, color: C.darkGray, hint: '핵심 횡단보도 사거리 도로!' },
      { typeId: 'city_road_straight', x: 16, y: 0, z: 14, rotation: 1, color: C.darkGray, hint: '오른쪽 가로 도로를 연결해요!' },
      { typeId: 'city_road_straight', x: 12, y: 0, z: 18, rotation: 0, color: C.darkGray, hint: '앞쪽으로 뻗는 세로 도로 연결!' },
      { typeId: 'city_traffic_light', x: 11, y: 0, z: 13, rotation: 0, color: C.darkGray, hint: '사거리 왼쪽 신호등!' },
      { typeId: 'city_traffic_light', x: 16, y: 0, z: 18, rotation: 0, color: C.darkGray, hint: '사거리 앞쪽 신호등!' },
      { typeId: 'city_streetlight', x: 6, y: 0, z: 13, rotation: 0, color: C.darkGray, hint: '경찰서 앞 가로등!' },
      { typeId: 'city_hydrant', x: 9, y: 0, z: 13, rotation: 0, color: C.red, hint: '길가 빨간 소화전!' },
      { typeId: '2x6', x: 4, y: 0, z: 5, rotation: 1, color: C.lightGray, hint: '왼쪽 감옥동 1층 회색 뒷벽!' },
      { typeId: '2x4', x: 10, y: 0, z: 5, rotation: 1, color: C.white, hint: '오른쪽 경찰본부 1층 하얀 뒷벽!' },
      { typeId: '1x2', x: 4, y: 0, z: 7, rotation: 0, color: C.lightGray, hint: '감옥 왼쪽 벽!' },
      { typeId: '1x1', x: 5, y: 0, z: 8, rotation: 0, color: C.darkGray, hint: '감옥 쇠창살 기둥 1!' },
      { typeId: '1x1', x: 7, y: 0, z: 8, rotation: 0, color: C.darkGray, hint: '감옥 쇠창살 기둥 2!' },
      { typeId: '1x2', x: 9, y: 0, z: 7, rotation: 0, color: C.blue, hint: '파란 경찰서 중앙 기둥!' },
      { typeId: 'door1x2', x: 10, y: 0, z: 8, rotation: 1, color: C.blue, hint: '경찰서 본부 2층 높이 출입문!' },
      { typeId: '1x2', x: 13, y: 0, z: 7, rotation: 0, color: C.white, hint: '본부 오른쪽 끝 벽!' },
      { typeId: '2x6', x: 4, y: 3, z: 5, rotation: 1, color: C.lightGray, hint: '감옥동 2단 뒷벽!' },
      { typeId: '2x4', x: 10, y: 3, z: 5, rotation: 1, color: C.white, hint: '본부동 2단 뒷벽!' },
      { typeId: '2x6', x: 4, y: 6, z: 5, rotation: 1, color: C.blue, hint: '2층 파란 경찰 띠 바닥(뒤 왼쪽)!' },
      { typeId: '2x4', x: 10, y: 6, z: 5, rotation: 1, color: C.blue, hint: '2층 파란 경찰 띠 바닥(뒤 오른쪽)!' },
      { typeId: '2x6', x: 4, y: 6, z: 7, rotation: 1, color: C.blue, hint: '2층 파란 경찰 띠 바닥(앞 왼쪽)!' },
      { typeId: '2x4', x: 10, y: 6, z: 7, rotation: 1, color: C.blue, hint: '2층 파란 경찰 띠 바닥(앞 오른쪽)!' },
      { typeId: '2x4', x: 10, y: 9, z: 5, rotation: 1, color: C.white, hint: '2층 지휘실 뒷벽!' },
      { typeId: 'window1x2', x: 10, y: 9, z: 8, rotation: 1, color: C.blue, hint: '2층 지휘실 파란 전망창!' },
      { typeId: '2x4', x: 10, y: 12, z: 5, rotation: 1, color: C.blue, hint: '지휘실 파란 지붕 뒤쪽!' },
      { typeId: '2x4', x: 10, y: 12, z: 7, rotation: 1, color: C.blue, hint: '지휘실 파란 지붕 앞쪽!' },
      { typeId: 'sign1x2', x: 11, y: 15, z: 8, rotation: 1, color: C.blue, hint: '옥상 정면 경찰서 간판!' },
      { typeId: 'lamp1x1', x: 10, y: 15, z: 8, rotation: 0, color: C.blue, hint: '옥상 파란 경광등!' },
      { typeId: 'lamp1x1', x: 13, y: 15, z: 8, rotation: 0, color: C.red, hint: '옥상 빨간 경광등!' },
      { typeId: 'city_heli', x: 15, y: 0, z: 6, rotation: 1, color: C.blue, hint: '경찰서 옆 착륙장에 경찰 헬리콥터!' },
      { typeId: 'racer_police', x: 6, y: 1, z: 15, rotation: 1, color: C.black, hint: '도로 위 출동 중인 경찰 인터셉터!' },
      { typeId: 'city_firetruck', x: 16, y: 1, z: 15, rotation: 1, color: C.red, hint: '지원 출동 온 시티 소방 사다리차!' },
      { typeId: 'fig_police', x: 10, y: 0, z: 11, rotation: 0, color: C.blue, hint: '경찰서 앞 경찰관을 세우면 메가 시티 경찰서 완성!' },
    ],
  },

  // ==========================================================================
  // 🐉 레고 닌자고 (LEGO Ninjago) 공식 인기 세트 스타일 조립도 4종!
  // ==========================================================================

  // --------------------------------------------------------------------------
  // 21. 닌자고 — 카이의 파이어 메카 (Set 70500 스타일, 중급 18단계)
  // --------------------------------------------------------------------------
  {
    id: 'ninjago-bp-fire-mech',
    title: '카이의 파이어 메카 (70500풍)',
    emoji: '🔥',
    theme: '닌자고',
    difficulty: 2,
    description: '선명한 빨강·검정·황금 갑옷과 타오르는 불꽃 대검! 불의 닌자 카이의 대표 메카!',
    steps: [
      { typeId: '1x2', x: 6, y: 0, z: 7, rotation: 0, color: C.black, hint: '검은 강철 왼발을 놓아요!' },
      { typeId: '1x2', x: 9, y: 0, z: 7, rotation: 0, color: C.black, hint: '검은 강철 오른발을 놓아요!' },
      { typeId: '1x2', x: 6, y: 3, z: 7, rotation: 0, color: C.red, hint: '빨간 파이어 왼다리를 올려요!' },
      { typeId: '1x2', x: 9, y: 3, z: 7, rotation: 0, color: C.red, hint: '빨간 파이어 오른다리를 올려요!' },
      { typeId: '2x4', x: 6, y: 6, z: 7, rotation: 1, color: C.black, hint: '검은 메카 허리 관절을 연결해요!' },
      { typeId: '2x4', x: 6, y: 9, z: 7, rotation: 1, color: C.red, hint: '강렬한 빨간 메카 가슴 장갑을 올려요!' },
      { typeId: '1x2', x: 7, y: 9, z: 9, rotation: 1, color: C.yellow, hint: '황금빛 조종석 방패를 가슴에 달아요!' },
      { typeId: '1x2', x: 5, y: 9, z: 7, rotation: 0, color: C.red, hint: '빨간 왼팔을 장착해요!' },
      { typeId: '1x2', x: 10, y: 9, z: 7, rotation: 0, color: C.red, hint: '빨간 오른팔을 장착해요!' },
      { typeId: '1x1', x: 5, y: 12, z: 7, rotation: 0, color: C.yellow, hint: '황금 왼쪽 어깨 갑옷!' },
      { typeId: '1x1', x: 10, y: 12, z: 7, rotation: 0, color: C.yellow, hint: '황금 오른쪽 어깨 갑옷!' },
      { typeId: '1x2', x: 10, y: 9, z: 9, rotation: 0, color: C.flame, isTransparent: true, hint: '화르륵! 오른손 투명 불꽃 대검!' },
      { typeId: '1x1', x: 10, y: 9, z: 11, rotation: 0, color: C.yellow, hint: '불꽃 대검 끝 황금 칼날!' },
      { typeId: '1x1', x: 6, y: 12, z: 6, rotation: 0, color: C.yellow, hint: '등 뒤 왼쪽 닌자 황금 깃발!' },
      { typeId: '1x1', x: 9, y: 12, z: 6, rotation: 0, color: C.yellow, hint: '등 뒤 오른쪽 닌자 황금 깃발!' },
      { typeId: '2x2', x: 7, y: 12, z: 7, rotation: 0, color: C.red, hint: '빨간 사무라이 메카 머리를 올려요!' },
      { typeId: '1x2', x: 7, y: 12, z: 9, rotation: 1, color: C.black, hint: '카리스마 넘치는 검은 바이저 눈!' },
      { typeId: '1x2', x: 7, y: 15, z: 8, rotation: 1, color: C.yellow, hint: '이마에 황금 뿔 장식을 달면 파이어 메카 완성!' },
    ],
  },

  // --------------------------------------------------------------------------
  // 22. 닌자고 — 스핀짓주 수도원 마을 디오라마 (24×24, 고급 26단계)
  // --------------------------------------------------------------------------
  {
    id: 'ninjago-bp-monastery',
    title: '스핀짓주 수도원 마을',
    emoji: '⛩️',
    theme: '닌자고',
    difficulty: 3,
    boardSize: 24,
    description: '수도원 붉은 대문, 전통 수련 도장, 벚꽃 정원, 스핀짓주 팽이, 파이어 메카와 마스터 우·로이드·카이까지!',
    steps: [
      { typeId: '2x6', x: 8, y: 0, z: 6, rotation: 1, color: C.darkGray, hint: '수도원 뒤쪽 회색 돌 기단을 깔아요!' },
      { typeId: '2x6', x: 8, y: 0, z: 8, rotation: 1, color: C.darkGray, hint: '수도원 앞쪽 회색 돌 기단을 깔아요!' },
      { typeId: 'nin_dojo_gate', x: 9, y: 0, z: 16, rotation: 0, color: C.red, hint: '마을 입구에 웅장한 수도원 붉은 대문을 세워요!' },
      { typeId: 'tree1x1', x: 5, y: 0, z: 15, rotation: 0, color: C.pink, hint: '대문 왼쪽에 화사한 분홍 벚꽃 나무!' },
      { typeId: 'tree1x1', x: 16, y: 0, z: 15, rotation: 0, color: C.green, hint: '대문 오른쪽에 멋진 초록 소나무!' },
      { typeId: 'flower1x1', x: 6, y: 0, z: 13, rotation: 0, color: C.pink, hint: '정원에 꽃을 심어요!' },
      { typeId: 'cyl1x1', x: 8, y: 3, z: 9, rotation: 0, color: C.red, hint: '도장 앞 왼쪽 붉은 기둥!' },
      { typeId: 'cyl1x1', x: 13, y: 3, z: 9, rotation: 0, color: C.red, hint: '도장 앞 오른쪽 붉은 기둥!' },
      { typeId: '2x6', x: 8, y: 3, z: 6, rotation: 1, color: C.tan, hint: '베이지색 동양풍 도장 뒷벽!' },
      { typeId: '1x2', x: 10, y: 3, z: 8, rotation: 1, color: C.yellow, hint: '도장 중앙 황금 무기 거치대!' },
      { typeId: 'cyl1x1', x: 8, y: 6, z: 9, rotation: 0, color: C.red, hint: '도장 왼쪽 붉은 기둥 2단!' },
      { typeId: 'cyl1x1', x: 13, y: 6, z: 9, rotation: 0, color: C.red, hint: '도장 오른쪽 붉은 기둥 2단!' },
      { typeId: '2x6', x: 8, y: 6, z: 6, rotation: 1, color: C.tan, hint: '도장 2단 뒷벽!' },
      { typeId: '2x6', x: 8, y: 9, z: 6, rotation: 1, color: C.red, hint: '웅장한 붉은 기와 지붕 뒤쪽!' },
      { typeId: '2x6', x: 8, y: 9, z: 8, rotation: 1, color: C.red, hint: '웅장한 붉은 기와 지붕 앞쪽!' },
      { typeId: '1x2', x: 7, y: 9, z: 8, rotation: 0, color: C.black, hint: '왼쪽으로 뻗은 검은 처마 끝!' },
      { typeId: '1x2', x: 14, y: 9, z: 8, rotation: 0, color: C.black, hint: '오른쪽으로 뻗은 검은 처마 끝!' },
      { typeId: '2x4', x: 9, y: 12, z: 7, rotation: 1, color: C.red, hint: '2단 빨간 탑 지붕!' },
      { typeId: 'cone1x1', x: 9, y: 15, z: 8, rotation: 0, color: C.yellow, hint: '지붕 왼쪽 황금 첨탑!' },
      { typeId: 'cone1x1', x: 12, y: 15, z: 8, rotation: 0, color: C.yellow, hint: '지붕 오른쪽 황금 첨탑!' },
      { typeId: 'nin_spinner', x: 5, y: 0, z: 10, rotation: 0, color: C.green, hint: '앞마당 수련장에 스핀짓주 팽이!' },
      { typeId: 'nin_mech', x: 16, y: 0, z: 9, rotation: 0, color: C.red, hint: '오른쪽에 출격 대기 중인 파이어 메카!' },
      { typeId: 'nin_wu', x: 11, y: 0, z: 12, rotation: 0, color: C.white, hint: '수련을 지도하는 마스터 우 스승님!' },
      { typeId: 'nin_lloyd', x: 9, y: 0, z: 12, rotation: 0, color: C.green, hint: '그린 닌자 로이드!' },
      { typeId: 'nin_kai', x: 13, y: 0, z: 12, rotation: 0, color: C.red, hint: '불의 닌자 카이!' },
      { typeId: 'nin_jay', x: 11, y: 0, z: 14, rotation: 0, color: C.blue, hint: '번개의 닌자 제이까지 세우면 수도원 마을 완성!' },
    ],
  },

  // --------------------------------------------------------------------------
  // 23. 닌자고 — 로이드의 황금 울트라 드래곤 (Set 71774 스타일, 마스터 28단계)
  // --------------------------------------------------------------------------
  {
    id: 'ninjago-bp-golden-dragon',
    title: '황금 울트라 드래곤 (71774풍)',
    emoji: '🐉',
    theme: '닌자고',
    difficulty: 4,
    description: '황금·하양·에메랄드 빛으로 빛나는 거대한 날개와 용의 뿔! 로이드의 전설 드래곤!',
    steps: [
      { typeId: '1x2', x: 5, y: 0, z: 9, rotation: 0, color: C.yellow, hint: '황금 왼쪽 앞발을 놓아요!' },
      { typeId: '1x2', x: 10, y: 0, z: 9, rotation: 0, color: C.yellow, hint: '황금 오른쪽 앞발을 놓아요!' },
      { typeId: '1x2', x: 5, y: 0, z: 5, rotation: 0, color: C.yellow, hint: '황금 왼쪽 뒷발을 놓아요!' },
      { typeId: '1x2', x: 10, y: 0, z: 5, rotation: 0, color: C.yellow, hint: '황금 오른쪽 뒷발을 놓아요!' },
      { typeId: '1x2', x: 5, y: 3, z: 9, rotation: 0, color: C.white, hint: '하얀 왼쪽 앞다리 갑옷!' },
      { typeId: '1x2', x: 10, y: 3, z: 9, rotation: 0, color: C.white, hint: '하얀 오른쪽 앞다리 갑옷!' },
      { typeId: '1x2', x: 5, y: 3, z: 5, rotation: 0, color: C.white, hint: '하얀 왼쪽 뒷다리 갑옷!' },
      { typeId: '1x2', x: 10, y: 3, z: 5, rotation: 0, color: C.white, hint: '하얀 오른쪽 뒷다리 갑옷!' },
      { typeId: '2x6', x: 5, y: 6, z: 8, rotation: 1, color: C.yellow, hint: '거대한 황금 드래곤 가슴 몸통!' },
      { typeId: '2x6', x: 5, y: 6, z: 5, rotation: 1, color: C.yellow, hint: '거대한 황금 드래곤 허리 몸통!' },
      { typeId: '1x4', x: 6, y: 6, z: 7, rotation: 1, color: C.green, hint: '로이드의 에메랄드 초록 에너지 심장!' },
      { typeId: '2x4', x: 7, y: 6, z: 1, rotation: 0, color: C.yellow, hint: '뒤로 길게 뻗은 황금 드래곤 꼬리!' },
      { typeId: 'cone1x1', x: 7, y: 9, z: 1, rotation: 0, color: C.white, hint: '꼬리 끝 날카로운 칼날 장식!' },
      { typeId: '2x4', x: 6, y: 9, z: 6, rotation: 1, color: C.white, hint: '등 위 하얀 드래곤 안장(로이드 좌석)!' },
      { typeId: 'p2x4', x: 1, y: 9, z: 7, rotation: 1, color: C.yellow, hint: '왼쪽으로 활짝 펼친 1단 황금 날개!' },
      { typeId: 'p2x4', x: 11, y: 9, z: 7, rotation: 1, color: C.yellow, hint: '오른쪽으로 활짝 펼친 1단 황금 날개!' },
      { typeId: 'p2x4', x: 1, y: 10, z: 6, rotation: 1, color: C.white, hint: '왼쪽 하얀 깃털 날개 장식!' },
      { typeId: 'p2x4', x: 11, y: 10, z: 6, rotation: 1, color: C.white, hint: '오른쪽 하얀 깃털 날개 장식!' },
      { typeId: '1x2', x: 1, y: 11, z: 7, rotation: 1, color: C.green, hint: '왼쪽 날개 끝 에메랄드 빛!' },
      { typeId: '1x2', x: 13, y: 11, z: 7, rotation: 1, color: C.green, hint: '오른쪽 날개 끝 에메랄드 빛!' },
      { typeId: '2x2', x: 7, y: 9, z: 9, rotation: 0, color: C.yellow, hint: '위로 솟은 황금 드래곤 목!' },
      { typeId: '2x2', x: 7, y: 12, z: 10, rotation: 0, color: C.yellow, hint: '앞으로 뻗은 늠름한 용의 턱!' },
      { typeId: '1x2', x: 7, y: 12, z: 12, rotation: 1, color: C.white, hint: '입 앞쪽 하얀 용의 이빨!' },
      { typeId: '2x4', x: 7, y: 15, z: 10, rotation: 0, color: C.yellow, hint: '황금 울트라 드래곤의 위엄 있는 머리!' },
      { typeId: '1x1', x: 7, y: 18, z: 12, rotation: 0, color: C.lime, hint: '번쩍이는 왼쪽 초록 용의 눈!' },
      { typeId: '1x1', x: 8, y: 18, z: 12, rotation: 0, color: C.lime, hint: '번쩍이는 오른쪽 초록 용의 눈!' },
      { typeId: 'cone1x1', x: 7, y: 18, z: 10, rotation: 0, color: C.white, hint: '왼쪽 날카로운 용의 뿔!' },
      { typeId: 'cone1x1', x: 8, y: 18, z: 10, rotation: 0, color: C.white, hint: '오른쪽 용의 뿔을 올리면 황금 울트라 드래곤 완성!' },
    ],
  },

  // --------------------------------------------------------------------------
  // 24. 닌자고 — 데스티니 바운티 항구 & 드래곤 결전 디오라마 (24×24, 마스터 32단계)
  // --------------------------------------------------------------------------
  {
    id: 'ninjago-bp-destiny-bounty',
    title: '데스티니 바운티 항구 & 결전',
    emoji: '⛵',
    theme: '닌자고',
    difficulty: 4,
    boardSize: 24,
    description: '데스티니 바운티 드래곤 전함, 오른쪽 황금 드래곤, 왼쪽 수도원 부두와 로이드 vs 4팔 가마돈 결전!',
    steps: [
      { typeId: '2x4', x: 8, y: 0, z: 6, rotation: 1, color: C.brown, hint: '전함 뒤쪽 갈색 나무 선체!' },
      { typeId: '2x4', x: 8, y: 0, z: 8, rotation: 1, color: C.brown, hint: '중앙 뒤쪽 갈색 선체!' },
      { typeId: '2x4', x: 8, y: 0, z: 10, rotation: 1, color: C.brown, hint: '중앙 앞쪽 갈색 선체!' },
      { typeId: '2x4', x: 8, y: 0, z: 12, rotation: 1, color: C.brown, hint: '앞쪽 갈색 선체!' },
      { typeId: '1x2', x: 9, y: 0, z: 14, rotation: 1, color: C.yellow, hint: '황금 뱃머리 받침!' },
      { typeId: '1x6', x: 7, y: 3, z: 7, rotation: 0, color: C.red, hint: '왼쪽 붉은 전함 난간 벽!' },
      { typeId: '1x6', x: 12, y: 3, z: 7, rotation: 0, color: C.red, hint: '오른쪽 붉은 전함 난간 벽!' },
      { typeId: '2x4', x: 8, y: 3, z: 6, rotation: 1, color: C.brown, hint: '선미 1층 갑판!' },
      { typeId: '2x4', x: 8, y: 3, z: 8, rotation: 1, color: C.tan, hint: '중앙 나무 갑판!' },
      { typeId: '2x4', x: 8, y: 3, z: 10, rotation: 1, color: C.tan, hint: '앞쪽 나무 갑판!' },
      { typeId: '2x4', x: 8, y: 3, z: 12, rotation: 1, color: C.red, hint: '뱃머리 붉은 갑판 장식!' },
      { typeId: '2x2', x: 9, y: 3, z: 14, rotation: 0, color: C.yellow, hint: '황금 드래곤 뱃머리 선수상!' },
      { typeId: 'cone1x1', x: 9, y: 6, z: 14, rotation: 0, color: C.yellow, hint: '드래곤 선수상 왼쪽 뿔!' },
      { typeId: 'cone1x1', x: 10, y: 6, z: 14, rotation: 0, color: C.yellow, hint: '드래곤 선수상 오른쪽 뿔!' },
      { typeId: '2x4', x: 8, y: 6, z: 6, rotation: 1, color: C.tan, hint: '선미 2층 동양식 선실!' },
      { typeId: 'window1x2', x: 9, y: 6, z: 8, rotation: 1, color: C.red, hint: '선실 정면 붉은 창문!' },
      { typeId: '2x4', x: 8, y: 9, z: 6, rotation: 1, color: C.red, hint: '선실 붉은 기와 지붕!' },
      { typeId: '1x4', x: 8, y: 9, z: 8, rotation: 1, color: C.black, hint: '지붕 앞 검은 기와 처마!' },
      { typeId: 'cyl1x1', x: 9, y: 6, z: 11, rotation: 0, color: C.brown, hint: '중앙 나무 돛대 1단!' },
      { typeId: 'cyl1x1', x: 9, y: 9, z: 11, rotation: 0, color: C.brown, hint: '나무 돛대 2단!' },
      { typeId: 'cyl1x1', x: 9, y: 12, z: 11, rotation: 0, color: C.brown, hint: '나무 돛대 3단!' },
      { typeId: '1x6', x: 7, y: 9, z: 12, rotation: 1, color: C.white, hint: '하얀 대형 돛 1단!' },
      { typeId: '1x6', x: 7, y: 12, z: 12, rotation: 1, color: C.red, hint: '붉은 드래곤 문양 대형 돛 2단!' },
      { typeId: '1x4', x: 8, y: 15, z: 12, rotation: 1, color: C.yellow, hint: '돛대 꼭대기 황금 가로대!' },
      { typeId: 'lamp1x1', x: 7, y: 6, z: 12, rotation: 0, color: C.flame, hint: '갑판 왼쪽 붉은 등불!' },
      { typeId: 'lamp1x1', x: 12, y: 6, z: 12, rotation: 0, color: C.flame, hint: '갑판 오른쪽 붉은 등불!' },
      { typeId: 'nin_dragon', x: 16, y: 0, z: 9, rotation: 0, color: C.yellow, hint: '전함 오른쪽에 날아오른 황금 드래곤!' },
      { typeId: 'nin_dojo_gate', x: 2, y: 0, z: 8, rotation: 0, color: C.red, hint: '왼쪽 항구 부두에 붉은 수도원 대문!' },
      { typeId: 'nin_lloyd', x: 3, y: 0, z: 11, rotation: 0, color: C.green, hint: '부두를 지키는 그린 닌자 로이드!' },
      { typeId: 'nin_zane', x: 5, y: 0, z: 11, rotation: 0, color: C.white, hint: '얼음의 닌자 쟌!' },
      { typeId: 'nin_cole', x: 4, y: 0, z: 13, rotation: 0, color: C.black, hint: '흙의 닌자 콜!' },
      { typeId: 'nin_garmadon', x: 14, y: 0, z: 16, rotation: 0, color: C.black, hint: '4팔 어둠의 제왕 가마돈까지 놓으면 항구 결전 완성!' },
    ],
  },

  // ==========================================================================
  // 🌟 전 세계 레고 전설 시리즈 24×24 디오라마 6종 추가!
  // ==========================================================================

  // --------------------------------------------------------------------------
  // 25. 히어로 — 어벤져스 타워 & 뉴욕 거리 (Set 76269풍, 24×24 마스터 32단계)
  // --------------------------------------------------------------------------
  {
    id: 'hero-bp-avengers-tower',
    title: '어벤져스 타워 & 뉴욕 거리 (76269풍)',
    emoji: '🦸',
    theme: '히어로',
    difficulty: 4,
    boardSize: 24,
    description: '진한 회색 철골과 반짝이는 유리 4층 초고층 어벤져스 타워, 뉴욕 도로, 아이언맨·토르 vs 로키 대결!',
    steps: [
      { typeId: 'city_road_straight', x: 4, y: 0, z: 15, rotation: 1, color: C.darkGray, hint: '뉴욕 맨해튼 도로 1번을 깔아요!' },
      { typeId: 'city_road_straight', x: 8, y: 0, z: 15, rotation: 1, color: C.darkGray, hint: '뉴욕 맨해튼 도로 2번을 연결해요!' },
      { typeId: 'city_road_straight', x: 12, y: 0, z: 15, rotation: 1, color: C.darkGray, hint: '뉴욕 맨해튼 도로 3번을 연결해요!' },
      { typeId: 'city_road_straight', x: 16, y: 0, z: 15, rotation: 1, color: C.darkGray, hint: '뉴욕 맨해튼 도로 4번을 연결해요!' },
      { typeId: 'city_traffic_light', x: 7, y: 0, z: 14, rotation: 0, color: C.darkGray, hint: '뉴욕 거리 신호등을 세워요!' },
      { typeId: 'city_streetlight', x: 16, y: 0, z: 14, rotation: 0, color: C.darkGray, hint: '뉴욕 거리 가로등을 세워요!' },
      { typeId: '2x6', x: 8, y: 0, z: 6, rotation: 1, color: C.darkGray, hint: '어벤져스 타워 1층 회색 강철 뒷벽!' },
      { typeId: '1x2', x: 8, y: 0, z: 8, rotation: 0, color: C.darkGray, hint: '1층 왼쪽 강철 기둥!' },
      { typeId: '1x2', x: 13, y: 0, z: 8, rotation: 0, color: C.darkGray, hint: '1층 오른쪽 강철 기둥!' },
      { typeId: 'door1x2', x: 10, y: 0, z: 9, rotation: 1, color: C.sky, hint: '타워 로비 유리 출입문을 달아요!' },
      { typeId: '2x6', x: 8, y: 3, z: 6, rotation: 1, color: C.darkGray, hint: '2층 강철 뒷벽!' },
      { typeId: '1x4', x: 9, y: 6, z: 9, rotation: 1, color: C.glass, isTransparent: true, hint: '3층 반짝이는 전면 유리벽!' },
      { typeId: '2x6', x: 8, y: 6, z: 6, rotation: 1, color: C.darkGray, hint: '3층 강철 뒷벽!' },
      { typeId: '1x2', x: 8, y: 6, z: 8, rotation: 0, color: C.darkGray, hint: '3층 왼쪽 기둥!' },
      { typeId: '1x2', x: 13, y: 6, z: 8, rotation: 0, color: C.darkGray, hint: '3층 오른쪽 기둥!' },
      { typeId: '2x6', x: 8, y: 9, z: 6, rotation: 1, color: C.darkGray, hint: '4층 강철 뒷벽!' },
      { typeId: '1x4', x: 9, y: 9, z: 9, rotation: 1, color: C.glass, isTransparent: true, hint: '4층 투명 유리 전망창!' },
      { typeId: '2x4', x: 9, y: 12, z: 6, rotation: 1, color: C.lightGray, hint: '어벤져스 퀸젯 이착륙 데크!' },
      { typeId: '1x4', x: 9, y: 12, z: 8, rotation: 1, color: C.glass, isTransparent: true, hint: '5층 하늘빛 유리 전망대!' },
      { typeId: '2x4', x: 9, y: 15, z: 6, rotation: 1, color: C.darkGray, hint: '최상층 펜트하우스 본체!' },
      { typeId: '1x2', x: 10, y: 15, z: 8, rotation: 1, color: C.sky, hint: '타워 정면 빛나는 어벤져스 A 심볼!' },
      { typeId: '2x4', x: 9, y: 18, z: 6, rotation: 1, color: C.lightGray, hint: '타워 경사 꼭대기 지붕!' },
      { typeId: 'antenna1x1', x: 10, y: 21, z: 7, rotation: 0, color: C.sky, hint: '초고층 어벤져스 타워 첨탑 안테나!' },
      { typeId: 'racer_police', x: 5, y: 1, z: 16, rotation: 1, color: C.black, hint: '뉴욕 도로에 출동한 경찰차!' },
      { typeId: 'city_bus', x: 14, y: 1, z: 16, rotation: 1, color: C.yellow, hint: '뉴욕 옐로우 시티 버스!' },
      { typeId: 'tree1x1', x: 5, y: 0, z: 8, rotation: 0, color: C.green, hint: '타워 옆 센트럴파크 나무!' },
      { typeId: 'hero_ironman', x: 11, y: 15, z: 9, rotation: 0, color: C.red, hint: '타워 발코니에서 날아오르는 아이언맨!' },
      { typeId: 'hero_falcon_cap', x: 9, y: 0, z: 12, rotation: 0, color: C.blue, hint: '방패를 든 팔콘 캡틴!' },
      { typeId: 'hero_thor_storm', x: 11, y: 0, z: 12, rotation: 0, color: C.red, hint: '스톰브레이커를 든 번개 토르!' },
      { typeId: 'hero_spiderman', x: 13, y: 0, z: 12, rotation: 0, color: C.red, hint: '친절한 이웃 스파이더맨!' },
      { typeId: 'hero_loki', x: 15, y: 0, z: 11, rotation: 0, color: C.green, hint: '황금 뿔 투구 로키 등장!' },
      { typeId: 'hero_doom', x: 6, y: 0, z: 11, rotation: 0, color: C.green, hint: '닥터 둠까지 배치하면 어벤져스 타워 결전 완성!' },
    ],
  },

  // --------------------------------------------------------------------------
  // 26. 레이서 — F1 그랑프리 서킷 & 피트스톱 (Set 60443풍, 24×24 고급 26단계)
  // --------------------------------------------------------------------------
  {
    id: 'racer-bp-f1-circuit',
    title: 'F1 그랑프리 서킷 & 피트스톱 (60443풍)',
    emoji: '🏎️',
    theme: '레이서',
    difficulty: 3,
    boardSize: 24,
    description: '결승선 아치, 서킷 배리어, F1 피트스톱 정비소, 레드 F1·블루 슈퍼카·랠리카와 드라이버까지!',
    steps: [
      { typeId: 'city_road_straight', x: 4, y: 0, z: 13, rotation: 1, color: C.darkGray, hint: 'F1 그랑프리 서킷 직선 트랙 1번!' },
      { typeId: 'city_road_straight', x: 8, y: 0, z: 13, rotation: 1, color: C.darkGray, hint: '그랑프리 서킷 트랙 2번!' },
      { typeId: 'city_road_straight', x: 12, y: 0, z: 13, rotation: 1, color: C.darkGray, hint: '그랑프리 서킷 트랙 3번!' },
      { typeId: 'city_road_straight', x: 16, y: 0, z: 13, rotation: 1, color: C.darkGray, hint: '그랑프리 서킷 트랙 4번!' },
      { typeId: 'racer_arch', x: 10, y: 1, z: 13, rotation: 1, color: C.white, hint: '트랙 위에 체크무늬 결승선 아치 & 출발 신호등!' },
      { typeId: 'racer_barrier', x: 5, y: 0, z: 18, rotation: 0, color: C.red, hint: '트랙 앞쪽 안전 배리어 1번!' },
      { typeId: 'racer_barrier', x: 10, y: 0, z: 18, rotation: 0, color: C.red, hint: '트랙 앞쪽 안전 배리어 2번!' },
      { typeId: 'racer_barrier', x: 15, y: 0, z: 18, rotation: 0, color: C.red, hint: '트랙 앞쪽 안전 배리어 3번!' },
      { typeId: '2x6', x: 6, y: 0, z: 5, rotation: 1, color: C.white, hint: 'F1 피트스톱 정비소 1층 뒷벽!' },
      { typeId: '2x4', x: 12, y: 0, z: 5, rotation: 1, color: C.white, hint: '피트스톱 오른쪽 뒷벽!' },
      { typeId: '1x2', x: 6, y: 0, z: 7, rotation: 0, color: C.red, hint: '정비소 왼쪽 빨간 기둥!' },
      { typeId: '1x2', x: 15, y: 0, z: 7, rotation: 0, color: C.red, hint: '정비소 오른쪽 빨간 기둥!' },
      { typeId: 'console1x2', x: 10, y: 0, z: 7, rotation: 1, color: C.darkGray, hint: '정비소 안 레이싱 컴퓨터 계기판!' },
      { typeId: '2x6', x: 6, y: 3, z: 5, rotation: 1, color: C.white, hint: '피트스톱 2단 뒷벽!' },
      { typeId: '2x4', x: 12, y: 3, z: 5, rotation: 1, color: C.white, hint: '피트스톱 2단 오른쪽 뒷벽!' },
      { typeId: '1x2', x: 6, y: 3, z: 7, rotation: 0, color: C.red, hint: '왼쪽 기둥 2단!' },
      { typeId: '1x2', x: 15, y: 3, z: 7, rotation: 0, color: C.red, hint: '오른쪽 기둥 2단!' },
      { typeId: '2x6', x: 6, y: 6, z: 5, rotation: 1, color: C.red, hint: '페라리풍 빨간 피트 지붕 왼쪽!' },
      { typeId: '2x4', x: 12, y: 6, z: 5, rotation: 1, color: C.red, hint: '빨간 피트 지붕 오른쪽!' },
      { typeId: '2x6', x: 6, y: 6, z: 7, rotation: 1, color: C.black, hint: '앞쪽 카본 블랙 지붕 왼쪽!' },
      { typeId: '2x4', x: 12, y: 6, z: 7, rotation: 1, color: C.black, hint: '앞쪽 카본 블랙 지붕 오른쪽!' },
      { typeId: 'racer_f1_red', x: 5, y: 1, z: 14, rotation: 1, color: C.red, hint: '결승선을 향해 질주하는 레드 F1 머신!' },
      { typeId: 'racer_super_blue', x: 14, y: 1, z: 14, rotation: 1, color: C.blue, hint: '바짝 추격하는 블루 터보 슈퍼카!' },
      { typeId: 'racer_rally_yellow', x: 8, y: 0, z: 9, rotation: 1, color: C.yellow, hint: '피트스톱에서 타이어 교체 중인 옐로우 랠리카!' },
      { typeId: 'racer_driver_red', x: 13, y: 0, z: 10, rotation: 0, color: C.red, hint: '우승 트로피를 든 레드 드라이버!' },
      { typeId: 'racer_driver_blue', x: 17, y: 0, z: 11, rotation: 0, color: C.blue, hint: '체크 깃발을 흔드는 블루 드라이버까지 놓으면 서킷 완성!' },
    ],
  },

  // --------------------------------------------------------------------------
  // 27. 해적·성 — 해적 보물섬 & 엘도라도 요새 (Set 10320풍, 24×24 고급 26단계)
  // --------------------------------------------------------------------------
  {
    id: 'pirate-bp-eldorado',
    title: '해적 보물섬 & 엘도라도 요새 (10320풍)',
    emoji: '🏴‍☠️',
    theme: '해적·성',
    difficulty: 3,
    boardSize: 24,
    description: '푸른 카리브해, 황금 모래 해변, 하얀 엘도라도 요새 탑, 보물 상자와 해적 선장·원숭이!',
    steps: [
      { typeId: 'p2x4', x: 4, y: 0, z: 15, rotation: 1, color: C.sky, hint: '푸른 카리브해 바다 1번!' },
      { typeId: 'p2x4', x: 8, y: 0, z: 15, rotation: 1, color: C.sky, hint: '푸른 카리브해 바다 2번!' },
      { typeId: 'p2x4', x: 12, y: 0, z: 15, rotation: 1, color: C.sky, hint: '푸른 카리브해 바다 3번!' },
      { typeId: 'p2x4', x: 16, y: 0, z: 15, rotation: 1, color: C.sky, hint: '푸른 카리브해 바다 4번!' },
      { typeId: 'p2x4', x: 6, y: 0, z: 11, rotation: 1, color: C.tan, hint: '황금빛 모래 해변 왼쪽!' },
      { typeId: 'p2x4', x: 10, y: 0, z: 11, rotation: 1, color: C.tan, hint: '황금빛 모래 해변 중앙!' },
      { typeId: 'p2x4', x: 14, y: 0, z: 11, rotation: 1, color: C.tan, hint: '황금빛 모래 해변 오른쪽!' },
      { typeId: '2x6', x: 8, y: 0, z: 6, rotation: 1, color: C.lightGray, hint: '요새 아래 회색 바위 절벽!' },
      { typeId: '2x6', x: 8, y: 0, z: 8, rotation: 1, color: C.lightGray, hint: '요새 앞쪽 회색 바위 절벽!' },
      { typeId: '2x6', x: 8, y: 3, z: 6, rotation: 1, color: C.white, hint: '하얀 엘도라도 요새 벽 뒤쪽!' },
      { typeId: '1x2', x: 8, y: 3, z: 8, rotation: 0, color: C.white, hint: '요새 왼쪽 흰 벽!' },
      { typeId: '1x2', x: 13, y: 3, z: 8, rotation: 0, color: C.white, hint: '요새 오른쪽 흰 벽!' },
      { typeId: 'door1x2', x: 10, y: 3, z: 9, rotation: 1, color: C.brown, hint: '요새 튼튼한 나무 대문!' },
      { typeId: '2x4', x: 9, y: 6, z: 6, rotation: 1, color: C.white, hint: '2층 하얀 감시탑!' },
      { typeId: '2x4', x: 9, y: 9, z: 6, rotation: 1, color: C.red, hint: '엘도라도 시그니처 붉은 지붕!' },
      { typeId: 'cone1x1', x: 10, y: 12, z: 7, rotation: 0, color: C.yellow, hint: '감시탑 꼭대기 황금 깃대!' },
      { typeId: '2x4', x: 10, y: 1, z: 15, rotation: 1, color: C.brown, hint: '바다에 떠 있는 갈색 해적 보트!' },
      { typeId: 'cyl1x1', x: 11, y: 4, z: 15, rotation: 0, color: C.brown, hint: '해적 보트 나무 돛대!' },
      { typeId: '1x2', x: 11, y: 7, z: 15, rotation: 1, color: C.black, hint: '검은 해적 깃발 돛!' },
      { typeId: '1x2', x: 15, y: 1, z: 11, rotation: 1, color: C.yellow, hint: '모래 해변에 숨겨진 황금 보물 상자!' },
      { typeId: 'tree1x1', x: 5, y: 0, z: 9, rotation: 0, color: C.green, hint: '보물섬 열대 야자 나무 1!' },
      { typeId: 'tree1x1', x: 17, y: 0, z: 9, rotation: 0, color: C.lime, hint: '보물섬 열대 야자 나무 2!' },
      { typeId: 'flower1x1', x: 7, y: 1, z: 12, rotation: 0, color: C.orange, hint: '해변 열대 꽃!' },
      { typeId: 'cmf_pirate', x: 13, y: 1, z: 12, rotation: 0, color: C.red, hint: '보물을 찾는 해적 선장!' },
      { typeId: 'ani_monkey', x: 16, y: 1, z: 12, rotation: 0, color: C.brown, hint: '보물 옆 귀여운 원숭이!' },
      { typeId: 'ani_parrot', x: 7, y: 0, z: 8, rotation: 0, color: C.red, hint: '해적의 친구 빨간 앵무새까지 놓으면 보물섬 완성!' },
    ],
  },

  // --------------------------------------------------------------------------
  // 28. 해적·성 — 사자 기사의 중세 성 (Set 10305풍, 24×24 마스터 30단계)
  // --------------------------------------------------------------------------
  {
    id: 'castle-bp-lion-knights',
    title: '사자 기사의 중세 성 (10305풍)',
    emoji: '🏰',
    theme: '해적·성',
    difficulty: 4,
    boardSize: 24,
    description: '쌍둥이 돌 망루, 나무 다리, 붉은 깃발과 황금 왕·공주님·중세 기사·마법사·드래곤까지!',
    steps: [
      { typeId: '2x4', x: 5, y: 0, z: 7, rotation: 0, color: C.lightGray, hint: '왼쪽 성채 망루 1층 돌벽!' },
      { typeId: '2x4', x: 15, y: 0, z: 7, rotation: 0, color: C.lightGray, hint: '오른쪽 성채 망루 1층 돌벽!' },
      { typeId: '2x6', x: 8, y: 0, z: 6, rotation: 1, color: C.lightGray, hint: '성 안쪽 뒷벽 1층!' },
      { typeId: '1x2', x: 7, y: 0, z: 10, rotation: 1, color: C.darkGray, hint: '성문 왼쪽 돌 기둥!' },
      { typeId: '1x2', x: 13, y: 0, z: 10, rotation: 1, color: C.darkGray, hint: '성문 오른쪽 돌 기둥!' },
      { typeId: 'p2x4', x: 9, y: 0, z: 11, rotation: 1, color: C.brown, hint: '성문 앞 튼튼한 나무 도개교 다리!' },
      { typeId: '2x4', x: 5, y: 3, z: 7, rotation: 0, color: C.lightGray, hint: '왼쪽 망루 2층 돌벽!' },
      { typeId: '2x4', x: 15, y: 3, z: 7, rotation: 0, color: C.lightGray, hint: '오른쪽 망루 2층 돌벽!' },
      { typeId: '2x6', x: 8, y: 3, z: 6, rotation: 1, color: C.lightGray, hint: '성 뒷벽 2층!' },
      { typeId: '1x2', x: 7, y: 3, z: 10, rotation: 1, color: C.darkGray, hint: '성문 왼쪽 기둥 2단!' },
      { typeId: '1x2', x: 13, y: 3, z: 10, rotation: 1, color: C.darkGray, hint: '성문 오른쪽 기둥 2단!' },
      { typeId: '2x6', x: 8, y: 6, z: 9, rotation: 1, color: C.darkGray, hint: '성문 위를 잇는 튼튼한 성벽 다리!' },
      { typeId: '2x4', x: 5, y: 6, z: 7, rotation: 0, color: C.lightGray, hint: '왼쪽 망루 3층!' },
      { typeId: '2x4', x: 15, y: 6, z: 7, rotation: 0, color: C.lightGray, hint: '오른쪽 망루 3층!' },
      { typeId: '2x2', x: 5, y: 9, z: 8, rotation: 0, color: C.darkGray, hint: '왼쪽 망루 꼭대기 성가퀴!' },
      { typeId: '2x2', x: 15, y: 9, z: 8, rotation: 0, color: C.darkGray, hint: '오른쪽 망루 꼭대기 성가퀴!' },
      { typeId: 'cone1x1', x: 5, y: 12, z: 8, rotation: 0, color: C.red, hint: '왼쪽 탑 붉은 사자 기사단 깃발!' },
      { typeId: 'cone1x1', x: 16, y: 12, z: 8, rotation: 0, color: C.blue, hint: '오른쪽 탑 파란 왕실 깃발!' },
      { typeId: '1x2', x: 10, y: 9, z: 10, rotation: 1, color: C.yellow, hint: '성문 위 황금 사자 문장!' },
      { typeId: 'tree1x1', x: 3, y: 0, z: 13, rotation: 0, color: C.green, hint: '성 바깥 왼쪽 숲 소나무!' },
      { typeId: 'tree1x1', x: 19, y: 0, z: 13, rotation: 0, color: C.green, hint: '성 바깥 오른쪽 숲 소나무!' },
      { typeId: 'flower1x1', x: 4, y: 0, z: 15, rotation: 0, color: C.yellow, hint: '성 앞 들꽃!' },
      { typeId: 'cmf_king', x: 10, y: 0, z: 8, rotation: 0, color: C.blue, hint: '성 안뜰의 황금 왕!' },
      { typeId: 'cmf_princess', x: 12, y: 0, z: 8, rotation: 0, color: C.pink, hint: '아름다운 공주님!' },
      { typeId: 'cmf_knight', x: 8, y: 0, z: 14, rotation: 0, color: C.lightGray, hint: '다리를 지키는 중세 기사 1!' },
      { typeId: 'cmf_knight', x: 13, y: 0, z: 14, rotation: 0, color: C.lightGray, hint: '다리를 지키는 중세 기사 2!' },
      { typeId: 'cmf_wizard', x: 10, y: 9, z: 9, rotation: 0, color: C.blue, hint: '성벽 위에서 마법을 쓰는 마법사!' },
      { typeId: 'mc_horse', x: 6, y: 0, z: 15, rotation: 0, color: C.brown, hint: '기사의 늠름한 말!' },
      { typeId: 'nin_dragon', x: 17, y: 0, z: 15, rotation: 0, color: C.yellow, hint: '성을 찾아온 황금 드래곤까지 놓으면 중세 성 완성!' },
    ],
  },

  // --------------------------------------------------------------------------
  // 29. 레고 시티 — 초대형 공사장 & 크레인 타운 (Set 60409풍, 24×24 고급 26단계)
  // --------------------------------------------------------------------------
  {
    id: 'city-bp-construction',
    title: '시티 초대형 공사장 & 크레인 (60409풍)',
    emoji: '🏗️',
    theme: '레고 시티',
    difficulty: 3,
    boardSize: 24,
    description: '높이 솟은 주황·검정 타워 크레인, 공사 중인 빌딩, 공사 포크레인, 안전 배리어와 도로까지!',
    steps: [
      { typeId: 'city_road_straight', x: 4, y: 0, z: 15, rotation: 1, color: C.darkGray, hint: '공사장 앞 도로 1번!' },
      { typeId: 'city_road_straight', x: 8, y: 0, z: 15, rotation: 1, color: C.darkGray, hint: '공사장 앞 도로 2번!' },
      { typeId: 'city_road_straight', x: 12, y: 0, z: 15, rotation: 1, color: C.darkGray, hint: '공사장 앞 도로 3번!' },
      { typeId: 'city_road_straight', x: 16, y: 0, z: 15, rotation: 1, color: C.darkGray, hint: '공사장 앞 도로 4번!' },
      { typeId: 'racer_barrier', x: 6, y: 0, z: 14, rotation: 0, color: C.red, hint: '공사장 안전 펜스 & 라바콘 1!' },
      { typeId: 'racer_barrier', x: 14, y: 0, z: 14, rotation: 0, color: C.red, hint: '공사장 안전 펜스 & 라바콘 2!' },
      { typeId: '2x2', x: 6, y: 0, z: 7, rotation: 0, color: C.black, hint: '타워 크레인 묵직한 검은 받침대!' },
      { typeId: '2x2', x: 6, y: 3, z: 7, rotation: 0, color: C.orange, hint: '주황색 크레인 기둥 1단!' },
      { typeId: '2x2', x: 6, y: 6, z: 7, rotation: 0, color: C.yellow, hint: '노란색 크레인 기둥 2단!' },
      { typeId: '2x2', x: 6, y: 9, z: 7, rotation: 0, color: C.orange, hint: '주황색 크레인 기둥 3단!' },
      { typeId: '2x2', x: 6, y: 12, z: 7, rotation: 0, color: C.yellow, hint: '노란색 크레인 기둥 4단!' },
      { typeId: '1x6', x: 5, y: 15, z: 7, rotation: 1, color: C.orange, hint: '하늘 위로 길게 뻗은 크레인 가로 팔 1!' },
      { typeId: '1x6', x: 11, y: 15, z: 7, rotation: 1, color: C.yellow, hint: '길게 뻗은 크레인 가로 팔 2!' },
      { typeId: '1x1', x: 15, y: 12, z: 7, rotation: 0, color: C.darkGray, hint: '크레인 끝에 매달린 강철 빔!' },
      { typeId: '2x6', x: 12, y: 0, z: 6, rotation: 1, color: C.lightGray, hint: '공사 중인 새 빌딩 1층 바닥!' },
      { typeId: '1x1', x: 12, y: 3, z: 6, rotation: 0, color: C.darkGray, hint: '빌딩 철골 기둥 1!' },
      { typeId: '1x1', x: 17, y: 3, z: 6, rotation: 0, color: C.darkGray, hint: '빌딩 철골 기둥 2!' },
      { typeId: '1x1', x: 12, y: 3, z: 7, rotation: 0, color: C.darkGray, hint: '빌딩 철골 기둥 3!' },
      { typeId: '1x1', x: 17, y: 3, z: 7, rotation: 0, color: C.darkGray, hint: '빌딩 철골 기둥 4!' },
      { typeId: '2x6', x: 12, y: 6, z: 6, rotation: 1, color: C.lightGray, hint: '공사 중인 빌딩 2층 콘크리트 슬래브!' },
      { typeId: 'city_excavator', x: 9, y: 0, z: 9, rotation: 1, color: C.orange, hint: '열심히 땅을 파는 공사장 포크레인!' },
      { typeId: 'city_bus', x: 6, y: 1, z: 16, rotation: 1, color: C.yellow, hint: '공사장 앞을 지나는 시티 버스!' },
      { typeId: 'city_traffic_light', x: 11, y: 0, z: 14, rotation: 0, color: C.darkGray, hint: '공사장 앞 신호등!' },
      { typeId: 'city_streetlight', x: 18, y: 0, z: 14, rotation: 0, color: C.darkGray, hint: '거리 가로등!' },
      { typeId: 'fig_fire', x: 11, y: 0, z: 12, rotation: 0, color: C.yellow, hint: '안전모를 쓴 현장 감독관!' },
      { typeId: 'fig_police', x: 16, y: 0, z: 13, rotation: 0, color: C.blue, hint: '교통 정리 경찰관까지 세우면 공사장 타운 완성!' },
    ],
  },

  // --------------------------------------------------------------------------
  // 30. 닌자고 — 닌자고 시티 네온 마켓 (Set 71799풍, 24×24 마스터 30단계)
  // --------------------------------------------------------------------------
  {
    id: 'ninjago-bp-city-markets',
    title: '닌자고 시티 네온 마켓 (71799풍)',
    emoji: '🏮',
    theme: '닌자고',
    difficulty: 4,
    boardSize: 24,
    description: '푸른 운하 위 알록달록 3층 네온 상가, 분홍·하늘·노랑 간판과 붉은 등불! 닌자고 대표 메가 시티!',
    steps: [
      { typeId: 'p2x4', x: 4, y: 0, z: 15, rotation: 1, color: C.sky, hint: '마켓 앞 푸른 운하 물길 1번!' },
      { typeId: 'p2x4', x: 8, y: 0, z: 15, rotation: 1, color: C.sky, hint: '푸른 운하 물길 2번!' },
      { typeId: 'p2x4', x: 12, y: 0, z: 15, rotation: 1, color: C.sky, hint: '푸른 운하 물길 3번!' },
      { typeId: 'p2x4', x: 16, y: 0, z: 15, rotation: 1, color: C.sky, hint: '푸른 운하 물길 4번!' },
      { typeId: '2x6', x: 6, y: 0, z: 6, rotation: 1, color: C.darkGray, hint: '1층 마켓 왼쪽 돌 기단!' },
      { typeId: '2x6', x: 12, y: 0, z: 6, rotation: 1, color: C.darkGray, hint: '1층 마켓 오른쪽 돌 기단!' },
      { typeId: 'door1x2', x: 7, y: 0, z: 8, rotation: 1, color: C.red, hint: '1층 라멘 가게 붉은 출입문!' },
      { typeId: 'window1x2', x: 10, y: 0, z: 8, rotation: 1, color: C.sky, hint: '1층 베이커리 하늘색 유리창!' },
      { typeId: 'window1x2', x: 13, y: 0, z: 8, rotation: 1, color: C.orange, hint: '1층 닌자 장비점 주황 유리창!' },
      { typeId: '2x6', x: 6, y: 3, z: 6, rotation: 1, color: C.sky, hint: '2층 하늘색 사이버 상가 벽!' },
      { typeId: '2x6', x: 12, y: 3, z: 6, rotation: 1, color: C.pink, hint: '2층 화사한 분홍색 상가 벽!' },
      { typeId: 'sign1x2', x: 10, y: 3, z: 8, rotation: 1, color: C.yellow, hint: '2층 번쩍이는 노란 네온 간판!' },
      { typeId: 'sign1x2', x: 13, y: 3, z: 8, rotation: 1, color: C.purple, hint: '2층 보라색 네온 간판!' },
      { typeId: '2x6', x: 6, y: 6, z: 6, rotation: 1, color: C.red, hint: '2층 붉은 동양식 처마 지붕 왼쪽!' },
      { typeId: '2x6', x: 12, y: 6, z: 6, rotation: 1, color: C.blue, hint: '2층 파란 동양식 처마 지붕 오른쪽!' },
      { typeId: '2x4', x: 7, y: 9, z: 6, rotation: 1, color: C.orange, hint: '3층 주황색 닌자 아파트!' },
      { typeId: '2x4', x: 12, y: 9, z: 6, rotation: 1, color: C.lime, hint: '3층 연두색 찻집!' },
      { typeId: '2x4', x: 7, y: 12, z: 6, rotation: 1, color: C.black, hint: '3층 검은 기와 지붕 왼쪽!' },
      { typeId: '2x4', x: 12, y: 12, z: 6, rotation: 1, color: C.red, hint: '3층 붉은 기와 지붕 오른쪽!' },
      { typeId: 'lamp1x1', x: 7, y: 15, z: 7, rotation: 0, color: C.flame, hint: '옥상 붉은 등불 1!' },
      { typeId: 'lamp1x1', x: 14, y: 15, z: 7, rotation: 0, color: C.yellow, hint: '옥상 황금 등불 2!' },
      { typeId: 'antenna1x1', x: 10, y: 15, z: 6, rotation: 0, color: C.sky, hint: '사이버 시티 통신 안테나!' },
      { typeId: 'nin_dojo_gate', x: 9, y: 0, z: 12, rotation: 0, color: C.red, hint: '마켓 입구 붉은 환영 아치 대문!' },
      { typeId: 'tree1x1', x: 4, y: 0, z: 10, rotation: 0, color: C.pink, hint: '마켓 옆 화사한 벚꽃 나무!' },
      { typeId: 'tree1x1', x: 18, y: 0, z: 10, rotation: 0, color: C.green, hint: '오른쪽 대나무 정원 나무!' },
      { typeId: 'nin_lloyd', x: 7, y: 0, z: 11, rotation: 0, color: C.green, hint: '마켓을 구경하는 로이드!' },
      { typeId: 'nin_nya', x: 14, y: 0, z: 11, rotation: 0, color: C.sky, hint: '물의 닌자 니야!' },
      { typeId: 'nin_kai', x: 16, y: 0, z: 11, rotation: 0, color: C.red, hint: '불의 닌자 카이!' },
      { typeId: 'nin_wu', x: 11, y: 0, z: 10, rotation: 0, color: C.white, hint: '차를 마시러 온 마스터 우!' },
      { typeId: 'fig_chef', x: 6, y: 0, z: 10, rotation: 0, color: C.white, hint: '라멘 요리사까지 놓으면 닌자고 시티 마켓 완성!' },
    ],
  },

  // ==========================================================================
  // 🦸 히어로 24×24 디오라마 4종 추가 (총 5종 완성!)
  // ==========================================================================

  // --------------------------------------------------------------------------
  // 31. 히어로 — 스파이더맨 데일리 뷰글 빌딩 (76178풍, 24×24 마스터 28단계)
  // --------------------------------------------------------------------------
  {
    id: 'hero-bp-daily-bugle',
    title: '스파이더맨 데일리 뷰글 (76178풍)',
    emoji: '🕷️',
    theme: '히어로',
    difficulty: 4,
    boardSize: 24,
    description: '빨강 간판과 대형 안테나가 솟은 데일리 뷰글 신문사 빌딩! 스파이더맨 vs 닥터 둠 & 그린 매직!',
    steps: [
      { typeId: 'city_road_straight', x: 4, y: 0, z: 15, rotation: 1, color: C.darkGray, hint: '뉴욕 신문사 앞 도로 1번!' },
      { typeId: 'city_road_straight', x: 8, y: 0, z: 15, rotation: 1, color: C.darkGray, hint: '뉴욕 신문사 앞 도로 2번!' },
      { typeId: 'city_road_straight', x: 12, y: 0, z: 15, rotation: 1, color: C.darkGray, hint: '뉴욕 신문사 앞 도로 3번!' },
      { typeId: 'city_road_straight', x: 16, y: 0, z: 15, rotation: 1, color: C.darkGray, hint: '뉴욕 신문사 앞 도로 4번!' },
      { typeId: 'city_traffic_light', x: 7, y: 0, z: 14, rotation: 0, color: C.darkGray, hint: '횡단보도 신호등을 세워요!' },
      { typeId: 'city_hydrant', x: 15, y: 0, z: 14, rotation: 0, color: C.red, hint: '뉴욕 길가 빨간 소화전!' },
      { typeId: '2x6', x: 8, y: 0, z: 6, rotation: 1, color: C.lightGray, hint: '데일리 뷰글 1층 뒷벽!' },
      { typeId: '1x2', x: 8, y: 0, z: 8, rotation: 0, color: C.lightGray, hint: '1층 왼쪽 기둥!' },
      { typeId: '1x2', x: 13, y: 0, z: 8, rotation: 0, color: C.lightGray, hint: '1층 오른쪽 기둥!' },
      { typeId: 'door1x2', x: 10, y: 0, z: 9, rotation: 1, color: C.red, hint: '신문사 1층 회전 출입문!' },
      { typeId: '2x6', x: 8, y: 3, z: 6, rotation: 1, color: C.lightGray, hint: '2층 뒷벽!' },
      { typeId: '2x6', x: 8, y: 6, z: 6, rotation: 1, color: C.lightGray, hint: '3층 사무실 뒷벽!' },
      { typeId: '1x4', x: 9, y: 6, z: 9, rotation: 1, color: C.glass, isTransparent: true, hint: '3층 대형 유리 창문!' },
      { typeId: '2x6', x: 8, y: 9, z: 6, rotation: 1, color: C.lightGray, hint: '4층 편집국 뒷벽!' },
      { typeId: '1x4', x: 9, y: 9, z: 9, rotation: 1, color: C.glass, isTransparent: true, hint: '4층 투명 유리창!' },
      { typeId: '2x6', x: 8, y: 12, z: 6, rotation: 1, color: C.darkGray, hint: '옥상 회색 지붕 뒤쪽!' },
      { typeId: '2x6', x: 8, y: 12, z: 8, rotation: 1, color: C.darkGray, hint: '옥상 회색 지붕 앞쪽!' },
      { typeId: '1x6', x: 8, y: 15, z: 9, rotation: 1, color: C.red, hint: '데일리 뷰글 시그니처 초대형 빨간 간판!' },
      { typeId: 'antenna1x1', x: 10, y: 15, z: 6, rotation: 0, color: C.lightGray, hint: '옥상 대형 방송 송신 안테나 1!' },
      { typeId: 'antenna1x1', x: 12, y: 15, z: 6, rotation: 0, color: C.red, hint: '옥상 방송 안테나 2!' },
      { typeId: 'city_bus', x: 6, y: 1, z: 16, rotation: 1, color: C.yellow, hint: '도로를 달리는 뉴욕 옐로우 버스!' },
      { typeId: 'racer_police', x: 15, y: 1, z: 16, rotation: 1, color: C.black, hint: '현장에 출동한 뉴욕 경찰차!' },
      { typeId: 'tree1x1', x: 5, y: 0, z: 9, rotation: 0, color: C.green, hint: '빌딩 옆 가로수!' },
      { typeId: 'hero_spiderman', x: 10, y: 18, z: 9, rotation: 0, color: C.red, hint: '빨간 간판 위에 올라선 스파이더맨!' },
      { typeId: 'hero_falcon_cap', x: 6, y: 0, z: 12, rotation: 0, color: C.blue, hint: '지원 온 팔콘 캡틴!' },
      { typeId: 'hero_doom', x: 12, y: 0, z: 12, rotation: 0, color: C.green, hint: '빌딩을 공격하는 닥터 둠!' },
      { typeId: 'hero_magic_doom', x: 15, y: 0, z: 11, rotation: 0, color: C.green, hint: '초록 마법을 쏘는 그린 매직!' },
      { typeId: 'fig_kid', x: 4, y: 0, z: 12, rotation: 0, color: C.yellow, hint: '사진 찍는 시민까지 놓으면 데일리 뷰글 완성!' },
    ],
  },

  // --------------------------------------------------------------------------
  // 32. 히어로 — 아이언맨 슈트 격납고 & 연구실 (76216풍, 24×24 고급 24단계)
  // --------------------------------------------------------------------------
  {
    id: 'hero-bp-ironman-armory',
    title: '아이언맨 슈트 격납고 (76216풍)',
    emoji: '🔴',
    theme: '히어로',
    difficulty: 3,
    boardSize: 24,
    description: '토니 스타크의 첨단 슈트 진열대, 컴퓨터 계기판, 스포츠카, 그리고 거대 헐크버스터까지!',
    steps: [
      { typeId: '2x6', x: 6, y: 0, z: 6, rotation: 1, color: C.lightGray, hint: '격납고 왼쪽 바닥 기단!' },
      { typeId: '2x6', x: 12, y: 0, z: 6, rotation: 1, color: C.lightGray, hint: '격납고 오른쪽 바닥 기단!' },
      { typeId: '2x6', x: 6, y: 3, z: 6, rotation: 1, color: C.darkGray, hint: '슈트 보관소 1번 벽!' },
      { typeId: '2x6', x: 12, y: 3, z: 6, rotation: 1, color: C.darkGray, hint: '슈트 보관소 2번 벽!' },
      { typeId: '1x2', x: 7, y: 3, z: 8, rotation: 1, color: C.glass, isTransparent: true, hint: '마크 1 슈트 투명 유리 진열대!' },
      { typeId: '1x2', x: 11, y: 3, z: 8, rotation: 1, color: C.glass, isTransparent: true, hint: '마크 50 슈트 투명 유리 진열대!' },
      { typeId: '1x2', x: 15, y: 3, z: 8, rotation: 1, color: C.glass, isTransparent: true, hint: '마크 85 슈트 투명 유리 진열대!' },
      { typeId: '2x6', x: 6, y: 6, z: 6, rotation: 1, color: C.red, hint: '격납고 상단 빨간 강철 프레임 왼쪽!' },
      { typeId: '2x6', x: 12, y: 6, z: 6, rotation: 1, color: C.red, hint: '격납고 상단 빨간 프레임 오른쪽!' },
      { typeId: '1x4', x: 10, y: 9, z: 6, rotation: 1, color: C.yellow, hint: '황금빛 스타크 인더스트리 로고!' },
      { typeId: 'lamp1x1', x: 7, y: 9, z: 7, rotation: 0, color: C.sky, hint: '파란 아크 원자로 조명 1!' },
      { typeId: 'lamp1x1', x: 16, y: 9, z: 7, rotation: 0, color: C.sky, hint: '파란 아크 원자로 조명 2!' },
      { typeId: 'console1x2', x: 10, y: 0, z: 11, rotation: 1, color: C.darkGray, hint: '자비스 홀로그램 제어 컴퓨터!' },
      { typeId: 'console1x2', x: 13, y: 0, z: 11, rotation: 1, color: C.sky, hint: '슈트 분석 계기판!' },
      { typeId: 'nin_mech', x: 16, y: 0, z: 11, rotation: 0, color: C.red, hint: '거대한 빨강·황금 헐크버스터 아머!' },
      { typeId: 'racer_f1_red', x: 5, y: 0, z: 14, rotation: 1, color: C.red, hint: '토니 스타크의 레드 슈퍼 레이싱카!' },
      { typeId: 'racer_super_blue', x: 13, y: 0, z: 15, rotation: 1, color: C.blue, hint: '연구실 앞 블루 스포츠카!' },
      { typeId: 'hero_ironman', x: 11, y: 0, z: 14, rotation: 0, color: C.red, hint: '격납고 중앙의 아이언맨!' },
      { typeId: 'hero_ironman', x: 7, y: 6, z: 8, rotation: 0, color: C.red, hint: '진열대 위 예비 아이언맨 슈트 1!' },
      { typeId: 'hero_ironman', x: 15, y: 6, z: 8, rotation: 0, color: C.red, hint: '진열대 위 예비 아이언맨 슈트 2!' },
      { typeId: 'fig_robot', x: 8, y: 0, z: 11, rotation: 0, color: C.lightGray, hint: '슈트 정비를 돕는 미니 로봇!' },
      { typeId: 'antenna1x1', x: 12, y: 12, z: 6, rotation: 0, color: C.sky, hint: '위성 통신 안테나!' },
      { typeId: 'lamp1x1', x: 5, y: 0, z: 11, rotation: 0, color: C.sky, hint: '아크 에너지 충전 기둥 1!' },
      { typeId: 'lamp1x1', x: 18, y: 0, z: 15, rotation: 0, color: C.sky, hint: '아크 에너지 충전 기둥 2를 놓으면 격납고 완성!' },
    ],
  },

  // --------------------------------------------------------------------------
  // 33. 히어로 — 와칸다 블랙 팬서 왕궁 & 연구실 (76214풍, 24×24 고급 24단계)
  // --------------------------------------------------------------------------
  {
    id: 'hero-bp-wakanda',
    title: '와칸다 블랙 팬서 왕궁 (76214풍)',
    emoji: '🐾',
    theme: '히어로',
    difficulty: 3,
    boardSize: 24,
    description: '보라빛 비브라늄 에너지 탑, 황금·검정 와칸다 왕궁, 정글 나무와 블랙 팬서 vs 다크 워리어!',
    steps: [
      { typeId: '2x6', x: 8, y: 0, z: 6, rotation: 1, color: C.black, hint: '와칸다 왕궁 검은 비브라늄 기단!' },
      { typeId: '2x6', x: 8, y: 0, z: 8, rotation: 1, color: C.purple, hint: '보라빛 에너지가 흐르는 앞 기단!' },
      { typeId: '1x2', x: 8, y: 3, z: 8, rotation: 0, color: C.black, hint: '왕궁 왼쪽 검은 기둥!' },
      { typeId: '1x2', x: 13, y: 3, z: 8, rotation: 0, color: C.black, hint: '왕궁 오른쪽 검은 기둥!' },
      { typeId: '2x6', x: 8, y: 3, z: 6, rotation: 1, color: C.darkGray, hint: '왕궁 본체 뒷벽!' },
      { typeId: '1x4', x: 9, y: 3, z: 8, rotation: 1, color: C.purple, hint: '보라색 비브라늄 빛의 문!' },
      { typeId: '2x6', x: 8, y: 6, z: 6, rotation: 1, color: C.black, hint: '2층 와칸다 왕실 지붕 뒤쪽!' },
      { typeId: '2x6', x: 8, y: 6, z: 8, rotation: 1, color: C.yellow, hint: '황금빛 와칸다 왕궁 앞 처마!' },
      { typeId: '2x2', x: 10, y: 9, z: 7, rotation: 0, color: C.black, hint: '꼭대기 검은 팬서 조각상 머리!' },
      { typeId: 'cone1x1', x: 10, y: 12, z: 7, rotation: 0, color: C.black, hint: '팬서 조각상 왼쪽 귀!' },
      { typeId: 'cone1x1', x: 11, y: 12, z: 7, rotation: 0, color: C.black, hint: '팬서 조각상 오른쪽 귀!' },
      { typeId: 'lamp1x1', x: 8, y: 9, z: 8, rotation: 0, color: C.purple, hint: '보라빛 비브라늄 에너지 탑 1!' },
      { typeId: 'lamp1x1', x: 13, y: 9, z: 8, rotation: 0, color: C.purple, hint: '보라빛 비브라늄 에너지 탑 2!' },
      { typeId: 'p2x4', x: 9, y: 0, z: 11, rotation: 1, color: C.purple, hint: '보라빛 왕궁 진입로 1!' },
      { typeId: 'p2x4', x: 9, y: 0, z: 13, rotation: 1, color: C.purple, hint: '보라빛 왕궁 진입로 2!' },
      { typeId: 'tree1x1', x: 5, y: 0, z: 8, rotation: 0, color: C.green, hint: '와칸다 정글 나무 1!' },
      { typeId: 'tree1x1', x: 17, y: 0, z: 8, rotation: 0, color: C.green, hint: '와칸다 정글 나무 2!' },
      { typeId: 'tree1x1', x: 5, y: 0, z: 13, rotation: 0, color: C.lime, hint: '와칸다 정글 나무 3!' },
      { typeId: 'flower1x1', x: 16, y: 0, z: 12, rotation: 0, color: C.purple, hint: '신비한 보라빛 하트 허브 꽃!' },
      { typeId: 'console1x2', x: 15, y: 0, z: 14, rotation: 1, color: C.purple, hint: '슈리의 비브라늄 연구 컴퓨터!' },
      { typeId: 'hero_panther', x: 10, y: 1, z: 12, rotation: 0, color: C.black, hint: '와칸다의 수호자 블랙 팬서!' },
      { typeId: 'hero_falcon_cap', x: 12, y: 1, z: 12, rotation: 0, color: C.blue, hint: '비브라늄 방패를 든 팔콘 캡틴!' },
      { typeId: 'hero_dark_axe', x: 11, y: 0, z: 16, rotation: 0, color: C.black, hint: '침입한 다크 도끼 워리어!' },
      { typeId: 'ani_lion', x: 6, y: 0, z: 15, rotation: 0, color: C.orange, hint: '아프리카 초원의 사자까지 놓으면 와칸다 왕궁 완성!' },
    ],
  },

  // --------------------------------------------------------------------------
  // 34. 히어로 — 아스가르드 무지개 다리 비프로스트 (76209풍, 24×24 마스터 26단계)
  // --------------------------------------------------------------------------
  {
    id: 'hero-bp-asgard',
    title: '아스가르드 무지개 다리 (76209풍)',
    emoji: '⚡',
    theme: '히어로',
    difficulty: 4,
    boardSize: 24,
    description: '빨·주·노·초·파·보 6색 무지개 다리 비프로스트와 황금 돔 천문대! 토르 형제 vs 뿔투구 로키!',
    steps: [
      { typeId: 'p2x4', x: 9, y: 0, z: 17, rotation: 1, color: C.red, hint: '무지개 다리 비프로스트 — 빨강!' },
      { typeId: 'p2x4', x: 9, y: 0, z: 15, rotation: 1, color: C.orange, hint: '무지개 다리 — 주황!' },
      { typeId: 'p2x4', x: 9, y: 0, z: 13, rotation: 1, color: C.yellow, hint: '무지개 다리 — 노랑!' },
      { typeId: 'p2x4', x: 9, y: 0, z: 11, rotation: 1, color: C.green, hint: '무지개 다리 — 초록!' },
      { typeId: 'p2x4', x: 9, y: 0, z: 9, rotation: 1, color: C.blue, hint: '무지개 다리 — 파랑!' },
      { typeId: 'p2x4', x: 9, y: 0, z: 7, rotation: 1, color: C.purple, hint: '무지개 다리 — 보라!' },
      { typeId: '2x6', x: 8, y: 0, z: 5, rotation: 1, color: C.yellow, hint: '황금 아스가르드 천문대 기단!' },
      { typeId: 'cyl1x1', x: 8, y: 3, z: 5, rotation: 0, color: C.yellow, hint: '황금 신전 기둥 1!' },
      { typeId: 'cyl1x1', x: 13, y: 3, z: 5, rotation: 0, color: C.yellow, hint: '황금 신전 기둥 2!' },
      { typeId: 'cyl1x1', x: 8, y: 6, z: 5, rotation: 0, color: C.yellow, hint: '황금 신전 기둥 1 (2단)!' },
      { typeId: 'cyl1x1', x: 13, y: 6, z: 5, rotation: 0, color: C.yellow, hint: '황금 신전 기둥 2 (2단)!' },
      { typeId: '2x4', x: 9, y: 3, z: 5, rotation: 1, color: C.white, hint: '천문대 하얀 대리석 벽!' },
      { typeId: '2x6', x: 8, y: 9, z: 5, rotation: 1, color: C.yellow, hint: '웅장한 황금 지붕 받침!' },
      { typeId: 'dome2x2', x: 10, y: 12, z: 5, rotation: 0, color: C.yellow, hint: '반짝이는 아스가르드 황금 돔 천문대!' },
      { typeId: 'lamp1x1', x: 8, y: 12, z: 6, rotation: 0, color: C.sky, hint: '하늘빛 우주 에너지 등불 1!' },
      { typeId: 'lamp1x1', x: 13, y: 12, z: 6, rotation: 0, color: C.sky, hint: '하늘빛 우주 에너지 등불 2!' },
      { typeId: 'cyl1x1', x: 7, y: 0, z: 11, rotation: 0, color: C.yellow, hint: '다리 왼쪽 황금 가로등 기둥!' },
      { typeId: 'lamp1x1', x: 7, y: 3, z: 11, rotation: 0, color: C.yellow, hint: '왼쪽 황금 횃불!' },
      { typeId: 'cyl1x1', x: 14, y: 0, z: 11, rotation: 0, color: C.yellow, hint: '다리 오른쪽 황금 가로등 기둥!' },
      { typeId: 'lamp1x1', x: 14, y: 3, z: 11, rotation: 0, color: C.yellow, hint: '오른쪽 황금 횃불!' },
      { typeId: 'hero_thor_storm', x: 10, y: 1, z: 12, rotation: 0, color: C.blue, hint: '스톰브레이커를 든 번개 토르!' },
      { typeId: 'hero_dual_thor', x: 12, y: 1, z: 10, rotation: 0, color: C.red, hint: '묠니르 & 도끼 쌍무기 토르!' },
      { typeId: 'hero_loki', x: 11, y: 1, z: 16, rotation: 0, color: C.green, hint: '무지개 다리 끝 뿔투구 로키!' },
      { typeId: 'hero_dark_axe', x: 15, y: 0, z: 15, rotation: 0, color: C.black, hint: '다크 워리어 등장!' },
      { typeId: 'hero_ironman', x: 6, y: 0, z: 15, rotation: 0, color: C.red, hint: '지원 날아온 아이언맨!' },
      { typeId: 'nin_dragon', x: 16, y: 0, z: 8, rotation: 0, color: C.yellow, hint: '아스가르드 하늘의 황금 드래곤까지 놓으면 완성!' },
    ],
  },

  // ==========================================================================
  // 🏎️ 레이서 24×24 디오라마 4종 추가 (총 5종 완성!)
  // ==========================================================================

  // --------------------------------------------------------------------------
  // 35. 레이서 — 몬스터 트럭 점프 경기장 (60387풍, 24×24 고급 22단계)
  // --------------------------------------------------------------------------
  {
    id: 'racer-bp-monster-arena',
    title: '몬스터 트럭 점프 경기장 (60387풍)',
    emoji: '🚚',
    theme: '레이서',
    difficulty: 3,
    boardSize: 24,
    description: '양쪽 경사 점프대, 불타는 통과 아치, 안전 배리어와 거대 바퀴 몬스터 트럭 2대 스턴트 쇼!',
    steps: [
      { typeId: 'city_road_straight', x: 4, y: 0, z: 11, rotation: 1, color: C.darkGray, hint: '스턴트 경기장 중앙 트랙 1!' },
      { typeId: 'city_road_straight', x: 8, y: 0, z: 11, rotation: 1, color: C.darkGray, hint: '스턴트 경기장 중앙 트랙 2!' },
      { typeId: 'city_road_straight', x: 12, y: 0, z: 11, rotation: 1, color: C.darkGray, hint: '스턴트 경기장 중앙 트랙 3!' },
      { typeId: 'city_road_straight', x: 16, y: 0, z: 11, rotation: 1, color: C.darkGray, hint: '스턴트 경기장 중앙 트랙 4!' },
      { typeId: 'racer_arch', x: 10, y: 1, z: 11, rotation: 1, color: C.white, hint: '중앙에 체크무늬 스턴트 통과 아치!' },
      { typeId: 'slope2x2', x: 8, y: 1, z: 12, rotation: 1, color: C.orange, hint: '왼쪽 주황색 점프 경사대!' },
      { typeId: 'slope2x2', x: 14, y: 1, z: 12, rotation: 3, color: C.orange, hint: '오른쪽 주황색 착지 경사대!' },
      { typeId: 'racer_barrier', x: 5, y: 0, z: 16, rotation: 0, color: C.red, hint: '관중석 앞 안전 배리어 1!' },
      { typeId: 'racer_barrier', x: 10, y: 0, z: 16, rotation: 0, color: C.red, hint: '관중석 앞 안전 배리어 2!' },
      { typeId: 'racer_barrier', x: 15, y: 0, z: 16, rotation: 0, color: C.red, hint: '관중석 앞 안전 배리어 3!' },
      { typeId: 'racer_barrier', x: 5, y: 0, z: 9, rotation: 0, color: C.red, hint: '트랙 뒤쪽 안전 배리어 1!' },
      { typeId: 'racer_barrier', x: 15, y: 0, z: 9, rotation: 0, color: C.red, hint: '트랙 뒤쪽 안전 배리어 2!' },
      { typeId: 'lamp1x1', x: 9, y: 0, z: 9, rotation: 0, color: C.flame, hint: '활활 타오르는 스턴트 불꽃 기둥 1!' },
      { typeId: 'lamp1x1', x: 13, y: 0, z: 9, rotation: 0, color: C.flame, hint: '활활 타오르는 스턴트 불꽃 기둥 2!' },
      { typeId: 'racer_monster', x: 4, y: 1, z: 11, rotation: 1, color: C.green, hint: '점프 준비! 1번 거대 몬스터 트럭!' },
      { typeId: 'racer_monster', x: 16, y: 1, z: 11, rotation: 1, color: C.green, hint: '맞은편 2번 거대 몬스터 트럭!' },
      { typeId: 'racer_bike', x: 10, y: 0, z: 6, rotation: 1, color: C.orange, hint: '스턴트 대기 중인 터보 레이싱 바이크!' },
      { typeId: 'city_bench', x: 7, y: 0, z: 18, rotation: 0, color: C.brown, hint: '관중석 벤치 1!' },
      { typeId: 'city_bench', x: 13, y: 0, z: 18, rotation: 0, color: C.brown, hint: '관중석 벤치 2!' },
      { typeId: 'racer_driver_red', x: 11, y: 0, z: 8, rotation: 0, color: C.red, hint: '스턴트 챔피언 레드 드라이버!' },
      { typeId: 'fig_kid', x: 8, y: 0, z: 17, rotation: 0, color: C.sky, hint: '환호하는 꼬마 관중 1!' },
      { typeId: 'fig_kid', x: 14, y: 0, z: 17, rotation: 0, color: C.yellow, hint: '환호하는 꼬마 관중 2를 놓으면 점프 경기장 완성!' },
    ],
  },

  // --------------------------------------------------------------------------
  // 36. 레이서 — 고속도로 경찰 추격전 (60415풍, 24×24 중급 20단계)
  // --------------------------------------------------------------------------
  {
    id: 'racer-bp-police-chase',
    title: '고속도로 경찰 추격전 (60415풍)',
    emoji: '🚓',
    theme: '레이서',
    difficulty: 2,
    boardSize: 24,
    description: '5장의 고속도로 사거리 위에서 펼쳐지는 경찰 인터셉터·헬기 vs 슈퍼카 스릴 추격전!',
    steps: [
      { typeId: 'city_road_straight', x: 4, y: 0, z: 11, rotation: 1, color: C.darkGray, hint: '고속도로 1번 구간!' },
      { typeId: 'city_road_straight', x: 8, y: 0, z: 11, rotation: 1, color: C.darkGray, hint: '고속도로 2번 구간!' },
      { typeId: 'city_road_cross', x: 12, y: 0, z: 11, rotation: 0, color: C.darkGray, hint: '고속도로 분기점 사거리!' },
      { typeId: 'city_road_straight', x: 16, y: 0, z: 11, rotation: 1, color: C.darkGray, hint: '고속도로 4번 구간!' },
      { typeId: 'city_road_straight', x: 12, y: 0, z: 15, rotation: 0, color: C.darkGray, hint: '분기점 앞쪽 탈출 도로!' },
      { typeId: 'city_traffic_light', x: 11, y: 0, z: 10, rotation: 0, color: C.darkGray, hint: '사거리 신호등!' },
      { typeId: 'city_streetlight', x: 6, y: 0, z: 10, rotation: 0, color: C.darkGray, hint: '고속도로 가로등 1!' },
      { typeId: 'city_streetlight', x: 17, y: 0, z: 10, rotation: 0, color: C.darkGray, hint: '고속도로 가로등 2!' },
      { typeId: 'racer_barrier', x: 12, y: 0, z: 19, rotation: 0, color: C.red, hint: '탈출 도로 끝을 막는 경찰 바리케이드!' },
      { typeId: 'racer_police', x: 5, y: 1, z: 12, rotation: 1, color: C.black, hint: '삐뽀삐뽀! 추격하는 경찰 인터셉터 1호!' },
      { typeId: 'racer_super_blue', x: 10, y: 1, z: 12, rotation: 1, color: C.blue, hint: '전속력으로 달리는 블루 터보카!' },
      { typeId: 'racer_rally_yellow', x: 15, y: 1, z: 12, rotation: 1, color: C.yellow, hint: '앞서 달리는 옐로우 랠리카!' },
      { typeId: 'racer_police', x: 13, y: 1, z: 15, rotation: 0, color: C.black, hint: '앞길을 막아서는 경찰 인터셉터 2호!' },
      { typeId: 'city_heli', x: 7, y: 0, z: 5, rotation: 1, color: C.blue, hint: '하늘에서 추격 지원하는 경찰 헬리콥터!' },
      { typeId: 'tree1x1', x: 4, y: 0, z: 7, rotation: 0, color: C.green, hint: '고속도로 옆 가로수 1!' },
      { typeId: 'tree1x1', x: 18, y: 0, z: 7, rotation: 0, color: C.green, hint: '고속도로 옆 가로수 2!' },
      { typeId: 'tree1x1', x: 17, y: 0, z: 17, rotation: 0, color: C.lime, hint: '가로수 3!' },
      { typeId: 'fig_police', x: 10, y: 0, z: 16, rotation: 0, color: C.blue, hint: '바리케이드를 지키는 경찰관 1!' },
      { typeId: 'fig_police', x: 16, y: 0, z: 16, rotation: 0, color: C.blue, hint: '경찰관 2!' },
      { typeId: 'racer_driver_blue', x: 11, y: 0, z: 9, rotation: 0, color: C.blue, hint: '레이싱 드라이버까지 놓으면 경찰 추격전 완성!' },
    ],
  },

  // --------------------------------------------------------------------------
  // 37. 레이서 — 월드 챔피언십 시상대 & 차고 (75889풍, 24×24 고급 24단계)
  // --------------------------------------------------------------------------
  {
    id: 'racer-bp-championship',
    title: '월드 챔피언십 시상대 & 차고 (75889풍)',
    emoji: '🏆',
    theme: '레이서',
    difficulty: 3,
    boardSize: 24,
    description: '1·2·3등 황금 우승 시상대, 결승선 아치, F1·슈퍼카·바이크와 트로피를 든 챔피언 드라이버!',
    steps: [
      { typeId: 'city_road_straight', x: 4, y: 0, z: 14, rotation: 1, color: C.darkGray, hint: '챔피언십 트랙 1번!' },
      { typeId: 'city_road_straight', x: 8, y: 0, z: 14, rotation: 1, color: C.darkGray, hint: '챔피언십 트랙 2번!' },
      { typeId: 'city_road_straight', x: 12, y: 0, z: 14, rotation: 1, color: C.darkGray, hint: '챔피언십 트랙 3번!' },
      { typeId: 'city_road_straight', x: 16, y: 0, z: 14, rotation: 1, color: C.darkGray, hint: '챔피언십 트랙 4번!' },
      { typeId: 'racer_arch', x: 10, y: 1, z: 14, rotation: 1, color: C.white, hint: '화려한 체크무늬 결승선 아치!' },
      { typeId: '2x2', x: 9, y: 0, z: 8, rotation: 0, color: C.lightGray, hint: '2등 은빛 시상대!' },
      { typeId: '2x2', x: 11, y: 0, z: 8, rotation: 0, color: C.yellow, hint: '1등 황금 시상대 1단!' },
      { typeId: '2x2', x: 11, y: 3, z: 8, rotation: 0, color: C.yellow, hint: '가장 높은 1등 황금 시상대 2단!' },
      { typeId: '2x2', x: 13, y: 0, z: 8, rotation: 0, color: C.orange, hint: '3등 동빛 시상대!' },
      { typeId: '2x6', x: 9, y: 0, z: 5, rotation: 1, color: C.red, hint: '시상대 뒤 빨간 챔피언 월!' },
      { typeId: '2x6', x: 9, y: 3, z: 5, rotation: 1, color: C.white, hint: '시상대 뒤 하얀 스폰서 보드!' },
      { typeId: 'sign1x2', x: 11, y: 6, z: 6, rotation: 1, color: C.yellow, hint: '황금 챔피언십 공식 간판!' },
      { typeId: 'lamp1x1', x: 9, y: 6, z: 6, rotation: 0, color: C.yellow, hint: '시상대 축하 스포트라이트 1!' },
      { typeId: 'lamp1x1', x: 14, y: 6, z: 6, rotation: 0, color: C.yellow, hint: '시상대 축하 스포트라이트 2!' },
      { typeId: 'racer_driver_red', x: 11, y: 6, z: 8, rotation: 0, color: C.red, hint: '1등 시상대 위 황금 트로피 레드 챔피언!' },
      { typeId: 'racer_driver_blue', x: 9, y: 3, z: 8, rotation: 0, color: C.blue, hint: '2등 시상대 위 블루 드라이버!' },
      { typeId: 'cmf_wrestler', x: 13, y: 3, z: 8, rotation: 0, color: C.red, hint: '3등 시상대 위 우승 포즈 챔피언!' },
      { typeId: 'racer_f1_red', x: 5, y: 1, z: 15, rotation: 1, color: C.red, hint: '우승 머신 레드 F1!' },
      { typeId: 'racer_super_blue', x: 14, y: 1, z: 15, rotation: 1, color: C.blue, hint: '2등 머신 블루 터보카!' },
      { typeId: 'racer_bike', x: 5, y: 0, z: 9, rotation: 0, color: C.orange, hint: '전시된 터보 레이싱 바이크!' },
      { typeId: 'racer_rally_yellow', x: 17, y: 0, z: 9, rotation: 0, color: C.yellow, hint: '전시된 옐로우 랠리카!' },
      { typeId: 'tree1x1', x: 4, y: 0, z: 6, rotation: 0, color: C.green, hint: '경기장 나무 1!' },
      { typeId: 'tree1x1', x: 18, y: 0, z: 6, rotation: 0, color: C.green, hint: '경기장 나무 2!' },
      { typeId: 'flower1x1', x: 7, y: 0, z: 11, rotation: 0, color: C.yellow, hint: '축하 꽃다발을 놓으면 챔피언십 시상대 완성!' },
    ],
  },

  // --------------------------------------------------------------------------
  // 38. 레이서 — 도심 스트리트 레이싱 타운 (76917풍, 24×24 마스터 26단계)
  // --------------------------------------------------------------------------
  {
    id: 'racer-bp-street-night',
    title: '도심 스트리트 레이싱 (76917풍)',
    emoji: '🏁',
    theme: '레이서',
    difficulty: 4,
    boardSize: 24,
    description: '네온 도심 빌딩과 사거리 5장 도로 위에서 F1·슈퍼카·랠리카·바이크 4대가 펼치는 도심 레이스!',
    steps: [
      { typeId: 'city_road_straight', x: 4, y: 0, z: 14, rotation: 1, color: C.darkGray, hint: '도심 스트리트 도로 1!' },
      { typeId: 'city_road_straight', x: 8, y: 0, z: 14, rotation: 1, color: C.darkGray, hint: '도심 스트리트 도로 2!' },
      { typeId: 'city_road_cross', x: 12, y: 0, z: 14, rotation: 0, color: C.darkGray, hint: '도심 한가운데 사거리!' },
      { typeId: 'city_road_straight', x: 16, y: 0, z: 14, rotation: 1, color: C.darkGray, hint: '도심 스트리트 도로 4!' },
      { typeId: 'city_road_straight', x: 12, y: 0, z: 18, rotation: 0, color: C.darkGray, hint: '앞쪽 드리프트 코너 도로!' },
      { typeId: 'city_streetlight', x: 5, y: 0, z: 13, rotation: 0, color: C.darkGray, hint: '도심 가로등 1!' },
      { typeId: 'city_streetlight', x: 11, y: 0, z: 13, rotation: 0, color: C.darkGray, hint: '도심 가로등 2!' },
      { typeId: 'city_streetlight', x: 18, y: 0, z: 13, rotation: 0, color: C.darkGray, hint: '도심 가로등 3!' },
      { typeId: 'city_traffic_light', x: 16, y: 0, z: 18, rotation: 0, color: C.darkGray, hint: '출발 신호용 사거리 신호등!' },
      { typeId: '2x6', x: 5, y: 0, z: 6, rotation: 1, color: C.darkGray, hint: '도심 튜닝 샵 1층 본체!' },
      { typeId: 'window1x2', x: 6, y: 0, z: 8, rotation: 1, color: C.sky, hint: '튜닝 샵 쇼윈도 창문!' },
      { typeId: '2x6', x: 5, y: 3, z: 6, rotation: 1, color: C.purple, hint: '2층 네온 보라색 빌딩!' },
      { typeId: 'sign1x2', x: 7, y: 3, z: 8, rotation: 1, color: C.pink, hint: '반짝이는 분홍 네온 간판!' },
      { typeId: '2x6', x: 5, y: 6, z: 6, rotation: 1, color: C.black, hint: '빌딩 옥상 지붕!' },
      { typeId: '2x4', x: 14, y: 0, z: 6, rotation: 1, color: C.blue, hint: '오른쪽 레이싱 카페 1층!' },
      { typeId: 'window1x2', x: 15, y: 0, z: 8, rotation: 1, color: C.yellow, hint: '카페 노란 유리창!' },
      { typeId: '2x4', x: 14, y: 3, z: 6, rotation: 1, color: C.orange, hint: '카페 2층 주황 빌딩!' },
      { typeId: 'sign1x2', x: 15, y: 3, z: 8, rotation: 1, color: C.sky, hint: '하늘빛 카페 네온 간판!' },
      { typeId: 'racer_barrier', x: 8, y: 0, z: 18, rotation: 0, color: C.red, hint: '코너 안전 배리어!' },
      { typeId: 'racer_f1_red', x: 5, y: 1, z: 15, rotation: 1, color: C.red, hint: '도심을 가르는 레드 F1 머신!' },
      { typeId: 'racer_super_blue', x: 15, y: 1, z: 15, rotation: 1, color: C.blue, hint: '블루 터보 슈퍼카!' },
      { typeId: 'racer_rally_yellow', x: 13, y: 1, z: 18, rotation: 0, color: C.yellow, hint: '코너 드리프트 옐로우 랠리카!' },
      { typeId: 'racer_bike', x: 11, y: 0, z: 8, rotation: 0, color: C.orange, hint: '대기 중인 터보 레이싱 바이크!' },
      { typeId: 'racer_driver_red', x: 9, y: 0, z: 10, rotation: 0, color: C.red, hint: '레드 드라이버!' },
      { typeId: 'racer_driver_blue', x: 14, y: 0, z: 10, rotation: 0, color: C.blue, hint: '블루 드라이버!' },
      { typeId: 'cmf_skater', x: 7, y: 0, z: 11, rotation: 0, color: C.sky, hint: '구경하는 스케이터까지 놓으면 스트리트 레이싱 완성!' },
    ],
  },
  ...ENDER_FREEZE_BLUEPRINTS,
  ...RESCUE_COMBINER_BLUEPRINTS,
  ...NINJAGO_2027_BLUEPRINTS,
  ...JURASSIC_BLUEPRINTS,
  ...POKEMON_BLUEPRINTS,
  ...GUARDIAN_BLUEPRINTS,
  ...EXTRA_BLUEPRINTS,
  ...BONUS_BLUEPRINTS,
];

/** ID로 조립도 정보를 찾는 도우미 함수 */
export function getBlueprintById(id: string | null): Blueprint | null {
  if (!id) return null;
  return BLUEPRINTS.find((b) => b.id === id) ?? null;
}
