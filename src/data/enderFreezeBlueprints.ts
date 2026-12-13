import type { Blueprint } from './blueprints';

// 자주 쓰는 마인크래프트 · 겨울 업데이트 전용 색상 팔레트
const MC = {
  black: '#22262B',
  obsidian: '#1E1B4B',
  darkGray: '#545E68',
  lightGray: '#B4BCC4',
  white: '#F7F8FA',
  ice: '#7CE8FF',
  blueIce: '#29B6F6',
  deepBlue: '#0055BF',
  purple: '#7B3FE4',
  magenta: '#FF66B2',
  tan: '#E6C280',
  brown: '#7C4A27',
  yellow: '#FFD502',
  orange: '#FF7A00',
  emerald: '#39E68B',
};

/**
 * 유튜브 레퍼런스(레고 21595 엔더드래곤 + 마인크래프트 26.4 Deep Freeze 겨울 업데이트 +
 * 엔드 본섬 보스전 + 엔드 시티 퍼퍼 타워)를 반영한 신규 3D 단계별 조립도 5종!
 */
export const ENDER_FREEZE_BLUEPRINTS: Blueprint[] = [
  // ==========================================================================
  // 1. 레고 21595 엔더드래곤 전시 대작 (16×16, 36단계)
  // ==========================================================================
  {
    id: 'mc-bp-21595-ender-dragon',
    title: '21595 엔더드래곤 전시 대작',
    emoji: '🐉',
    theme: '마인크래프트',
    difficulty: 4,
    boardSize: 16,
    description:
      '엔드 출구 포탈 스탠드와 보스 체력바, 횃불 지지대 위에 거대한 날개를 펼친 레고 21595 엔더드래곤!',
    steps: [
      // 엔드 출구 포탈 스탠드 테두리 (y=0)
      { typeId: '2x4', x: 4, y: 0, z: 3, rotation: 1, color: MC.darkGray, hint: '엔드 포탈 스탠드 뒤쪽 왼쪽 돌벽돌을 놓아요!' },
      { typeId: '2x4', x: 8, y: 0, z: 3, rotation: 1, color: MC.darkGray, hint: '스탠드 뒤쪽 오른쪽 돌벽돌을 이어 붙여요!' },
      { typeId: '2x6', x: 3, y: 0, z: 5, rotation: 0, color: MC.lightGray, hint: '왼쪽 포탈 테두리 기반암 블록을 세워요!' },
      { typeId: '2x6', x: 11, y: 0, z: 5, rotation: 0, color: MC.lightGray, hint: '오른쪽 포탈 테두리 기반암 블록을 세워요!' },
      { typeId: '2x4', x: 4, y: 0, z: 11, rotation: 1, color: MC.darkGray, hint: '앞쪽 왼쪽 포탈 테두리를 놓아요!' },
      { typeId: '2x4', x: 8, y: 0, z: 11, rotation: 1, color: MC.darkGray, hint: '앞쪽 오른쪽 포탈 테두리를 놓아요!' },

      // 어두운 보라·파란 밤하늘 엔드 포탈 표면 (y=0)
      { typeId: 'p4x6', x: 5, y: 0, z: 5, rotation: 1, color: MC.purple, isTransparent: true, hint: '신비로운 보랏빛 엔드 포탈 표면을 깔아요!' },
      { typeId: 'p2x6', x: 5, y: 0, z: 9, rotation: 1, color: MC.deepBlue, isTransparent: true, hint: '앞쪽 푸른 밤하늘 포탈 표면을 마저 채워요!' },
      { typeId: 'tile1x1', x: 6, y: 1, z: 6, rotation: 0, color: MC.ice, hint: '포탈 속 반짝이는 별빛 타일 1!' },
      { typeId: 'tile1x1', x: 9, y: 1, z: 9, rotation: 0, color: MC.magenta, hint: '포탈 속 반짝이는 별빛 타일 2!' },

      // 전면 보스 체력바 (Boss Bar) & 명판 + 횃불
      { typeId: 'p1x1', x: 4, y: 0, z: 13, rotation: 0, color: MC.black, hint: '전시 명판 왼쪽 끝 검정 타일!' },
      { typeId: 'p1x6', x: 5, y: 0, z: 13, rotation: 1, color: MC.magenta, hint: '자홍빛 엔더드래곤 보스 체력바(Boss Bar)를 붙어요!' },
      { typeId: 'p1x1', x: 11, y: 0, z: 13, rotation: 0, color: MC.black, hint: '전시 명판 오른쪽 끝 검정 타일!' },
      { typeId: 'torch1x1', x: 7, y: 3, z: 11, rotation: 0, color: MC.orange, hint: '포탈 중앙 기둥 앞에 횃불을 밝혀요!' },

      // 중앙 투명 전시 지지대
      { typeId: 't2x2', x: 7, y: 1, z: 7, rotation: 0, color: MC.black, isTransparent: true, hint: '드래곤을 공중에 띄워줄 투명 전시 기둥을 세워요!' },

      // 대형 브릭 엔더드래곤 본체 (y=7~)
      { typeId: '2x6', x: 7, y: 7, z: 5, rotation: 0, color: MC.black, hint: '엔더드래곤의 거대한 검은 몸통 하부를 올려요!' },
      { typeId: '2x4', x: 7, y: 10, z: 6, rotation: 0, color: MC.darkGray, hint: '등 위쪽 튼튼한 진회색 갑옷 몸통을 쌓아요!' },
      { typeId: 'p1x1', x: 7, y: 13, z: 6, rotation: 0, color: MC.lightGray, hint: '등 위 뾰족한 척추 돌기 1!' },
      { typeId: 'p1x1', x: 7, y: 13, z: 8, rotation: 0, color: MC.lightGray, hint: '등 위 뾰족한 척추 돌기 2!' },

      // 양쪽 거대 관절 날개
      { typeId: '1x3', x: 4, y: 10, z: 7, rotation: 1, color: MC.darkGray, hint: '왼쪽 날개 뼈대를 옆으로 뻗어요!' },
      { typeId: 'wing2x3', x: 4, y: 10, z: 8, rotation: 1, color: MC.black, hint: '왼쪽 안쪽 검은 날개막을 펼쳐요!' },
      { typeId: 'p2x3', x: 1, y: 10, z: 7, rotation: 1, color: MC.black, hint: '왼쪽 바깥 날개 끝부분을 길게 연결해요!' },
      { typeId: 'slope1x2', x: 2, y: 11, z: 7, rotation: 1, color: MC.darkGray, hint: '왼쪽 날개 관절 뼈대 경사를 붙여요!' },

      { typeId: '1x3', x: 9, y: 10, z: 7, rotation: 1, color: MC.darkGray, hint: '오른쪽 날개 뼈대를 옆으로 뻗어요!' },
      { typeId: 'wing2x3', x: 9, y: 10, z: 8, rotation: 1, color: MC.black, hint: '오른쪽 안쪽 검은 날개막을 펼쳐요!' },
      { typeId: 'p2x3', x: 12, y: 10, z: 7, rotation: 1, color: MC.black, hint: '오른쪽 바깥 날개 끝부분을 길게 연결해요!' },
      { typeId: 'slope1x2', x: 12, y: 11, z: 7, rotation: 3, color: MC.darkGray, hint: '오른쪽 날개 관절 뼈대 경사를 붙여요!' },

      // 관절 목 · 머리 · 자홍색 눈 · 뿔 · 아랫턱
      { typeId: '2x2', x: 7, y: 9, z: 11, rotation: 0, color: MC.black, hint: '앞으로 뻗은 굵은 드래곤 목을 연결해요!' },
      { typeId: '1x2', x: 7, y: 12, z: 11, rotation: 1, color: MC.black, hint: '드래곤 뒤통수를 올려요!' },
      { typeId: 'eye1x1', x: 7, y: 12, z: 12, rotation: 0, color: MC.magenta, hint: '빛나는 자홍색 드래곤 왼쪽 눈!' },
      { typeId: 'eye1x1', x: 8, y: 12, z: 12, rotation: 0, color: MC.magenta, hint: '빛나는 자홍색 드래곤 오른쪽 눈!' },
      { typeId: '1x2', x: 7, y: 12, z: 13, rotation: 1, color: MC.black, hint: '사나운 드래곤 윗 주둥이를 붙여요!' },
      { typeId: 'p1x2', x: 7, y: 11, z: 13, rotation: 1, color: MC.darkGray, hint: '입을 벌린 아랫턱을 조립해요!' },
      { typeId: 'slope1x2', x: 7, y: 15, z: 11, rotation: 2, color: MC.darkGray, hint: '머리 위 왼쪽 뿔을 달아요!' },
      { typeId: 'slope1x2', x: 8, y: 15, z: 11, rotation: 2, color: MC.darkGray, hint: '머리 위 오른쪽 뿔을 달아요!' },

      // 긴 꼬리 + 다이아 스티브
      { typeId: '2x2', x: 7, y: 8, z: 3, rotation: 0, color: MC.black, hint: '뒤로 뻗는 드래곤 꼬리 첫 마디!' },
      { typeId: '1x2', x: 7, y: 9, z: 1, rotation: 0, color: MC.black, hint: '길쭉한 꼬리 끝마디를 이어줘요!' },
      { typeId: 'mc_diamond_steve', x: 3, y: 0, z: 13, rotation: 0, color: MC.blueIce, hint: '스탠드 앞에 다이아 스티브를 세우면 21595 엔더드래곤 완성!' },
    ],
  },

  // ==========================================================================
  // 2. 엔드 본섬 보스전 (24×24 마스터 디오라마, 24단계)
  // ==========================================================================
  {
    id: 'mc-bp-end-boss-arena',
    title: '엔드 본섬 보스전',
    emoji: '🌌',
    theme: '마인크래프트',
    difficulty: 4,
    boardSize: 24,
    description:
      '4개의 거대한 흑요석 기둥 위 빛나는 엔드 수정과 출구 포탈! 엔더드래곤과 엔더맨 군단에 맞서는 최종 보스전!',
    steps: [
      // 중앙 엔드 출구 포탈
      { typeId: 'p4x6', x: 9, y: 0, z: 10, rotation: 1, color: MC.purple, isTransparent: true, hint: '본섬 한가운데 보라빛 엔드 출구 포탈을 깔아요!' },
      { typeId: '2x4', x: 10, y: 0, z: 8, rotation: 1, color: MC.darkGray, hint: '출구 포탈 뒤쪽 기반암 테두리!' },
      { typeId: '2x4', x: 10, y: 0, z: 14, rotation: 1, color: MC.darkGray, hint: '출구 포탈 앞쪽 기반암 테두리!' },
      { typeId: 'torch1x1', x: 10, y: 3, z: 8, rotation: 0, color: MC.orange, hint: '포탈 뒤쪽 횃불 1!' },
      { typeId: 'torch1x1', x: 13, y: 3, z: 8, rotation: 0, color: MC.orange, hint: '포탈 뒤쪽 횃불 2!' },

      // 흑요석 기둥 4개 (tt2x2 = 2×2 높이 9 + 꼭대기 엔드 수정!)
      { typeId: 'tt2x2', x: 3, y: 0, z: 3, rotation: 0, color: MC.black, hint: '왼쪽 뒤 거대한 흑요석 기둥을 세워요!' },
      { typeId: 'mc_end_crystal', x: 3, y: 9, z: 3, rotation: 0, color: MC.magenta, hint: '왼쪽 뒤 흑요석 꼭대기에 엔드 수정 장착!' },
      { typeId: 'tt2x2', x: 19, y: 0, z: 3, rotation: 0, color: MC.black, hint: '오른쪽 뒤 거대한 흑요석 기둥을 세워요!' },
      { typeId: 'mc_end_crystal', x: 19, y: 9, z: 3, rotation: 0, color: MC.magenta, hint: '오른쪽 뒤 흑요석 꼭대기에 엔드 수정 장착!' },
      { typeId: 'tt2x2', x: 3, y: 0, z: 19, rotation: 0, color: MC.black, hint: '왼쪽 앞 거대한 흑요석 기둥을 세워요!' },
      { typeId: 'mc_end_crystal', x: 3, y: 9, z: 19, rotation: 0, color: MC.magenta, hint: '왼쪽 앞 흑요석 꼭대기에 엔드 수정 장착!' },
      { typeId: 'tt2x2', x: 19, y: 0, z: 19, rotation: 0, color: MC.black, hint: '오른쪽 앞 거대한 흑요석 기둥을 세워요!' },
      { typeId: 'mc_end_crystal', x: 19, y: 9, z: 19, rotation: 0, color: MC.magenta, hint: '오른쪽 앞 흑요석 꼭대기에 엔드 수정 장착!' },

      // 포탈 위 중앙 지지대 & 엔더드래곤 3D 피규어!
      { typeId: 't2x2', x: 11, y: 1, z: 11, rotation: 0, color: MC.black, isTransparent: true, hint: '포탈 중앙 위에 투명 비행 받침 기둥을 세워요!' },
      { typeId: 'mc_ender_dragon', x: 10, y: 7, z: 9, rotation: 0, color: MC.black, hint: '짜잔! 하늘을 가르는 보스 엔더드래곤 출현!' },

      // 영혼 셰일 제단 & 엔더맨 군단 & 용사들
      { typeId: 'mc_soul_shale', x: 7, y: 0, z: 11, rotation: 0, color: MC.darkGray, hint: '고대 영혼 셰일 블록 장식 1!' },
      { typeId: 'mc_soul_shale', x: 16, y: 0, z: 11, rotation: 0, color: MC.darkGray, hint: '고대 영혼 셰일 블록 장식 2!' },
      { typeId: 'mc_enderman', x: 6, y: 0, z: 7, rotation: 0, color: MC.black, hint: '엔드 본섬의 엔더맨 1!' },
      { typeId: 'mc_enderman', x: 17, y: 0, z: 7, rotation: 0, color: MC.black, hint: '엔드 본섬의 엔더맨 2!' },
      { typeId: 'mc_enderman', x: 6, y: 0, z: 17, rotation: 0, color: MC.black, hint: '엔드 본섬의 엔더맨 3!' },
      { typeId: 'mc_diamond_steve', x: 10, y: 0, z: 18, rotation: 2, color: MC.blueIce, hint: '다이아 검을 든 스티브 용사 출동!' },
      { typeId: 'mc_alex', x: 14, y: 0, z: 18, rotation: 2, color: MC.orange, hint: '활을 겨눈 알렉스까지 놓으면 보스전 완성!' },
    ],
  },

  // ==========================================================================
  // 3. 26.4 겨울성 입구 성문 (Deep Freeze, 24×24 마스터 디오라마, 26단계)
  // ==========================================================================
  {
    id: 'mc-bp-winter-castle',
    title: '26.4 겨울성 입구 성문',
    emoji: '🏰',
    theme: '마인크래프트',
    difficulty: 4,
    boardSize: 24,
    description:
      '마인크래프트 26.4 업데이트의 꽁꽁 언 얼음 벽돌, 눈벽돌 지붕, 고드름·얼음 수정과 얼음 좀비 프로스트바이트까지 총집합!',
    steps: [
      // 성문 앞 얼음 바닥길
      { typeId: 'p4x4', x: 10, y: 0, z: 12, rotation: 0, color: MC.ice, isTransparent: true, hint: '성문 앞 반짝이는 꽁꽁 언 얼음 길을 깔아요!' },

      // 왼쪽 성벽 타워 (x=5..8, z=7..10)
      { typeId: '2x4', x: 5, y: 0, z: 7, rotation: 1, color: MC.blueIce, hint: '왼쪽 얼음 성벽 1층 뒤쪽!' },
      { typeId: '2x4', x: 5, y: 0, z: 9, rotation: 1, color: MC.ice, isTransparent: true, hint: '왼쪽 얼음 성벽 1층 앞쪽!' },
      { typeId: '2x4', x: 5, y: 3, z: 7, rotation: 1, color: MC.white, hint: '왼쪽 눈벽돌 성벽 2층 뒤쪽!' },
      { typeId: '2x4', x: 5, y: 3, z: 9, rotation: 1, color: MC.blueIce, hint: '왼쪽 얼음 벽돌 2층 앞쪽!' },
      { typeId: 'slope2x4', x: 5, y: 6, z: 8, rotation: 1, color: MC.white, hint: '왼쪽 타워 하얀 눈벽돌 지붕을 덮어요!' },

      // 오른쪽 성벽 타워 (x=15..18, z=7..10)
      { typeId: '2x4', x: 15, y: 0, z: 7, rotation: 1, color: MC.blueIce, hint: '오른쪽 얼음 성벽 1층 뒤쪽!' },
      { typeId: '2x4', x: 15, y: 0, z: 9, rotation: 1, color: MC.ice, isTransparent: true, hint: '오른쪽 얼음 성벽 1층 앞쪽!' },
      { typeId: '2x4', x: 15, y: 3, z: 7, rotation: 1, color: MC.white, hint: '오른쪽 눈벽돌 성벽 2층 뒤쪽!' },
      { typeId: '2x4', x: 15, y: 3, z: 9, rotation: 1, color: MC.blueIce, hint: '오른쪽 얼음 벽돌 2층 앞쪽!' },
      { typeId: 'slope2x4', x: 15, y: 6, z: 8, rotation: 1, color: MC.white, hint: '오른쪽 타워 하얀 눈벽돌 지붕을 덮어요!' },

      // 중앙 겨울성 아치 성문 (x=9..14, z=8..10)
      { typeId: 'arch1x4', x: 10, y: 0, z: 9, rotation: 1, color: MC.blueIce, hint: '중앙에 꽁꽁 언 얼음 아치 성문을 세워요!' },
      { typeId: '2x4', x: 10, y: 4, z: 8, rotation: 1, color: MC.white, hint: '성문 위 하얀 눈벽돌 성벽을 올려요!' },
      { typeId: '1x1', x: 11, y: 7, z: 8, rotation: 0, color: MC.ice, isTransparent: true, hint: '성문 꼭대기 눈 결정 무늬 조각 얼음 1!' },
      { typeId: '1x1', x: 12, y: 7, z: 8, rotation: 0, color: MC.ice, isTransparent: true, hint: '성문 꼭대기 눈 결정 무늬 조각 얼음 2!' },

      // 26.4 고드름 · 얼음 수정 & 영혼 셰일 장식
      { typeId: 'mc_icicle', x: 4, y: 0, z: 11, rotation: 0, color: MC.ice, hint: '왼쪽 성벽 앞 반짝이는 고드름·얼음 수정!' },
      { typeId: 'mc_icicle', x: 19, y: 0, z: 11, rotation: 0, color: MC.ice, hint: '오른쪽 성벽 앞 반짝이는 고드름·얼음 수정!' },
      { typeId: 'mc_icicle', x: 6, y: 6, z: 7, rotation: 0, color: MC.ice, hint: '왼쪽 타워 위 얼음 수정 첨탑!' },
      { typeId: 'mc_icicle', x: 17, y: 6, z: 7, rotation: 0, color: MC.ice, hint: '오른쪽 타워 위 얼음 수정 첨탑!' },
      { typeId: 'mc_soul_shale', x: 9, y: 0, z: 9, rotation: 0, color: MC.darkGray, hint: '성문 왼쪽 영혼 셰일 보초석!' },
      { typeId: 'mc_soul_shale', x: 14, y: 0, z: 9, rotation: 0, color: MC.darkGray, hint: '성문 오른쪽 영혼 셰일 보초석!' },

      // 26.4 신규 몹 총출동! (프로스트바이트, 스트레이, 유황 큐브, 눈 골렘, 다이아 스티브)
      { typeId: 'mc_frostbite', x: 8, y: 0, z: 14, rotation: 0, color: MC.blueIce, hint: '얼음공을 던지는 26.4 얼음 좀비 프로스트바이트!' },
      { typeId: 'mc_stray', x: 15, y: 0, z: 14, rotation: 0, color: MC.darkGray, hint: '얼음 동굴 궁수 스트레이 배치!' },
      { typeId: 'mc_sulfur_cube', x: 11, y: 1, z: 13, rotation: 0, color: MC.blueIce, hint: '푸른 얼음 위의 차가운 유황 큐브!' },
      { typeId: 'mc_snow_golem', x: 5, y: 0, z: 14, rotation: 0, color: MC.white, hint: '겨울성 친구 눈 골렘!' },
      { typeId: 'mc_diamond_steve', x: 12, y: 1, z: 15, rotation: 2, color: MC.blueIce, hint: '겨울성 탐험가 다이아 스티브까지 놓으면 완성!' },
    ],
  },

  // ==========================================================================
  // 4. 얼음 동굴 & 이글루 탐험대 (16×16, 20단계)
  // ==========================================================================
  {
    id: 'mc-bp-ice-cave-igloo',
    title: '얼음 동굴 & 이글루 탐험대',
    emoji: '❄️',
    theme: '마인크래프트',
    difficulty: 3,
    boardSize: 16,
    description:
      '방해석 흰 기둥과 빛나는 얼음 수정 동굴, 하얀 이글루 옆 얼음 다리를 건너는 유황 큐브와 프로스트바이트!',
    steps: [
      // 하얀 눈벽돌 이글루 본체 (x=2..7, z=4..8)
      { typeId: '2x4', x: 3, y: 0, z: 4, rotation: 1, color: MC.white, hint: '눈벽돌로 이글루 뒷벽을 만들어요!' },
      { typeId: '2x2', x: 2, y: 0, z: 6, rotation: 0, color: MC.white, hint: '이글루 왼쪽 옆벽을 쌓아요!' },
      { typeId: '2x2', x: 6, y: 0, z: 6, rotation: 0, color: MC.white, hint: '이글루 오른쪽 옆벽을 쌓아요!' },
      { typeId: 'door1x2', x: 4, y: 0, z: 7, rotation: 1, color: MC.lightGray, hint: '이글루 앞쪽 따뜻한 출입문을 달아요!' },
      { typeId: 'slope2x2', x: 2, y: 3, z: 5, rotation: 0, color: MC.white, hint: '이글루 왼쪽 둥근 눈 지붕!' },
      { typeId: 'slope2x2', x: 6, y: 3, z: 5, rotation: 0, color: MC.white, hint: '이글루 오른쪽 둥근 눈 지붕!' },
      { typeId: 'dome2x2', x: 4, y: 3, z: 5, rotation: 0, color: MC.white, hint: '이글루 꼭대기 둥근 돔 지붕을 덮어요!' },
      { typeId: 'torch1x1', x: 3, y: 0, z: 8, rotation: 0, color: MC.orange, hint: '이글루 앞에 따뜻한 횃불을 밝혀요!' },

      // 방해석(Calcite) 기둥 & 얼음 동굴 절벽 (x=9..13, z=3..7)
      { typeId: 't1x1', x: 10, y: 0, z: 3, rotation: 0, color: MC.white, hint: '윤나는 하얀 방해석 기둥을 세워요!' },
      { typeId: '2x4', x: 11, y: 0, z: 4, rotation: 0, color: MC.blueIce, hint: '푸른 꽁꽁 언 얼음 동굴 벽을 쌓아요!' },
      { typeId: '2x4', x: 11, y: 3, z: 4, rotation: 0, color: MC.ice, isTransparent: true, hint: '반짝이는 얼음 동굴 천장을 올려요!' },
      { typeId: 'mc_icicle', x: 11, y: 6, z: 4, rotation: 0, color: MC.ice, hint: '동굴 위 얼음 수정 고드름 1!' },
      { typeId: 'mc_icicle', x: 9, y: 0, z: 6, rotation: 0, color: MC.ice, hint: '동굴 입구 옆 빛나는 얼음 수정 2!' },
      { typeId: 'mc_icicle', x: 13, y: 0, z: 8, rotation: 0, color: MC.ice, hint: '동굴 앞 반짝이는 얼음 수정 3!' },

      // 물 위 얼음 다리 & 26.4 캐릭터들
      { typeId: 'p2x4', x: 5, y: 0, z: 10, rotation: 1, color: MC.blueIce, isTransparent: true, hint: '시원한 물 위 얼음 다리를 놓아요!' },
      { typeId: 'mc_sulfur_cube', x: 6, y: 1, z: 10, rotation: 0, color: MC.blueIce, hint: '물을 얼리며 건너가는 차가운 유황 큐브!' },
      { typeId: 'mc_frostbite', x: 11, y: 0, z: 10, rotation: 0, color: MC.blueIce, hint: '얼음 동굴을 지키는 프로스트바이트!' },
      { typeId: 'mc_soul_shale', x: 10, y: 0, z: 8, rotation: 0, color: MC.darkGray, hint: '숨겨진 영혼 셰일 유물 발견!' },
      { typeId: 'chest1x2', x: 4, y: 0, z: 12, rotation: 1, color: MC.brown, hint: 'Flurry 음반이 든 이글루 보물상자!' },
      { typeId: 'mc_diamond_steve', x: 8, y: 0, z: 12, rotation: 2, color: MC.blueIce, hint: '탐험가 다이아 스티브를 놓으면 완성!' },
    ],
  },

  // ==========================================================================
  // 5. 엔드 시티 퍼퍼 타워 (16×16, 20단계)
  // ==========================================================================
  {
    id: 'mc-bp-end-city-tower',
    title: '엔드 시티 퍼퍼 타워',
    emoji: '💜',
    theme: '마인크래프트',
    difficulty: 3,
    boardSize: 16,
    description:
      '보라색 퍼퍼 블록과 엔드 석재로 높이 쌓아 올린 신비한 엔드 시티 탑! 엔더맨들과 엔드 수정을 배치해 보세요.',
    steps: [
      // 엔드 석재(베이지) 기단 바닥
      { typeId: 'p4x4', x: 6, y: 0, z: 6, rotation: 0, color: MC.tan, hint: '베이지색 엔드 석재 바닥판을 깔아요!' },
      // 1층 엔드 시티 벽체
      { typeId: '2x4', x: 6, y: 1, z: 6, rotation: 1, color: MC.tan, hint: '엔드 석재 벽돌 1층 뒷벽!' },
      { typeId: '1x2', x: 6, y: 1, z: 8, rotation: 0, color: MC.purple, hint: '보라색 퍼퍼 블록 왼쪽 기둥!' },
      { typeId: '1x2', x: 9, y: 1, z: 8, rotation: 0, color: MC.purple, hint: '보라색 퍼퍼 블록 오른쪽 기둥!' },
      { typeId: 'window1x2', x: 7, y: 1, z: 9, rotation: 1, color: MC.magenta, hint: '보랏빛 엔드 시티 창문을 달아요!' },
      // 2층 퍼퍼 타워 본체
      { typeId: '2x4', x: 6, y: 4, z: 6, rotation: 1, color: MC.purple, hint: '2층 보라색 퍼퍼 블록 뒤쪽!' },
      { typeId: '2x4', x: 6, y: 4, z: 8, rotation: 1, color: MC.magenta, hint: '2층 자홍빛 퍼퍼 블록 앞쪽!' },
      // 3층 전망대 & 엔드 로드 조명
      { typeId: '2x2', x: 7, y: 7, z: 7, rotation: 0, color: MC.purple, hint: '3층 높은 전망대 기둥을 올려요!' },
      { typeId: '2x4', x: 6, y: 10, z: 7, rotation: 1, color: MC.tan, hint: '꼭대기 엔드 석재 전망대 테라스!' },
      { typeId: 'lamp1x1', x: 6, y: 13, z: 7, rotation: 0, color: MC.white, hint: '왼쪽 하얀 엔드 로드 불빛!' },
      { typeId: 'lamp1x1', x: 9, y: 13, z: 7, rotation: 0, color: MC.white, hint: '오른쪽 하얀 엔드 로드 불빛!' },
      { typeId: 'flag1x1', x: 8, y: 13, z: 8, rotation: 0, color: MC.purple, hint: '엔드 시티 보라 깃발을 꽂아요!' },

      // 탑 수호 엔더맨 군단 & 엔드 수정 & 겉날개 보물상자
      { typeId: 'mc_end_crystal', x: 4, y: 0, z: 8, rotation: 0, color: MC.magenta, hint: '탑 왼쪽에 빛나는 엔드 수정을 세워요!' },
      { typeId: 'mc_end_crystal', x: 11, y: 0, z: 8, rotation: 0, color: MC.magenta, hint: '탑 오른쪽에도 엔드 수정을 세워요!' },
      { typeId: 'chest1x2', x: 7, y: 0, z: 11, rotation: 1, color: MC.brown, hint: '겉날개가 숨겨진 보물상자!' },
      { typeId: 'mc_enderman', x: 3, y: 0, z: 11, rotation: 0, color: MC.black, hint: '탑을 지키는 엔더맨 1!' },
      { typeId: 'mc_enderman', x: 12, y: 0, z: 11, rotation: 0, color: MC.black, hint: '탑을 지키는 엔더맨 2!' },
      { typeId: 'mc_enderman', x: 5, y: 0, z: 4, rotation: 0, color: MC.black, hint: '탑 뒤쪽 경비 엔더맨 3!' },
      { typeId: 'mc_enderman', x: 10, y: 0, z: 4, rotation: 0, color: MC.black, hint: '보라 탑 옆 엔더맨 4!' },
      { typeId: 'mc_alex', x: 8, y: 0, z: 13, rotation: 2, color: MC.orange, hint: '엔드 시티를 탐험하는 알렉스까지 놓으면 완성!' },
    ],
  },
];
