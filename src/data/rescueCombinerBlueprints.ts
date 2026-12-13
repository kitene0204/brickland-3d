import type { Blueprint, BlueprintStep } from './blueprints';
import { getBrickType, getRotatedSize, type PlacedBrick } from '../types/brick';

// 레고 시티 합체 로봇 전용 색상 (시그니처 레드 & 옐로우 + 경찰 블루 + 구급 화이트 + 헬기 스카이)
const RC = {
  red: '#E3000B',
  yellow: '#FFD502',
  blue: '#0055BF',
  sky: '#29B6F6',
  white: '#F7F8FA',
  black: '#22262B',
  darkGray: '#545E68',
  lightGray: '#B4BCC4',
  orange: '#FF7A00',
};

/**
 * 레고 시티 5대 긴급 구조 차량(1~5호기) 조립도 + 5단 합체 시티 메가 구조 로봇 조립도!
 * 아이가 차량을 1대씩 따로 조립해 보거나, 5대를 한 판에 소환한 뒤 거대한 로봇으로 5단 합체시킬 수 있습니다.
 */
export const RESCUE_COMBINER_BLUEPRINTS: Blueprint[] = [
  // ==========================================================================
  // 1호기: 소방 지휘 사다리차 [합체 시 거대 몸통 담당]
  // ==========================================================================
  {
    id: 'city-rescue-1-fire',
    title: '합체 1호기 · 소방 지휘 사다리차 [몸통]',
    emoji: '🚒',
    theme: '레고 시티',
    difficulty: 2,
    boardSize: 16,
    description:
      '5단 합체 시 메가 로봇의 튼튼한 몸통과 백팩이 되는 빨간 소방 지휘 사다리차! 사다리와 물대포가 달려 있어요.',
    steps: [
      { typeId: '2x6', x: 6, y: 0, z: 4, rotation: 0, color: RC.red, hint: '소방차의 길쭉한 빨간 섀시 몸통을 놓아요!' },
      { typeId: 'wheel1x2', x: 5, y: 0, z: 4, rotation: 0, color: RC.darkGray, hint: '왼쪽 뒷바퀴를 달아요!' },
      { typeId: 'wheel1x2', x: 8, y: 0, z: 4, rotation: 0, color: RC.darkGray, hint: '오른쪽 뒷바퀴를 달아요!' },
      { typeId: 'wheel1x2', x: 5, y: 0, z: 8, rotation: 0, color: RC.darkGray, hint: '왼쪽 앞바퀴를 달아요!' },
      { typeId: 'wheel1x2', x: 8, y: 0, z: 8, rotation: 0, color: RC.darkGray, hint: '오른쪽 앞바퀴를 달아요!' },
      { typeId: 'headlight1x2', x: 6, y: 3, z: 9, rotation: 1, color: RC.yellow, hint: '앞범퍼에 밝은 헤드라이트를 붙여요!' },
      { typeId: 'slope2x1', x: 6, y: 3, z: 8, rotation: 0, color: RC.red, hint: '날렵한 앞 보닛 경사를 올려요!' },
      { typeId: 'windshield2x2', x: 6, y: 3, z: 6, rotation: 0, color: RC.sky, hint: '시원한 소방차 운전석 앞유리!' },
      { typeId: '2x2', x: 6, y: 3, z: 4, rotation: 0, color: RC.red, hint: '뒤쪽 물탱크와 펌프실 블록!' },
      { typeId: '1x2', x: 5, y: 3, z: 5, rotation: 0, color: RC.yellow, hint: '왼쪽 노란 호스 보관함을 달아요!' },
      { typeId: '1x2', x: 8, y: 3, z: 5, rotation: 0, color: RC.yellow, hint: '오른쪽 노란 호스 보관함을 달아요!' },
      { typeId: 'p2x2', x: 6, y: 6, z: 6, rotation: 0, color: RC.white, hint: '운전석 위 하얀 지붕을 덮어요!' },
      { typeId: 'lamp1x1', x: 6, y: 7, z: 6, rotation: 0, color: RC.red, hint: '왼쪽 빨간 사이렌 경광등!' },
      { typeId: 'lamp1x1', x: 7, y: 7, z: 6, rotation: 0, color: RC.blue, hint: '오른쪽 파란 사이렌 경광등!' },
      { typeId: 'ladder1x2', x: 6, y: 6, z: 4, rotation: 0, color: RC.lightGray, hint: '위로 뻗은 구조 사다리를 장착해요!' },
      { typeId: 'exhaust1x1', x: 7, y: 6, z: 5, rotation: 0, color: RC.darkGray, hint: '고압 물대포 노즐까지 달아줘요!' },
      { typeId: 'fig_fire', x: 3, y: 0, z: 7, rotation: 0, color: RC.red, hint: '멋진 소방관 대원을 세우면 1호기 완성!' },
    ],
  },

  // ==========================================================================
  // 2호기: 경찰 특공 인터셉터 [합체 시 오른다리 담당]
  // ==========================================================================
  {
    id: 'city-rescue-2-police',
    title: '합체 2호기 · 경찰 특공 인터셉터 [오른다리]',
    emoji: '🚓',
    theme: '레고 시티',
    difficulty: 2,
    boardSize: 16,
    description:
      '5단 합체 시 메가 로봇의 오른다리가 되는 초고속 경찰 특공 추격차! 뒤쪽에 레이싱 스포일러가 달려 있어요.',
    steps: [
      { typeId: '2x6', x: 6, y: 0, z: 4, rotation: 0, color: RC.blue, hint: '경찰차의 파란 메인 차체를 놓아요!' },
      { typeId: 'wheel1x2', x: 5, y: 0, z: 4, rotation: 0, color: RC.black, hint: '왼쪽 뒷바퀴 장착!' },
      { typeId: 'wheel1x2', x: 8, y: 0, z: 4, rotation: 0, color: RC.black, hint: '오른쪽 뒷바퀴 장착!' },
      { typeId: 'wheel1x2', x: 5, y: 0, z: 8, rotation: 0, color: RC.black, hint: '왼쪽 앞바퀴 장착!' },
      { typeId: 'wheel1x2', x: 8, y: 0, z: 8, rotation: 0, color: RC.black, hint: '오른쪽 앞바퀴 장착!' },
      { typeId: 'headlight1x2', x: 6, y: 3, z: 9, rotation: 1, color: RC.sky, hint: '푸른 LED 앞 라이트를 붙여요!' },
      { typeId: 'slope2x1', x: 6, y: 3, z: 8, rotation: 0, color: RC.white, hint: '하얀 경찰차 보닛을 올려요!' },
      { typeId: 'windshield2x2', x: 6, y: 3, z: 6, rotation: 0, color: RC.sky, hint: '멋진 조종석 앞유리창!' },
      { typeId: '2x2', x: 6, y: 3, z: 4, rotation: 0, color: RC.black, hint: '검은 특공 트렁크 블록을 올려요!' },
      { typeId: 'spoiler1x4', x: 5, y: 6, z: 4, rotation: 1, color: RC.blue, hint: '초고속 주행용 대형 레이싱 스포일러!' },
      { typeId: 'p2x2', x: 6, y: 6, z: 6, rotation: 0, color: RC.white, hint: '하얀 경찰차 지붕을 덮어요!' },
      { typeId: 'lamp1x1', x: 6, y: 7, z: 6, rotation: 0, color: RC.red, hint: '빨간 경찰 경광등!' },
      { typeId: 'lamp1x1', x: 7, y: 7, z: 6, rotation: 0, color: RC.blue, hint: '파란 경찰 경광등!' },
      { typeId: 'fig_police', x: 3, y: 0, z: 7, rotation: 0, color: RC.blue, hint: '경찰관 대원을 세우면 2호기 완성!' },
    ],
  },

  // ==========================================================================
  // 3호기: 긴급 구조 구급차 [합체 시 왼다리 담당]
  // ==========================================================================
  {
    id: 'city-rescue-3-ambulance',
    title: '합체 3호기 · 긴급 구조 구급차 [왼다리]',
    emoji: '🚑',
    theme: '레고 시티',
    difficulty: 2,
    boardSize: 16,
    description:
      '5단 합체 시 메가 로봇의 왼다리가 되는 하얀 구급차! 빨간 구급 표시와 유리 창문이 달려 있어요.',
    steps: [
      { typeId: '2x6', x: 6, y: 0, z: 4, rotation: 0, color: RC.white, hint: '하얀 구급차 기본 차체를 놓아요!' },
      { typeId: 'wheel1x2', x: 5, y: 0, z: 4, rotation: 0, color: RC.darkGray, hint: '왼쪽 뒷바퀴!' },
      { typeId: 'wheel1x2', x: 8, y: 0, z: 4, rotation: 0, color: RC.darkGray, hint: '오른쪽 뒷바퀴!' },
      { typeId: 'wheel1x2', x: 5, y: 0, z: 8, rotation: 0, color: RC.darkGray, hint: '왼쪽 앞바퀴!' },
      { typeId: 'wheel1x2', x: 8, y: 0, z: 8, rotation: 0, color: RC.darkGray, hint: '오른쪽 앞바퀴!' },
      { typeId: 'headlight1x2', x: 6, y: 3, z: 9, rotation: 1, color: RC.yellow, hint: '구급차 앞 라이트!' },
      { typeId: 'slope2x1', x: 6, y: 3, z: 8, rotation: 0, color: RC.red, hint: '빨간 앞 보닛 포인트!' },
      { typeId: 'windshield2x2', x: 6, y: 3, z: 6, rotation: 0, color: RC.sky, hint: '구급차 앞유리를 끼워요!' },
      { typeId: '2x2', x: 6, y: 3, z: 4, rotation: 0, color: RC.white, hint: '구급 환자실 본체를 쌓아요!' },
      { typeId: 'window1x2', x: 5, y: 3, z: 4, rotation: 0, color: RC.red, hint: '왼쪽 구급실 유리 창문!' },
      { typeId: 'window1x2', x: 8, y: 3, z: 4, rotation: 0, color: RC.red, hint: '오른쪽 구급실 유리 창문!' },
      { typeId: 'p2x4', x: 6, y: 6, z: 4, rotation: 0, color: RC.white, hint: '구급차 지붕을 넓게 덮어요!' },
      { typeId: 'p1x2', x: 6, y: 7, z: 4, rotation: 0, color: RC.red, hint: '지붕 위 빨간 구조 표시 타일!' },
      { typeId: 'lamp1x1', x: 6, y: 7, z: 7, rotation: 0, color: RC.red, hint: '앞쪽 왼쪽 경광등!' },
      { typeId: 'lamp1x1', x: 7, y: 7, z: 7, rotation: 0, color: RC.red, hint: '앞쪽 오른쪽 경광등!' },
      { typeId: 'fig_doctor', x: 3, y: 0, z: 7, rotation: 0, color: RC.white, hint: '의사 선생님을 세우면 3호기 완성!' },
    ],
  },

  // ==========================================================================
  // 4호기: 중장비 구조 크레인 [합체 시 오른팔 담당]
  // ==========================================================================
  {
    id: 'city-rescue-4-crane',
    title: '합체 4호기 · 중장비 구조 크레인 [오른팔]',
    emoji: '🏗️',
    theme: '레고 시티',
    difficulty: 2,
    boardSize: 16,
    description:
      '5단 합체 시 메가 로봇의 강력한 오른팔 해머 암이 되는 노란 중장비 구조 크레인!',
    steps: [
      { typeId: '2x6', x: 6, y: 0, z: 4, rotation: 0, color: RC.yellow, hint: '노란 중장비 크레인 섀시를 놓아요!' },
      { typeId: 'wheel2x2', x: 4, y: 0, z: 4, rotation: 0, color: RC.black, hint: '왼쪽 뒤 거대한 오프로드 바퀴!' },
      { typeId: 'wheel2x2', x: 8, y: 0, z: 4, rotation: 0, color: RC.black, hint: '오른쪽 뒤 거대한 오프로드 바퀴!' },
      { typeId: 'wheel2x2', x: 4, y: 0, z: 8, rotation: 0, color: RC.black, hint: '왼쪽 앞 거대한 오프로드 바퀴!' },
      { typeId: 'wheel2x2', x: 8, y: 0, z: 8, rotation: 0, color: RC.black, hint: '오른쪽 앞 거대한 오프로드 바퀴!' },
      { typeId: 'windshield2x2', x: 6, y: 3, z: 8, rotation: 0, color: RC.sky, hint: '튼튼한 크레인 조종실 앞유리!' },
      { typeId: '2x2', x: 6, y: 3, z: 6, rotation: 0, color: RC.black, hint: '검은 엔진룸 블록을 올려요!' },
      { typeId: 'cyl2x2', x: 6, y: 3, z: 4, rotation: 0, color: RC.darkGray, hint: '360도 돌아가는 크레인 회전대를 달아요!' },
      { typeId: '2x4', x: 6, y: 6, z: 4, rotation: 0, color: RC.yellow, hint: '크레인 지지대 몸통을 올려요!' },
      { typeId: '1x6', x: 6, y: 9, z: 4, rotation: 0, color: RC.yellow, hint: '앞으로 길게 뻗은 노란 크레인 붐대!' },
      { typeId: 'lamp1x1', x: 6, y: 12, z: 9, rotation: 0, color: RC.orange, hint: '크레인 붐대 끝 경고등!' },
      { typeId: 'lamp1x1', x: 6, y: 6, z: 8, rotation: 0, color: RC.yellow, hint: '조종실 위 노란 작업등!' },
      { typeId: 'fig_builder', x: 2, y: 0, z: 7, rotation: 0, color: RC.yellow, hint: '건설 기사 대원을 세우면 4호기 완성!' },
    ],
  },

  // ==========================================================================
  // 5호기: 하늘 구조 헬리콥터 [합체 시 왼팔·머리·백팩 담당]
  // ==========================================================================
  {
    id: 'city-rescue-5-heli',
    title: '합체 5호기 · 하늘 구조 헬리콥터 [왼팔·머리]',
    emoji: '🚁',
    theme: '레고 시티',
    difficulty: 2,
    boardSize: 16,
    description:
      '5단 합체 시 메가 로봇의 하늘 날개 백팩과 로봇 머리, 왼팔 물대포가 되는 긴급 구조 헬리콥터!',
    steps: [
      { typeId: 'p1x6', x: 5, y: 0, z: 4, rotation: 0, color: RC.darkGray, hint: '왼쪽 착륙 스키드 다리를 놓아요!' },
      { typeId: 'p1x6', x: 8, y: 0, z: 4, rotation: 0, color: RC.darkGray, hint: '오른쪽 착륙 스키드 다리를 놓아요!' },
      { typeId: '2x4', x: 6, y: 0, z: 5, rotation: 0, color: RC.white, hint: '헬기 하부 객실 바닥을 연결해요!' },
      { typeId: 'slope2x1', x: 6, y: 0, z: 9, rotation: 0, color: RC.orange, hint: '주황색 앞코 범퍼를 붙여요!' },
      { typeId: 'windshield2x2', x: 6, y: 3, z: 7, rotation: 0, color: RC.sky, hint: '넓은 헬기 조종석 투명 유리!' },
      { typeId: '2x2', x: 6, y: 3, z: 5, rotation: 0, color: RC.sky, hint: '하늘색 헬기 엔진 동체를 올려요!' },
      { typeId: '1x4', x: 6, y: 3, z: 1, rotation: 0, color: RC.white, hint: '뒤로 길게 뻗은 꼬리 날개 기둥!' },
      { typeId: 'slope1x2', x: 6, y: 6, z: 1, rotation: 0, color: RC.orange, hint: '꼬리 끝 주황색 수직 날개!' },
      { typeId: 'wing2x3', x: 3, y: 3, z: 6, rotation: 1, color: RC.orange, hint: '왼쪽 구조 날개를 달아요!' },
      { typeId: 'wing2x3', x: 8, y: 3, z: 6, rotation: 1, color: RC.orange, hint: '오른쪽 구조 날개를 달아요!' },
      { typeId: 'propeller3x3', x: 5, y: 6, z: 5, rotation: 0, color: RC.darkGray, hint: '지붕 위에 대형 회전 프로펠러 장착!' },
      { typeId: 'fig_pilot', x: 3, y: 0, z: 9, rotation: 0, color: RC.sky, hint: '헬기 조종사 대원을 세우면 5호기 완성!' },
    ],
  },

  // ==========================================================================
  // 6. ⚡ 5단 합체! 시티 메가 구조 로봇 (24×24 초고디테일 대작!)
  // ==========================================================================
  {
    id: 'city-rescue-6-megazord',
    title: '⚡ 5단 합체! 시티 메가 구조 로봇',
    emoji: '🤖',
    theme: '레고 시티',
    difficulty: 4,
    boardSize: 24,
    description:
      '소방차(몸통)+경찰차(오른다리)+구급차(왼다리)+크레인(오른팔)+헬기(왼팔·머리) 5대가 하나로 합체한 거대 수호 로봇!',
    steps: [
      // ── 1) 오른다리: 2호기 경찰차 변형 (x=6..9, z=10..15)
      { typeId: '2x4', x: 7, y: 0, z: 10, rotation: 0, color: RC.blue, hint: '[오른다리 · 경찰차] 파란 발바닥 베이스!' },
      { typeId: 'slope2x2', x: 7, y: 0, z: 14, rotation: 0, color: RC.black, hint: '[오른다리 · 경찰차] 앞쪽 검은 발등 장갑!' },
      { typeId: 'wheel1x2', x: 6, y: 0, z: 11, rotation: 0, color: RC.black, hint: '[오른다리 · 경찰차] 바깥쪽 발목 바퀴!' },
      { typeId: '2x4', x: 7, y: 3, z: 10, rotation: 0, color: RC.white, hint: '[오른다리 · 경찰차] 하얀 정강이 장갑!' },
      { typeId: '2x2', x: 7, y: 6, z: 11, rotation: 0, color: RC.blue, hint: '[오른다리 · 경찰차] 파란 무릎 블록!' },
      { typeId: 'lamp1x1', x: 7, y: 6, z: 13, rotation: 0, color: RC.blue, hint: '[오른다리 · 경찰차] 무릎 파란 경광등 1!' },
      { typeId: 'lamp1x1', x: 8, y: 6, z: 13, rotation: 0, color: RC.red, hint: '[오른다리 · 경찰차] 무릎 빨간 경광등 2!' },
      { typeId: '2x2', x: 8, y: 9, z: 11, rotation: 0, color: RC.darkGray, hint: '[오른다리 · 경찰차] 튼튼한 허벅지 관절!' },

      // ── 2) 왼다리: 3호기 구급차 변형 (x=14..17, z=10..15)
      { typeId: '2x4', x: 15, y: 0, z: 10, rotation: 0, color: RC.white, hint: '[왼다리 · 구급차] 하얀 발바닥 베이스!' },
      { typeId: 'slope2x2', x: 15, y: 0, z: 14, rotation: 0, color: RC.red, hint: '[왼다리 · 구급차] 앞쪽 빨간 발등 장갑!' },
      { typeId: 'wheel1x2', x: 17, y: 0, z: 11, rotation: 0, color: RC.darkGray, hint: '[왼다리 · 구급차] 바깥쪽 발목 바퀴!' },
      { typeId: '2x4', x: 15, y: 3, z: 10, rotation: 0, color: RC.white, hint: '[왼다리 · 구급차] 하얀 정강이 장갑!' },
      { typeId: '2x2', x: 15, y: 6, z: 11, rotation: 0, color: RC.red, hint: '[왼다리 · 구급차] 빨간 무릎 십자 블록!' },
      { typeId: 'lamp1x1', x: 15, y: 6, z: 13, rotation: 0, color: RC.red, hint: '[왼다리 · 구급차] 무릎 빨간 경광등 1!' },
      { typeId: 'lamp1x1', x: 16, y: 6, z: 13, rotation: 0, color: RC.red, hint: '[왼다리 · 구급차] 무릎 빨간 경광등 2!' },
      { typeId: '2x2', x: 14, y: 9, z: 11, rotation: 0, color: RC.darkGray, hint: '[왼다리 · 구급차] 튼튼한 허벅지 관절!' },

      // ── 3) 합체 골반 & 레고 황금 벨트 (y=12..14)
      { typeId: '2x8', x: 8, y: 12, z: 11, rotation: 1, color: RC.darkGray, hint: '[합체 조인트] 두 다리를 잇는 튼튼한 골반!' },
      { typeId: 'p1x2', x: 11, y: 12, z: 13, rotation: 1, color: RC.yellow, hint: '[합체 조인트] 반짝이는 레고 황금 벨트 버클!' },
      { typeId: 'p1x2', x: 11, y: 13, z: 13, rotation: 1, color: RC.red, hint: '[합체 조인트] 버클 위 빨간 합체 버튼!' },

      // ── 4) 거대 몸통 & 백팩: 1호기 소방차 변형 (y=15..20)
      { typeId: '2x8', x: 8, y: 15, z: 11, rotation: 1, color: RC.red, hint: '[몸통 · 소방차] 거대한 빨간 흉갑 하부!' },
      { typeId: '2x8', x: 8, y: 18, z: 11, rotation: 1, color: RC.red, hint: '[몸통 · 소방차] 웅장한 빨간 흉갑 상부!' },
      { typeId: 'windshield2x2', x: 11, y: 15, z: 13, rotation: 0, color: RC.sky, hint: '[몸통 · 소방차] 가슴 중앙에 소방차 앞유리 조종석!' },
      { typeId: 'crystal1x1', x: 11, y: 18, z: 13, rotation: 0, color: RC.sky, hint: '[에너지 코어] 가슴 위 빛나는 에너지 코어 1!' },
      { typeId: 'crystal1x1', x: 12, y: 18, z: 13, rotation: 0, color: RC.yellow, hint: '[에너지 코어] 가슴 위 빛나는 에너지 코어 2!' },
      { typeId: '1x2', x: 9, y: 16, z: 13, rotation: 0, color: RC.yellow, hint: '[몸통 · 소방차] 오른쪽 가슴 노란 방열판!' },
      { typeId: '1x2', x: 14, y: 16, z: 13, rotation: 0, color: RC.yellow, hint: '[몸통 · 소방차] 왼쪽 가슴 노란 방열판!' },
      { typeId: 'ladder1x2', x: 9, y: 15, z: 9, rotation: 0, color: RC.lightGray, hint: '[백팩] 등 뒤 오른쪽 소방 사다리!' },
      { typeId: 'ladder1x2', x: 14, y: 15, z: 9, rotation: 0, color: RC.lightGray, hint: '[백팩] 등 뒤 왼쪽 소방 사다리!' },
      { typeId: '2x4', x: 10, y: 15, z: 9, rotation: 1, color: RC.orange, hint: '[백팩] 등 중앙 주황 헬기 부스터!' },
      { typeId: 'propeller3x3', x: 10, y: 18, z: 8, rotation: 0, color: RC.darkGray, hint: '[백팩 · 헬기] 등 뒤 하늘을 나는 프로펠러 날개!' },

      // ── 5) 오른팔: 4호기 크레인 파워 암 (x=4..7, y=12..21)
      { typeId: '2x2', x: 6, y: 18, z: 11, rotation: 0, color: RC.yellow, hint: '[오른팔 · 크레인] 노란 중장비 오른쪽 어깨!' },
      { typeId: 'lamp1x1', x: 6, y: 21, z: 11, rotation: 0, color: RC.yellow, hint: '[오른팔 · 크레인] 어깨 위 노란 경광등!' },
      { typeId: '2x2', x: 5, y: 15, z: 11, rotation: 0, color: RC.black, hint: '[오른팔 · 크레인] 튼튼한 검은 팔뚝!' },
      { typeId: '1x4', x: 5, y: 12, z: 11, rotation: 0, color: RC.yellow, hint: '[오른팔 · 크레인] 앞으로 뻗은 크레인 암!' },
      { typeId: '2x2', x: 4, y: 12, z: 15, rotation: 0, color: RC.yellow, hint: '[오른팔 · 크레인] 거대한 파워 해머 주먹!' },

      // ── 6) 왼팔: 5호기 헬기·물대포 암 (x=16..20, y=12..21)
      { typeId: '2x2', x: 16, y: 18, z: 11, rotation: 0, color: RC.sky, hint: '[왼팔 · 헬기] 하늘색 왼쪽 어깨!' },
      { typeId: 'lamp1x1', x: 17, y: 21, z: 11, rotation: 0, color: RC.orange, hint: '[왼팔 · 헬기] 어깨 위 주황 항공등!' },
      { typeId: '2x2', x: 17, y: 15, z: 11, rotation: 0, color: RC.white, hint: '[왼팔 · 헬기] 하얀 왼쪽 팔뚝!' },
      { typeId: '1x4', x: 18, y: 12, z: 11, rotation: 0, color: RC.sky, hint: '[왼팔 · 헬기] 고압 물대포 캐논 팔!' },
      { typeId: 'exhaust1x1', x: 18, y: 13, z: 15, rotation: 0, color: RC.darkGray, hint: '[왼팔 · 헬기] 강력한 물대포 쌍열 노즐!' },
      { typeId: 'wing2x3', x: 19, y: 14, z: 11, rotation: 0, color: RC.orange, hint: '[왼팔 · 헬기] 왼팔에 장착한 헬기 날개 방패!' },

      // ── 7) 합체 로봇 머리: 5호기 조종석 변형 (y=21..27)
      { typeId: '2x2', x: 11, y: 21, z: 11, rotation: 0, color: RC.blue, hint: '[머리] 파란 메가 로봇 머리 본체!' },
      { typeId: 'p1x2', x: 11, y: 21, z: 13, rotation: 1, color: RC.lightGray, hint: '[머리] 멋진 로봇 은색 마스크!' },
      { typeId: 'p1x2', x: 11, y: 22, z: 13, rotation: 1, color: RC.sky, isTransparent: true, hint: '[머리] 번쩍이는 하늘색 고글 바이저!' },
      { typeId: '2x2', x: 11, y: 24, z: 11, rotation: 0, color: RC.yellow, hint: '[머리] 황금 지휘관 헬멧 장식!' },
      { typeId: 'antenna1x1', x: 10, y: 24, z: 11, rotation: 0, color: RC.yellow, hint: '[머리] 왼쪽 황금 V자 안테나!' },
      { typeId: 'antenna1x1', x: 13, y: 24, z: 11, rotation: 0, color: RC.yellow, hint: '[머리] 오른쪽 황금 V자 안테나!' },
      { typeId: 'lamp1x1', x: 11, y: 27, z: 11, rotation: 0, color: RC.red, hint: '[머리] 정수리 승리 사이렌 경광등!' },

      // ── 8) 로봇 앞 긴급 구조대 5인방 총출동!
      { typeId: 'fig_fire', x: 7, y: 0, z: 18, rotation: 0, color: RC.red, hint: '1호기 소방관 대원 출동!' },
      { typeId: 'fig_police', x: 9, y: 0, z: 18, rotation: 0, color: RC.blue, hint: '2호기 경찰관 대원 출동!' },
      { typeId: 'fig_doctor', x: 11, y: 0, z: 18, rotation: 0, color: RC.white, hint: '3호기 의사 선생님 출동!' },
      { typeId: 'fig_builder', x: 13, y: 0, z: 18, rotation: 0, color: RC.yellow, hint: '4호기 건설 기사 대원 출동!' },
      { typeId: 'fig_pilot', x: 15, y: 0, z: 18, rotation: 0, color: RC.sky, hint: '5호기 헬기 조종사까지 세우면 5단 합체 메가 구조 로봇 완성!' },
    ],
  },
];

/**
 * 24×24 바닥판 위에 1~5호기 긴급 구조 차량 5대가 나란히 출동한
 * '합체 전 대기 대형' 브릭 목록을 겹침 없이 자동 생성하는 헬퍼 함수
 */
export function buildRescueSquadFormation(): PlacedBrick[] {
  const unitIds = [
    'city-rescue-1-fire',
    'city-rescue-2-police',
    'city-rescue-3-ambulance',
    'city-rescue-4-crane',
    'city-rescue-5-heli',
  ];

  // 24×24 바닥판을 5개 구역으로 깔끔히 분할 (겹침 0건 보장)
  const slots: { tx: number; tz: number }[] = [
    { tx: 1, tz: 1 },   // 좌상: 1호기 소방차
    { tx: 13, tz: 1 },  // 우상: 2호기 경찰차
    { tx: 9, tz: 8 },   // 중앙: 3호기 구급차
    { tx: 1, tz: 15 },  // 좌하: 4호기 크레인
    { tx: 13, tz: 14 }, // 우하: 5호기 헬리콥터
  ];

  const placed: PlacedBrick[] = [];
  let seq = 1;

  unitIds.forEach((bpId, unitIdx) => {
    const bp = RESCUE_COMBINER_BLUEPRINTS.find((b) => b.id === bpId);
    if (!bp) return;

    const minX = Math.min(...bp.steps.map((s) => s.x));
    const minZ = Math.min(...bp.steps.map((s) => s.z));
    const slot = slots[unitIdx];

    bp.steps.forEach((step: BlueprintStep) => {
      const type = getBrickType(step.typeId);
      const { w, d } = getRotatedSize(type, step.rotation);
      const x = Math.max(0, Math.min(24 - w, step.x - minX + slot.tx));
      const z = Math.max(0, Math.min(24 - d, step.z - minZ + slot.tz));

      placed.push({
        id: `rescue_squad_${unitIdx}_${seq++}_${Date.now()}`,
        typeId: step.typeId,
        x,
        y: step.y,
        z,
        rotation: step.rotation,
        color: step.color,
        isTransparent: step.isTransparent,
      });
    });
  });

  return placed;
}

/** 5단 합체 시티 메가 구조 로봇을 완성된 브릭 배열로 즉시 소환하는 헬퍼 함수 */
export function buildRescueMegazordBricks(): PlacedBrick[] {
  const mega = RESCUE_COMBINER_BLUEPRINTS.find((b) => b.id === 'city-rescue-6-megazord');
  if (!mega) return [];

  return mega.steps.map((step, idx) => ({
    id: `rescue_mega_${idx + 1}_${Date.now()}`,
    typeId: step.typeId,
    x: step.x,
    y: step.y,
    z: step.z,
    rotation: step.rotation,
    color: step.color,
    isTransparent: step.isTransparent,
  }));
}
