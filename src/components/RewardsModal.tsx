import React from 'react';
import { X, Gift, CheckCircle2, Lock, Sparkles, Calendar } from 'lucide-react';
import { getTodayChallenge, SPECIAL_REWARD_COLORS } from '../data/dailyChallenges';
import { useBrickStore } from '../store/useBrickStore';

/**
 * 🎁 보상 상자(스페셜 금색·은색·야광 컬러 잠금 해제) & 📅 오늘의 도전 모달
 */
export const RewardsModal: React.FC = () => {
  const rewardsModalOpen = useBrickStore((s) => s.rewardsModalOpen);
  const completedBlueprints = useBrickStore((s) => s.completedBlueprints);
  const completedDailyDates = useBrickStore((s) => s.completedDailyDates);
  const unlockedRewards = useBrickStore((s) => s.unlockedRewards);

  const closeRewardsModal = useBrickStore((s) => s.closeRewardsModal);
  const completeTodayChallenge = useBrickStore((s) => s.completeTodayChallenge);
  const unlockRewardColor = useBrickStore((s) => s.unlockRewardColor);
  const selectColor = useBrickStore((s) => s.selectColor);

  if (!rewardsModalOpen) return null;

  const { dateKey, challenge } = getTodayChallenge();
  const isTodayDone = completedDailyDates.includes(dateKey);
  const totalScore = completedBlueprints.length + completedDailyDates.length;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-3 backdrop-blur-sm sm:p-6">
      <div className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border-4 border-amber-200 bg-white shadow-2xl">
        {/* 헤더 */}
        <div className="flex items-center justify-between border-b border-slate-100 bg-gradient-to-r from-amber-50 to-pink-50 px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 to-pink-500 text-2xl shadow-md">
              🎁
            </div>
            <div>
              <h2 className="font-brand text-xl text-slate-800 sm:text-2xl">
                오늘의 도전 &amp; 보상 상자
              </h2>
              <p className="font-guide text-sm text-slate-500">
                미션과 오늘의 도전을 깨고 황금·은색·야광 브릭을 열어보세요! (현재 별 {totalScore}개)
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={closeRewardsModal}
            aria-label="닫기"
            className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-slate-600 shadow-sm active:scale-90"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 space-y-5 overflow-y-auto p-5">
          {/* 1. 오늘의 도전 카드 */}
          <section className="rounded-3xl border-2 border-sky-200 bg-gradient-to-br from-sky-50 to-indigo-50 p-4">
            <div className="flex items-center justify-between">
              <span className="font-badge inline-flex items-center gap-1 rounded-full bg-sky-500 px-3 py-1 text-xs font-bold text-white">
                <Calendar className="h-3.5 w-3.5" />
                오늘의 도전 ({dateKey})
              </span>
              {isTodayDone && (
                <span className="font-badge inline-flex items-center gap-1 rounded-full bg-emerald-500 px-2.5 py-1 text-xs font-bold text-white">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  오늘 완료!
                </span>
              )}
            </div>

            <div className="mt-3 flex items-start gap-3">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white text-3xl shadow-sm">
                {challenge.emoji}
              </div>
              <div className="flex-1">
                <h3 className="font-brand text-lg text-slate-800 sm:text-xl">
                  {challenge.title}
                </h3>
                <p className="font-guide mt-1 text-sm text-slate-600">
                  {challenge.description}
                </p>
              </div>
            </div>

            {!isTodayDone && (
              <button
                type="button"
                onClick={() => completeTodayChallenge(dateKey)}
                className="mt-3 flex h-11 w-full items-center justify-center gap-1.5 rounded-2xl bg-gradient-to-r from-sky-500 to-indigo-500 text-sm font-extrabold text-white shadow-md active:scale-95"
              >
                <Sparkles className="h-4 w-4" />
                <span>다 만들었어요! 오늘의 도전 완료 도장 받기 (+1⭐)</span>
              </button>
            )}
          </section>

          {/* 2. 보상 상자 (스페셜 컬러 4종 잠금 해제!) */}
          <section>
            <div className="mb-2.5 flex items-center justify-between">
              <h3 className="flex items-center gap-1.5 text-base font-extrabold text-slate-800">
                <Gift className="h-5 w-5 text-amber-500" />
                <span>스페셜 브릭 보상 상자</span>
              </h3>
              <span className="text-xs font-bold text-slate-400">
                열린 상자 {unlockedRewards.length} / {SPECIAL_REWARD_COLORS.length}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {SPECIAL_REWARD_COLORS.map((reward) => {
                const isUnlocked = unlockedRewards.includes(reward.id);
                const canUnlock = totalScore >= reward.requiredCompletions;

                return (
                  <div
                    key={reward.id}
                    className={`flex flex-col justify-between rounded-3xl border-2 p-4 transition ${
                      isUnlocked
                        ? 'border-amber-300 bg-amber-50/60'
                        : canUnlock
                          ? 'border-pink-400 bg-pink-50/60 ring-2 ring-pink-200'
                          : 'border-slate-200 bg-slate-50 opacity-80'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border-2 border-white text-2xl shadow-md"
                        style={{ backgroundColor: reward.hex }}
                      >
                        {reward.emoji}
                      </div>
                      <div>
                        <h4 className="text-sm font-extrabold text-slate-800">{reward.name}</h4>
                        <p className="mt-0.5 text-[11px] font-medium text-slate-500">
                          {reward.desc}
                        </p>
                      </div>
                    </div>

                    <div className="mt-3">
                      {isUnlocked ? (
                        <button
                          type="button"
                          onClick={() => {
                            selectColor(reward.hex, false);
                            closeRewardsModal();
                          }}
                          className="flex h-10 w-full items-center justify-center gap-1.5 rounded-xl bg-amber-400 text-xs font-extrabold text-slate-900 shadow-sm active:scale-95"
                        >
                          <Sparkles className="h-4 w-4" />
                          <span>이 스페셜 색으로 조립하기!</span>
                        </button>
                      ) : canUnlock ? (
                        <button
                          type="button"
                          onClick={() => unlockRewardColor(reward.id)}
                          className="flex h-10 w-full animate-pulse items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-pink-500 to-orange-500 text-xs font-extrabold text-white shadow-md active:scale-95"
                        >
                          <Gift className="h-4 w-4" />
                          <span>🎁 보상 상자 열기!</span>
                        </button>
                      ) : (
                        <div className="flex h-10 w-full items-center justify-center gap-1.5 rounded-xl bg-slate-200 text-xs font-extrabold text-slate-500">
                          <Lock className="h-3.5 w-3.5" />
                          <span>별 {reward.requiredCompletions}개 모으면 열려요! ({totalScore}/{reward.requiredCompletions})</span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
