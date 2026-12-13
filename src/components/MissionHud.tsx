import React, { useState } from 'react';
import { CheckCircle2, X, Trophy, RotateCcw, BookOpen, Eye, Play } from 'lucide-react';
import { getBlueprintById } from '../data/blueprints';
import { getBrickType } from '../types/brick';
import { useBrickStore } from '../store/useBrickStore';

/**
 * 조립도 미션(기본 조립도 + 내 작품 커스텀 조립도) 진행 중 상단에 표시되는 안내 바(HUD)와
 * 마지막 단계를 완성했을 때 3D 폭죽과 함께 터지는 축하 팝업을 담당하는 컴포넌트
 */
export const MissionHud: React.FC = () => {
  const activeBlueprintId = useBrickStore((s) => s.activeBlueprintId);
  const customBlueprint = useBrickStore((s) => s.customBlueprint);
  const currentStepIndex = useBrickStore((s) => s.currentStepIndex);
  const missionCompleted = useBrickStore((s) => s.missionCompleted);

  const placeCurrentMissionStep = useBrickStore((s) => s.placeCurrentMissionStep);
  const exitMission = useBrickStore((s) => s.exitMission);
  const openMissionModal = useBrickStore((s) => s.openMissionModal);
  const startMission = useBrickStore((s) => s.startMission);
  const setPlayMode = useBrickStore((s) => s.setPlayMode);
  const assembleRescueMecha = useBrickStore((s) => s.assembleRescueMecha);

  // 완성 축하 팝업을 닫고 360도로 구경할 때 사용하는 로컬 상태
  const [celebrationDismissed, setCelebrationDismissed] = useState(false);

  const blueprint = customBlueprint ?? getBlueprintById(activeBlueprintId);
  if (!blueprint) return null;

  const totalSteps = blueprint.steps.length;
  const currentStep = blueprint.steps[currentStepIndex];
  const progressPercent = Math.min(100, Math.round((currentStepIndex / totalSteps) * 100));

  // 새 미션을 시작하면 축하 팝업 닫힘 상태를 초기화
  if (!missionCompleted && celebrationDismissed) {
    setCelebrationDismissed(false);
  }

  // 합체 1~5호기 차량 완성 시 다음 차량 또는 5단 합체 로봇으로 자연스럽게 연결
  const RESCUE_NEXT_MAP: Record<string, { nextId: string; label: string }> = {
    'city-rescue-1-fire': { nextId: 'city-rescue-2-police', label: '🚓 2호기 경찰차 만들기' },
    'city-rescue-2-police': { nextId: 'city-rescue-3-ambulance', label: '🚑 3호기 구급차 만들기' },
    'city-rescue-3-ambulance': { nextId: 'city-rescue-4-crane', label: '🏗️ 4호기 크레인 만들기' },
    'city-rescue-4-crane': { nextId: 'city-rescue-5-heli', label: '🚁 5호기 헬리콥터 만들기' },
    'city-rescue-5-heli': { nextId: 'city-rescue-6-megazord', label: '🤖 ⚡ 5단 합체 로봇 직접 조립!' },
  };
  const rescueNext = !customBlueprint ? RESCUE_NEXT_MAP[blueprint.id] : undefined;

  return (
    <>
      {/* 미션 진행 중 안내 HUD (상단 중앙) */}
      {!missionCompleted && currentStep && (
        <div className="pointer-events-none fixed top-[74px] left-1/2 z-20 w-[calc(100%-160px)] max-w-lg -translate-x-1/2">
          <div className="pointer-events-auto rounded-3xl border-2 border-[#FFD502] bg-white/95 px-4 py-3 shadow-xl backdrop-blur-md">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="text-2xl">{blueprint.emoji}</span>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-brand text-base text-slate-800">
                      {blueprint.title}
                    </span>
                    <span className="font-badge rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-800">
                      {currentStepIndex + 1} / {totalSteps} 단계
                    </span>
                  </div>
                  <p className="font-guide mt-0.5 text-sm font-bold text-sky-700 sm:text-base">
                    {currentStep.hint}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={exitMission}
                title="조립도 종료"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-500 active:scale-90 hover:bg-slate-200"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* 진행률 게이지 바 (레고 시그니처 옐로우 → 레드 그라데이션) */}
            <div className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#FFD502] to-[#E3000B] transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            {/* 현재 필요한 브릭 정보 + 원터치 끼우기 보조 버튼 */}
            <div className="mt-2.5 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-600">
                <span
                  className="inline-block h-5 w-5 rounded-full border-2 border-slate-300 shadow-sm"
                  style={{
                    backgroundColor: currentStep.color,
                    opacity: currentStep.isTransparent ? 0.65 : 1,
                  }}
                />
                <span>
                  준비된 브릭:{' '}
                  <strong className="text-slate-900">
                    {getBrickType(currentStep.typeId).name}
                  </strong>
                </span>
              </div>

              <button
                type="button"
                onClick={placeCurrentMissionStep}
                className="flex h-9 items-center gap-1.5 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 px-3.5 text-xs font-extrabold text-white shadow-md transition active:scale-95"
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>반짝이는 곳에 끼우기!</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 완성 축하 폭죽 팝업! */}
      {missionCompleted && !celebrationDismissed && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-slate-900/35 p-4 backdrop-blur-[2px]">
          <div className="relative w-full max-w-md overflow-hidden rounded-3xl border-4 border-[#FFD502] bg-white p-6 text-center shadow-2xl">
            <div className="mb-3 flex justify-center gap-2 text-3xl animate-bounce">
              <span>🎆</span>
              <span>{blueprint.emoji}</span>
              <span>🎉</span>
            </div>

            <div className="font-badge mx-auto inline-flex items-center gap-1.5 rounded-full bg-[#FFD502]/35 px-3.5 py-1 text-xs font-bold text-[#B80009]">
              <Trophy className="h-4 w-4 text-[#E3000B]" />
              <span>레고 마스터 배지 획득!</span>
            </div>

            <h2 className="font-brand mt-2.5 text-2xl text-slate-800">
              와~ 대단해요!
              <br />
              <span className="text-sky-600">{blueprint.title}</span> 완성!
            </h2>
            <p className="font-guide mt-2 text-base text-slate-600">
              하늘에서 3D 폭죽이 팡팡 터지고 있어요!
              <br />
              완성한 작품으로 바로 운전하고 놀아볼까요?
            </p>

            <div className="mt-5 flex flex-col gap-2.5">
              {rescueNext && (
                <div className="grid grid-cols-1 gap-2 rounded-2xl border-2 border-[#FFD502] bg-amber-50/70 p-2 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => {
                      setCelebrationDismissed(false);
                      startMission(rescueNext.nextId);
                    }}
                    className="flex h-11 items-center justify-center gap-1 rounded-xl bg-sky-500 px-2 text-xs font-extrabold text-white shadow-sm active:scale-95"
                  >
                    <span>{rescueNext.label}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setCelebrationDismissed(true);
                      assembleRescueMecha('combine');
                    }}
                    className="flex h-11 items-center justify-center gap-1 rounded-xl bg-[#E3000B] px-2 text-xs font-extrabold text-white shadow-sm active:scale-95"
                  >
                    <span>⚡ 지금 바로 5단 합체 변신!</span>
                  </button>
                </div>
              )}

              <button
                type="button"
                onClick={() => {
                  setCelebrationDismissed(true);
                  setPlayMode('drive');
                }}
                className="flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 text-base font-extrabold text-white shadow-md active:scale-95"
              >
                <Play className="h-5 w-5 fill-current" />
                <span>완성품으로 바로 놀기!</span>
              </button>

              <button
                type="button"
                onClick={() => setCelebrationDismissed(true)}
                className="flex h-11 w-full items-center justify-center gap-2 rounded-2xl bg-amber-100 text-sm font-extrabold text-amber-900 active:scale-95"
              >
                <Eye className="h-4 w-4" />
                <span>360°로 더 구경 &amp; 꾸미기</span>
              </button>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setCelebrationDismissed(false);
                    openMissionModal();
                  }}
                  className="flex h-11 items-center justify-center gap-1.5 rounded-2xl bg-sky-500 text-sm font-extrabold text-white shadow-md active:scale-95"
                >
                  <BookOpen className="h-4 w-4" />
                  <span>다른 조립도</span>
                </button>
                {!customBlueprint && (
                  <button
                    type="button"
                    onClick={() => {
                      setCelebrationDismissed(false);
                      startMission(blueprint.id);
                    }}
                    className="flex h-11 items-center justify-center gap-1.5 rounded-2xl bg-slate-100 text-sm font-extrabold text-slate-700 active:scale-95"
                  >
                    <RotateCcw className="h-4 w-4" />
                    <span>다시 만들기</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
