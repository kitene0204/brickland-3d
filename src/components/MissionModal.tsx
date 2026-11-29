import React, { useMemo, useState } from 'react';
import { X, Trophy, Star, Sparkles, Crown } from 'lucide-react';
import { BLUEPRINTS, type Blueprint, getBuilderRank } from '../data/blueprints';
import { useBrickStore } from '../store/useBrickStore';

const THEMES: ('전체' | Blueprint['theme'])[] = [
  '전체',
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

/**
 * 4단계 난이도(초급~마스터 대작) & 7대 테마 16종 조립도 선택 팝업 모달
 * 완성한 작품 수에 따라 빌더 등급(칭호)이 올라가며, 클리어한 도안에는 ⭐ 완성 도장이 찍힙니다!
 */
export const MissionModal: React.FC = () => {
  const missionModalOpen = useBrickStore((s) => s.missionModalOpen);
  const completedBlueprints = useBrickStore((s) => s.completedBlueprints);
  const closeMissionModal = useBrickStore((s) => s.closeMissionModal);
  const startMission = useBrickStore((s) => s.startMission);

  const [selectedTheme, setSelectedTheme] = useState<'전체' | Blueprint['theme']>('전체');
  const [selectedDifficulty, setSelectedDifficulty] = useState<0 | 1 | 2 | 3 | 4>(0);

  const rank = getBuilderRank(completedBlueprints.length);

  // 난이도가 낮은 것부터 마스터 대작까지 성장 순서대로 정렬하여 보여줍니다
  const filtered = useMemo(() => {
    return BLUEPRINTS.filter((b) => {
      const themeOk = selectedTheme === '전체' || b.theme === selectedTheme;
      const diffOk = selectedDifficulty === 0 || b.difficulty === selectedDifficulty;
      return themeOk && diffOk;
    }).sort((a, b) => a.difficulty - b.difficulty);
  }, [selectedTheme, selectedDifficulty]);

  if (!missionModalOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-3 backdrop-blur-sm sm:p-6">
      <div className="flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl border-4 border-sky-100">
        {/* 상단 헤더 & 빌더 등급(레벨업) 배지 */}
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

          <div className="flex items-center gap-2.5">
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

            <button
              type="button"
              onClick={closeMissionModal}
              aria-label="닫기"
              className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-slate-600 shadow-sm transition active:scale-90 hover:bg-slate-100"
            >
              <X className="h-6 w-6" />
            </button>
          </div>
        </div>

        {/* 1줄: 난이도별 성장 필터 */}
        <div className="no-scrollbar flex items-center gap-2 overflow-x-auto border-b border-slate-100 bg-slate-50/70 px-5 py-2.5">
          {DIFFICULTIES.map((diff) => {
            const active = selectedDifficulty === diff.value;
            const isMasterBtn = diff.value === 4;
            return (
              <button
                key={diff.value}
                type="button"
                onClick={() => setSelectedDifficulty(diff.value)}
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
                onClick={() => setSelectedTheme(theme)}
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

        {/* 도안 카드 목록 */}
        <div className="grid flex-1 grid-cols-1 gap-3.5 overflow-y-auto bg-slate-50/70 p-4 sm:grid-cols-2 lg:grid-cols-3 sm:p-5">
          {filtered.length === 0 && (
            <div className="col-span-full py-12 text-center text-sm font-bold text-slate-400">
              선택한 조건에 맞는 조립도가 없어요. &apos;전체&apos;를 눌러 확인해 보세요!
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
                onClick={() => startMission(bp.id)}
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
