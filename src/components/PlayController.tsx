import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowUp,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Rocket,
  Bomb,
  RotateCcw,
  X,
  Footprints,
  Car,
} from 'lucide-react';
import { getBrickType, type PlayMode } from '../types/brick';
import { useBrickStore } from '../store/useBrickStore';

// 아이패드 터치 & PC 키보드 운전/공룡·피규어 조종 입력을 3D 씬(useFrame)과 지연 없이 공유하는 입력 객체
export const playInputState = {
  forward: false,
  backward: false,
  left: false,
  right: false,
  rocketLaunched: false,
  smashTriggered: false,
  autoWalk: false,
  jumpSignal: 0,
  roarSignal: 0,
  resetSignal: 0,
};

/** 개별 조종 목록에 자동으로 노출할 피규어·자동차·탈것 카테고리 */
const CONTROLLABLE_CATEGORIES = new Set([
  'figure',
  'minecraft',
  'hero',
  'animal',
  'cmf',
  'racers',
  'city',
  'ninjago',
]);

/** 자동차·탈것 계열인지 판별 (선택 시 자동으로 '운전하기' 모드로 스마트 전환) */
export function isVehicleBrick(typeId: string): boolean {
  const cat = getBrickType(typeId).category;
  if (cat === 'racers') return true;
  if (cat === 'city') {
    return !typeId.includes('road') && !typeId.includes('sign') && !typeId.includes('hydrant');
  }
  return typeId.startsWith('wheel');
}

/** Web Audio API로 웅장한 공룡/피규어 "크아앙~!" 효과음 재생 */
function playDinoRoarSound() {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    const gain = ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(175, now);
    osc.frequency.exponentialRampToValueAtTime(115, now + 0.35);
    osc.frequency.exponentialRampToValueAtTime(62, now + 0.85);

    lfo.type = 'sine';
    lfo.frequency.setValueAtTime(24, now);
    lfoGain.gain.setValueAtTime(18, now);
    lfo.connect(lfoGain);
    lfoGain.connect(osc.frequency);

    gain.gain.setValueAtTime(0.01, now);
    gain.gain.linearRampToValueAtTime(0.28, now + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.9);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    lfo.start(now);
    osc.stop(now + 0.92);
    lfo.stop(now + 0.92);
  } catch {
    // 오디오 재생 불가 환경 무시
  }
}

/**
 * 만든 작품으로 직접 노는 '플레이 모드' 컨트롤러 UI!
 * - 피규어나 자동차를 세팅해 두면 원하는 친구를 골라서(목록 버튼 또는 3D 직접 터치!) 개별 조종!
 * - 🚗 운전하기: 자동차/작품 전체를 씽씽 운전!
 * - 🦕 공룡·피규어: 쿵쾅쿵쾅 걷기 + 점프! + 크앙! + 자동 산책!
 * - 🚀 로켓 발사: 불꽃을 뿜으며 하늘 높이 솟구치는 로켓 발사!
 * - 💥 무너뜨리기: 거대한 대포알을 쏘아 작품을 와르르 무너뜨리고 원상 복구!
 */
export const PlayController: React.FC = () => {
  const bricks = useBrickStore((s) => s.bricks);
  const playMode = useBrickStore((s) => s.playMode);
  const selectedPlayTargetId = useBrickStore((s) => s.selectedPlayTargetId);
  const soundEnabled = useBrickStore((s) => s.soundEnabled);
  const setPlayMode = useBrickStore((s) => s.setPlayMode);
  const setSelectedPlayTargetId = useBrickStore((s) => s.setSelectedPlayTargetId);

  const [autoWalkOn, setAutoWalkOn] = useState(false);

  // 바닥판에 세팅된 조종 가능 피규어·자동차 목록 생성 (같은 종류가 여러 개면 #1, #2 표시)
  const controllableActors = useMemo(() => {
    const counts = new Map<string, number>();
    const raw = bricks
      .map((b) => ({ brick: b, type: getBrickType(b.typeId) }))
      .filter(({ type }) => CONTROLLABLE_CATEGORIES.has(type.category));

    const totalByType = new Map<string, number>();
    raw.forEach(({ type }) => totalByType.set(type.id, (totalByType.get(type.id) ?? 0) + 1));

    return raw.map(({ brick, type }) => {
      const idx = (counts.get(type.id) ?? 0) + 1;
      counts.set(type.id, idx);
      const dup = (totalByType.get(type.id) ?? 1) > 1;
      return {
        id: brick.id,
        typeId: type.id,
        icon: type.icon ?? '🧱',
        label: dup ? `${type.name} #${idx}` : type.name,
        isVehicle: isVehicleBrick(type.id),
      };
    });
  }, [bricks]);

  // PC 키보드(화살표 / WASD / 스페이스바 점프 / E 포효) 지원
  useEffect(() => {
    if (playMode !== 'drive' && playMode !== 'walk') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
        playInputState.forward = true;
        if (playInputState.autoWalk) {
          playInputState.autoWalk = false;
          setAutoWalkOn(false);
        }
      }
      if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') {
        playInputState.backward = true;
      }
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        playInputState.left = true;
      }
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        playInputState.right = true;
      }
      if (playMode === 'walk' && e.code === 'Space') {
        e.preventDefault();
        playInputState.jumpSignal += 1;
      }
      if (playMode === 'walk' && (e.key === 'e' || e.key === 'E')) {
        playInputState.roarSignal += 1;
        if (soundEnabled) playDinoRoarSound();
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') playInputState.forward = false;
      if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') playInputState.backward = false;
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') playInputState.left = false;
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') playInputState.right = false;
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      playInputState.forward = false;
      playInputState.backward = false;
      playInputState.left = false;
      playInputState.right = false;
    };
  }, [playMode, soundEnabled]);

  if (playMode === 'none') return null;

  const switchMode = (next: PlayMode) => {
    playInputState.rocketLaunched = false;
    playInputState.smashTriggered = false;
    playInputState.autoWalk = false;
    setAutoWalkOn(false);
    // 로켓/무너뜨리기/종료로 바꿀 때만 전체 위치 초기화 (운전 ↔ 걷기 전환 시에는 피규어/자동차 위치 유지!)
    if (next === 'none' || next === 'rocket' || next === 'smash') {
      playInputState.resetSignal += 1;
    }
    setPlayMode(next);
  };

  const handleSelectActor = (actorId: string | null, isVehicle?: boolean) => {
    setSelectedPlayTargetId(actorId);
    if (actorId !== null && typeof isVehicle === 'boolean') {
      // 자동차를 고르면 '운전하기', 피규어/동물을 고르면 '공룡·피규어'로 자연스럽게 전환!
      setPlayMode(isVehicle ? 'drive' : 'walk');
    }
  };

  const handleDinoRoar = () => {
    playInputState.roarSignal += 1;
    if (soundEnabled) {
      playDinoRoarSound();
    }
  };

  const handleToggleAutoWalk = () => {
    const next = !autoWalkOn;
    playInputState.autoWalk = next;
    setAutoWalkOn(next);
  };

  return (
    <div className="font-play pointer-events-none fixed bottom-4 left-1/2 z-30 flex max-w-[95vw] -translate-x-1/2 flex-col items-center gap-2">
      {/* 🎯 조종할 피규어 / 자동차 / 전체 작품 선택 바 (운전 & 공룡·피규어 모드에서 표시) */}
      {(playMode === 'drive' || playMode === 'walk') && (
        <div className="pointer-events-auto flex max-w-[92vw] items-center gap-1.5 overflow-x-auto rounded-2xl border-2 border-[#FFD502] bg-white/95 px-2.5 py-1.5 shadow-xl backdrop-blur-md no-scrollbar">
          <span className="shrink-0 px-1 text-[11px] font-extrabold text-slate-500">
            🎯 조종 선택:
          </span>

          <button
            type="button"
            onClick={() => handleSelectActor(null)}
            className={`flex h-9 shrink-0 items-center gap-1 rounded-xl px-2.5 text-xs font-extrabold transition active:scale-95 ${
              selectedPlayTargetId === null
                ? 'bg-[#E3000B] text-white shadow-sm ring-2 ring-[#FFD502]'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <span>📦</span>
            <span>전체 작품</span>
          </button>

          {controllableActors.map((actor) => {
            const isSelected = selectedPlayTargetId === actor.id;
            return (
              <button
                key={actor.id}
                type="button"
                onClick={() => handleSelectActor(actor.id, actor.isVehicle)}
                className={`flex h-9 shrink-0 items-center gap-1 rounded-xl px-2.5 text-xs font-extrabold transition active:scale-95 ${
                  isSelected
                    ? 'bg-[#FFD502] text-slate-900 shadow-sm ring-2 ring-[#E3000B]'
                    : 'bg-slate-100 text-slate-700 hover:bg-amber-50'
                }`}
              >
                <span>{actor.icon}</span>
                <span>{actor.label}</span>
              </button>
            );
          })}

          {controllableActors.length === 0 && (
            <span className="shrink-0 px-1.5 text-[11px] font-bold text-slate-400">
              (피규어나 자동차를 놓으면 골라서 조종할 수 있어요!)
            </span>
          )}
        </div>
      )}

      {/* 상단 플레이 모드 선택 바 */}
      <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-1.5 rounded-2xl border-2 border-white bg-white/95 p-1.5 shadow-2xl backdrop-blur-md">
        <button
          type="button"
          onClick={() => switchMode('drive')}
          className={`flex h-10 items-center gap-1.5 rounded-xl px-3 text-xs font-extrabold transition active:scale-95 ${
            playMode === 'drive' ? 'bg-sky-500 text-white shadow-sm' : 'bg-slate-100 text-slate-700'
          }`}
        >
          <Car className="h-4 w-4" />
          <span>운전하기</span>
        </button>

        <button
          type="button"
          onClick={() => switchMode('walk')}
          className={`flex h-10 items-center gap-1.5 rounded-xl px-3 text-xs font-extrabold transition active:scale-95 ${
            playMode === 'walk' ? 'bg-emerald-500 text-white shadow-sm' : 'bg-slate-100 text-slate-700'
          }`}
        >
          <Footprints className="h-4 w-4" />
          <span>공룡·피규어</span>
        </button>

        <button
          type="button"
          onClick={() => switchMode('rocket')}
          className={`flex h-10 items-center gap-1.5 rounded-xl px-3 text-xs font-extrabold transition active:scale-95 ${
            playMode === 'rocket' ? 'bg-orange-500 text-white shadow-sm' : 'bg-slate-100 text-slate-700'
          }`}
        >
          <Rocket className="h-4 w-4" />
          <span>로켓 발사</span>
        </button>

        <button
          type="button"
          onClick={() => switchMode('smash')}
          className={`flex h-10 items-center gap-1.5 rounded-xl px-3 text-xs font-extrabold transition active:scale-95 ${
            playMode === 'smash' ? 'bg-rose-500 text-white shadow-sm' : 'bg-rose-50 text-rose-600'
          }`}
        >
          <Bomb className="h-4 w-4" />
          <span>무너뜨리기!</span>
        </button>

        <div className="mx-0.5 h-6 w-px bg-slate-200" />

        <button
          type="button"
          onClick={() => switchMode('none')}
          className="flex h-10 items-center gap-1 rounded-xl bg-slate-800 px-3 text-xs font-extrabold text-white active:scale-95"
        >
          <X className="h-4 w-4" />
          <span>조립으로</span>
        </button>
      </div>

      {/* 🚗 운전하기 전용 아이패드 컨트롤 패드 */}
      {playMode === 'drive' && (
        <div className="pointer-events-auto flex items-center gap-3 rounded-3xl border-2 border-white bg-white/90 px-4 py-2.5 shadow-2xl backdrop-blur-md">
          <button
            type="button"
            onPointerDown={() => (playInputState.left = true)}
            onPointerUp={() => (playInputState.left = false)}
            onPointerLeave={() => (playInputState.left = false)}
            onPointerCancel={() => (playInputState.left = false)}
            className="flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-100 text-sky-700 shadow active:scale-90 active:bg-sky-500 active:text-white"
          >
            <ArrowLeft className="h-7 w-7" />
          </button>

          <div className="flex flex-col gap-1.5">
            <button
              type="button"
              onPointerDown={() => (playInputState.forward = true)}
              onPointerUp={() => (playInputState.forward = false)}
              onPointerLeave={() => (playInputState.forward = false)}
              onPointerCancel={() => (playInputState.forward = false)}
              className="flex h-14 w-16 items-center justify-center rounded-2xl bg-sky-500 text-white shadow-md active:scale-90"
            >
              <ArrowUp className="h-7 w-7" />
            </button>
            <button
              type="button"
              onPointerDown={() => (playInputState.backward = true)}
              onPointerUp={() => (playInputState.backward = false)}
              onPointerLeave={() => (playInputState.backward = false)}
              onPointerCancel={() => (playInputState.backward = false)}
              className="flex h-12 w-16 items-center justify-center rounded-2xl bg-sky-100 text-sky-700 shadow active:scale-90 active:bg-sky-500 active:text-white"
            >
              <ArrowDown className="h-6 w-6" />
            </button>
          </div>

          <button
            type="button"
            onPointerDown={() => (playInputState.right = true)}
            onPointerUp={() => (playInputState.right = false)}
            onPointerLeave={() => (playInputState.right = false)}
            onPointerCancel={() => (playInputState.right = false)}
            className="flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-100 text-sky-700 shadow active:scale-90 active:bg-sky-500 active:text-white"
          >
            <ArrowRight className="h-7 w-7" />
          </button>

          <button
            type="button"
            onClick={() => (playInputState.resetSignal += 1)}
            title="모두 제자리로"
            className="ml-1 flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-600 active:scale-90"
          >
            <RotateCcw className="h-5 w-5" />
          </button>
        </div>
      )}

      {/* 🦕 공룡·피규어 직접 조종 패드 (방향키 걷기 + 점프! + 크앙! + 자동 산책) */}
      {playMode === 'walk' && (
        <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-3 rounded-3xl border-2 border-emerald-200 bg-white/93 px-4 py-2.5 shadow-2xl backdrop-blur-md">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onPointerDown={() => {
                playInputState.left = true;
                if (autoWalkOn) {
                  playInputState.autoWalk = false;
                  setAutoWalkOn(false);
                }
              }}
              onPointerUp={() => (playInputState.left = false)}
              onPointerLeave={() => (playInputState.left = false)}
              onPointerCancel={() => (playInputState.left = false)}
              className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700 shadow active:scale-90 active:bg-emerald-500 active:text-white"
            >
              <ArrowLeft className="h-7 w-7" />
            </button>

            <div className="flex flex-col gap-1.5">
              <button
                type="button"
                onPointerDown={() => {
                  playInputState.forward = true;
                  if (autoWalkOn) {
                    playInputState.autoWalk = false;
                    setAutoWalkOn(false);
                  }
                }}
                onPointerUp={() => (playInputState.forward = false)}
                onPointerLeave={() => (playInputState.forward = false)}
                onPointerCancel={() => (playInputState.forward = false)}
                className="flex h-14 w-16 items-center justify-center rounded-2xl bg-emerald-500 text-white shadow-md active:scale-90"
              >
                <ArrowUp className="h-7 w-7" />
              </button>
              <button
                type="button"
                onPointerDown={() => {
                  playInputState.backward = true;
                  if (autoWalkOn) {
                    playInputState.autoWalk = false;
                    setAutoWalkOn(false);
                  }
                }}
                onPointerUp={() => (playInputState.backward = false)}
                onPointerLeave={() => (playInputState.backward = false)}
                onPointerCancel={() => (playInputState.backward = false)}
                className="flex h-12 w-16 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700 shadow active:scale-90 active:bg-emerald-500 active:text-white"
              >
                <ArrowDown className="h-6 w-6" />
              </button>
            </div>

            <button
              type="button"
              onPointerDown={() => {
                playInputState.right = true;
                if (autoWalkOn) {
                  playInputState.autoWalk = false;
                  setAutoWalkOn(false);
                }
              }}
              onPointerUp={() => (playInputState.right = false)}
              onPointerLeave={() => (playInputState.right = false)}
              onPointerCancel={() => (playInputState.right = false)}
              className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700 shadow active:scale-90 active:bg-emerald-500 active:text-white"
            >
              <ArrowRight className="h-7 w-7" />
            </button>
          </div>

          <div className="h-14 w-px bg-slate-200" />

          <div className="flex flex-col gap-1.5">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => (playInputState.jumpSignal += 1)}
                className="flex h-12 items-center gap-1 rounded-2xl bg-gradient-to-r from-amber-400 to-orange-500 px-3.5 text-sm font-extrabold text-white shadow-md active:scale-90"
              >
                <span>🦘</span>
                <span>점프!</span>
              </button>
              <button
                type="button"
                onClick={handleDinoRoar}
                className="flex h-12 items-center gap-1 rounded-2xl bg-gradient-to-r from-rose-500 to-red-600 px-3.5 text-sm font-extrabold text-white shadow-md active:scale-90"
              >
                <span>🦖</span>
                <span>크앙!</span>
              </button>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handleToggleAutoWalk}
                className={`flex h-9 flex-1 items-center justify-center gap-1 rounded-xl px-2.5 text-xs font-extrabold transition active:scale-95 ${
                  autoWalkOn
                    ? 'bg-emerald-500 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                <span>🐾</span>
                <span>{autoWalkOn ? '자동 산책 중' : '자동 산책'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  playInputState.autoWalk = false;
                  setAutoWalkOn(false);
                  playInputState.resetSignal += 1;
                }}
                title="모두 제자리로"
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-slate-600 active:scale-90"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 🚀 로켓 발사 컨트롤 */}
      {playMode === 'rocket' && (
        <div className="pointer-events-auto flex items-center gap-2.5 rounded-3xl border-2 border-white bg-white/95 p-2.5 shadow-2xl">
          <button
            type="button"
            onClick={() => {
              playInputState.rocketLaunched = true;
            }}
            className="flex h-14 items-center gap-2 rounded-2xl bg-gradient-to-r from-orange-500 to-red-500 px-6 text-base font-extrabold text-white shadow-lg active:scale-95"
          >
            <Rocket className="h-6 w-6" />
            <span>3, 2, 1 로켓 발사!! 🚀</span>
          </button>
          <button
            type="button"
            onClick={() => {
              playInputState.rocketLaunched = false;
              playInputState.resetSignal += 1;
            }}
            className="flex h-14 items-center gap-1.5 rounded-2xl bg-slate-100 px-4 text-sm font-extrabold text-slate-700 active:scale-95"
          >
            <RotateCcw className="h-5 w-5" />
            <span>다시 착륙</span>
          </button>
        </div>
      )}

      {/* 💥 무너뜨리기 컨트롤 */}
      {playMode === 'smash' && (
        <div className="pointer-events-auto flex items-center gap-2.5 rounded-3xl border-2 border-white bg-white/95 p-2.5 shadow-2xl">
          <button
            type="button"
            onClick={() => {
              playInputState.smashTriggered = true;
            }}
            className="flex h-14 items-center gap-2 rounded-2xl bg-gradient-to-r from-rose-500 to-red-600 px-6 text-base font-extrabold text-white shadow-lg active:scale-95"
          >
            <Bomb className="h-6 w-6" />
            <span>💥 대포알 쏘아 와르르 부수기!</span>
          </button>
          <button
            type="button"
            onClick={() => {
              playInputState.smashTriggered = false;
              playInputState.resetSignal += 1;
            }}
            className="flex h-14 items-center gap-1.5 rounded-2xl bg-emerald-500 px-4 text-sm font-extrabold text-white shadow-md active:scale-95"
          >
            <RotateCcw className="h-5 w-5" />
            <span>✨ 마법 복구!</span>
          </button>
        </div>
      )}
    </div>
  );
};
