import type { Blueprint } from './blueprints';

// 레고 포켓몬 시리즈 전용 색상 팔레트
const PK = {
  red: '#E3000B',
  orange: '#FF7A00',
  yellow: '#FFD502',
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
  glassBlue: '#7CE8FF',
  glassYellow: '#FFE94D',
  glassOrange: '#FF9500',
  glassRed: '#FF3B4E',
};

/**
 * 레고 포켓몬 공식 라인업(72151 이브이 · 72152 피카츄 & 몬스터볼 · 72153 이상해꽃·리자몽·거북왕 3대장 ·
 * 40892 관동 배지 컬렉션) 및 관동 스타터 공원 단계별 조립도 5종!
 */
export const POKEMON_BLUEPRINTS: Blueprint[] = [
  // ==========================================================================
  // 1. 관동 스타터 포켓몬 공원 (16×16, Lv.1 초급, 20단계)
  // ==========================================================================
  {
    id: 'poke-bp-kanto-starter-park',
    title: '관동 스타터 포켓몬 공원',
    emoji: '⚡',
    theme: '포켓몬',
    difficulty: 1,
    boardSize: 16,
    description:
      '피카츄·이브이·파이리·꼬부기·이상해씨가 함께 노는 포켓몬 공원! 몬스터볼 게이트 아래에서 첫 포켓몬을 만나보세요.',
    steps: [
      // 바닥 지형 (잔디밭 + 중앙 돌길 + 파란 연못)
      { typeId: 'p4x8', x: 0, y: 0, z: 4, rotation: 0, color: PK.green, hint: '왼쪽 초록 풀밭 바닥을 깔아주세요!' },
      { typeId: 'p4x8', x: 12, y: 0, z: 4, rotation: 0, color: PK.lime, hint: '오른쪽 연두 풀밭 바닥을 깔아주세요!' },
      { typeId: 'p4x8', x: 4, y: 0, z: 10, rotation: 1, color: PK.lightGray, hint: '포켓몬들이 걷는 중앙 돌길을 깔아요!' },
      { typeId: 'p4x8', x: 4, y: 0, z: 2, rotation: 1, color: PK.glassBlue, isTransparent: true, hint: '뒤쪽 시원한 파란 연못을 만들어요!' },

      // 입구 몬스터볼 게이트 아치
      { typeId: 't1x1', x: 5, y: 0, z: 14, rotation: 0, color: PK.red, hint: '게이트 왼쪽 빨간 기둥을 세워요!' },
      { typeId: 't1x1', x: 10, y: 0, z: 14, rotation: 0, color: PK.white, hint: '게이트 오른쪽 하얀 기둥을 세워요!' },
      { typeId: '1x6', x: 5, y: 6, z: 14, rotation: 1, color: PK.black, hint: '기둥 위를 잇는 검은 몬스터볼 들보를 올려요!' },
      { typeId: 'lamp1x1', x: 7, y: 9, z: 14, rotation: 0, color: PK.red, hint: '게이트 중앙 빨간 반짝이 장식!' },
      { typeId: 'lamp1x1', x: 8, y: 9, z: 14, rotation: 0, color: PK.white, hint: '게이트 중앙 하얀 반짝이 장식!' },
      { typeId: 'cone1x1', x: 5, y: 9, z: 14, rotation: 0, color: PK.yellow, hint: '왼쪽 꼭대기 노란 번개 장식!' },
      { typeId: 'cone1x1', x: 10, y: 9, z: 14, rotation: 0, color: PK.yellow, hint: '오른쪽 꼭대기 노란 번개 장식!' },

      // 나무·꽃 & 스타터 포켓몬 친구들
      { typeId: 'tree1x1', x: 1, y: 0, z: 1, rotation: 0, color: PK.green, hint: '왼쪽 구석 미니 나무!' },
      { typeId: 'tree1x1', x: 14, y: 0, z: 1, rotation: 0, color: PK.green, hint: '오른쪽 구석 미니 나무!' },
      { typeId: 'flower1x1', x: 2, y: 1, z: 8, rotation: 0, color: PK.pink, hint: '풀밭 위 분홍 꽃 장식!' },
      { typeId: 'flower1x1', x: 14, y: 1, z: 8, rotation: 0, color: PK.yellow, hint: '오른쪽 풀밭 위 노란 꽃 장식!' },
      { typeId: 'poke_squirtle', x: 7, y: 1, z: 3, rotation: 0, color: PK.sky, hint: '파란 연못 위에서 첨벙거리는 꼬부기!' },
      { typeId: 'poke_bulbasaur', x: 1, y: 1, z: 5, rotation: 0, color: PK.green, hint: '풀밭 위 귀여운 이상해씨!' },
      { typeId: 'poke_charmander', x: 13, y: 1, z: 5, rotation: 0, color: PK.orange, hint: '꼬리 불꽃이 반짝이는 파이리!' },
      { typeId: 'poke_eevee', x: 1, y: 1, z: 9, rotation: 0, color: PK.brown, hint: '복슬복슬 귀여운 이브이!' },
      { typeId: 'poke_pokeball', x: 13, y: 1, z: 9, rotation: 0, color: PK.red, hint: '언제든 던질 수 있는 빨간 몬스터볼!' },
      { typeId: 'poke_pikachu', x: 7, y: 1, z: 10, rotation: 0, color: PK.yellow, hint: '중앙 돌길 위의 주인공 피카츄!' },
      { typeId: 'poke_trainer_red', x: 5, y: 1, z: 12, rotation: 0, color: PK.red, hint: '마지막으로 트레이너 레드까지 세우면 완성!' },
    ],
  },

  // ==========================================================================
  // 2. 72151 이브이 & 진화 비밀 전시대 (16×16, Lv.2 중급, 19단계)
  // ==========================================================================
  {
    id: 'poke-bp-72151-eevee',
    title: '72151 이브이 & 진화 비밀 전시대',
    emoji: '🦊',
    theme: '포켓몬',
    difficulty: 2,
    boardSize: 16,
    description:
      '레고 72151 이브이의 18+ 블랙 스탠드와 머리 속 8종 이브이 진화 속성(불·물·전기·에스퍼 등) 컬러 타일 이스터에그를 재현!',
    steps: [
      // 18+ 컬렉터 블랙 스탠드 베이스
      { typeId: 'p8x8', x: 4, y: 0, z: 4, rotation: 0, color: PK.black, hint: '18+ 컬렉터용 8×8 검은 전시 바닥을 깔아요!' },
      { typeId: 'p2x6', x: 5, y: 0, z: 12, rotation: 1, color: PK.black, hint: '앞쪽 도감 명판 받침을 붙어요!' },
      { typeId: 'tile1x4', x: 6, y: 1, z: 12, rotation: 1, color: PK.yellow, hint: '이브이 도감 번호 #0133 노란 명판 타일!' },

      // 8종 진화(이브이즈) 컬러 타일 이스터에그
      { typeId: 'tile1x1', x: 5, y: 1, z: 5, rotation: 0, color: PK.red, hint: '불꽃 진화 부스터를 상징하는 빨간 타일!' },
      { typeId: 'tile1x1', x: 7, y: 1, z: 5, rotation: 0, color: PK.blue, hint: '물 진화 샤미드를 상징하는 파란 타일!' },
      { typeId: 'tile1x1', x: 9, y: 1, z: 5, rotation: 0, color: PK.yellow, hint: '번개 진화 쥬피썬더를 상징하는 노란 타일!' },
      { typeId: 'tile1x1', x: 10, y: 1, z: 6, rotation: 0, color: PK.pink, hint: '에스퍼 진화 에브이 분홍 타일!' },
      { typeId: 'tile1x1', x: 5, y: 1, z: 9, rotation: 0, color: PK.purple, hint: '어둠 진화 블래키 보라 타일!' },
      { typeId: 'tile1x1', x: 7, y: 1, z: 10, rotation: 0, color: PK.green, hint: '풀 진화 리피아 초록 타일!' },
      { typeId: 'tile1x1', x: 9, y: 1, z: 10, rotation: 0, color: PK.sky, hint: '얼음 진화 글레이시아 하늘 타일!' },
      { typeId: 'tile1x1', x: 10, y: 1, z: 8, rotation: 0, color: PK.white, hint: '페어리 진화 님피아 하얀 타일까지 8속성 완료!' },

      // 중앙 전시 단상 & 이브이 본체
      { typeId: '2x2', x: 7, y: 1, z: 7, rotation: 0, color: PK.tan, hint: '중앙에 크림색 이브이 전시 단상을 올려요!' },
      { typeId: 'poke_eevee', x: 7, y: 4, z: 7, rotation: 0, color: PK.brown, hint: '단상 위에 귀가 쫑긋한 이브이를 올려주세요!' },

      // 뒤쪽 조명 벽 & 주변 소품
      { typeId: '1x6', x: 5, y: 1, z: 4, rotation: 1, color: PK.darkGray, hint: '뒤쪽 전시대 회색 등벽을 세워요!' },
      { typeId: 'lamp1x1', x: 5, y: 4, z: 4, rotation: 0, color: PK.glassYellow, isTransparent: true, hint: '왼쪽 전시 스포트라이트!' },
      { typeId: 'lamp1x1', x: 10, y: 4, z: 4, rotation: 0, color: PK.glassYellow, isTransparent: true, hint: '오른쪽 전시 스포트라이트!' },
      { typeId: 'poke_pokeball', x: 1, y: 0, z: 7, rotation: 0, color: PK.red, hint: '왼쪽 전시 몬스터볼!' },
      { typeId: 'poke_trainer_misty', x: 13, y: 0, z: 9, rotation: 0, color: PK.yellow, hint: '이브이를 귀여워하는 관장 이슬이!' },
      { typeId: 'flower1x1', x: 2, y: 0, z: 10, rotation: 0, color: PK.pink, hint: '전시대 옆 분홍 꽃 장식으로 마무리!' },
    ],
  },

  // ==========================================================================
  // 3. 72152 피카츄 & 번개 몬스터볼 (16×16, Lv.3 고급, 17단계)
  // ==========================================================================
  {
    id: 'poke-bp-72152-pikachu-ball',
    title: '72152 피카츄 & 번개 몬스터볼',
    emoji: '⚡',
    theme: '포켓몬',
    difficulty: 3,
    boardSize: 16,
    description:
      '검은 번개 스탠드 위 열린 몬스터볼에서 투명 하늘·노랑 번개 에너지를 뿜으며 튀어나오는 레고 피카츄 역동적 디오라마!',
    steps: [
      // 검은 번개 베이스 & 노란 번개 포인트
      { typeId: 'p8x8', x: 4, y: 0, z: 4, rotation: 0, color: PK.black, hint: '8×8 검은 번개 스탠드 베이스를 깔아요!' },
      { typeId: 'p2x4', x: 6, y: 0, z: 12, rotation: 1, color: PK.yellow, hint: '앞쪽으로 뻗어 나온 노란 번개 발판!' },
      { typeId: 'tile1x4', x: 4, y: 1, z: 10, rotation: 1, color: PK.yellow, hint: '왼쪽 번개 무늬 노란 타일!' },
      { typeId: 'tile1x3', x: 9, y: 1, z: 5, rotation: 1, color: PK.yellow, hint: '몬스터볼 옆 번개 무늬 노란 타일!' },

      // 뒤쪽 배경 게이트
      { typeId: 't1x1', x: 4, y: 1, z: 4, rotation: 0, color: PK.black, hint: '스탠드 뒤 왼쪽 기둥을 세워요!' },
      { typeId: 't1x1', x: 11, y: 1, z: 4, rotation: 0, color: PK.black, hint: '스탠드 뒤 오른쪽 기둥을 세워요!' },
      { typeId: '1x8', x: 4, y: 7, z: 4, rotation: 1, color: PK.yellow, hint: '위쪽 노란 번개 프레임 바를 올려요!' },

      // 투명 하늘색 + 노랑 번개 이펙트 기둥들
      { typeId: 'cyl1x1', x: 5, y: 1, z: 7, rotation: 0, color: PK.glassBlue, isTransparent: true, hint: '왼쪽 투명 하늘색 스파크 기둥!' },
      { typeId: 'cone1x1', x: 5, y: 4, z: 7, rotation: 0, color: PK.glassYellow, isTransparent: true, hint: '위쪽 찌릿찌릿 노란 번개 뿔!' },
      { typeId: 'cyl1x1', x: 10, y: 1, z: 8, rotation: 0, color: PK.glassBlue, isTransparent: true, hint: '오른쪽 투명 하늘색 스파크 기둥!' },
      { typeId: 'cone1x1', x: 10, y: 4, z: 8, rotation: 0, color: PK.glassYellow, isTransparent: true, hint: '위쪽 노란 번개 스파크 뿔!' },
      { typeId: 'lamp1x1', x: 6, y: 1, z: 9, rotation: 0, color: PK.glassBlue, isTransparent: true, hint: '바닥을 밝히는 전기 불꽃 1!' },
      { typeId: 'lamp1x1', x: 9, y: 1, z: 10, rotation: 0, color: PK.glassYellow, isTransparent: true, hint: '바닥을 밝히는 전기 불꽃 2!' },

      // 열린 몬스터볼 + 도약 스탠드 + 피카츄!
      { typeId: 'poke_pokeball_open', x: 7, y: 1, z: 4, rotation: 0, color: PK.red, hint: '뚜껑이 활짝 열린 번개 몬스터볼 배치!' },
      { typeId: '2x2', x: 7, y: 1, z: 7, rotation: 0, color: PK.glassBlue, isTransparent: true, hint: '피카츄가 뛰어오르는 투명 번개 받침대!' },
      { typeId: 'poke_pikachu', x: 7, y: 4, z: 7, rotation: 0, color: PK.yellow, hint: '몬스터볼에서 튀어나오는 피카츄를 올리면 하이라이트!' },
      { typeId: 'poke_trainer_red', x: 4, y: 1, z: 11, rotation: 0, color: PK.red, hint: '"가랏 피카츄!" 외치는 트레이너 레드!' },
      { typeId: 'poke_pokeball', x: 10, y: 1, z: 10, rotation: 0, color: PK.red, hint: '예비 몬스터볼까지 올려 72152 디오라마 완성!' },
    ],
  },

  // ==========================================================================
  // 4. 40892 관동 배지 컬렉션 & 체육관 (24×24, Lv.3 고급, 19단계)
  // ==========================================================================
  {
    id: 'poke-bp-40892-kanto-gym',
    title: '40892 관동 배지 컬렉션 & 체육관',
    emoji: '🏅',
    theme: '포켓몬',
    difficulty: 3,
    boardSize: 24,
    description:
      '8개 관동 체육관 배지가 빛나는 파란 40892 배지 케이스와 빨강·하양 몬스터볼 배틀 코트! 뮤츠·잠만보·피카츄 빅매치!',
    steps: [
      // 빨강·검정·하양 대형 몬스터볼 배틀 코트 (x=4..20, z=6..16)
      { typeId: 'p4x8', x: 4, y: 0, z: 6, rotation: 1, color: PK.red, hint: '배틀 코트 위쪽 왼쪽 빨간 바닥을 깔아요!' },
      { typeId: 'p4x8', x: 12, y: 0, z: 6, rotation: 1, color: PK.red, hint: '배틀 코트 위쪽 오른쪽 빨간 바닥을 깔아요!' },
      { typeId: 'p2x8', x: 4, y: 0, z: 10, rotation: 1, color: PK.black, hint: '배틀 코트 중앙 검은 벨트 왼쪽!' },
      { typeId: 'p2x8', x: 12, y: 0, z: 10, rotation: 1, color: PK.black, hint: '배틀 코트 중앙 검은 벨트 오른쪽!' },
      { typeId: 'p4x8', x: 4, y: 0, z: 12, rotation: 1, color: PK.white, hint: '배틀 코트 아래쪽 왼쪽 하얀 바닥을 깔아요!' },
      { typeId: 'p4x8', x: 12, y: 0, z: 12, rotation: 1, color: PK.white, hint: '배틀 코트 아래쪽 오른쪽 하얀 바닥을 깔아요!' },

      // 40892 관동 배지 케이스 명예 단상
      { typeId: '2x6', x: 9, y: 0, z: 2, rotation: 1, color: PK.blue, hint: '체육관 중앙 뒤쪽 파란 명예 단상을 세워요!' },
      { typeId: 'poke_badge_case', x: 10, y: 3, z: 2, rotation: 0, color: PK.blue, hint: '8개 관동 배지가 진열된 40892 파란 배지 케이스!' },
      { typeId: 'cyl1x1', x: 9, y: 3, z: 2, rotation: 0, color: PK.yellow, hint: '단상 왼쪽 황금 챔피언 트로피 기둥!' },
      { typeId: 'cyl1x1', x: 14, y: 3, z: 2, rotation: 0, color: PK.yellow, hint: '단상 오른쪽 황금 챔피언 트로피 기둥!' },
      { typeId: 'poke_masterball', x: 6, y: 0, z: 2, rotation: 0, color: PK.purple, hint: '전설의 보라색 마스터볼 전시!' },
      { typeId: 'poke_pokeball', x: 16, y: 0, z: 2, rotation: 0, color: PK.red, hint: '명예의 빨간 몬스터볼 전시!' },

      // 경기장 양쪽 조명 타워
      { typeId: 't2x2', x: 2, y: 0, z: 4, rotation: 0, color: PK.darkGray, hint: '왼쪽 경기장 스포트라이트 기둥!' },
      { typeId: 't2x2', x: 20, y: 0, z: 4, rotation: 0, color: PK.darkGray, hint: '오른쪽 경기장 스포트라이트 기둥!' },
      { typeId: 'lamp1x1', x: 2, y: 6, z: 4, rotation: 0, color: PK.glassBlue, isTransparent: true, hint: '푸른 경기장 조명!' },
      { typeId: 'lamp1x1', x: 21, y: 6, z: 4, rotation: 0, color: PK.glassRed, isTransparent: true, hint: '붉은 경기장 조명!' },

      // 포켓몬 체육관 배틀 & 관전자!
      { typeId: 'poke_snorlax', x: 10, y: 1, z: 7, rotation: 0, color: PK.blue, hint: '코트 한가운데에서 낮잠 자며 심판 보는 잠만보!' },
      { typeId: 'poke_eevee', x: 5, y: 1, z: 7, rotation: 0, color: PK.brown, hint: '왼쪽 코너에서 응원하는 이브이!' },
      { typeId: 'poke_squirtle', x: 17, y: 1, z: 7, rotation: 0, color: PK.sky, hint: '오른쪽 코너에서 응원하는 꼬부기!' },
      { typeId: 'poke_trainer_red', x: 5, y: 1, z: 13, rotation: 1, color: PK.red, hint: '도전자 트레이너 레드 입장!' },
      { typeId: 'poke_pikachu', x: 7, y: 1, z: 12, rotation: 1, color: PK.yellow, hint: '레드와 함께 출격하는 피카츄!' },
      { typeId: 'poke_trainer_misty', x: 18, y: 1, z: 13, rotation: 3, color: PK.yellow, hint: '블루시티 체육관 관장 이슬이!' },
      { typeId: 'poke_mewtwo', x: 14, y: 1, z: 12, rotation: 3, color: PK.purple, hint: '초강력 사이코 파워를 뿜는 전설의 뮤츠 등장!' },
    ],
  },

  // ==========================================================================
  // 5. 72153 이상해꽃·리자몽·거북왕 3대장 3바이옴 디오라마 (24×24, Lv.4 마스터 대작, 28단계)
  // ==========================================================================
  {
    id: 'poke-bp-72153-trio-diorama',
    title: '72153 이상해꽃·리자몽·거북왕 3대장',
    emoji: '🔥',
    theme: '포켓몬',
    difficulty: 4,
    boardSize: 24,
    description:
      '6,838피스 전설의 3대장 합체 디오라마! 왼쪽 풀 숲 이상해꽃, 중앙 높은 화산 용암 기둥 위 리자몽, 오른쪽 파도 위 거북왕까지!',
    steps: [
      // 1구역: 왼쪽 풀 타입 바이옴 (x=1..7, z=6..18)
      { typeId: 'p4x8', x: 1, y: 0, z: 6, rotation: 0, color: PK.green, hint: '[풀 바이옴] 왼쪽 초록 숲 바닥판을 깔아요!' },
      { typeId: 'p2x8', x: 5, y: 0, z: 6, rotation: 0, color: PK.lime, hint: '[풀 바이옴] 안쪽 연두 풀밭 판을 이어붙여요!' },
      { typeId: 'p4x6', x: 1, y: 0, z: 14, rotation: 1, color: PK.green, hint: '[풀 바이옴] 앞쪽 풀 정원을 완성해요!' },
      { typeId: 'cyl1x1', x: 1, y: 1, z: 7, rotation: 0, color: PK.brown, hint: '[풀 바이옴] 왼쪽 나무 그루터기 1!' },
      { typeId: 'cyl1x1', x: 6, y: 1, z: 7, rotation: 0, color: PK.brown, hint: '[풀 바이옴] 오른쪽 나무 그루터기 2!' },
      { typeId: 'tree1x1', x: 1, y: 1, z: 16, rotation: 0, color: PK.green, hint: '[풀 바이옴] 우거진 숲속 나무!' },
      { typeId: 'flower1x1', x: 2, y: 1, z: 17, rotation: 0, color: PK.pink, hint: '[풀 바이옴] 분홍 꽃!' },
      { typeId: 'flower1x1', x: 5, y: 1, z: 17, rotation: 0, color: PK.white, hint: '[풀 바이옴] 하얀 은방울꽃 장식!' },
      { typeId: 'poke_bulbasaur', x: 3, y: 1, z: 15, rotation: 0, color: PK.green, hint: '[풀 바이옴] 귀염둥이 이상해씨!' },
      { typeId: 'poke_venusaur', x: 2, y: 1, z: 9, rotation: 0, color: PK.green, hint: '[풀 바이옴] 등 위 대형 분홍꽃을 활짝 피운 이상해꽃!' },

      // 2구역: 중앙 불꽃/화산 바이옴 (x=8..16, z=4..16)
      { typeId: 'p8x8', x: 8, y: 0, z: 4, rotation: 0, color: PK.black, hint: '[화산 바이옴] 중앙 검은 화산암 바닥 1!' },
      { typeId: 'p4x8', x: 8, y: 0, z: 12, rotation: 1, color: PK.darkGray, hint: '[화산 바이옴] 앞쪽 잿빛 화산암 바닥 2!' },
      { typeId: '4x4', x: 10, y: 1, z: 5, rotation: 0, color: PK.darkGray, hint: '[화산 바이옴] 3마리 중 가장 높은 중앙 화산 기둥 1층!' },
      { typeId: '4x4', x: 10, y: 4, z: 5, rotation: 0, color: PK.orange, hint: '[화산 바이옴] 용암이 흐르는 화산 기둥 2층!' },
      { typeId: 'slope2x2', x: 11, y: 1, z: 10, rotation: 0, color: PK.glassOrange, isTransparent: true, hint: '[화산 바이옴] 앞쪽으로 흘러내리는 투명 용암 폭포!' },
      { typeId: 'lamp1x1', x: 9, y: 1, z: 9, rotation: 0, color: PK.glassRed, isTransparent: true, hint: '[화산 바이옴] 이글거리는 왼쪽 용암 불꽃!' },
      { typeId: 'lamp1x1', x: 14, y: 1, z: 9, rotation: 0, color: PK.glassOrange, isTransparent: true, hint: '[화산 바이옴] 이글거리는 오른쪽 용암 불꽃!' },
      { typeId: 'poke_charizard', x: 10, y: 7, z: 5, rotation: 0, color: PK.orange, hint: '[화산 바이옴] 중앙 화산 정상에서 화염을 뿜는 리자몽!' },
      { typeId: 'poke_charmander', x: 11, y: 1, z: 13, rotation: 0, color: PK.orange, hint: '[화산 바이옴] 리자몽을 올려다보는 작은 파이리!' },

      // 3구역: 오른쪽 물/파도 바이옴 (x=17..23, z=6..18)
      { typeId: 'p4x8', x: 19, y: 0, z: 6, rotation: 0, color: PK.blue, hint: '[물 바이옴] 깊은 바다 파랑 바닥!' },
      { typeId: 'p2x8', x: 17, y: 0, z: 6, rotation: 0, color: PK.sky, hint: '[물 바이옴] 얕은 물가 하늘색 바닥!' },
      { typeId: 'p4x6', x: 17, y: 0, z: 14, rotation: 1, color: PK.glassBlue, isTransparent: true, hint: '[물 바이옴] 맑고 투명한 앞쪽 바다!' },
      { typeId: '2x4', x: 18, y: 1, z: 6, rotation: 1, color: PK.glassBlue, isTransparent: true, hint: '[물 바이옴] 거세게 치솟는 투명 파도 기둥!' },
      { typeId: 'slope1x2', x: 18, y: 4, z: 6, rotation: 0, color: PK.white, hint: '[물 바이옴] 하얀 물거품 파도 1!' },
      { typeId: 'slope1x2', x: 20, y: 4, z: 6, rotation: 0, color: PK.white, hint: '[물 바이옴] 하얀 물거품 파도 2!' },
      { typeId: 'cone1x1', x: 22, y: 1, z: 8, rotation: 0, color: PK.glassBlue, isTransparent: true, hint: '[물 바이옴] 솟구치는 물기둥 이펙트!' },
      { typeId: 'poke_blastoise', x: 18, y: 1, z: 10, rotation: 0, color: PK.blue, hint: '[물 바이옴] 쌍물대포를 발사하는 거대한 거북왕!' },
      { typeId: 'poke_squirtle', x: 19, y: 1, z: 15, rotation: 0, color: PK.sky, hint: '[물 바이옴] 파도타기 즐기는 꼬부기!' },

      // 4구역: 전면 명예 컬렉션 & 트레이너 (z=19..23)
      { typeId: 'p4x12', x: 6, y: 0, z: 19, rotation: 1, color: PK.black, hint: '[명예 스탠드] 앞쪽 18+ 검은 전시 대로를 깔아요!' },
      { typeId: 'poke_trainer_red', x: 6, y: 1, z: 20, rotation: 2, color: PK.red, hint: '트레이너 레드 합류!' },
      { typeId: 'poke_pikachu', x: 8, y: 1, z: 20, rotation: 2, color: PK.yellow, hint: '인기 만점 피카츄 합류!' },
      { typeId: 'poke_badge_case', x: 11, y: 1, z: 20, rotation: 0, color: PK.blue, hint: '관동지방 8개 배지 컬렉션 케이스 전시!' },
      { typeId: 'poke_masterball', x: 15, y: 1, z: 20, rotation: 0, color: PK.purple, hint: '최강의 보라색 마스터볼!' },
      { typeId: 'poke_trainer_misty', x: 17, y: 1, z: 20, rotation: 2, color: PK.yellow, hint: '관장 이슬이까지 세우면 레고 포켓몬 3대장 완성!' },
    ],
  },

  // ==========================================================================
  // 6. 72154 포켓몬 트레이너 저니 : 몬스터볼 (24×24, Lv.4 마스터 대작, 22단계)
  // ==========================================================================
  {
    id: 'poke-bp-72154-trainer-journey',
    title: '72154 포켓몬 트레이너 저니 : 몬스터볼',
    emoji: '🔴',
    theme: '포켓몬',
    difficulty: 4,
    boardSize: 24,
    description:
      '대형 몬스터볼 안에 위층 오박사 연구실(스타터 3볼 연구대)과 아래층 포켓몬 배틀 아레나가 담긴 72154 2단 디오라마!',
    steps: [
      // 아래층 배틀 아레나 바닥 (하얀 반원 베이스 + 초록 풀밭 필드)
      { typeId: 'p4x8', x: 4, y: 0, z: 4, rotation: 1, color: PK.white, hint: '몬스터볼 아래쪽 왼쪽 하얀 바닥을 깔아요!' },
      { typeId: 'p4x8', x: 12, y: 0, z: 4, rotation: 1, color: PK.white, hint: '몬스터볼 아래쪽 오른쪽 하얀 바닥을 깔아요!' },
      { typeId: 'p4x8', x: 4, y: 0, z: 8, rotation: 1, color: PK.green, hint: '1층 배틀 아레나 왼쪽 풀밭!' },
      { typeId: 'p4x8', x: 12, y: 0, z: 8, rotation: 1, color: PK.lime, hint: '1층 배틀 아레나 오른쪽 풀밭!' },
      { typeId: 'p4x8', x: 8, y: 0, z: 12, rotation: 1, color: PK.green, hint: '배틀 아레나 앞마당 풀밭!' },

      // 2층 오박사 연구실 지지 기둥 & 2층 바닥판
      { typeId: 't2x2', x: 6, y: 1, z: 4, rotation: 0, color: PK.white, hint: '2층 연구실 왼쪽 하얀 기둥!' },
      { typeId: 't2x2', x: 11, y: 1, z: 4, rotation: 0, color: PK.black, hint: '중앙 검은 몬스터볼 잠금 기둥!' },
      { typeId: 't2x2', x: 16, y: 1, z: 4, rotation: 0, color: PK.white, hint: '2층 연구실 오른쪽 하얀 기둥!' },
      { typeId: 'p4x6', x: 6, y: 7, z: 4, rotation: 1, color: PK.tan, hint: '2층 오박사 연구실 왼쪽 마룻바닥!' },
      { typeId: 'p4x6', x: 12, y: 7, z: 4, rotation: 1, color: PK.tan, hint: '2층 오박사 연구실 오른쪽 마룻바닥!' },

      // 2층 오박사 연구실 내부 (3볼 연구대 · 오박사 · 컴퓨터 · 책장 · 빨간 돔 지붕)
      { typeId: 'poke_oak_desk', x: 10, y: 8, z: 5, rotation: 0, color: PK.brown, hint: '스타터 몬스터볼 3개와 포켓몬 도감이 놓인 오박사 연구대!' },
      { typeId: 'poke_prof_oak', x: 8, y: 8, z: 6, rotation: 0, color: PK.white, hint: '연구실의 주인 오박사님 입장!' },
      { typeId: 'console1x2', x: 14, y: 8, z: 5, rotation: 1, color: PK.darkGray, hint: '포켓몬 데이터 분석 컴퓨터 계기판!' },
      { typeId: '1x2', x: 6, y: 8, z: 4, rotation: 1, color: PK.brown, hint: '연구실 왼쪽 도감 책장!' },
      { typeId: '1x2', x: 16, y: 8, z: 4, rotation: 1, color: PK.brown, hint: '연구실 오른쪽 도감 책장!' },
      { typeId: '1x6', x: 9, y: 8, z: 4, rotation: 1, color: PK.red, hint: '연구실 뒤쪽 빨간 몬스터볼 반구 외벽!' },
      { typeId: '2x6', x: 9, y: 11, z: 4, rotation: 1, color: PK.red, hint: '위쪽을 덮는 빨간 몬스터볼 돔 지붕!' },

      // 1층 배틀 아레나 트레이너 & 포켓몬 대결!
      { typeId: 'poke_trainer_red', x: 6, y: 1, z: 10, rotation: 1, color: PK.red, hint: '1층 배틀 아레나 도전자 레드!' },
      { typeId: 'poke_pikachu', x: 8, y: 1, z: 10, rotation: 1, color: PK.yellow, hint: '레드의 파트너 피카츄 출격!' },
      { typeId: 'poke_eevee', x: 14, y: 1, z: 10, rotation: 3, color: PK.brown, hint: '맞서는 귀여운 이브이!' },
      { typeId: 'poke_picnicker', x: 17, y: 1, z: 10, rotation: 3, color: PK.green, hint: '이브이 트레이너 피크닉걸 합류!' },

      // 앞쪽 72154 대형 몬스터볼 스탠드!
      { typeId: 'p4x12', x: 6, y: 0, z: 17, rotation: 1, color: PK.black, hint: '앞쪽 대형 몬스터볼 전시 스탠드 바닥!' },
      { typeId: 'poke_giant_ball', x: 10, y: 1, z: 17, rotation: 0, color: PK.red, hint: '72154 상징! 초대형 레고 몬스터볼 전시!' },
      { typeId: 'poke_pokeball', x: 6, y: 1, z: 18, rotation: 0, color: PK.red, hint: '왼쪽 미니 몬스터볼 전시!' },
      { typeId: 'poke_premierball', x: 16, y: 1, z: 18, rotation: 0, color: PK.white, hint: '오른쪽 하얀 프리미어볼까지 세우면 72154 완성!' },
    ],
  },

  // ==========================================================================
  // 7. 몬스터볼 컬렉션 & 트레이너 굿즈 30729·30730 (16×16, Lv.2 중급, 17단계)
  // ==========================================================================
  {
    id: 'poke-bp-pokeball-collection',
    title: '몬스터볼 컬렉션 & 트레이너 굿즈',
    emoji: '⚪',
    theme: '포켓몬',
    difficulty: 2,
    boardSize: 16,
    description:
      '몬스터볼·슈퍼볼·하이퍼볼·마스터볼·프리미어볼·열린 번개볼 6종 풀세트와 30730 트레이너 굿즈(상처약·나무열매·던지기 표적)!',
    steps: [
      // 18+ 2단 몬스터볼 진열대 (x=2..14, z=4..8)
      { typeId: 'p4x12', x: 2, y: 0, z: 4, rotation: 1, color: PK.black, hint: '검은 2단 몬스터볼 진열대 바닥을 깔아요!' },
      { typeId: '2x12', x: 2, y: 1, z: 4, rotation: 1, color: PK.darkGray, hint: '뒤쪽 높은 진열 선반 2단을 올려요!' },

      // 2단 위쪽 전설/고급 볼 3종
      { typeId: 'poke_masterball', x: 3, y: 4, z: 4, rotation: 0, color: PK.purple, hint: '2단 왼쪽: 무조건 잡히는 보라색 마스터볼!' },
      { typeId: 'poke_pokeball_open', x: 7, y: 4, z: 4, rotation: 0, color: PK.red, hint: '2단 중앙: 번개 에너지가 솟는 열린 몬스터볼!' },
      { typeId: 'poke_ultraball', x: 11, y: 4, z: 4, rotation: 0, color: PK.black, hint: '2단 오른쪽: 검은 H줄무늬 하이퍼볼!' },

      // 1단 아래쪽 기본/특수 볼 3종
      { typeId: 'poke_pokeball', x: 3, y: 1, z: 6, rotation: 0, color: PK.red, hint: '1단 왼쪽: 오리지널 빨간 몬스터볼!' },
      { typeId: 'poke_greatball', x: 7, y: 1, z: 6, rotation: 0, color: PK.blue, hint: '1단 중앙: 파란 날개 무늬 슈퍼볼!' },
      { typeId: 'poke_premierball', x: 11, y: 1, z: 6, rotation: 0, color: PK.white, hint: '1단 오른쪽: 30729 하얀 기념 프리미어볼!' },

      // 30730 트레이너 굿즈 훈련 필드 (x=2..14, z=10..14)
      { typeId: 'p4x12', x: 2, y: 0, z: 10, rotation: 1, color: PK.green, hint: '앞쪽 트레이너 굿즈 & 훈련 풀밭을 깔아요!' },
      { typeId: 'lamp1x1', x: 3, y: 1, z: 11, rotation: 0, color: PK.purple, isTransparent: true, hint: '[30730] 체력을 채우는 보라색 상처약(포션)!' },
      { typeId: 'lamp1x1', x: 4, y: 1, z: 11, rotation: 0, color: PK.glassBlue, isTransparent: true, hint: '[30730] 고급 파란 하이퍼 상처약!' },
      { typeId: 'flower1x1', x: 3, y: 1, z: 13, rotation: 0, color: PK.pink, hint: '[30730] 달콤한 분홍 오랭/복숭 나무열매!' },
      { typeId: 'flower1x1', x: 4, y: 1, z: 13, rotation: 0, color: PK.yellow, hint: '[30730] 노란 자몽 나무열매!' },

      // 던지기 과녁 표적 2개 & 레드+피카츄
      { typeId: 't1x1', x: 11, y: 1, z: 10, rotation: 0, color: PK.red, hint: '[30730] 몬스터볼 던지기 연습 표적 기둥 1!' },
      { typeId: 'lamp1x1', x: 11, y: 7, z: 10, rotation: 0, color: PK.white, hint: '표적 과녁 원판 1!' },
      { typeId: 't1x1', x: 13, y: 1, z: 10, rotation: 0, color: PK.blue, hint: '[30730] 몬스터볼 던지기 연습 표적 기둥 2!' },
      { typeId: 'lamp1x1', x: 13, y: 7, z: 10, rotation: 0, color: PK.yellow, hint: '표적 과녁 원판 2!' },
      { typeId: 'poke_trainer_red', x: 6, y: 1, z: 11, rotation: 0, color: PK.red, hint: '몬스터볼 던지기 연습 중인 레드!' },
      { typeId: 'poke_pikachu', x: 8, y: 1, z: 11, rotation: 0, color: PK.yellow, hint: '옆에서 응원하는 피카츄까지 배치하면 완성!' },
    ],
  },
];
