import type { Blueprint } from './blueprints';

// 레고 쥬라기 월드 도미니언 전용 색상 팔레트
const JW = {
  red: '#E3000B',
  yellow: '#FFD502',
  orange: '#FF7A00',
  green: '#1B8A3D',
  lime: '#7AC70C',
  sky: '#29B6F6',
  blue: '#0055BF',
  brown: '#7C4A27',
  tan: '#E6C280',
  white: '#F7F8FA',
  lightGray: '#B4BCC4',
  darkGray: '#545E68',
  black: '#22262B',
};

/**
 * 유튜브 레퍼런스(76949 기가노토사우루스와 테리지노사우루스의 공격 · 76956 T-Rex 탈출 ·
 * 76950 트리케라톱스 트럭 매복 · 쥬라기 월드 대형 게이트)를 반영한 조립도 4종!
 */
export const JURASSIC_BLUEPRINTS: Blueprint[] = [
  // ==========================================================================
  // 1. 76949 바이오신 연구소 & 기가노토 vs 테리지노 대결 (24×24 마스터, 26단계)
  // ==========================================================================
  {
    id: 'jw-bp-76949-biosyn-hq',
    title: '76949 바이오신 연구소 & 공룡 대결',
    emoji: '🦖',
    theme: '공룡',
    difficulty: 4,
    boardSize: 24,
    description:
      '공룡 알 부화기·호박 전시실·관제탑·옥상 바이오신 헬기까지 재현한 연구소 앞에서 펼치는 기가노토 vs 테리지노 대결!',
    steps: [
      // 바이오신 유전학 연구소 본관 1층 바닥 (x=9..16, z=3..10)
      { typeId: 'p4x8', x: 9, y: 0, z: 3, rotation: 1, color: JW.white, hint: '바이오신 연구소 뒤쪽 하얀 1층 바닥을 깔아요!' },
      { typeId: 'p4x8', x: 9, y: 0, z: 7, rotation: 1, color: JW.lightGray, hint: '바이오신 연구소 앞쪽 회색 1층 바닥을 깔아요!' },
      { typeId: '2x8', x: 9, y: 1, z: 3, rotation: 1, color: JW.white, hint: '1층 연구소 하얀 뒷벽을 세워요!' },
      { typeId: '2x8', x: 9, y: 4, z: 3, rotation: 1, color: JW.lightGray, hint: '2층 연구실 뒷벽을 올려요!' },

      // 1층 부화실 & 앞 유리 외벽
      { typeId: 'jw_incubator', x: 10, y: 1, z: 6, rotation: 0, color: JW.white, hint: '1층 실험실 안에 공룡 알 부화기 & 호박 보석을 놓아요!' },
      { typeId: 'console1x2', x: 14, y: 1, z: 6, rotation: 1, color: JW.darkGray, hint: 'DNA 분석용 유전자 컴퓨터 계기판!' },
      { typeId: 'door1x2', x: 12, y: 1, z: 10, rotation: 1, color: JW.sky, hint: '연구소 정문 투명 유리 출입문!' },
      { typeId: 'window1x2', x: 10, y: 1, z: 10, rotation: 1, color: JW.sky, hint: '1층 왼쪽 투명 유리 외벽!' },
      { typeId: 'window1x2', x: 14, y: 1, z: 10, rotation: 1, color: JW.sky, hint: '1층 오른쪽 투명 유리 외벽!' },

      // 옥상 헬기 착륙장 & 바이오신 헬리콥터
      { typeId: 'p4x8', x: 9, y: 7, z: 3, rotation: 1, color: JW.darkGray, hint: '옥상 뒤쪽 헬기 착륙장을 덮어요!' },
      { typeId: 'p4x8', x: 9, y: 7, z: 7, rotation: 1, color: JW.lightGray, hint: '옥상 앞쪽 헬기 착륙장을 덮어요!' },
      { typeId: 'antenna1x1', x: 9, y: 8, z: 4, rotation: 0, color: JW.white, hint: '옥상 위성 접시 통신 안테나!' },
      { typeId: 'jw_biosyn_heli', x: 11, y: 8, z: 5, rotation: 0, color: JW.white, hint: '헬기장에 착륙한 덕티드 팬 바이오신 헬기!' },

      // 왼쪽 독립형 관제탑(감시탑) & 오른쪽 버기카 주차장
      { typeId: 't1x1', x: 2, y: 0, z: 5, rotation: 0, color: JW.darkGray, hint: '왼쪽 관제탑 첫 번째 회색 기둥!' },
      { typeId: 't1x1', x: 5, y: 0, z: 5, rotation: 0, color: JW.darkGray, hint: '왼쪽 관제탑 두 번째 회색 기둥!' },
      { typeId: 'ladder1x2', x: 2, y: 0, z: 7, rotation: 0, color: JW.lightGray, hint: '관제탑에 올라가는 사다리를 달아요!' },
      { typeId: '2x4', x: 2, y: 6, z: 5, rotation: 1, color: JW.darkGray, hint: '관제탑 2층 전망대 바닥을 올려요!' },
      { typeId: 'window1x2', x: 3, y: 9, z: 6, rotation: 1, color: JW.sky, hint: '관제탑 투명 유리 감시창!' },
      { typeId: 'lamp1x1', x: 4, y: 9, z: 5, rotation: 0, color: JW.red, hint: '공룡 습격 빨간 경보등!' },
      { typeId: 'jw_buggy', x: 18, y: 0, z: 6, rotation: 0, color: JW.darkGray, hint: '오른쪽 주차장에 쥬라기 버기카 배치!' },

      // 앞마당 76949 공룡 대격돌 & 6인방 주역!
      { typeId: 'palm1x1', x: 2, y: 0, z: 15, rotation: 0, color: JW.green, hint: '정글 야자수 나무 1!' },
      { typeId: 'palm1x1', x: 20, y: 0, z: 14, rotation: 0, color: JW.green, hint: '정글 야자수 나무 2!' },
      { typeId: 'jw_giganotosaurus', x: 6, y: 0, z: 14, rotation: 0, color: JW.green, hint: '거대한 육식공룡 기가노토사우루스 출현!' },
      { typeId: 'jw_therizinosaurus', x: 13, y: 0, z: 15, rotation: 0, color: JW.darkGray, hint: '긴 앞발톱의 테리지노사우루스 맞대결!' },
      { typeId: 'jw_owen', x: 10, y: 0, z: 19, rotation: 2, color: JW.blue, hint: '공룡 조련사 오웬 그레디!' },
      { typeId: 'jw_claire', x: 11, y: 0, z: 20, rotation: 2, color: JW.green, hint: '클레어 디어링 합류!' },
      { typeId: 'jw_grant', x: 4, y: 0, z: 20, rotation: 2, color: JW.lightGray, hint: '앨런 그랜트 박사!' },
      { typeId: 'jw_kayla', x: 17, y: 0, z: 11, rotation: 0, color: JW.green, hint: '헬기 조종사 카일라까지 세우면 76949 완성!' },
    ],
  },

  // ==========================================================================
  // 2. 76956 티라노사우루스 탈출 디오라마 (24×24, 18단계)
  // ==========================================================================
  {
    id: 'jw-bp-76956-trex-breakout',
    title: '76956 티라노사우루스 탈출',
    emoji: '🦖',
    theme: '공룡',
    difficulty: 4,
    boardSize: 24,
    description:
      '고압 전기 울타리를 부수고 나온 거대한 티라노사우루스! 쥬라기 탐험차와 그랜트 박사·오웬의 긴장감 넘치는 탈출!',
    steps: [
      // 정글 진흙 길 바닥 & 고압 전기 울타리
      { typeId: 'p4x8', x: 4, y: 0, z: 12, rotation: 1, color: JW.brown, hint: '빗속 정글 진흙 도로 왼쪽 판을 깔아요!' },
      { typeId: 'p4x8', x: 12, y: 0, z: 12, rotation: 1, color: JW.brown, hint: '빗속 정글 진흙 도로 오른쪽 판을 깔아요!' },
      { typeId: 't1x1', x: 4, y: 0, z: 7, rotation: 0, color: JW.darkGray, hint: '고압 전기 울타리 기둥 1!' },
      { typeId: 't1x1', x: 9, y: 0, z: 7, rotation: 0, color: JW.darkGray, hint: '고압 전기 울타리 기둥 2!' },
      { typeId: 't1x1', x: 14, y: 0, z: 7, rotation: 0, color: JW.darkGray, hint: '고압 전기 울타리 기둥 3!' },
      { typeId: 't1x1', x: 19, y: 0, z: 7, rotation: 0, color: JW.darkGray, hint: '고압 전기 울타리 기둥 4!' },
      { typeId: 'fence1x3', x: 6, y: 0, z: 7, rotation: 1, color: JW.black, hint: '왼쪽 고압 전기 울타리 철조망!' },
      { typeId: 'fence1x3', x: 16, y: 0, z: 7, rotation: 1, color: JW.black, hint: '오른쪽 고압 전기 울타리 철조망!' },
      { typeId: 'lamp1x1', x: 4, y: 6, z: 7, rotation: 0, color: JW.red, hint: '울타리 파손 경고등 1!' },
      { typeId: 'lamp1x1', x: 19, y: 6, z: 7, rotation: 0, color: JW.red, hint: '울타리 파손 경고등 2!' },

      // 정글 야자수 & 공룡
      { typeId: 'palm1x1', x: 2, y: 0, z: 10, rotation: 0, color: JW.green, hint: '우거진 정글 야자수 1!' },
      { typeId: 'palm1x1', x: 21, y: 0, z: 10, rotation: 0, color: JW.green, hint: '우거진 정글 야자수 2!' },
      { typeId: 'jw_trex', x: 11, y: 1, z: 11, rotation: 0, color: JW.brown, hint: '울타리를 뚫고 나온 거대한 티라노사우루스!' },
      { typeId: 'jw_buggy', x: 6, y: 1, z: 13, rotation: 1, color: JW.yellow, hint: '위기에 빠진 노랑·녹색 쥬라기 탐험 차량!' },
      { typeId: 'jw_raptor_blue', x: 18, y: 1, z: 15, rotation: 3, color: JW.sky, hint: '숲속에서 나타난 벨로시랩터 블루!' },
      { typeId: 'jw_grant', x: 5, y: 0, z: 18, rotation: 2, color: JW.tan, hint: '손전등 대신 발톱 화석을 든 그랜트 박사!' },
      { typeId: 'jw_owen', x: 14, y: 0, z: 18, rotation: 2, color: JW.blue, hint: '오웬 그레디까지 배치하면 T-Rex 탈출 완성!' },
    ],
  },

  // ==========================================================================
  // 3. 76950 트리케라톱스 트럭 매복 (16×16, 15단계)
  // ==========================================================================
  {
    id: 'jw-bp-76950-trike-ambush',
    title: '76950 트리케라톱스 트럭 매복',
    emoji: '🦕',
    theme: '공룡',
    difficulty: 3,
    boardSize: 16,
    description:
      '거친 정글을 달리는 쥬라기 오프로드 픽업트럭과 3뿔 공룡 트리케라톱스의 아슬아슬한 대치!',
    steps: [
      // 브릭 조립형 오프로드 픽업트럭 (x=3..6, z=4..9)
      { typeId: '2x6', x: 3, y: 0, z: 4, rotation: 0, color: JW.darkGray, hint: '튼튼한 픽업트럭 회색 차체를 놓아요!' },
      { typeId: 'wheel2x2', x: 1, y: 0, z: 4, rotation: 0, color: JW.black, hint: '왼쪽 뒤 큰 오프로드 바퀴!' },
      { typeId: 'wheel2x2', x: 5, y: 0, z: 4, rotation: 0, color: JW.black, hint: '오른쪽 뒤 큰 오프로드 바퀴!' },
      { typeId: 'wheel2x2', x: 1, y: 0, z: 8, rotation: 0, color: JW.black, hint: '왼쪽 앞 큰 오프로드 바퀴!' },
      { typeId: 'wheel2x2', x: 5, y: 0, z: 8, rotation: 0, color: JW.black, hint: '오른쪽 앞 큰 오프로드 바퀴!' },
      { typeId: 'headlight1x2', x: 3, y: 3, z: 9, rotation: 1, color: JW.yellow, hint: '트럭 앞 범퍼 헤드라이트!' },
      { typeId: 'windshield2x2', x: 3, y: 3, z: 7, rotation: 0, color: JW.sky, hint: '픽업트럭 운전석 앞유리창!' },
      { typeId: '1x2', x: 3, y: 3, z: 5, rotation: 1, color: JW.orange, hint: '뒤쪽 화물칸 공룡 수송 상자!' },
      { typeId: 'lamp1x1', x: 3, y: 6, z: 7, rotation: 0, color: JW.orange, hint: '지붕 위 탐험 서치라이트!' },

      // 트리케라톱스 · 블루 · 인물
      { typeId: 'palm1x1', x: 13, y: 0, z: 3, rotation: 0, color: JW.green, hint: '정글 야자수 나무!' },
      { typeId: 'bush1x2', x: 12, y: 0, z: 6, rotation: 0, color: JW.green, hint: '초록 정글 수풀 덤불!' },
      { typeId: 'jw_triceratops', x: 10, y: 0, z: 8, rotation: 2, color: JW.lime, hint: '강력한 3개의 뿔을 가진 트리케라톱스 돌진!' },
      { typeId: 'jw_raptor_blue', x: 8, y: 0, z: 3, rotation: 0, color: JW.sky, hint: '트럭 뒤를 노리는 벨로시랩터 블루!' },
      { typeId: 'jw_claire', x: 3, y: 0, z: 12, rotation: 0, color: JW.green, hint: '클레어 디어링 배치!' },
      { typeId: 'jw_owen', x: 6, y: 0, z: 12, rotation: 0, color: JW.blue, hint: '오웬 그레디까지 세우면 완성!' },
    ],
  },

  // ==========================================================================
  // 4. 쥬라기 월드 초대형 게이트 & 공룡 공원 (24×24 마스터, 22단계)
  // ==========================================================================
  {
    id: 'jw-bp-jurassic-gate',
    title: '쥬라기 월드 게이트 & 공룡 공원',
    emoji: '🌋',
    theme: '공룡',
    difficulty: 4,
    boardSize: 24,
    description:
      '타오르는 횃불이 반겨주는 쥬라기 월드 거대 아치 게이트! 목 긴 브라키오사우루스와 공룡 6종 총집합 공원!',
    steps: [
      // 초대형 쥬라기 월드 게이트 (x=8..15, z=13..15)
      { typeId: '2x2', x: 8, y: 0, z: 13, rotation: 0, color: JW.brown, hint: '게이트 왼쪽 튼튼한 돌·나무 기둥 1층!' },
      { typeId: '2x2', x: 14, y: 0, z: 13, rotation: 0, color: JW.brown, hint: '게이트 오른쪽 튼튼한 돌·나무 기둥 1층!' },
      { typeId: '2x2', x: 8, y: 3, z: 13, rotation: 0, color: JW.darkGray, hint: '왼쪽 기둥 2층을 쌓아요!' },
      { typeId: '2x2', x: 14, y: 3, z: 13, rotation: 0, color: JW.darkGray, hint: '오른쪽 기둥 2층을 쌓아요!' },
      { typeId: '2x2', x: 8, y: 6, z: 13, rotation: 0, color: JW.brown, hint: '왼쪽 기둥 3층을 올려요!' },
      { typeId: '2x2', x: 14, y: 6, z: 13, rotation: 0, color: JW.brown, hint: '오른쪽 기둥 3층을 올려요!' },
      { typeId: '2x8', x: 8, y: 9, z: 13, rotation: 1, color: JW.black, hint: '거대한 쥬라기 월드 상단 아치 들보를 연결해요!' },
      { typeId: 'sign1x2', x: 11, y: 12, z: 13, rotation: 1, color: JW.yellow, hint: '게이트 꼭대기 황금 JURASSIC WORLD 간판!' },
      { typeId: 'torch1x1', x: 8, y: 0, z: 15, rotation: 0, color: JW.orange, hint: '게이트 왼쪽 입구 타오르는 횃불!' },
      { typeId: 'torch1x1', x: 15, y: 0, z: 15, rotation: 0, color: JW.orange, hint: '게이트 오른쪽 입구 타오르는 횃불!' },

      // 공룡 공원 정글 숲 & 공룡 총출동!
      { typeId: 'palm1x1', x: 4, y: 0, z: 12, rotation: 0, color: JW.green, hint: '공원 왼쪽 야자수!' },
      { typeId: 'palm1x1', x: 19, y: 0, z: 12, rotation: 0, color: JW.green, hint: '공원 오른쪽 야자수!' },
      { typeId: 'jw_brachiosaurus', x: 5, y: 0, z: 5, rotation: 0, color: JW.green, hint: '목이 아주 긴 초대형 브라키오사우루스!' },
      { typeId: 'jw_trex', x: 15, y: 0, z: 4, rotation: 0, color: JW.brown, hint: '공원의 제왕 티라노사우루스!' },
      { typeId: 'jw_triceratops', x: 10, y: 0, z: 6, rotation: 0, color: JW.lime, hint: '초원의 3뿔 공룡 트리케라톱스!' },
      { typeId: 'jw_dilophosaurus', x: 4, y: 0, z: 18, rotation: 0, color: JW.green, hint: '화려한 목깃의 딜로포사우루스!' },
      { typeId: 'jw_raptor_blue', x: 19, y: 0, z: 18, rotation: 0, color: JW.sky, hint: '민첩한 벨로시랩터 블루!' },
      { typeId: 'jw_incubator', x: 11, y: 0, z: 17, rotation: 0, color: JW.white, hint: '공룡 공원 안내 부화 체험관!' },
      { typeId: 'jw_buggy', x: 11, y: 0, z: 20, rotation: 1, color: JW.yellow, hint: '게이트를 통과하는 공원 투어 버기카!' },
      { typeId: 'jw_owen', x: 9, y: 0, z: 20, rotation: 0, color: JW.blue, hint: '공원 가이드 오웬 그레디!' },
      { typeId: 'jw_grant', x: 15, y: 0, z: 20, rotation: 0, color: JW.tan, hint: 'VIP 방문객 그랜트 박사까지 놓으면 완성!' },
    ],
  },
];
