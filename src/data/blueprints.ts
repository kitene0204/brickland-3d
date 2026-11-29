// ============================================================================
// 브릭랜드 3D — 아드님 맞춤 7대 테마 10종 조립도(도안) 데이터
// 각 단계(step)는 바닥(y=0)부터 위로 차곡차곡 겹치지 않게 설계되었습니다.
// ============================================================================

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
  theme: '공룡' | '마인크래프트' | '우주' | '자동차' | '로봇' | '레트로' | '건물';
  difficulty: 1 | 2 | 3 | 4; // 1: 초급, 2: 중급, 3: 고급, 4: 마스터 대작
  description: string;
  steps: BlueprintStep[];
}

/** 완성한 작품 수에 따라 아드님의 레고 빌더 등급(칭호)을 계산합니다 */
export function getBuilderRank(completedCount: number) {
  if (completedCount >= 14) return { emoji: '👑', title: '전설의 레고 킹', next: null };
  if (completedCount >= 10) return { emoji: '🏆', title: '마스터 빌더', next: 14 };
  if (completedCount >= 6) return { emoji: '🌟', title: '프로 빌더', next: 10 };
  if (completedCount >= 3) return { emoji: '🧱', title: '주니어 빌더', next: 6 };
  return { emoji: '🐣', title: '새싹 빌더', next: 3 };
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
  // 11. 마스터 공룡 — 초대형 킹 티라노사우루스 (31단계)
  // --------------------------------------------------------------------------
  {
    id: 'master-king-trex',
    title: '초대형 킹 티라노',
    emoji: '🦖',
    theme: '공룡',
    difficulty: 4,
    description: '날카로운 하얀 이빨과 길게 뻗은 꼬리! 공룡의 왕 초대형 티라노사우루스!',
    steps: [
      { typeId: '1x2', x: 5, y: 0, z: 9, rotation: 1, color: C.white, hint: '왼쪽 날카로운 하얀 발톱을 놓아요!' },
      { typeId: '2x2', x: 5, y: 0, z: 7, rotation: 0, color: C.green, hint: '튼튼한 왼쪽 공룡 발을 붙여요!' },
      { typeId: '1x2', x: 9, y: 0, z: 9, rotation: 1, color: C.white, hint: '오른쪽 하얀 발톱을 놓아요!' },
      { typeId: '2x2', x: 9, y: 0, z: 7, rotation: 0, color: C.green, hint: '튼튼한 오른쪽 공룡 발을 붙여요!' },
      { typeId: '2x2', x: 5, y: 3, z: 7, rotation: 0, color: C.green, hint: '굵은 왼쪽 다리를 쌓아 올려요!' },
      { typeId: '2x2', x: 9, y: 3, z: 7, rotation: 0, color: C.green, hint: '굵은 오른쪽 다리를 쌓아 올려요!' },
      { typeId: '2x6', x: 5, y: 6, z: 6, rotation: 1, color: C.green, hint: '두 다리를 잇는 거대한 몸통을 올려요!' },
      { typeId: '1x4', x: 6, y: 6, z: 8, rotation: 1, color: C.yellow, hint: '앞쪽에 노란 공룡 배를 붙여요!' },
      { typeId: '2x2', x: 7, y: 6, z: 4, rotation: 0, color: C.green, hint: '뒤쪽으로 힘센 꼬리 시작 부분을 연결해요!' },
      { typeId: '2x4', x: 7, y: 9, z: 2, rotation: 0, color: C.green, hint: '길~게 뻗어나가는 꼬리를 만들어요!' },
      { typeId: '1x2', x: 7, y: 12, z: 1, rotation: 1, color: C.lime, hint: '꼬리 끝에 연두색 가시를 올려요!' },
      { typeId: '2x6', x: 5, y: 9, z: 6, rotation: 1, color: C.green, hint: '몸통을 한 층 더 크게 쌓아요!' },
      { typeId: '1x4', x: 6, y: 9, z: 8, rotation: 1, color: C.yellow, hint: '노란 배를 한 층 더 올려요!' },
      { typeId: '1x2', x: 7, y: 12, z: 4, rotation: 1, color: C.lime, hint: '꼬리 위 연두색 등뼈 가시를 붙여요!' },
      { typeId: '2x4', x: 6, y: 12, z: 6, rotation: 1, color: C.green, hint: '단단한 공룡 가슴을 쌓아요!' },
      { typeId: '1x2', x: 7, y: 12, z: 8, rotation: 1, color: C.yellow, hint: '노란 가슴 앞부분을 채워요!' },
      { typeId: '1x2', x: 5, y: 12, z: 8, rotation: 0, color: C.lime, hint: '티라노의 귀여운 왼쪽 팔을 달아요!' },
      { typeId: '1x2', x: 10, y: 12, z: 8, rotation: 0, color: C.lime, hint: '티라노의 귀여운 오른쪽 팔을 달아요!' },
      { typeId: '1x2', x: 7, y: 15, z: 6, rotation: 1, color: C.lime, hint: '등 위쪽 연두색 가시를 올려요!' },
      { typeId: '2x4', x: 6, y: 15, z: 7, rotation: 1, color: C.green, hint: '굵은 공룡 목을 세워요!' },
      { typeId: '2x4', x: 6, y: 15, z: 9, rotation: 1, color: C.green, hint: '앞으로 뻗은 커다란 아래턱을 붙여요!' },
      { typeId: '1x4', x: 6, y: 15, z: 11, rotation: 1, color: C.green, hint: '아래턱 끝부분을 완성해요!' },
      { typeId: '2x4', x: 6, y: 18, z: 7, rotation: 1, color: C.red, hint: '크앙! 쩍 벌린 빨간 입 안쪽을 만들어요!' },
      { typeId: '1x1', x: 6, y: 18, z: 11, rotation: 0, color: C.white, hint: '왼쪽 날카로운 하얀 송곳니를 끼워요!' },
      { typeId: '1x1', x: 9, y: 18, z: 11, rotation: 0, color: C.white, hint: '오른쪽 날카로운 하얀 송곳니를 끼워요!' },
      { typeId: '2x4', x: 6, y: 21, z: 7, rotation: 1, color: C.green, hint: '거대한 머리 뒤쪽을 올려요!' },
      { typeId: '2x4', x: 6, y: 21, z: 9, rotation: 1, color: C.green, hint: '묵직한 위턱을 덮어주세요!' },
      { typeId: '1x4', x: 6, y: 21, z: 11, rotation: 1, color: C.green, hint: '티라노 코 끝을 완성해요!' },
      { typeId: '1x1', x: 6, y: 24, z: 9, rotation: 0, color: C.yellow, hint: '매서운 왼쪽 노란 눈을 붙여요!' },
      { typeId: '1x1', x: 9, y: 24, z: 9, rotation: 0, color: C.yellow, hint: '매서운 오른쪽 노란 눈을 붙여요!' },
      { typeId: '2x2', x: 7, y: 24, z: 7, rotation: 0, color: C.lime, hint: '마지막 머리 위 왕관 볏을 올리면 킹 티라노 완성!' },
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
  // 16. 마스터 마인크래프트 — 2층 나무 요새 (34단계)
  // --------------------------------------------------------------------------
  {
    id: 'master-mc-fortress',
    title: '마인크래프트 2층 나무 요새',
    emoji: '🏰',
    theme: '마인크래프트',
    difficulty: 4,
    description: '통나무 기둥과 타오르는 횃불, 2층 돌 성벽과 깃발이 휘날리는 마인크래프트 비밀 요새!',
    steps: [
      { typeId: '1x1', x: 4, y: 0, z: 9, rotation: 0, color: C.brown, hint: '앞 왼쪽 통나무 기둥을 세워요!' },
      { typeId: '1x1', x: 11, y: 0, z: 9, rotation: 0, color: C.brown, hint: '앞 오른쪽 통나무 기둥을 세워요!' },
      { typeId: '1x1', x: 4, y: 0, z: 4, rotation: 0, color: C.brown, hint: '뒤 왼쪽 통나무 기둥을 세워요!' },
      { typeId: '1x1', x: 11, y: 0, z: 4, rotation: 0, color: C.brown, hint: '뒤 오른쪽 통나무 기둥을 세워요!' },
      { typeId: '1x4', x: 5, y: 0, z: 4, rotation: 1, color: C.tan, hint: '1층 뒤쪽 나무 판자 벽(왼쪽)을 세워요!' },
      { typeId: '1x2', x: 9, y: 0, z: 4, rotation: 1, color: C.tan, hint: '1층 뒤쪽 나무 판자 벽(오른쪽)을 채워요!' },
      { typeId: '1x4', x: 4, y: 0, z: 5, rotation: 0, color: C.tan, hint: '1층 왼쪽 나무 벽을 세워요!' },
      { typeId: '1x4', x: 11, y: 0, z: 5, rotation: 0, color: C.tan, hint: '1층 오른쪽 나무 벽을 세워요!' },
      { typeId: '1x2', x: 5, y: 0, z: 9, rotation: 1, color: C.tan, hint: '1층 앞쪽 왼쪽 나무 벽을 세워요!' },
      { typeId: '1x2', x: 7, y: 0, z: 9, rotation: 1, color: C.glass, isTransparent: true, hint: '요새 정문 유리문을 끼워요!' },
      { typeId: '1x2', x: 9, y: 0, z: 9, rotation: 1, color: C.tan, hint: '1층 앞쪽 오른쪽 나무 벽을 세워요!' },
      { typeId: '1x1', x: 5, y: 0, z: 10, rotation: 0, color: C.brown, hint: '정문 왼쪽 횃불 기둥을 꽂아요!' },
      { typeId: '1x1', x: 10, y: 0, z: 10, rotation: 0, color: C.brown, hint: '정문 오른쪽 횃불 기둥을 꽂아요!' },
      { typeId: '1x1', x: 4, y: 3, z: 9, rotation: 0, color: C.brown, hint: '앞 왼쪽 통나무 기둥을 2단으로 올려요!' },
      { typeId: '1x1', x: 11, y: 3, z: 9, rotation: 0, color: C.brown, hint: '앞 오른쪽 통나무 기둥을 올려요!' },
      { typeId: '1x1', x: 4, y: 3, z: 4, rotation: 0, color: C.brown, hint: '뒤 왼쪽 통나무 기둥을 올려요!' },
      { typeId: '1x1', x: 11, y: 3, z: 4, rotation: 0, color: C.brown, hint: '뒤 오른쪽 통나무 기둥을 올려요!' },
      { typeId: '1x4', x: 5, y: 3, z: 4, rotation: 1, color: C.tan, hint: '2단 뒤쪽 나무 벽 왼쪽을 쌓아요!' },
      { typeId: '1x2', x: 9, y: 3, z: 4, rotation: 1, color: C.tan, hint: '2단 뒤쪽 나무 벽 오른쪽을 쌓아요!' },
      { typeId: '1x4', x: 4, y: 3, z: 5, rotation: 0, color: C.glass, isTransparent: true, hint: '왼쪽 넓은 마인크래프트 유리창을 끼워요!' },
      { typeId: '1x4', x: 11, y: 3, z: 5, rotation: 0, color: C.glass, isTransparent: true, hint: '오른쪽 넓은 마인크래프트 유리창을 끼워요!' },
      { typeId: '1x2', x: 5, y: 3, z: 9, rotation: 1, color: C.tan, hint: '2단 앞쪽 왼쪽 벽을 올려요!' },
      { typeId: '1x2', x: 7, y: 3, z: 9, rotation: 1, color: C.glass, isTransparent: true, hint: '정문 위쪽 유리를 끼워요!' },
      { typeId: '1x2', x: 9, y: 3, z: 9, rotation: 1, color: C.tan, hint: '2단 앞쪽 오른쪽 벽을 올려요!' },
      { typeId: '1x1', x: 5, y: 3, z: 10, rotation: 0, color: C.orange, hint: '활활! 왼쪽 횃불에 불을 붙여요!' },
      { typeId: '1x1', x: 10, y: 3, z: 10, rotation: 0, color: C.orange, hint: '활활! 오른쪽 횃불에 불을 붙여요!' },
      { typeId: '2x4', x: 4, y: 6, z: 8, rotation: 1, color: C.brown, hint: '2층 나무 천장 앞 왼쪽을 덮어요!' },
      { typeId: '2x4', x: 8, y: 6, z: 8, rotation: 1, color: C.brown, hint: '2층 나무 천장 앞 오른쪽을 덮어요!' },
      { typeId: '2x4', x: 4, y: 6, z: 4, rotation: 1, color: C.brown, hint: '2층 나무 천장 뒤 왼쪽을 덮어요!' },
      { typeId: '2x4', x: 8, y: 6, z: 4, rotation: 1, color: C.brown, hint: '2층 나무 천장 뒤 오른쪽을 덮어요!' },
      { typeId: '2x4', x: 4, y: 6, z: 6, rotation: 1, color: C.lightGray, hint: '옥상 중앙 조약돌 바닥 왼쪽을 깔아요!' },
      { typeId: '2x4', x: 8, y: 6, z: 6, rotation: 1, color: C.lightGray, hint: '옥상 중앙 조약돌 바닥 오른쪽을 깔아요!' },
      { typeId: '1x2', x: 4, y: 9, z: 9, rotation: 1, color: C.darkGray, hint: '옥상 앞 왼쪽 돌 성벽을 세워요!' },
      { typeId: '1x2', x: 7, y: 9, z: 9, rotation: 1, color: C.darkGray, hint: '옥상 앞 가운데 돌 성벽을 세워요!' },
      { typeId: '1x2', x: 10, y: 9, z: 9, rotation: 1, color: C.darkGray, hint: '옥상 앞 오른쪽 돌 성벽을 세워요!' },
      { typeId: '1x4', x: 4, y: 9, z: 4, rotation: 1, color: C.darkGray, hint: '옥상 뒤 왼쪽 돌 성벽을 세워요!' },
      { typeId: '1x4', x: 8, y: 9, z: 4, rotation: 1, color: C.darkGray, hint: '옥상 뒤 오른쪽 돌 성벽을 세워요!' },
      { typeId: '1x1', x: 7, y: 9, z: 6, rotation: 0, color: C.brown, hint: '옥상 중앙에 깃발 기둥을 세워요!' },
      { typeId: '1x2', x: 7, y: 12, z: 6, rotation: 1, color: C.green, hint: '초록색 마인크래프트 깃발을 달면 요새 완성!' },
    ],
  },
];

/** ID로 조립도 정보를 찾는 도우미 함수 */
export function getBlueprintById(id: string | null): Blueprint | null {
  if (!id) return null;
  return BLUEPRINTS.find((b) => b.id === id) ?? null;
}
