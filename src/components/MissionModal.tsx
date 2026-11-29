import React, { useState } from 'react';
import { X, Trophy, Star, Sparkles } from 'lucide-react';
import { BLUEPRINTS, type Blueprint } from '../data/blueprints';
import { useBrickStore } from '../store/useBrickStore';

const THEMES: ('전체' | Blueprint['theme'])[] = [
  '전체',
  '공룡',
  '마인크래프트',
  '우주',
  '자동차',
  '로봇',
  '레트로',
  '건물',
];

/**
 * 7대 테마 10종 조립도를 고를 수 있는 아이패드 친화적 팝업 모달
 * 클리어한 도안에는 노란 ⭐ 완성 도장이 찍힙니다!
 */
export const MissionModal: React.FC = () => {
  const missionModalOpen = useBrickStore((s) => s.missionModalOpen);
  const completedBlueprints = useBrickStore((s) => s.completedBlueprints);
  const closeMissionModal = useBrickStore((s) => s.closeMissionModal);
  const startMission = useBrickStore((s) => s.startMission);

  const [selectedTheme, setSelectedTheme] = useState<'전체' | Blueprint['theme']>('전체');

  if (!missionModalOpen) return null;

  const filtered =
    selectedTheme === '전체'
      ? BLUEPRINTS
      : BLUEPRINTS.filter((b) => b.theme === selectedTheme);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-3 backdrop-blur-sm sm:p-6">
      <div className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl border-4 border-sky-100">
        {/* 상단 헤더 */}
        <div className="flex items-center justify-between border-b border-slate-100 bg-gradient-to-r from-sky-50 to-amber-50 px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 text-2xl shadow-md">
              📖
            </div>
            <div>
              <h2 className="text-xl font-extrabold text-slate-800 sm:text-2xl">
                레고 조립도 미션
              </h2>
              <p className="text-xs font-bold text-slate-500 sm:text-sm">
                반짝이는 자리를 하나씩 톡! 눌러 멋진 작품을 완성해 보세요!
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            {/* 완성한 도안 개수 배지 */}
            <div className="hidden items-center gap-1.5 rounded-2xl bg-amber-100 px-3.5 py-2 text-sm font-extrabold text-amber-800 sm:flex">
              <Trophy className="h-4 w-4 text-amber-600" />
              <span>
                {completedBlueprints.length} / {BLUEPRINTS.length} 완성
              </span>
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

        {/* 테마 필터 탭 */}
        <div className="no-scrollbar flex items-center gap-2 overflow-x-auto border-b border-slate-100 bg-white px-5 py-3">
          {THEMES.map((theme) => {
            const active = selectedTheme === theme;
            return (
              <button
                key={theme}
                type="button"
                onClick={() => setSelectedTheme(theme)}
                className={`h-10 shrink-0 rounded-full px-4 text-sm font-extrabold transition active:scale-95 ${
                  active
                    ? 'bg-sky-500 text-white shadow-md'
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
          {filtered.map((bp) => {
            const isCompleted = completedBlueprints.includes(bp.id);
            const difficultyLabel =
              bp.difficulty === 1 ? '초급' : bp.difficulty === 2 ? '중급' : '고급';

            return (
              <button
                key={bp.id}
                type="button"
                onClick={() => startMission(bp.id)}
                className={`group relative flex flex-col items-start rounded-3xl border-2 bg-white p-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg active:scale-[0.98] ${
                  isCompleted
                    ? 'border-amber-300 ring-2 ring-amber-100'
                    : 'border-slate-200/80 hover:border-sky-300'
                }`}
              >
                {/* 완성 도장 배지 */}
                {isCompleted && (
                  <div className="absolute top-3 right-3 flex items-center gap-1 rounded-full bg-amber-400 px-2.5 py-1 text-xs font-extrabold text-slate-900 shadow-sm">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>완성!</span>
                  </div>
                )}

                <div className="mb-2.5 flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-50 text-3xl shadow-inner group-hover:scale-110 transition-transform">
                  {bp.emoji}
                </div>

                <div className="flex items-center gap-1.5">
                  <span className="rounded-lg bg-slate-100 px-2 py-0.5 text-[11px] font-extrabold text-slate-600">
                    {bp.theme}
                  </span>
                  <span className="flex items-center gap-0.5 rounded-lg bg-amber-50 px-2 py-0.5 text-[11px] font-extrabold text-amber-700">
                    {Array.from({ length: bp.difficulty }).map((_, i) => (
                      <Star key={i} className="h-3 w-3 fill-amber-400 text-amber-400" />
                    ))}
                    <span className="ml-0.5">{difficultyLabel}</span>
                  </span>
                </div>

                <h3 className="mt-2 text-lg font-extrabold text-slate-800">
                  {bp.title}
                </h3>
                <p className="mt-1 line-clamp-2 text-xs font-medium text-slate-500">
                  {bp.description}
                </p>

                <div className="mt-auto flex w-full items-center justify-between pt-3 text-xs font-extrabold">
                  <span className="text-slate-400">총 {bp.steps.length}단계</span>
                  <span className="rounded-xl bg-sky-500 px-3 py-1.5 text-white shadow-sm group-hover:bg-sky-600">
                    만들기 시작 →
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
