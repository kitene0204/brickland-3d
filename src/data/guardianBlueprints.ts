// ============================================================================
// 브릭수호대 — 브릭랜드 오리지널 대형 히어로 15명 (24×24 판)
// 한 층(브릭 1장 높이)씩 색칠한 뒤, 실제 브릭 크기로 자동으로 나눠 조립 단계를 만듭니다.
// ============================================================================
import type { Blueprint, BlueprintStep } from './blueprints';

const R = '#E52521', O = '#FF7A00', Y = '#FFD500', L = '#7AC70C', G = '#1B8A3D';
const S = '#29B6F6', B = '#0055BF', P = '#7B3FE4', K = '#FF66B2', N = '#7C4A27';
const T = '#E6C280', W = '#F7F8FA', A = '#B4BCC4', D = '#545E68', X = '#22262B';

/** 앞(얼굴)은 +z 쪽. y는 브릭 층 번호(0층이 바닥). */
type Box = [x: number, y: number, z: number, w: number, h: number, d: number, color: string];
type Extra = [typeId: string, x: number, y: number, z: number, color: string, hint: string, rotation?: 0 | 1];

interface Look {
  main: string; // 몸 색
  sub: string; // 다리·팔 포인트 색
  trim: string; // 신발·장갑·띠 색
  skin: string; // 얼굴 색
}

/** 모든 수호대가 함께 쓰는 튼튼한 큰 몸 (키 16층) */
function body({ main, sub, trim, skin }: Look): Box[] {
  return [
    // 신발과 다리
    [7, 0, 10, 4, 1, 6, trim], [13, 0, 10, 4, 1, 6, trim],
    [7, 1, 10, 4, 3, 4, sub], [13, 1, 10, 4, 3, 4, sub],
    [7, 4, 10, 4, 1, 4, main], [13, 4, 10, 4, 1, 4, main],
    // 허리띠와 몸통
    [7, 5, 10, 10, 1, 4, trim],
    [7, 6, 10, 10, 4, 4, main],
    [10, 7, 13, 4, 2, 1, sub], // 가슴 무늬
    // 팔과 주먹
    [4, 8, 10, 3, 2, 4, main], [17, 8, 10, 3, 2, 4, main],
    [4, 6, 10, 2, 2, 4, sub], [18, 6, 10, 2, 2, 4, sub],
    [4, 4, 10, 2, 2, 4, trim], [18, 4, 10, 2, 2, 4, trim],
    // 목과 머리
    [10, 10, 10, 4, 1, 4, skin],
    [8, 11, 9, 8, 5, 6, main],
    [9, 11, 14, 6, 3, 1, skin], // 얼굴
    [10, 13, 14, 1, 1, 1, X], [13, 13, 14, 1, 1, 1, X], // 눈
    [11, 11, 14, 2, 1, 1, R], // 입
  ];
}

interface Hero {
  id: string;
  title: string;
  emoji: string;
  description: string;
  look: Look;
  parts: Box[];
  extras: Extra[];
}

const pair = (typeId: string, y: number, z: number, color: string, hint: string): Extra[] => [
  [typeId, 8, y, z, color, `왼쪽 ${hint}`],
  [typeId, 15, y, z, color, `오른쪽 ${hint}`],
];

const HEROES: Hero[] = [
  {
    id: 'tiger', title: '번개 호랑이 범이', emoji: '🐯',
    description: '번개처럼 빠른 호랑이 전사! 줄무늬와 번개 꼬리가 있어요.',
    look: { main: O, sub: W, trim: X, skin: T },
    parts: [
      [7, 7, 10, 2, 1, 4, X], [15, 7, 10, 2, 1, 4, X], [7, 9, 10, 2, 1, 4, X], [15, 9, 10, 2, 1, 4, X],
      [8, 16, 10, 2, 2, 2, O], [14, 16, 10, 2, 2, 2, O], // 귀
      [11, 15, 14, 2, 1, 1, X],
      [11, 4, 8, 2, 1, 2, Y], [11, 5, 6, 2, 1, 4, Y], [11, 6, 6, 2, 3, 2, Y], // 번개 꼬리
    ],
    extras: pair('crystal1x1', 18, 10, Y, '귀 끝에 번개 보석을 달아요!'),
  },
  {
    id: 'dokkaebi', title: '불꽃 도깨비 화랑', emoji: '👹',
    description: '커다란 뿔과 도깨비 방망이를 든 마음 착한 불꽃 도깨비!',
    look: { main: R, sub: Y, trim: X, skin: T },
    parts: [
      [11, 16, 11, 2, 2, 2, Y], // 외뿔
      [8, 16, 9, 8, 1, 2, O],
      [20, 4, 11, 2, 2, 2, N], [20, 6, 11, 2, 2, 2, N], [20, 8, 10, 3, 5, 3, N], // 방망이
    ],
    extras: [
      ['cone1x1', 11, 18, 11, O, '뿔 끝을 뾰족하게!'],
      ['torch1x1', 8, 17, 9, O, '활활 왼쪽 불꽃!'],
      ['torch1x1', 15, 17, 9, O, '활활 오른쪽 불꽃!'],
    ],
  },
  {
    id: 'haenyeo', title: '파도 대장 해녀별', emoji: '🌊',
    description: '커다란 물안경을 쓰고 삼지창으로 바다를 지키는 대장!',
    look: { main: X, sub: S, trim: O, skin: T },
    parts: [
      [8, 14, 14, 8, 1, 1, S], [10, 13, 14, 1, 1, 1, W], [13, 13, 14, 1, 1, 1, W],
      [2, 0, 13, 1, 16, 1, A], [1, 16, 13, 3, 1, 1, A], [3, 4, 13, 1, 2, 1, A], // 삼지창
    ],
    extras: [
      ['cone1x1', 1, 17, 13, A, '삼지창 왼쪽 날!'],
      ['cone1x1', 2, 17, 13, A, '삼지창 가운데 날!'],
      ['cone1x1', 3, 17, 13, A, '삼지창 오른쪽 날!'],
      ['dome2x2', 11, 16, 11, O, '머리 위 주황 부표를 올려요!'],
    ],
  },
  {
    id: 'crane', title: '바람 기사 두루미', emoji: '🕊️',
    description: '하얀 큰 날개를 펼치고 하늘을 나는 바람의 기사!',
    look: { main: W, sub: A, trim: X, skin: T },
    parts: [
      [5, 8, 8, 2, 6, 2, W], [3, 10, 8, 2, 6, 2, W], [1, 12, 8, 2, 6, 2, A],
      [17, 8, 8, 2, 6, 2, W], [19, 10, 8, 2, 6, 2, W], [21, 12, 8, 2, 6, 2, A],
      [7, 8, 9, 2, 2, 1, W], [15, 8, 9, 2, 2, 1, W],
      [10, 16, 10, 4, 1, 4, R], // 빨간 정수리
      [11, 12, 15, 2, 1, 3, Y], // 부리
    ],
    extras: [],
  },
  {
    id: 'turtle', title: '바위 장군 거북돌', emoji: '🐢',
    description: '무엇이든 막아 내는 두꺼운 등딱지와 큰 방패!',
    look: { main: G, sub: L, trim: N, skin: L },
    parts: [
      [6, 5, 6, 12, 7, 4, N], [8, 6, 5, 8, 5, 1, T], [7, 12, 7, 10, 1, 3, N], // 등딱지
      [1, 2, 14, 6, 6, 1, A], [2, 3, 15, 4, 4, 1, G], // 방패
      [8, 16, 10, 8, 1, 4, D],
    ],
    extras: [
      ['dome2x2', 9, 17, 11, G, '투구 왼쪽 돔!'],
      ['dome2x2', 13, 17, 11, G, '투구 오른쪽 돔!'],
    ],
  },
  {
    id: 'bee', title: '꿀벌 정비사 붕붕', emoji: '🐝',
    description: '제트 가방을 메고 커다란 렌치로 뭐든 고치는 정비사!',
    look: { main: Y, sub: X, trim: D, skin: T },
    parts: [
      [7, 7, 10, 10, 1, 4, X], [7, 9, 10, 10, 1, 4, X],
      [8, 5, 7, 3, 7, 3, A], [13, 5, 7, 3, 7, 3, A], // 제트 가방
      [20, 3, 12, 2, 9, 2, D], [19, 12, 12, 1, 3, 2, D], [22, 12, 12, 1, 3, 2, D], [19, 11, 12, 4, 1, 2, D], // 렌치
    ],
    extras: [
      ['antenna1x1', 9, 16, 11, X, '왼쪽 더듬이!'],
      ['antenna1x1', 14, 16, 11, X, '오른쪽 더듬이!'],
    ],
  },
  {
    id: 'penguin', title: '얼음 박사 펭펭', emoji: '🐧',
    description: '얼음 수정 지팡이를 든 똑똑한 남극 박사님!',
    look: { main: B, sub: W, trim: O, skin: W },
    parts: [
      [9, 6, 13, 6, 4, 1, W],
      [11, 12, 15, 2, 1, 2, O],
      [2, 0, 12, 2, 10, 2, S], [1, 10, 11, 4, 3, 4, S], // 얼음 지팡이
      [8, 16, 9, 8, 1, 6, S], [10, 17, 10, 4, 1, 4, W], // 눈 모자
    ],
    extras: [
      ['crystal1x1', 2, 13, 12, W, '지팡이에 얼음 수정!'],
      ['snowman1x1', 11, 18, 11, W, '모자 위 꼬마 눈사람!'],
    ],
  },
  {
    id: 'owl', title: '별지기 부엉 도사', emoji: '🦉',
    description: '보랏빛 망토를 두르고 별을 읽는 시간의 도사!',
    look: { main: P, sub: N, trim: Y, skin: T },
    parts: [
      [6, 1, 8, 12, 9, 2, B], [8, 4, 8, 1, 1, 1, Y], [15, 6, 8, 1, 1, 1, Y], // 망토
      [9, 12, 14, 2, 2, 1, W], [13, 12, 14, 2, 2, 1, W], [10, 13, 14, 1, 1, 1, X], [13, 13, 14, 1, 1, 1, X],
      [11, 12, 15, 2, 1, 1, O],
      [8, 16, 10, 2, 2, 2, N], [14, 16, 10, 2, 2, 2, N],
      [20, 0, 12, 1, 12, 1, N],
    ],
    extras: [
      ['lamp1x1', 20, 12, 12, Y, '지팡이 끝에 별빛 등!'],
      ['crystal1x1', 11, 16, 12, Y, '이마 위 별 보석!'],
    ],
  },
  {
    id: 'deer', title: '숲지기 사슴 누리', emoji: '🦌',
    description: '나뭇가지 뿔에 꽃이 피는 숲의 수호자!',
    look: { main: N, sub: G, trim: L, skin: T },
    parts: [
      [8, 16, 11, 2, 3, 2, T], [6, 18, 11, 2, 1, 2, T], [5, 19, 11, 2, 3, 2, T],
      [14, 16, 11, 2, 3, 2, T], [16, 18, 11, 2, 1, 2, T], [17, 19, 11, 2, 3, 2, T],
      [6, 3, 8, 12, 7, 2, G], // 나뭇잎 망토
    ],
    extras: [
      ['flower1x1', 5, 22, 11, K, '왼쪽 뿔에 꽃이 활짝!'],
      ['flower1x1', 18, 22, 12, K, '오른쪽 뿔에 꽃이 활짝!'],
      ['flower1x1', 9, 19, 12, Y, '노란 꽃도 하나!'],
      ['tree1x1', 3, 0, 13, G, '곁에 작은 나무를 심어요!'],
    ],
  },
  {
    id: 'mole', title: '용암 굴착대장 두디', emoji: '⛏️',
    description: '양손의 거대한 드릴로 땅속 어디든 파고드는 대장!',
    look: { main: D, sub: N, trim: O, skin: T },
    parts: [
      [3, 1, 10, 4, 3, 4, A], [4, 0, 11, 2, 1, 2, A], [17, 1, 10, 4, 3, 4, A], [18, 0, 11, 2, 1, 2, A], // 드릴
      [8, 15, 9, 8, 1, 6, Y], [9, 16, 10, 6, 1, 4, Y], // 안전모
    ],
    extras: [
      ['lamp1x1', 11, 17, 13, W, '안전모 왼쪽 전등!'],
      ['lamp1x1', 12, 17, 13, W, '안전모 오른쪽 전등!'],
      ['rock2x2', 1, 0, 16, D, '파낸 바위를 놓아요!'],
    ],
  },
  {
    id: 'whale', title: '우주 선장 고래별', emoji: '🐳',
    description: '유리 헬멧을 쓰고 로켓 장화로 우주를 누비는 선장!',
    look: { main: W, sub: B, trim: R, skin: T },
    parts: [
      [7, 11, 9, 1, 5, 6, S], [16, 11, 9, 1, 5, 6, S], [8, 16, 9, 8, 1, 6, S], // 헬멧
      [8, 3, 7, 3, 9, 3, B], [13, 3, 7, 3, 9, 3, B], // 산소통
      [8, 1, 7, 3, 2, 3, O], [13, 1, 7, 3, 2, 3, O],
      [9, 17, 10, 6, 1, 3, B], [11, 18, 10, 2, 1, 2, B], // 고래 장식
    ],
    extras: [
      ['antenna1x1', 8, 17, 9, R, '통신 안테나를 세워요!'],
      ['dome1x1', 11, 19, 11, S, '물을 뿜는 파란 방울!'],
    ],
  },
  {
    id: 'octopus', title: '자석 박사 문어킹', emoji: '🐙',
    description: '등에서 뻗은 네 개의 문어 팔 끝에 자석이 달렸어요!',
    look: { main: P, sub: K, trim: X, skin: K },
    parts: [
      [3, 11, 8, 4, 1, 2, K], [3, 12, 8, 2, 3, 2, K], [17, 11, 8, 4, 1, 2, K], [19, 12, 8, 2, 3, 2, K],
      [2, 2, 7, 5, 1, 2, K], [2, 0, 7, 2, 2, 2, K], [17, 2, 7, 5, 1, 2, K], [20, 0, 7, 2, 2, 2, K],
      [7, 11, 8, 10, 1, 1, K], [7, 2, 8, 10, 1, 2, K],
      [9, 16, 10, 6, 2, 4, P],
    ],
    extras: [
      ['lamp1x1', 3, 15, 8, R, '왼쪽 팔 자석!'],
      ['lamp1x1', 20, 15, 8, S, '오른쪽 팔 자석!'],
      ['dome2x2', 11, 18, 11, K, '반짝 머리 돔!'],
    ],
  },
  {
    id: 'haetae', title: '수호 사자 해태랑', emoji: '🦁',
    description: '풍성한 갈기와 황금 방울을 가진 듬직한 수호신!',
    look: { main: S, sub: Y, trim: R, skin: T },
    parts: [
      [7, 10, 8, 10, 6, 1, G], [7, 11, 9, 1, 5, 5, G], [16, 11, 9, 1, 5, 5, G], [8, 16, 9, 8, 1, 5, G], // 갈기
      [11, 16, 12, 2, 2, 2, Y],
      [11, 8, 14, 2, 1, 1, Y], // 방울
      [9, 4, 6, 6, 3, 4, S], [10, 7, 6, 4, 2, 2, G],
    ],
    extras: [['cone1x1', 11, 18, 12, Y, '황금 뿔을 올려요!']],
  },
  {
    id: 'painter', title: '무지개 화가 색동이', emoji: '🌈',
    description: '거대한 붓으로 무지개를 그려 악당을 깜짝 놀라게 해요!',
    look: { main: W, sub: K, trim: B, skin: T },
    parts: [
      [7, 6, 10, 2, 4, 4, R], [9, 6, 10, 1, 4, 4, O], [14, 6, 10, 1, 4, 4, L], [15, 6, 10, 2, 4, 4, S],
      [2, 0, 12, 2, 12, 2, T], [1, 12, 11, 4, 2, 4, A], [1, 14, 11, 4, 3, 4, P], // 붓
      [8, 16, 9, 8, 1, 6, R], [10, 17, 10, 4, 1, 4, R], // 베레모
    ],
    extras: [
      ['cone2x2', 2, 17, 12, P, '붓끝을 뾰족하게!'],
      ['flower1x1', 14, 17, 13, Y, '모자에 꽃 배지!'],
    ],
  },
  {
    id: 'cloud-king', title: '악당 먹구름 대왕', emoji: '🌩️',
    description: '수호대가 모두 힘을 합쳐야 이길 수 있는 천둥 악당 대왕!',
    look: { main: D, sub: X, trim: P, skin: A },
    parts: [
      [5, 1, 7, 14, 10, 2, X], [4, 9, 7, 16, 2, 2, P], // 큰 망토
      [3, 9, 10, 4, 3, 4, A], [17, 9, 10, 4, 3, 4, A], // 구름 어깨
      [8, 16, 10, 8, 1, 4, Y], [8, 17, 10, 1, 2, 1, Y], [11, 17, 10, 2, 3, 1, Y], [15, 17, 10, 1, 2, 1, Y], // 왕관
      [10, 13, 14, 1, 1, 1, R], [13, 13, 14, 1, 1, 1, R],
      [20, 6, 14, 2, 3, 1, Y], [19, 3, 14, 2, 3, 1, Y], // 손에 든 번개
    ],
    extras: [
      ['crystal1x1', 11, 20, 10, P, '왕관에 보라 보석!'],
      ['dome2x2', 4, 12, 11, A, '왼쪽 어깨 구름!'],
      ['dome2x2', 18, 12, 11, A, '오른쪽 어깨 구름!'],
    ],
  },
];

const COLOR_NAMES: Record<string, string> = {
  [R]: '빨간', [O]: '주황', [Y]: '노란', [L]: '연두', [G]: '초록', [S]: '하늘색', [B]: '파란', [P]: '보라',
  [K]: '분홍', [N]: '갈색', [T]: '살구색', [W]: '하얀', [A]: '연회색', [D]: '진회색', [X]: '검은',
};

/** 큰 브릭부터 채웁니다. [typeId, 가로, 세로, 회전] */
const BRICKS: [string, number, number, 0 | 1][] = [
  ['4x6', 6, 4, 1], ['4x6', 4, 6, 0], ['4x4', 4, 4, 0],
  ['2x6', 6, 2, 1], ['2x6', 2, 6, 0], ['2x4', 4, 2, 1], ['2x4', 2, 4, 0],
  ['2x3', 3, 2, 1], ['2x3', 2, 3, 0], ['2x2', 2, 2, 0],
  ['1x6', 6, 1, 1], ['1x6', 1, 6, 0], ['1x4', 4, 1, 1], ['1x4', 1, 4, 0],
  ['1x3', 3, 1, 1], ['1x3', 1, 3, 0], ['1x2', 2, 1, 1], ['1x2', 1, 2, 0], ['1x1', 1, 1, 0],
];

function partName(level: number): string {
  if (level === 0) return '발';
  if (level <= 4) return '다리';
  if (level <= 10) return '몸통';
  if (level <= 15) return '얼굴';
  return '머리 장식';
}

function buildSteps(hero: Hero): BlueprintStep[] {
  // 1) 층마다 색칠 (뒤에 칠한 상자가 앞의 것을 덮습니다)
  const grid = new Map<string, string>();
  for (const [x, y, z, w, h, d, color] of [...body(hero.look), ...hero.parts]) {
    for (let i = x; i < x + w; i++)
      for (let j = y; j < y + h; j++)
        for (let k = z; k < z + d; k++) grid.set(`${i},${j},${k}`, color);
  }

  // 2) 아래층부터 실제 브릭으로 나눕니다
  const steps: (BlueprintStep & { level: number })[] = [];
  const top = Math.max(...[...grid.keys()].map((key) => Number(key.split(',')[1])));
  for (let y = 0; y <= top; y++) {
    const done = new Set<string>();
    for (let z = 0; z < 24; z++) {
      for (let x = 0; x < 24; x++) {
        const color = grid.get(`${x},${y},${z}`);
        if (!color || done.has(`${x},${z}`)) continue;
        const fits = ([, w, d]: [string, number, number, 0 | 1]) => {
          for (let i = x; i < x + w; i++)
            for (let k = z; k < z + d; k++)
              if (grid.get(`${i},${y},${k}`) !== color || done.has(`${i},${k}`)) return false;
          return true;
        };
        const [typeId, w, d, rotation] = BRICKS.find(fits)!;
        for (let i = x; i < x + w; i++) for (let k = z; k < z + d; k++) done.add(`${i},${k}`);
        steps.push({
          typeId, x, y: y * 3, z, rotation, color, level: y,
          hint: `${y + 1}층 ${partName(y)}: ${COLOR_NAMES[color]} 브릭을 놓아요!`,
        });
      }
    }
  }

  // 3) 뾰족 장식·보석 같은 특별 브릭 (y는 층 번호)
  for (const [typeId, x, y, z, color, hint, rotation = 0] of hero.extras) {
    steps.push({ typeId, x, y: y * 3, z, rotation, color, hint, level: y });
  }

  return steps.sort((a, b) => a.level - b.level).map(({ level: _level, ...step }) => step);
}

export const GUARDIAN_BLUEPRINTS: Blueprint[] = HEROES.map((hero) => ({
  id: `guardian-${hero.id}`,
  title: `브릭수호대 ${hero.title}`,
  emoji: hero.emoji,
  theme: '히어로',
  difficulty: 4,
  boardSize: 24,
  description: hero.description,
  steps: buildSteps(hero),
}));
