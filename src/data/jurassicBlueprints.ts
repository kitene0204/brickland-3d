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

  // ==========================================================================
  // 5. 76976 스피노사우루스 & 케찰코아툴루스 고대 사원 (24×24, 24단계 · t=386s 반영!)
  // ==========================================================================
  {
    id: 'jw-bp-76976-spino-temple',
    title: '76976 스피노사우루스 & 고대 사원',
    emoji: '🦖',
    theme: '공룡',
    difficulty: 4,
    boardSize: 24,
    description:
      '해골 함정 동굴과 푸른 폭포, 2층 고대 둥지 위에 앉은 케찰코아툴루스(t=386s), 6륜 픽업트럭과 스피노사우루스!',
    steps: [
      // 고대 사원 1층 바위 절벽 · 폭포 · 해골 이빨 함정 동굴 (x=3..11, z=4..8)
      { typeId: '2x4', x: 5, y: 0, z: 4, rotation: 1, color: JW.tan, hint: '고대 사원 1층 황토 바위 뒷벽을 쌓아요!' },
      { typeId: '2x4', x: 5, y: 3, z: 4, rotation: 1, color: JW.darkGray, hint: '사원 1층 회색 석벽 상단을 올려요!' },
      { typeId: '2x2', x: 9, y: 0, z: 5, rotation: 0, color: JW.tan, hint: '사원 오른쪽 바위 기둥 1층!' },
      { typeId: '2x2', x: 9, y: 3, z: 5, rotation: 0, color: JW.darkGray, hint: '사원 오른쪽 바위 기둥 2층!' },
      { typeId: 'arch1x4', x: 5, y: 0, z: 7, rotation: 1, color: JW.darkGray, hint: '동굴 아치 입구를 세워요!' },
      { typeId: 'slope1x1', x: 6, y: 4, z: 7, rotation: 0, color: JW.white, hint: '동굴 위 하얀 해골 이빨 함정 1!' },
      { typeId: 'slope1x1', x: 7, y: 4, z: 7, rotation: 0, color: JW.white, hint: '동굴 위 하얀 해골 이빨 함정 2!' },
      { typeId: 't1x2', x: 4, y: 0, z: 5, rotation: 0, color: JW.sky, isTransparent: true, hint: '사원 왼쪽에서 쏟아지는 푸른 투명 폭포!' },
      { typeId: 'p2x2', x: 3, y: 0, z: 7, rotation: 0, color: JW.sky, isTransparent: true, hint: '폭포 아래 시원한 물웅덩이!' },

      // 사원 2층 테라스 · 고대 공룡 알 둥지 · 케찰코아툴루스 착지 (t=386s!)
      { typeId: 'p4x8', x: 4, y: 6, z: 4, rotation: 1, color: JW.tan, hint: '사원 2층 넓은 제단 바닥을 덮어요!' },
      { typeId: 't1x1', x: 4, y: 7, z: 4, rotation: 0, color: JW.darkGray, hint: '2층 왼쪽 고대 석상 기둥!' },
      { typeId: 't1x1', x: 11, y: 7, z: 4, rotation: 0, color: JW.darkGray, hint: '2층 오른쪽 고대 석상 기둥!' },
      { typeId: 'jw_dino_nest', x: 7, y: 7, z: 5, rotation: 0, color: JW.brown, hint: '2층 중앙에 공룡 알이 든 고대 둥지를 놓아요!' },
      { typeId: 'jw_quetzalcoatlus', x: 6, y: 9, z: 4, rotation: 0, color: JW.sky, hint: 't=386s 명장면! 둥지 위에 내려앉은 거대한 케찰코아툴루스!' },

      // 오른쪽 6륜 진빨강·베이지 픽업트럭 & 노란 채혈 가방 (x=16..19, z=4..9)
      { typeId: '2x6', x: 17, y: 0, z: 4, rotation: 0, color: JW.red, hint: '6륜 픽업트럭의 진빨강 긴 차체!' },
      { typeId: 'wheel1x2', x: 16, y: 0, z: 4, rotation: 0, color: JW.black, hint: '트럭 왼쪽 뒷바퀴 2짝!' },
      { typeId: 'wheel1x2', x: 16, y: 0, z: 6, rotation: 0, color: JW.black, hint: '트럭 왼쪽 가운데 바퀴!' },
      { typeId: 'wheel1x2', x: 16, y: 0, z: 8, rotation: 0, color: JW.black, hint: '트럭 왼쪽 앞바퀴!' },
      { typeId: 'wheel1x2', x: 19, y: 0, z: 4, rotation: 0, color: JW.black, hint: '트럭 오른쪽 뒷바퀴 2짝!' },
      { typeId: 'wheel1x2', x: 19, y: 0, z: 8, rotation: 0, color: JW.black, hint: '트럭 오른쪽 앞바퀴!' },
      { typeId: 'windshield2x2', x: 17, y: 3, z: 7, rotation: 0, color: JW.sky, hint: '트럭 앞유리창!' },
      { typeId: 'chest1x2', x: 17, y: 3, z: 4, rotation: 1, color: JW.yellow, hint: '짐칸 속 DNA 주사기 3개가 든 노란 채혈 가방!' },

      // 앞마당 거대한 스피노사우루스 & 주역 3인방!
      { typeId: 'palm1x1', x: 2, y: 0, z: 13, rotation: 0, color: JW.green, hint: '정글 야자수!' },
      { typeId: 'jw_spinosaurus', x: 7, y: 0, z: 13, rotation: 0, color: JW.brown, hint: '노란 줄무늬 등 돛이 멋진 초대형 스피노사우루스!' },
      { typeId: 'jw_zora', x: 13, y: 0, z: 17, rotation: 2, color: JW.darkGray, hint: 'DNA 추적자 조라 베넷!' },
      { typeId: 'jw_loomis', x: 15, y: 0, z: 18, rotation: 2, color: JW.brown, hint: '루미스 박사!' },
      { typeId: 'jw_duncan', x: 17, y: 0, z: 17, rotation: 2, color: JW.green, hint: '덩컨 킨케이드까지 세우면 76976 완성!' },
    ],
  },

  // ==========================================================================
  // 6. 77983 모사사우루스 공룡 보트 공격 (24×24, 21단계 · 커스텀 대형 해양 탐사선!)
  // ==========================================================================
  {
    id: 'jw-bp-77983-mosa-boat',
    title: '77983 모사사우루스 보트 공격',
    emoji: '🐋',
    theme: '공룡',
    difficulty: 4,
    boardSize: 24,
    description:
      '수상 부표 헬기를 실은 주황·회색 대형 해양 탐사선 보트를 향해 바다 괴수 모사사우루스가 덮쳐옵니다!',
    steps: [
      // 푸른 바다 물결 바닥 (y=0)
      { typeId: 'p4x8', x: 2, y: 0, z: 8, rotation: 1, color: JW.blue, isTransparent: true, hint: '깊은 바다 왼쪽 수면 1!' },
      { typeId: 'p4x8', x: 10, y: 0, z: 8, rotation: 1, color: JW.sky, isTransparent: true, hint: '탐사선이 떠 있는 오른쪽 바다 수면!' },
      { typeId: 'p4x8', x: 2, y: 0, z: 12, rotation: 1, color: JW.sky, isTransparent: true, hint: '모사사우루스가 헤엄치는 앞바다!' },
      { typeId: 'p4x8', x: 10, y: 0, z: 12, rotation: 1, color: JW.blue, isTransparent: true, hint: '앞바다 오른쪽 수면!' },

      // 주황·회색 대형 단일 선체 탐사 보트 (x=11..16, z=3..14)
      { typeId: '2x6', x: 12, y: 1, z: 9, rotation: 0, color: JW.orange, hint: '대형 탐사선 보트의 주황색 앞쪽 선체!' },
      { typeId: '2x6', x: 12, y: 1, z: 3, rotation: 0, color: JW.orange, hint: '헬리패드가 올라갈 뒤쪽 선체!' },
      { typeId: 'slope2x2', x: 12, y: 1, z: 15, rotation: 0, color: JW.orange, hint: '파도를 가르는 날렵한 보트 뱃머리!' },
      { typeId: '1x6', x: 11, y: 1, z: 9, rotation: 0, color: JW.darkGray, hint: '보트 오른쪽 회색 안전 난간!' },
      { typeId: '1x6', x: 14, y: 1, z: 9, rotation: 0, color: JW.darkGray, hint: '보트 왼쪽 회색 안전 난간!' },

      // 조타실 & 레이더 · 노란 크레인 · 노란 수중 드론
      { typeId: '2x4', x: 11, y: 4, z: 10, rotation: 1, color: JW.white, hint: '보트 중앙 2층 하얀 조타실!' },
      { typeId: 'window1x2', x: 12, y: 4, z: 12, rotation: 1, color: JW.sky, hint: '조타실 앞 유리창!' },
      { typeId: 'antenna1x1', x: 12, y: 7, z: 10, rotation: 0, color: JW.darkGray, hint: '조타실 지붕 위 위성 레이더 안테나!' },
      { typeId: 'lamp1x1', x: 15, y: 4, z: 11, rotation: 0, color: JW.yellow, hint: '갑판 위 노란 수중 드론과 크레인!' },

      // 뒤쪽 넓은 헬리패드 & 수상 부표 헬기!
      { typeId: 'p4x4', x: 11, y: 4, z: 4, rotation: 0, color: JW.darkGray, hint: '보트 뒤쪽 넓은 헬리패드 착륙장!' },
      { typeId: 'jw_float_heli', x: 11, y: 5, z: 4, rotation: 0, color: JW.orange, hint: '수상 착륙 부표가 달린 주황색 구조 헬기!' },

      // 바다 괴수 모사사우루스 대공격 & 탐험대 3인방!
      { typeId: 'jw_mosasaurus', x: 4, y: 1, z: 10, rotation: 0, color: JW.darkGray, hint: '탐사선을 향해 솟구치는 초대형 바다 괴수 모사사우루스!' },
      { typeId: 'jw_zora', x: 13, y: 4, z: 14, rotation: 2, color: JW.darkGray, hint: '뱃머리에서 주사기 총을 겨눈 조라 베넷!' },
      { typeId: 'jw_loomis', x: 11, y: 4, z: 9, rotation: 0, color: JW.brown, hint: '조타실 앞 루미스 박사!' },
      { typeId: 'jw_duncan', x: 15, y: 4, z: 9, rotation: 0, color: JW.green, hint: '선장 덩컨 킨케이드까지 놓으면 77983 완성!' },
    ],
  },
];
