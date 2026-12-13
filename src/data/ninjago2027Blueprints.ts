import type { Blueprint } from './blueprints';

// 레고 닌자고 2027 (드래곤 퓨리 & 닌자고 레전드: 불씨와 재) 전용 색상 팔레트
const NG = {
  red: '#E3000B',
  gold: '#FFD502',
  orange: '#FF7A00',
  blue: '#0055BF',
  sky: '#29B6F6',
  ice: '#7CE8FF',
  green: '#1B8A3D',
  purple: '#7B3FE4',
  pink: '#FF66B2',
  white: '#F7F8FA',
  black: '#22262B',
  darkGray: '#545E68',
  lightGray: '#B4BCC4',
  brown: '#7C4A27',
};

/**
 * 유튜브 레퍼런스(닌자고 2027 상반기 신제품 총정리 — 드래곤 라이징 '드래곤 퓨리' &
 * 닌자고 레전드 '불씨와 재')를 반영한 신규 닌자고 조립도 6종!
 */
export const NINJAGO_2027_BLUEPRINTS: Blueprint[] = [
  // ==========================================================================
  // 1. 변신 드래곤 가르도즈 (71882) — 빛과 어둠의 균형 드래곤 (24×24, 28단계)
  // ==========================================================================
  {
    id: 'nin-bp-71882-gardoz',
    title: '변신 드래곤 가르도즈 (71882)',
    emoji: '🐉',
    theme: '닌자고',
    difficulty: 4,
    boardSize: 24,
    description:
      '빛(황금·불꽃)과 어둠(검정·보라) 두 모습을 지닌 균형의 족장 드래곤 가르도즈! 라스·소라·사악한 닌자 대결!',
    steps: [
      // 빛과 어둠의 균형 제단 (y=0)
      { typeId: 'p4x4', x: 7, y: 0, z: 9, rotation: 0, color: NG.gold, hint: '왼쪽에 빛을 상징하는 황금 제단 바닥판을 깔아요!' },
      { typeId: 'p4x4', x: 13, y: 0, z: 9, rotation: 0, color: NG.purple, hint: '오른쪽에 어둠을 상징하는 보라 제단 바닥판을 깔아요!' },
      { typeId: 'crystal1x1', x: 7, y: 1, z: 12, rotation: 0, color: NG.gold, hint: '갈라진 균형 드래곤 아이콘 — 빛의 조각!' },
      { typeId: 'crystal1x1', x: 16, y: 1, z: 12, rotation: 0, color: NG.purple, hint: '갈라진 균형 드래곤 아이콘 — 어둠의 조각!' },

      // 브릭 조립형 대형 변신 드래곤 가르도즈 (중앙 x=11..12)
      { typeId: '1x2', x: 9, y: 1, z: 11, rotation: 0, color: NG.gold, hint: '가르도즈 빛의 오른쪽 앞다리!' },
      { typeId: '1x2', x: 14, y: 1, z: 11, rotation: 0, color: NG.black, hint: '가르도즈 어둠의 왼쪽 앞다리!' },
      { typeId: '1x2', x: 9, y: 1, z: 8, rotation: 0, color: NG.gold, hint: '가르도즈 빛의 오른쪽 뒷다리!' },
      { typeId: '1x2', x: 14, y: 1, z: 8, rotation: 0, color: NG.black, hint: '가르도즈 어둠의 왼쪽 뒷다리!' },

      // 몸통 (아래는 어둠 검정·보라, 위는 찬란한 황금·불꽃)
      { typeId: '2x6', x: 11, y: 3, z: 7, rotation: 0, color: NG.black, hint: '드래곤 몸통 하부 어둠 갑옷을 올려요!' },
      { typeId: '2x4', x: 11, y: 6, z: 8, rotation: 0, color: NG.gold, hint: '등 위 황금빛 빛의 갑옷을 쌓아요!' },
      { typeId: 'lamp1x1', x: 11, y: 9, z: 9, rotation: 0, color: NG.orange, hint: '등 위 불꽃 척추 돌기 1!' },
      { typeId: 'lamp1x1', x: 12, y: 9, z: 10, rotation: 0, color: NG.purple, hint: '등 위 어둠 척추 돌기 2!' },

      // 왼쪽 빛의 날개 (황금·불꽃) & 오른쪽 어둠의 날개 (검정·보라·청록)
      { typeId: '1x3', x: 8, y: 6, z: 9, rotation: 1, color: NG.gold, hint: '오른쪽(빛) 날개 황금 뼈대!' },
      { typeId: 'wing2x3', x: 8, y: 6, z: 10, rotation: 1, color: NG.orange, hint: '황금과 불꽃이 타오르는 빛의 날개!' },
      { typeId: 'p2x3', x: 5, y: 6, z: 9, rotation: 1, color: NG.gold, hint: '길게 뻗은 황금 날개 끝!' },

      { typeId: '1x3', x: 13, y: 6, z: 9, rotation: 1, color: NG.sky, hint: '왼쪽(어둠) 날개 청록 뼈대!' },
      { typeId: 'wing2x3', x: 13, y: 6, z: 10, rotation: 1, color: NG.black, hint: '사악한 검정과 보라 어둠의 날개!' },
      { typeId: 'p2x3', x: 16, y: 6, z: 9, rotation: 1, color: NG.purple, hint: '길게 뻗은 어둠 날개 끝!' },

      // 관절 목 · 머리 · 빛/어둠 양안 · 꼬리
      { typeId: '2x2', x: 11, y: 6, z: 12, rotation: 0, color: NG.gold, hint: '치켜세운 황금 드래곤 목!' },
      { typeId: '1x2', x: 11, y: 9, z: 12, rotation: 1, color: NG.gold, hint: '드래곤 뒤통수 갑옷!' },
      { typeId: 'eye1x1', x: 11, y: 9, z: 13, rotation: 0, color: NG.gold, hint: '빛의 황금빛 눈!' },
      { typeId: 'eye1x1', x: 12, y: 9, z: 13, rotation: 0, color: NG.purple, hint: '어둠의 보랏빛 눈!' },
      { typeId: '2x2', x: 11, y: 5, z: 5, rotation: 0, color: NG.black, hint: '뒤로 뻗는 드래곤 긴 꼬리!' },

      // 라스 · 로이드 · 소라 · 사악한 닌자 대결!
      { typeId: 'nin_lloyd', x: 6, y: 0, z: 16, rotation: 2, color: NG.green, hint: '빛 진영의 리더 로이드 출동!' },
      { typeId: 'nin_sora', x: 9, y: 0, z: 16, rotation: 2, color: NG.pink, hint: '정규 도복을 입은 소라 합류!' },
      { typeId: 'nin_ras', x: 14, y: 0, z: 16, rotation: 2, color: NG.black, hint: '최종전 견장을 두른 라스 등장!' },
      { typeId: 'nin_evil_kai', x: 17, y: 0, z: 16, rotation: 2, color: NG.red, hint: '사악한 카이까지 세우면 가르도즈 배틀 완성!' },
    ],
  },

  // ==========================================================================
  // 2. 드래곤 전함 Destiny's Bounty (71883) — 닌자 6인방 총출동 (24×24, 28단계)
  // ==========================================================================
  {
    id: 'nin-bp-71883-bounty',
    title: "드래곤 전함 Destiny's Bounty (71883)",
    emoji: '⛵',
    theme: '닌자고',
    difficulty: 4,
    boardSize: 24,
    description:
      '용머리가 돛에 달린 위풍당당한 드래곤 전함! 펼치는 부스터와 앞쪽 감옥, 소라와 오리지널 닌자 6인방 총출동!',
    steps: [
      // 전함 대형 선체 바닥 (x=9..14, z=5..17)
      { typeId: '2x6', x: 11, y: 0, z: 13, rotation: 0, color: NG.brown, hint: '전함 앞쪽 뱃머리 중심 선체를 놓아요!' },
      { typeId: '2x6', x: 11, y: 0, z: 7, rotation: 0, color: NG.brown, hint: '전함 뒤쪽 갑판 선체를 이어 붙여요!' },
      { typeId: 'slope2x2', x: 11, y: 0, z: 19, rotation: 0, color: NG.red, hint: '날렵하게 솟은 뱃머리 앞코를 달아요!' },
      { typeId: '1x6', x: 10, y: 0, z: 8, rotation: 0, color: NG.red, hint: '오른쪽 붉은 선체 옆벽을 세워요!' },
      { typeId: '1x6', x: 13, y: 0, z: 8, rotation: 0, color: NG.red, hint: '왼쪽 붉은 선체 옆벽을 세워요!' },
      { typeId: '1x4', x: 10, y: 0, z: 14, rotation: 0, color: NG.gold, hint: '뱃머리 오른쪽 황금 난간!' },
      { typeId: '1x4', x: 13, y: 0, z: 14, rotation: 0, color: NG.gold, hint: '뱃머리 왼쪽 황금 난간!' },

      // 앞쪽 적 수감용 작은 감옥 + 뒤쪽 펼치는 부스터
      { typeId: 'fence1x3', x: 11, y: 3, z: 15, rotation: 1, color: NG.darkGray, hint: '선체 앞부분 빌런 수감용 감옥 창살!' },
      { typeId: 'jet1x2', x: 9, y: 0, z: 5, rotation: 0, color: NG.sky, hint: '선체 뒤쪽 왼쪽 터보 부스터 엔진!' },
      { typeId: 'jet1x2', x: 14, y: 0, z: 5, rotation: 0, color: NG.sky, hint: '선체 뒤쪽 오른쪽 터보 부스터 엔진!' },

      // 후미 선장실 & 황금 지붕
      { typeId: '2x4', x: 11, y: 3, z: 6, rotation: 1, color: NG.brown, hint: '뒤쪽 선장실 1층 벽을 세워요!' },
      { typeId: 'window1x2', x: 11, y: 3, z: 8, rotation: 1, color: NG.ice, hint: '선장실 유리 창문!' },
      { typeId: 'slope2x4', x: 10, y: 6, z: 6, rotation: 1, color: NG.black, hint: '선장실 위 검은 동양식 기와 지붕!' },

      // 중앙 거대 돛대 & 돛 위의 용머리 장식 (71883 특징!)
      { typeId: 'tt2x2', x: 11, y: 3, z: 10, rotation: 0, color: NG.brown, hint: '전함 한가운데 높은 나무 돛대를 세워요!' },
      { typeId: '2x6', x: 9, y: 12, z: 9, rotation: 1, color: NG.red, hint: '바람을 가득 담은 붉은 거대 돛을 펼쳐요!' },
      { typeId: 'flag1x1', x: 12, y: 15, z: 9, rotation: 0, color: NG.gold, hint: '돛대 꼭대기 황금 닌자 깃발!' },
      { typeId: 'eye1x1', x: 11, y: 15, z: 10, rotation: 0, color: NG.gold, hint: '71883 특징! 돛대에 달린 황금 용머리 조각!' },
      { typeId: 'slope1x2', x: 11, y: 3, z: 19, rotation: 0, color: NG.gold, hint: '뱃머리 끝 황금 용 비늘 장식!' },

      // 전함을 탄 닌자고 영웅들 & 스핀짓주 팽이
      { typeId: 'nin_lloyd', x: 11, y: 3, z: 13, rotation: 0, color: NG.green, hint: '갑판 지휘자 그린 닌자 로이드!' },
      { typeId: 'nin_kai', x: 12, y: 3, z: 13, rotation: 0, color: NG.red, hint: '불의 닌자 카이!' },
      { typeId: 'nin_sora', x: 10, y: 3, z: 12, rotation: 0, color: NG.pink, hint: '새 도복을 입은 소라 합류!' },
      { typeId: 'nin_jay', x: 6, y: 0, z: 14, rotation: 0, color: NG.blue, hint: '부두를 지키는 번개 닌자 제이!' },
      { typeId: 'nin_zane', x: 17, y: 0, z: 14, rotation: 0, color: NG.white, hint: '얼음 닌자 쟌!' },
      { typeId: 'nin_cole', x: 6, y: 0, z: 10, rotation: 0, color: NG.black, hint: '흙의 닌자 콜!' },
      { typeId: 'nin_nya', x: 17, y: 0, z: 10, rotation: 0, color: NG.sky, hint: '물의 닌자 니야!' },
      { typeId: 'nin_spinner', x: 5, y: 0, z: 17, rotation: 0, color: NG.green, hint: '전함 앞 스핀짓주 배틀 팽이까지 놓으면 완성!' },
    ],
  },

  // ==========================================================================
  // 3. 오니 데몬 로봇 전시 대작 (71887) — 닌자고 레전드 불씨와 재 (16×16, 28단계)
  // ==========================================================================
  {
    id: 'nin-bp-71887-oni-mech',
    title: '오니 데몬 로봇 전시 대작 (71887)',
    emoji: '😈',
    theme: '닌자고',
    difficulty: 4,
    boardSize: 16,
    description:
      '닌자고 레전드 불씨와 재의 거대 타이탄 오니 데몬 로봇! 검정·보라·금색 갑옷, 등 망토, 쌍검, 전용 거치대 & 미래 마스터 쟌!',
    steps: [
      // 전용 전시 거치대 & 무기 거치대 (y=0)
      { typeId: '2x6', x: 5, y: 0, z: 6, rotation: 1, color: NG.black, hint: '오니 로봇을 전시할 어두운 거치대 뒤판!' },
      { typeId: '2x6', x: 5, y: 0, z: 8, rotation: 1, color: NG.purple, hint: '거치대 앞쪽 보라빛 에너지 발판!' },
      { typeId: 'p1x4', x: 6, y: 1, z: 10, rotation: 1, color: NG.gold, hint: '전시 명판 황금 타일을 붙여요!' },

      // 타이탄 오니 로봇 양다리 (y=3..8)
      { typeId: '2x2', x: 5, y: 3, z: 7, rotation: 0, color: NG.black, hint: '오니 로봇의 굵은 오른쪽 다리!' },
      { typeId: '2x2', x: 9, y: 3, z: 7, rotation: 0, color: NG.black, hint: '오니 로봇의 굵은 왼쪽 다리!' },
      { typeId: '2x2', x: 5, y: 6, z: 7, rotation: 0, color: NG.purple, hint: '오른쪽 보라 무릎 장갑!' },
      { typeId: '2x2', x: 9, y: 6, z: 7, rotation: 0, color: NG.purple, hint: '왼쪽 보라 무릎 장갑!' },

      // 골반 & 거대한 오니 흉갑 (y=9..14)
      { typeId: '2x6', x: 5, y: 9, z: 7, rotation: 1, color: NG.black, hint: '양다리를 연결하는 검정 허리 관절!' },
      { typeId: 'p1x2', x: 7, y: 9, z: 9, rotation: 1, color: NG.gold, hint: '허리 중앙 황금 오니 벨트!' },
      { typeId: '2x6', x: 5, y: 12, z: 7, rotation: 1, color: NG.black, hint: '웅장한 오니 데몬 흉갑 몸통!' },
      { typeId: 'crystal1x1', x: 7, y: 12, z: 9, rotation: 0, color: NG.purple, hint: '가슴 한가운데 빛나는 보라 오니 코어 1!' },
      { typeId: 'crystal1x1', x: 8, y: 12, z: 9, rotation: 0, color: NG.purple, hint: '가슴 한가운데 빛나는 보라 오니 코어 2!' },

      // 등 뒤 보라 망토 & 오니 깃발
      { typeId: '1x4', x: 6, y: 10, z: 6, rotation: 1, color: NG.purple, hint: '등 뒤 펄럭이는 보라색 데몬 망토!' },
      { typeId: 'flag1x1', x: 6, y: 15, z: 7, rotation: 0, color: NG.purple, hint: '등 뒤 오른쪽 오니 깃발!' },
      { typeId: 'flag1x1', x: 9, y: 15, z: 7, rotation: 0, color: NG.purple, hint: '등 뒤 왼쪽 오니 깃발!' },

      // 양팔 & 쌍검 + 오니 뿔 투구
      { typeId: '2x2', x: 3, y: 12, z: 7, rotation: 0, color: NG.gold, hint: '황금빛 오른쪽 어깨 장갑!' },
      { typeId: '2x2', x: 11, y: 12, z: 7, rotation: 0, color: NG.gold, hint: '황금빛 왼쪽 어깨 장갑!' },
      { typeId: '1x3', x: 3, y: 9, z: 8, rotation: 0, color: NG.purple, hint: '오른손에 쥔 거대한 보라빛 오니 검!' },
      { typeId: '1x3', x: 12, y: 9, z: 8, rotation: 0, color: NG.purple, hint: '왼손에 쥔 거대한 보라빛 오니 검!' },

      { typeId: '2x2', x: 7, y: 15, z: 7, rotation: 0, color: NG.black, hint: '오니 데몬 로봇의 검은 머리!' },
      { typeId: 'eye1x1', x: 7, y: 15, z: 9, rotation: 0, color: NG.red, hint: '강렬한 붉은 오른쪽 눈!' },
      { typeId: 'eye1x1', x: 8, y: 15, z: 9, rotation: 0, color: NG.red, hint: '강렬한 붉은 왼쪽 눈!' },
      { typeId: 'slope1x1', x: 7, y: 18, z: 7, rotation: 0, color: NG.gold, hint: '머리 위 굽은 황금 오니 뿔 1!' },
      { typeId: 'slope1x1', x: 8, y: 18, z: 7, rotation: 0, color: NG.gold, hint: '머리 위 굽은 황금 오니 뿔 2!' },

      // 미래 마스터 쟌 & 도깨비 임페라토르 피규어!
      { typeId: 'nin_future_zane', x: 3, y: 0, z: 12, rotation: 0, color: NG.ice, hint: '홀로 살아남은 전설의 미래 마스터 쟌!' },
      { typeId: 'nin_imperator', x: 12, y: 0, z: 12, rotation: 0, color: NG.purple, hint: '보라 망토를 두른 도깨비 임페라토르까지 세우면 완성!' },
    ],
  },

  // ==========================================================================
  // 4. 쟌의 변신 로봇 (71879) — 아이스 ↔ 사악한 쟌 변신 메카 (16×16, 20단계)
  // ==========================================================================
  {
    id: 'nin-bp-71879-zane-mech',
    title: '쟌의 변신 로봇 (71879)',
    emoji: '🤖',
    theme: '닌자고',
    difficulty: 3,
    boardSize: 16,
    description:
      '하양·하늘·금색 아이스 메카에서 상체를 돌려 어둠 갑옷의 사악한 쟌 로봇으로 변신하는 71879 메카!',
    steps: [
      { typeId: '2x2', x: 5, y: 0, z: 7, rotation: 0, color: NG.white, hint: '쟌 로봇의 하얀 오른쪽 다리!' },
      { typeId: '2x2', x: 9, y: 0, z: 7, rotation: 0, color: NG.white, hint: '쟌 로봇의 하얀 왼쪽 다리!' },
      { typeId: 'slope1x2', x: 5, y: 3, z: 7, rotation: 0, color: NG.sky, hint: '오른쪽 하늘색 얼음 무릎 장갑!' },
      { typeId: 'slope1x2', x: 9, y: 3, z: 7, rotation: 0, color: NG.sky, hint: '왼쪽 하늘색 얼음 무릎 장갑!' },
      { typeId: '2x6', x: 5, y: 6, z: 7, rotation: 1, color: NG.black, hint: '180도 변신 회전 허리 관절!' },
      { typeId: '2x4', x: 6, y: 9, z: 7, rotation: 1, color: NG.white, hint: '하얀색 메카 흉갑 본체!' },
      { typeId: 'windshield2x2', x: 7, y: 9, z: 9, rotation: 0, color: NG.ice, hint: '가슴 중앙 투명 얼음 조종석!' },
      { typeId: '2x4', x: 6, y: 9, z: 5, rotation: 1, color: NG.black, hint: '뒤집으면 나타나는 어둠의 사악한 쟌 등갑!' },
      { typeId: '2x2', x: 4, y: 9, z: 7, rotation: 0, color: NG.gold, hint: '황금빛 오른쪽 어깨 장갑!' },
      { typeId: '2x2', x: 10, y: 9, z: 7, rotation: 0, color: NG.gold, hint: '황금빛 왼쪽 어깨 장갑!' },
      { typeId: '1x3', x: 4, y: 6, z: 8, rotation: 0, color: NG.sky, hint: '오른손에 든 거대한 얼음 검!' },
      { typeId: 'crystal1x1', x: 11, y: 6, z: 8, rotation: 0, color: NG.ice, hint: '왼손에 장착한 대형 얼음 수리검!' },
      { typeId: '2x2', x: 7, y: 12, z: 7, rotation: 0, color: NG.white, hint: '쟌 로봇의 하얀 투구 머리!' },
      { typeId: 'lamp1x1', x: 7, y: 15, z: 7, rotation: 0, color: NG.sky, hint: '머리 위 얼음 센서 라이트!' },
      { typeId: 'nin_zane', x: 4, y: 0, z: 12, rotation: 0, color: NG.white, hint: '조종사 얼음 닌자 쟌!' },
      { typeId: 'nin_sora', x: 7, y: 0, z: 12, rotation: 0, color: NG.pink, hint: '함께 싸우는 소라!' },
      { typeId: 'nin_evil_zane', x: 11, y: 0, z: 12, rotation: 0, color: NG.black, hint: '어둠에 물든 사악한 쟌까지 놓으면 완성!' },
    ],
  },

  // ==========================================================================
  // 5. 제이의 변신 제트기 & 아린 바이크 (71877) (16×16, 18단계)
  // ==========================================================================
  {
    id: 'nin-bp-71877-jay-jet',
    title: '제이의 변신 제트기 & 아린 바이크 (71877)',
    emoji: '✈️',
    theme: '닌자고',
    difficulty: 3,
    boardSize: 16,
    description:
      '파랑·금색 날개를 뒤집어 변신하는 제이의 번개 제트기와, 아린의 노랑·검정 변신 바이크 세트!',
    steps: [
      // 제이의 파란 변신 제트기 (x=6..13, z=5..11)
      { typeId: '2x6', x: 8, y: 0, z: 5, rotation: 0, color: NG.blue, hint: '제트기의 파란 메인 동체를 놓아요!' },
      { typeId: 'slope2x2', x: 8, y: 0, z: 11, rotation: 0, color: NG.gold, hint: '황금빛 날렵한 제트기 앞코!' },
      { typeId: 'windshield2x2', x: 8, y: 3, z: 8, rotation: 0, color: NG.ice, hint: '시원한 투명 조종석 캐노피!' },
      { typeId: 'wing2x3', x: 5, y: 1, z: 7, rotation: 1, color: NG.blue, hint: '오른쪽 파란 변신 날개!' },
      { typeId: 'wing2x3', x: 10, y: 1, z: 7, rotation: 1, color: NG.gold, hint: '왼쪽 금색 번개 날개!' },
      { typeId: 'lamp1x1', x: 5, y: 2, z: 8, rotation: 0, color: NG.gold, hint: '오른쪽 날개 끝 스터드 슈터!' },
      { typeId: 'lamp1x1', x: 12, y: 2, z: 8, rotation: 0, color: NG.purple, hint: '왼쪽 날개 끝 스터드 슈터!' },
      { typeId: 'jet1x2', x: 8, y: 3, z: 5, rotation: 0, color: NG.sky, hint: '뒤쪽 초고속 번개 제트 추진기!' },

      // 옆에 세운 아린의 2-in-1 변신 바이크 (x=2..3, z=7..10)
      { typeId: 'wheel1x2', x: 2, y: 0, z: 7, rotation: 0, color: NG.black, hint: '아린 바이크의 뒷바퀴!' },
      { typeId: 'wheel1x2', x: 2, y: 0, z: 10, rotation: 0, color: NG.black, hint: '아린 바이크의 앞바퀴!' },
      { typeId: '1x4', x: 3, y: 0, z: 7, rotation: 0, color: NG.orange, hint: '주황·노랑 아린의 바이크 차체!' },
      { typeId: 'slope1x2', x: 3, y: 3, z: 9, rotation: 0, color: NG.gold, hint: '뒤집으면 변신하는 바이크 앞 카울!' },

      // 제이 · 아린 · 사악한 콜 대결!
      { typeId: 'nin_jay', x: 7, y: 0, z: 13, rotation: 0, color: NG.blue, hint: '제트기 조종사 번개 닌자 제이!' },
      { typeId: 'nin_arin', x: 3, y: 0, z: 13, rotation: 0, color: NG.orange, hint: '정규 도복을 입은 바이크 라이더 아린!' },
      { typeId: 'nin_evil_cole', x: 12, y: 0, z: 13, rotation: 0, color: NG.purple, hint: '사악한 콜까지 배치하면 배틀 세트 완성!' },
    ],
  },

  // ==========================================================================
  // 6. 이보의 닌자 도장 & 어스 로봇 (닌자고 레전드, 24×24, 26단계)
  // ==========================================================================
  {
    id: 'nin-bp-ivo-dojo',
    title: '이보의 닌자 도장 & 어스 로봇 (레전드)',
    emoji: '⛩️',
    theme: '닌자고',
    difficulty: 4,
    boardSize: 24,
    description:
      '닌자고 레전드 불씨와 재의 거대한 복합 도장! 물결 무늬 중앙 탑과 검정·주황 어스 로봇 배틀 유닛까지 함께 만들어요.',
    steps: [
      // 도장 앞 웅장한 수도원 대문
      { typeId: 'nin_dojo_gate', x: 10, y: 0, z: 15, rotation: 0, color: NG.red, hint: '도장 정문에 웅장한 닌자고 수도원 대문을 세워요!' },
      { typeId: 'torch1x1', x: 9, y: 0, z: 15, rotation: 0, color: NG.orange, hint: '대문 왼쪽 불씨 횃불!' },
      { typeId: 'torch1x1', x: 14, y: 0, z: 15, rotation: 0, color: NG.orange, hint: '대문 오른쪽 불씨 횃불!' },

      // 중앙 물결 무늬 미래형 도장 타워 (x=10..13, z=5..10)
      { typeId: '2x4', x: 10, y: 0, z: 6, rotation: 1, color: NG.white, hint: '이보 도장 본관 1층 하얀 벽체!' },
      { typeId: 'window1x2', x: 11, y: 0, z: 8, rotation: 1, color: NG.ice, hint: '1층 대형 파란 유리창!' },
      { typeId: '2x4', x: 10, y: 3, z: 6, rotation: 1, color: NG.sky, hint: '이보의 물 원소를 닮은 2층 물결 타워!' },
      { typeId: '2x4', x: 10, y: 6, z: 6, rotation: 1, color: NG.red, hint: '3층 붉은 도장 수련실!' },
      { typeId: 'slope2x4', x: 10, y: 9, z: 6, rotation: 1, color: NG.black, hint: '도장 꼭대기 검은 전통 기와 지붕!' },
      { typeId: 'flag1x1', x: 11, y: 12, z: 7, rotation: 0, color: NG.gold, hint: '도장 정상에 닌자고 황금 깃발!' },

      // 양쪽 작은 수련실 날개 건물
      { typeId: '2x2', x: 6, y: 0, z: 7, rotation: 0, color: NG.brown, hint: '왼쪽 나무 무기고 1층!' },
      { typeId: 'slope2x2', x: 6, y: 3, z: 7, rotation: 0, color: NG.black, hint: '왼쪽 무기고 기와 지붕!' },
      { typeId: 'chest1x2', x: 6, y: 0, z: 10, rotation: 1, color: NG.brown, hint: '비밀 두루마리가 든 도장 보물상자!' },

      // 오른쪽: 어스 로봇 배틀 유닛 (검정·주황·황금 묵직한 메카 + 드릴 오른팔 + 블래스터 왼팔!)
      { typeId: '2x2', x: 16, y: 0, z: 8, rotation: 0, color: NG.black, hint: '[어스 로봇] 튼튼한 검은 다리!' },
      { typeId: '2x2', x: 19, y: 0, z: 8, rotation: 0, color: NG.black, hint: '[어스 로봇] 왼쪽 검은 다리!' },
      { typeId: '2x4', x: 17, y: 3, z: 8, rotation: 1, color: NG.orange, hint: '[어스 로봇] 주황빛 묵직한 흙 원소 몸통!' },
      { typeId: 'console1x2', x: 18, y: 3, z: 10, rotation: 1, color: NG.gold, hint: '[어스 로봇] 분리 가능한 중앙 레버 조종석!' },
      { typeId: 'cone1x1tall', x: 16, y: 6, z: 9, rotation: 0, color: NG.gold, hint: '[어스 로봇] 오른팔 거대 황금 굴착 드릴!' },
      { typeId: 'exhaust1x1', x: 20, y: 6, z: 9, rotation: 0, color: NG.darkGray, hint: '[어스 로봇] 왼팔 강력한 블래스터 포탑!' },
      { typeId: '2x2', x: 17, y: 6, z: 8, rotation: 0, color: NG.black, hint: '[어스 로봇] 황금 어깨 숫자 03 투구 머리!' },

      // 도장을 지키는 레전드 영웅 & 빌런들!
      { typeId: 'nin_future_zane', x: 11, y: 0, z: 18, rotation: 0, color: NG.ice, hint: '도장 앞을 지키는 미래 마스터 쟌!' },
      { typeId: 'nin_kai', x: 9, y: 0, z: 18, rotation: 0, color: NG.red, hint: '불씨의 수호자 카이!' },
      { typeId: 'nin_cole', x: 18, y: 0, z: 12, rotation: 0, color: NG.orange, hint: '어스 로봇 앞 흙의 마스터 콜!' },
      { typeId: 'nin_imperator', x: 14, y: 0, z: 19, rotation: 2, color: NG.purple, hint: '도장을 습격한 도깨비 임페라토르까지 놓으면 완성!' },
    ],
  },
];
