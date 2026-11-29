import React, { useEffect } from 'react';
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
import type { PlayMode } from '../types/brick';
import { useBrickStore } from '../store/useBrickStore';

// 아이패드 터치 & PC 키보드 운전 입력을 3D 씬(useFrame)과 지연 없이 공유하는 입력 객체
export const playInputState = {
  forward: false,
  backward: false,
  left: false,
  right: false,
  rocketLaunched: false,
  smashTriggered: false,
  resetSignal: 0,
};

/**
 * 만든 작품으로 직접 노는 '플레이 모드' 컨트롤러 UI!
 * - 🚗 운전하기: 아이패드 방향키 / 키보드로 내 작품을 바닥판 위에서 씽씽 운전!
 * - 🚀 로켓 발사: 3·2·1 카운트다운 후 하늘 높이 솟구치는 로켓 발사!
 * - 🦕 걷기: 공룡·로봇이 쿵쾅쿵쾅 바닥판을 걸어 다니는 산책 모드!
 * - 💥 무너뜨리기: 거대한 대포알을 쏘아 작품을 와르르 무너뜨리고 원상 복구!
 */
export const PlayController: React.FC = () => {
  const playMode = useBrickStore((s) => s.playMode);
  const setPlayMode = useBrickStore((s) => s.setPlayMode);

  // PC 키보드(화살표 / WASD) 운전 지원
  useEffect(() => {
    if (playMode !== 'drive') return;
    const onKey = (down: boolean) => (e: KeyboardEvent) => {
      if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') playInputState.forward = down;
      if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') playInputState.backward = down;
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') playInputState.left = down;
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') playInputState.right = down;
    };
    const kd = onKey(true);
    const ku = onKey(false);
    window.addEventListener('keydown', kd);
    window.addEventListener('keyup', ku);
    return () => {
      window.removeEventListener('keydown', kd);
      window.removeEventListener('keyup', ku);
      playInputState.forward = false;
      playInputState.backward = false;
      playInputState.left = false;
      playInputState.right = false;
    };
  }, [playMode]);

  if (playMode === 'none') return null;

  const switchMode = (next: PlayMode) => {
    playInputState.rocketLaunched = false;
    playInputState.smashTriggered = false;
    playInputState.resetSignal += 1;
    setPlayMode(next);
  };

  return (
    <div className="pointer-events-none fixed bottom-4 left-1/2 z-30 flex -translate-x-1/2 flex-col items-center gap-2.5">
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
          onClick={() => switchMode('walk')}
          className={`flex h-10 items-center gap-1.5 rounded-xl px-3 text-xs font-extrabold transition active:scale-95 ${
            playMode === 'walk' ? 'bg-emerald-500 text-white shadow-sm' : 'bg-slate-100 text-slate-700'
          }`}
        >
          <Footprints className="h-4 w-4" />
          <span>공룡 걷기</span>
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

      {/* 모드별 전용 아이패드 컨트롤 패드 */}
      {playMode === 'drive' && (
        <div className="pointer-events-auto flex items-center gap-3 rounded-3xl border-2 border-white bg-white/90 px-4 py-2.5 shadow-2xl backdrop-blur-md">
          <button
            type="button"
            onPointerDown={() => (playInputState.left = true)}
            onPointerUp={() => (playInputState.left = false)}
            onPointerLeave={() => (playInputState.left = false)}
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
              className="flex h-14 w-16 items-center justify-center rounded-2xl bg-sky-500 text-white shadow-md active:scale-90"
            >
              <ArrowUp className="h-7 w-7" />
            </button>
            <button
              type="button"
              onPointerDown={() => (playInputState.backward = true)}
              onPointerUp={() => (playInputState.backward = false)}
              onPointerLeave={() => (playInputState.backward = false)}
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
            className="flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-100 text-sky-700 shadow active:scale-90 active:bg-sky-500 active:text-white"
          >
            <ArrowRight className="h-7 w-7" />
          </button>

          <button
            type="button"
            onClick={() => (playInputState.resetSignal += 1)}
            title="제자리로"
            className="ml-1 flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-600 active:scale-90"
          >
            <RotateCcw className="h-5 w-5" />
          </button>
        </div>
      )}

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
