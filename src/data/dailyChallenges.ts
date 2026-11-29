// ============================================================================
// 브릭랜드 3D — 매일 바뀌는 '오늘의 도전' & '보상 상자 스페셜 컬러' 데이터
// ============================================================================

export interface DailyChallenge {
  id: string;
  emoji: string;
  title: string;
  description: string;
}

export const DAILY_CHALLENGES: DailyChallenge[] = [
  { id: 'dc_red_tower', emoji: '🗼', title: '빨간 브릭으로 세상에서 제일 높은 탑 쌓기!', description: '빨간색 블록만 사용해서 하늘까지 닿는 멋진 탑을 만들어 보세요.' },
  { id: 'dc_wings', emoji: '🦅', title: '멋진 날개가 달린 것 만들기!', description: '비행기, 용, 새, 날개 달린 로봇 등 날아다닐 수 있는 작품을 만들어 보세요.' },
  { id: 'dc_3_figs', emoji: '🏠', title: '피규어 3명이 함께 사는 우리 집 만들기!', description: '창문과 출입문을 달고 좋아하는 피규어 3명을 집 안에 초대해 보세요.' },
  { id: 'dc_supercar', emoji: '🏎️', title: '바퀴 달린 나만의 최강 자동차 만들기!', description: '바퀴와 경사 브릭을 써서 세상에서 제일 빠른 자동차를 만들고 운전해 보세요!' },
  { id: 'dc_zoo', emoji: '🐾', title: '동물 피규어 4마리가 사는 미니 동물원!', description: '나무와 꽃을 심고 귀여운 동물 피규어 친구들을 모아 보세요.' },
  { id: 'dc_rainbow', emoji: '🌈', title: '무지개 7색으로 알록달록 다리 만들기!', description: '빨·주·노·초·파·남·보 예쁜 색깔을 모두 사용해 다리를 놓아 보세요.' },
  { id: 'dc_space', emoji: '🚀', title: '우주로 발사할 나만의 비밀 로켓 만들기!', description: '투명 불꽃 브릭을 붙이고 완성 후 플레이 모드로 발사해 보세요!' },
  { id: 'dc_pizza', emoji: '🍕', title: '세상에서 제일 맛있는 가게 만들기!', description: '간판과 창문을 달고 요리사 피규어를 세워 멋진 가게를 열어 보세요.' },
  { id: 'dc_mc_battle', emoji: '⚔️', title: '마인크래프트 용사 vs 몬스터 기지!', description: '스티브와 크리퍼, TNT를 배치해 멋진 대결 장면을 꾸며 보세요.' },
  { id: 'dc_robot', emoji: '🤖', title: '눈알 브릭이 달린 귀여운 친구 로봇!', description: '눈알 브릭과 안테나를 달아 나만의 수호 로봇을 만들어 보세요.' },
];

/** 오늘 날짜 기준으로 매일 하나씩 자동으로 바뀌는 '오늘의 도전' 반환 */
export function getTodayChallenge(): { dateKey: string; challenge: DailyChallenge } {
  const now = new Date();
  const dateKey = `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;
  const dayIndex = Math.floor(now.getTime() / (1000 * 60 * 60 * 24)) % DAILY_CHALLENGES.length;
  return { dateKey, challenge: DAILY_CHALLENGES[dayIndex] };
}

/** 미션 클리어 횟수에 따라 보상 상자에서 해금되는 스페셜 컬러 4종! */
export interface SpecialRewardColor {
  id: string;
  name: string;
  hex: string;
  requiredCompletions: number; // 해금에 필요한 조립도/도전 완성 횟수
  effect: 'metallic' | 'glow';
  emoji: string;
  desc: string;
}

export const SPECIAL_REWARD_COLORS: SpecialRewardColor[] = [
  {
    id: 'special_gold',
    name: '✨ 황금 메탈릭',
    hex: '#FFD700',
    requiredCompletions: 1,
    effect: 'metallic',
    emoji: '👑',
    desc: '반짝반짝 진짜 순금처럼 빛나는 황금 브릭!',
  },
  {
    id: 'special_silver',
    name: '🪩 실버 크롬',
    hex: '#E2E8F0',
    requiredCompletions: 3,
    effect: 'metallic',
    emoji: '🤖',
    desc: '우주선과 로봇에 딱 어울리는 거울 은색 브릭!',
  },
  {
    id: 'special_neon_green',
    name: '🌟 야광 네온 그린',
    hex: '#39FF14',
    requiredCompletions: 5,
    effect: 'glow',
    emoji: '👽',
    desc: '밤 배경에서 번쩍번쩍 빛나는 마법의 야광 초록!',
  },
  {
    id: 'special_neon_pink',
    name: '🔮 야광 네온 핑크',
    hex: '#FF2EC4',
    requiredCompletions: 8,
    effect: 'glow',
    emoji: '🦄',
    desc: '밤 도시에서 환상적으로 빛나는 야광 핑크!',
  },
];

/** 특정 hex가 스페셜 메탈릭/야광 컬러인지 판별하는 도우미 */
export function getSpecialColorEffect(hex: string): 'metallic' | 'glow' | null {
  const found = SPECIAL_REWARD_COLORS.find((c) => c.hex.toLowerCase() === hex.toLowerCase());
  return found ? found.effect : null;
}
