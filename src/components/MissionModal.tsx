import React, { useEffect, useMemo, useRef, useState } from 'react';
import { X, Trophy, Star, Sparkles, Crown, Search } from 'lucide-react';
import { BLUEPRINTS, type Blueprint, getBuilderRank } from '../data/blueprints';
import { useBrickStore } from '../store/useBrickStore';

const THEMES: ('전체' | Blueprint['theme'])[] = [
  '전체',
  '포켓몬',
  '레고 시티',
  '닌자고',
  '히어로',
  '레이서',
  '해적·성',
  '공룡',
  '마인크래프트',
  '우주',
  '자동차',
  '로봇',
  '레트로',
  '건물',
];

const DIFFICULTIES: { value: 0 | 1 | 2 | 3 | 4; label: string }[] = [
  { value: 0, label: '전체 난이도' },
  { value: 1, label: '⭐ Lv.1 초급' },
  { value: 2, label: '⭐⭐ Lv.2 중급' },
  { value: 3, label: '⭐⭐⭐ Lv.3 고급' },
  { value: 4, label: '👑 Lv.4 마스터 대작' },
];

const QUICK_SEARCH_TAGS = [
  '수호대',
  '피카츄',
  '몬스터볼',
  '리자몽',
  '엔더드래곤',
  '티라노',
  '합체',
  '닌자고',
  '소방차',
  '우주',
  '공룡',
];

const CHOSUNG_LIST = [
  'ㄱ', 'ㄲ', 'ㄴ', 'ㄷ', 'ㄸ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅃ',
  'ㅅ', 'ㅆ', 'ㅇ', 'ㅈ', 'ㅉ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ',
];

/** 한글 문자열을 소문자·공백제거 정규화합니다 */
function normalizeSearchText(text: string): string {
  return text.toLowerCase().replace(/[\s·\-_:!?.,()[\]]+/g, '');
}

/** 한글 완성 음절에서 초성을 추출합니다 (예: '피카츄' → 'ㅍㅋㅊ') */
function extractChosung(text: string): string {
  let result = '';
  for (const ch of text.toLowerCase()) {
    const code = ch.charCodeAt(0);
    if (code >= 0xac00 && code <= 0xd7a3) {
      result += CHOSUNG_LIST[Math.floor((code - 0xac00) / 588)];
    } else if (!/[\s·\-_:!?.,()[\]]/.test(ch)) {
      result += ch;
    }
  }
  return result;
}

/**
 * 4단계 난이도(초급~마스터 대작) & 14개 테마 조립도 선택 팝업 모달
 * 완성한 작품 수에 따라 빌더 등급(칭호)이 올라가며, 클리어한 도안에는 ⭐ 완성 도장이 찍힙니다!
 */
export const MissionModal: React.FC = () => {
  const missionModalOpen = useBrickStore((s) => s.missionModalOpen);
  const completedBlueprints = useBrickStore((s) => s.completedBlueprints);
  const closeMissionModal = useBrickStore((s) => s.closeMissionModal);
  const startMission = useBrickStore((s) => s.startMission);
  const assembleRescueMecha = useBrickStore((s) => s.assembleRescueMecha);

  const [selectedTheme, setSelectedTheme] = useState<'전체' | Blueprint['theme']>('전체');
  const [selectedDifficulty, setSelectedDifficulty] = useState<0 | 1 | 2 | 3 | 4>(0);
  const [rescueFilterOnly, setRescueFilterOnly] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const rank = getBuilderRank(completedBlueprints.length);

  // 모달 닫기·미션 시작 시 검색 상태를 함께 정리하고, 검색 패널을 열면 입력창에 포커스합니다
  const handleCloseModal = () => {
    setSearchOpen(false);
    setSearchQuery('');
    closeMissionModal();
  };

  const handleStartMission = (id: string) => {
    setSearchOpen(false);
    setSearchQuery('');
    startMission(id);
  };

  useEffect(() => {
    if (searchOpen) {
      searchInputRef.current?.focus();
    }
  }, [searchOpen]);

  // 초성·키워드·제품번호·단계 힌트까지 빠르게 검색할 수 있도록 사전 인덱싱
  const searchIndex = useMemo(() => {
    return BLUEPRINTS.map((bp) => {
      const hintSummary = bp.steps.map((s) => s.hint).join(' ');
      const fullText = `${bp.title} ${bp.theme} ${bp.description} ${bp.id} ${hintSummary}`;
      return {
        bp,
        normTitle: normalizeSearchText(bp.title),
        chosungTitle: extractChosung(bp.title),
        normFull: normalizeSearchText(fullText),
        chosungFull: extractChosung(fullText),
      };
    });
  }, []);

  const trimmedQuery = searchQuery.trim();

  // 검색어가 있으면 테마·난이도에 상관없이 전체 103종에서 매칭하고, 없으면 선택된 필터대로 정렬합니다
  const filtered = useMemo(() => {
    if (trimmedQuery) {
      const normQ = normalizeSearchText(trimmedQuery);
      const isChosungOnly = /^[ㄱ-ㅎ]+$/.test(normQ);

      return searchIndex
        .filter((item) => {
          if (isChosungOnly) {
            return item.chosungTitle.includes(normQ) || item.chosungFull.includes(normQ);
          }
          return item.normFull.includes(normQ);
        })
        .sort((a, b) => {
          const aTitleHit = isChosungOnly
            ? a.chosungTitle.includes(normQ)
            : a.normTitle.includes(normQ);
          const bTitleHit = isChosungOnly
            ? b.chosungTitle.includes(normQ)
            : b.normTitle.includes(normQ);
          if (aTitleHit !== bTitleHit) return aTitleHit ? -1 : 1;
          return a.bp.difficulty - b.bp.difficulty;
        })
        .map((item) => item.bp);
    }

    return BLUEPRINTS.filter((b) => {
      if (rescueFilterOnly) {
        return b.id.startsWith('city-rescue-');
      }
      const themeOk = selectedTheme === '전체' || b.theme === selectedTheme;
      const diffOk = selectedDifficulty === 0 || b.difficulty === selectedDifficulty;
      return themeOk && diffOk;
    }).sort((a, b) => a.difficulty - b.difficulty);
  }, [trimmedQuery, searchIndex, selectedTheme, selectedDifficulty, rescueFilterOnly]);

  if (!missionModalOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-3 backdrop-blur-sm sm:p-6">
      <div className="flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl border-4 border-sky-100">
        {/* 상단 헤더 & 빌더 등급(레벨업) 배지 & 검색 버튼 */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 bg-gradient-to-r from-sky-50 via-white to-amber-50 px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 text-2xl shadow-md">
              📖
            </div>
            <div>
              <h2 className="text-xl font-extrabold text-slate-800 sm:text-2xl">
                레고 조립도 미션
              </h2>
              <p className="text-xs font-bold text-slate-500 sm:text-sm">
                초급부터 초대형 마스터 대작까지 차례대로 도전해 보세요!
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* 빌더 등급(칭호) & 완성 카운트 */}
            <div className="flex items-center gap-2 rounded-2xl border border-amber-200 bg-amber-50 px-3.5 py-2">
              <span className="text-xl">{rank.emoji}</span>
              <div className="leading-tight">
                <div className="flex items-center gap-1.5 text-xs font-extrabold text-amber-900">
                  <span>{rank.title}</span>
                  <span className="inline-flex items-center gap-0.5 rounded-full bg-amber-200/80 px-2 py-0.5 text-[11px]">
                    <Trophy className="h-3 w-3 text-amber-700" />
                    {completedBlueprints.length}/{BLUEPRINTS.length}
                  </span>
                </div>
                <p className="text-[11px] font-bold text-amber-700/80">
                  {rank.next
                    ? `다음 등급까지 ${rank.next - completedBlueprints.length}개 남았어요!`
                    : '최고 등급 달성! 진정한 레고 킹!'}
                </p>
              </div>
            </div>

            {/* 🔍 조립도 검색 버튼 */}
            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              aria-expanded={searchOpen || Boolean(trimmedQuery)}
              aria-label="조립도 검색"
              className={`flex h-11 items-center gap-1.5 rounded-2xl px-3.5 text-xs font-extrabold shadow-sm transition active:scale-95 sm:text-sm ${
                searchOpen || trimmedQuery
                  ? 'bg-sky-500 text-white shadow-md ring-2 ring-sky-200'
                  : 'border border-sky-200 bg-white text-sky-700 hover:bg-sky-50'
              }`}
            >
              <Search className="h-4 w-4" />
              <span>{trimmedQuery ? `검색 (${filtered.length})` : '검색'}</span>
            </button>

            <button
              type="button"
              onClick={handleCloseModal}
              aria-label="닫기"
              className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-slate-600 shadow-sm transition active:scale-90 hover:bg-slate-100"
            >
              <X className="h-6 w-6" />
            </button>
          </div>
        </div>

        {/* 🔍 조립도 실시간 검색 패널 (검색 버튼 클릭 또는 검색어 입력 시 표시) */}
        {(searchOpen || trimmedQuery) && (
          <div className="border-b border-sky-100 bg-sky-50/75 px-5 py-3">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                searchInputRef.current?.blur();
              }}
              className="flex items-center gap-2"
            >
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-sky-500" />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="예: 피카츄, 72153, 엔더드래곤, ㅍㅋㅊ(초성)으로 찾아보세요!"
                  className="h-11 w-full rounded-2xl border-2 border-sky-200 bg-white pr-10 pl-10 text-sm font-bold text-slate-800 placeholder:font-medium placeholder:text-slate-400 focus:border-sky-400 focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      searchInputRef.current?.focus();
                    }}
                    aria-label="검색어 지우기"
                    className="absolute top-1/2 right-2.5 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition hover:bg-slate-200"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
              <button
                type="submit"
                className="flex h-11 shrink-0 items-center gap-1.5 rounded-2xl bg-sky-500 px-4 text-sm font-extrabold text-white shadow-sm transition hover:bg-sky-600 active:scale-95"
              >
                <Search className="h-4 w-4" />
                <span>검색</span>
              </button>
            </form>

            {/* 인기 추천 검색어 칩 & 현재 검색 결과 안내 */}
            <div className="no-scrollbar mt-2 flex items-center gap-1.5 overflow-x-auto">
              {trimmedQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="inline-flex h-7 shrink-0 items-center gap-1 rounded-full bg-sky-600 px-2.5 text-[11px] font-extrabold text-white shadow-sm transition hover:bg-sky-700 active:scale-95"
                >
                  <span>&lsquo;{trimmedQuery}&rsquo; {filtered.length}개</span>
                  <X className="h-3 w-3" />
                </button>
              )}
              <span className="shrink-0 text-[11px] font-extrabold text-sky-700/80">
                추천:
              </span>
              {QUICK_SEARCH_TAGS.map((tag) => {
                const active = trimmedQuery === tag;
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setSearchQuery(active ? '' : tag)}
                    className={`h-7 shrink-0 rounded-full px-2.5 text-[11px] font-extrabold transition active:scale-95 ${
                      active
                        ? 'bg-amber-400 text-slate-900 shadow-sm'
                        : 'border border-sky-200 bg-white text-slate-600 hover:bg-sky-100'
                    }`}
                  >
                    #{tag}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* 1줄: 난이도별 성장 필터 */}
        <div className="no-scrollbar flex items-center gap-2 overflow-x-auto border-b border-slate-100 bg-slate-50/70 px-5 py-2.5">
          {DIFFICULTIES.map((diff) => {
            const active = selectedDifficulty === diff.value;
            const isMasterBtn = diff.value === 4;
            return (
              <button
                key={diff.value}
                type="button"
                onClick={() => {
                  setRescueFilterOnly(false);
                  setSearchQuery('');
                  setSelectedDifficulty(diff.value);
                }}
                className={`h-9 shrink-0 rounded-xl px-3.5 text-xs font-extrabold transition active:scale-95 sm:text-sm ${
                  active
                    ? isMasterBtn
                      ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-md'
                      : 'bg-slate-800 text-white shadow-md'
                    : isMasterBtn
                      ? 'bg-amber-100 text-amber-900 hover:bg-amber-200'
                      : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
                }`}
              >
                {diff.label}
              </button>
            );
          })}
        </div>

        {/* 2줄: 테마 필터 */}
        <div className="no-scrollbar flex items-center gap-2 overflow-x-auto border-b border-slate-100 bg-white px-5 py-2.5">
          {THEMES.map((theme) => {
            const active = selectedTheme === theme;
            return (
              <button
                key={theme}
                type="button"
                onClick={() => {
                  setRescueFilterOnly(false);
                  setSearchQuery('');
                  setSelectedTheme(theme);
                }}
                className={`h-9 shrink-0 rounded-full px-3.5 text-xs font-extrabold transition active:scale-95 sm:text-sm ${
                  active
                    ? 'bg-sky-500 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {theme}
              </button>
            );
          })}
        </div>

        {/* 3줄: 신규 스페셜 하이라이트 배너 (레고 포켓몬 · 레고 시티 합체 · 엔더드래곤 26.4 · 닌자고 2027 · 쥬라기 월드) */}
        <div className="no-scrollbar flex items-stretch gap-2 overflow-x-auto border-b border-slate-100 bg-gradient-to-r from-amber-50/80 via-white to-emerald-50/80 px-5 py-2">
          {/* ⚡ 레고 포켓몬 시리즈 (72151~72154 · 40892 · 30729/30730) */}
          <div className="flex min-w-[310px] shrink-0 flex-wrap items-center justify-between gap-1.5 rounded-2xl border-2 border-amber-300 bg-white/95 px-3 py-1.5 shadow-sm">
            <div className="flex items-center gap-2">
              <span className="text-lg">⚡</span>
              <div className="leading-tight">
                <p className="text-xs font-extrabold text-slate-800">
                  레고 포켓몬 (72151~72154)
                </p>
                <p className="text-[10px] font-bold text-slate-500">
                  3대장 · 72154볼 · 피카츄 · 볼컬렉션
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-1">
              <button
                type="button"
                onClick={() => startMission('poke-bp-72153-trio-diorama')}
                className="h-7 rounded-xl bg-gradient-to-r from-orange-500 to-rose-500 px-2 text-[11px] font-extrabold text-white shadow-sm transition hover:brightness-105 active:scale-95"
              >
                🔥 3대장
              </button>
              <button
                type="button"
                onClick={() => startMission('poke-bp-72154-trainer-journey')}
                className="h-7 rounded-xl bg-[#E3000B] px-2 text-[11px] font-extrabold text-white shadow-sm transition hover:brightness-110 active:scale-95"
              >
                🔴 72154
              </button>
              <button
                type="button"
                onClick={() => startMission('poke-bp-72152-pikachu-ball')}
                className="h-7 rounded-xl bg-[#FFD502] px-2 text-[11px] font-extrabold text-slate-900 shadow-sm transition hover:brightness-105 active:scale-95"
              >
                ⚡ 피카츄
              </button>
              <button
                type="button"
                onClick={() => startMission('poke-bp-pokeball-collection')}
                className="h-7 rounded-xl bg-slate-800 px-2 text-[11px] font-extrabold text-white shadow-sm transition hover:bg-slate-700 active:scale-95"
              >
                ⚪ 볼컬렉션
              </button>
              <button
                type="button"
                onClick={() => startMission('poke-bp-72151-eevee')}
                className="h-7 rounded-xl bg-amber-50 px-2 text-[11px] font-extrabold text-amber-800 transition hover:bg-amber-100 active:scale-95"
              >
                🦊 이브이
              </button>
              <button
                type="button"
                onClick={() => startMission('poke-bp-40892-kanto-gym')}
                className="h-7 rounded-xl bg-blue-600 px-2 text-[11px] font-extrabold text-white shadow-sm transition hover:bg-blue-700 active:scale-95"
              >
                🏅 배지
              </button>
            </div>
          </div>

          {/* 🤖 레고 시티 5단 합체 로봇 스페셜 */}
          <div className="flex min-w-[268px] shrink-0 flex-wrap items-center justify-between gap-1.5 rounded-2xl border-2 border-[#FFD502] bg-white/95 px-3 py-1.5 shadow-sm">
            <div className="flex items-center gap-2">
              <span className="text-lg">🤖</span>
              <div className="leading-tight">
                <p className="text-xs font-extrabold text-slate-800">
                  레고 시티 5단 합체 로봇
                </p>
                <p className="text-[10px] font-bold text-slate-500">
                  5대 구조 차량 → 거대 로봇 변신!
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-1">
              <button
                type="button"
                onClick={() => setRescueFilterOnly((v) => !v)}
                className={`h-7 rounded-xl px-2 text-[11px] font-extrabold transition active:scale-95 ${
                  rescueFilterOnly
                    ? 'bg-sky-600 text-white shadow-sm'
                    : 'bg-sky-50 text-sky-700 hover:bg-sky-100'
                }`}
              >
                {rescueFilterOnly ? '전체' : '1~5호기'}
              </button>
              <button
                type="button"
                onClick={() => assembleRescueMecha('squad')}
                className="h-7 rounded-xl bg-amber-400 px-2 text-[11px] font-extrabold text-slate-900 shadow-sm transition hover:brightness-105 active:scale-95"
              >
                🚒 출동
              </button>
              <button
                type="button"
                onClick={() => assembleRescueMecha('combine')}
                className="h-7 rounded-xl bg-[#E3000B] px-2 text-[11px] font-extrabold text-white shadow-sm transition hover:brightness-110 active:scale-95"
              >
                ⚡ 합체!
              </button>
              <button
                type="button"
                onClick={() => startMission('city-rescue-6-megazord')}
                className="h-7 rounded-xl bg-slate-800 px-2 text-[11px] font-extrabold text-white transition hover:bg-slate-700 active:scale-95"
              >
                📖 조립
              </button>
            </div>
          </div>

          {/* 🐉 엔더드래곤 & 마크 26.4 겨울 업데이트 스페셜 */}
          <div className="flex min-w-[268px] shrink-0 flex-wrap items-center justify-between gap-1.5 rounded-2xl border-2 border-purple-200 bg-white/95 px-3 py-1.5 shadow-sm">
            <div className="flex items-center gap-2">
              <span className="text-lg">🐉</span>
              <div className="leading-tight">
                <p className="text-xs font-extrabold text-slate-800">
                  엔더드래곤 &amp; 26.4 겨울
                </p>
                <p className="text-[10px] font-bold text-slate-500">
                  21595 엔더드래곤 · 겨울성
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-1">
              <button
                type="button"
                onClick={() => startMission('mc-bp-21595-ender-dragon')}
                className="h-7 rounded-xl bg-purple-600 px-2 text-[11px] font-extrabold text-white shadow-sm transition hover:bg-purple-700 active:scale-95"
              >
                🐉 21595
              </button>
              <button
                type="button"
                onClick={() => startMission('mc-bp-end-boss-arena')}
                className="h-7 rounded-xl bg-indigo-50 px-2 text-[11px] font-extrabold text-indigo-700 transition hover:bg-indigo-100 active:scale-95"
              >
                🌌 보스전
              </button>
              <button
                type="button"
                onClick={() => startMission('mc-bp-winter-castle')}
                className="h-7 rounded-xl bg-sky-50 px-2 text-[11px] font-extrabold text-sky-700 transition hover:bg-sky-100 active:scale-95"
              >
                🏰 겨울성
              </button>
            </div>
          </div>

          {/* 🥷 레고 닌자고 2027 신제품 (드래곤 퓨리 · 레전드 불씨와 재) */}
          <div className="flex min-w-[268px] shrink-0 flex-wrap items-center justify-between gap-1.5 rounded-2xl border-2 border-rose-200 bg-white/95 px-3 py-1.5 shadow-sm">
            <div className="flex items-center gap-2">
              <span className="text-lg">🥷</span>
              <div className="leading-tight">
                <p className="text-xs font-extrabold text-slate-800">
                  닌자고 2027 드래곤 퓨리·레전드
                </p>
                <p className="text-[10px] font-bold text-slate-500">
                  가르도즈 · 전함 · 오니 로봇 · 도장
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-1">
              <button
                type="button"
                onClick={() => startMission('nin-bp-71882-gardoz')}
                className="h-7 rounded-xl bg-amber-500 px-2 text-[11px] font-extrabold text-white shadow-sm transition hover:brightness-105 active:scale-95"
              >
                🐉 가르도즈
              </button>
              <button
                type="button"
                onClick={() => startMission('nin-bp-71883-bounty')}
                className="h-7 rounded-xl bg-rose-50 px-2 text-[11px] font-extrabold text-rose-700 transition hover:bg-rose-100 active:scale-95"
              >
                ⛵ 전함
              </button>
              <button
                type="button"
                onClick={() => startMission('nin-bp-71887-oni-mech')}
                className="h-7 rounded-xl bg-purple-700 px-2 text-[11px] font-extrabold text-white shadow-sm transition hover:bg-purple-800 active:scale-95"
              >
                😈 오니로봇
              </button>
              <button
                type="button"
                onClick={() => startMission('nin-bp-ivo-dojo')}
                className="h-7 rounded-xl bg-emerald-50 px-2 text-[11px] font-extrabold text-emerald-700 transition hover:bg-emerald-100 active:scale-95"
              >
                ⛩️ 도장
              </button>
            </div>
          </div>

          {/* 🦖 레고 쥬라기 월드 도미니언 (76949·76956·76950·게이트) */}
          <div className="flex min-w-[268px] shrink-0 flex-wrap items-center justify-between gap-1.5 rounded-2xl border-2 border-emerald-300 bg-white/95 px-3 py-1.5 shadow-sm">
            <div className="flex items-center gap-2">
              <span className="text-lg">🦖</span>
              <div className="leading-tight">
                <p className="text-xs font-extrabold text-slate-800">
                  레고 쥬라기 월드 도미니언
                </p>
                <p className="text-[10px] font-bold text-slate-500">
                  기가노토 · 테리지노 · T-Rex · 게이트
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-1">
              <button
                type="button"
                onClick={() => startMission('jw-bp-76949-biosyn-hq')}
                className="h-7 rounded-xl bg-emerald-600 px-2 text-[11px] font-extrabold text-white shadow-sm transition hover:bg-emerald-700 active:scale-95"
              >
                🦖 76949
              </button>
              <button
                type="button"
                onClick={() => startMission('jw-bp-76956-trex-breakout')}
                className="h-7 rounded-xl bg-amber-50 px-2 text-[11px] font-extrabold text-amber-800 transition hover:bg-amber-100 active:scale-95"
              >
                🦕 T-Rex
              </button>
              <button
                type="button"
                onClick={() => startMission('jw-bp-jurassic-gate')}
                className="h-7 rounded-xl bg-lime-100 px-2 text-[11px] font-extrabold text-lime-800 transition hover:bg-lime-200 active:scale-95"
              >
                🌋 게이트
              </button>
              <button
                type="button"
                onClick={() => startMission('jw-bp-76976-spino-temple')}
                className="h-7 rounded-xl bg-amber-500 px-2 text-[11px] font-extrabold text-white shadow-sm transition hover:brightness-105 active:scale-95"
              >
                🦖 스피노
              </button>
              <button
                type="button"
                onClick={() => startMission('jw-bp-77983-mosa-boat')}
                className="h-7 rounded-xl bg-sky-600 px-2 text-[11px] font-extrabold text-white shadow-sm transition hover:bg-sky-700 active:scale-95"
              >
                🐋 모사
              </button>
            </div>
          </div>
        </div>

        {/* 도안 카드 목록 */}
        <div className="grid flex-1 grid-cols-1 gap-3.5 overflow-y-auto bg-slate-50/70 p-4 sm:grid-cols-2 lg:grid-cols-3 sm:p-5">
          {filtered.length === 0 && (
            <div className="col-span-full flex flex-col items-center justify-center gap-3 py-12 text-center">
              <p className="text-sm font-bold text-slate-400">
                {trimmedQuery
                  ? `'${trimmedQuery}'에 해당하는 조립도를 찾지 못했어요. 다른 이름이나 초성으로 검색해 보세요!`
                  : "선택한 조건에 맞는 조립도가 없어요. '전체'를 눌러 확인해 보세요!"}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setRescueFilterOnly(false);
                  setSelectedTheme('전체');
                  setSelectedDifficulty(0);
                }}
                className="rounded-2xl bg-sky-500 px-4 py-2 text-xs font-extrabold text-white shadow-sm transition hover:bg-sky-600 active:scale-95"
              >
                전체 조립도 보기
              </button>
            </div>
          )}

          {filtered.map((bp) => {
            const isCompleted = completedBlueprints.includes(bp.id);
            const isMaster = bp.difficulty === 4;
            const difficultyLabel =
              bp.difficulty === 1
                ? '초급'
                : bp.difficulty === 2
                  ? '중급'
                  : bp.difficulty === 3
                    ? '고급'
                    : '마스터 대작';

            return (
              <button
                key={bp.id}
                type="button"
                onClick={() => handleStartMission(bp.id)}
                className={`group relative flex flex-col items-start rounded-3xl border-2 p-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg active:scale-[0.98] ${
                  isMaster
                    ? 'border-amber-400 bg-gradient-to-b from-amber-50/90 to-white ring-2 ring-amber-200/70'
                    : isCompleted
                      ? 'border-emerald-300 bg-white ring-2 ring-emerald-100'
                      : 'border-slate-200/80 bg-white hover:border-sky-300'
                }`}
              >
                {/* 완성 도장 배지 */}
                {isCompleted && (
                  <div className="absolute top-3 right-3 flex items-center gap-1 rounded-full bg-emerald-500 px-2.5 py-1 text-xs font-extrabold text-white shadow-sm">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>완성!</span>
                  </div>
                )}

                <div
                  className={`mb-2.5 flex h-14 w-14 items-center justify-center rounded-2xl text-3xl shadow-inner transition-transform group-hover:scale-110 ${
                    isMaster ? 'bg-gradient-to-br from-amber-200 to-orange-200' : 'bg-sky-50'
                  }`}
                >
                  {bp.emoji}
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="rounded-lg bg-slate-100 px-2 py-0.5 text-[11px] font-extrabold text-slate-600">
                    {bp.theme}
                  </span>

                  {bp.boardSize === 24 && (
                    <span className="rounded-lg bg-emerald-100 px-2 py-0.5 text-[11px] font-extrabold text-emerald-800">
                      🏙️ 24×24 시티
                    </span>
                  )}

                  {isMaster ? (
                    <span className="flex items-center gap-1 rounded-lg bg-gradient-to-r from-amber-500 to-orange-500 px-2.5 py-0.5 text-[11px] font-extrabold text-white shadow-sm">
                      <Crown className="h-3 w-3" />
                      <span>Lv.4 {difficultyLabel}</span>
                    </span>
                  ) : (
                    <span className="flex items-center gap-0.5 rounded-lg bg-amber-50 px-2 py-0.5 text-[11px] font-extrabold text-amber-700">
                      {Array.from({ length: bp.difficulty }).map((_, i) => (
                        <Star key={i} className="h-3 w-3 fill-amber-400 text-amber-400" />
                      ))}
                      <span className="ml-0.5">{difficultyLabel}</span>
                    </span>
                  )}
                </div>

                <h3 className="mt-2 text-lg font-extrabold text-slate-800">
                  {bp.title}
                </h3>
                <p className="mt-1 line-clamp-2 text-xs font-medium text-slate-500">
                  {bp.description}
                </p>

                <div className="mt-auto flex w-full items-center justify-between pt-3 text-xs font-extrabold">
                  <span className={isMaster ? 'text-orange-600' : 'text-slate-400'}>
                    총 {bp.steps.length}단계
                  </span>
                  <span
                    className={`rounded-xl px-3 py-1.5 text-white shadow-sm ${
                      isMaster
                        ? 'bg-gradient-to-r from-amber-500 to-orange-500 group-hover:brightness-105'
                        : 'bg-sky-500 group-hover:bg-sky-600'
                    }`}
                  >
                    {isMaster ? '대작 도전! →' : '만들기 시작 →'}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
