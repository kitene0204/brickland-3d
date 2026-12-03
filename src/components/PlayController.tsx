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
  Video,
  Flag,
  Volume2,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { getBrickType, type PlayMode } from '../types/brick';
import { useBrickStore } from '../store/useBrickStore';
import {
  followCameraTarget,
  isControllableActor,
  isVehicleBrick,
  playInputState,
  raceRuntime,
} from '../utils/playState';
import { playHornSound, stopEngineSound } from '../utils/sound';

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

function formatRaceTime(ms: number): string {
  const sec = ms / 1000;
  return `${sec.toFixed(1)}초`;
}

/**
 * 만든 작품으로 직접 노는 '플레이 모드' 컨트롤러 UI!
 * - 🚗 운전하기: 부드러운 가속·미끄러짐 + 경적(빵빵!) + 따라가는 카메라 + 브릭 충돌!
 * - 🏁 레이스: 5개 체크포인트 링을 통과하는 타임어택 미션!
 * - 🦕 공룡·피규어: 쿵쾅쿵쾅 걷기 + 점프! + 크앙! + 자동 산책!
 * - 🚀 로켓 발사: 불꽃을 뿜으며 하늘 높이 솟구치는 로켓 발사!
 * - 💥 무너뜨리기: 마우스 왼쪽 클릭 지점에서 대포알 발사 + 전체 무너뜨리기!
 */
export const PlayController: React.FC = () => {
  const bricks = useBrickStore((s) => s.bricks);
  const playMode = useBrickStore((s) => s.playMode);
  const selectedPlayTargetId = useBrickStore((s) => s.selectedPlayTargetId);
  const protectedBrickIds = useBrickStore((s) => s.protectedBrickIds);
  const protectPickMode = useBrickStore((s) => s.protectPickMode);
  const soundEnabled = useBrickStore((s) => s.soundEnabled);
  const setPlayMode = useBrickStore((s) => s.setPlayMode);
  const setSelectedPlayTargetId = useBrickStore((s) => s.setSelectedPlayTargetId);
  const toggleProtectPickMode = useBrickStore((s) => s.toggleProtectPickMode);
  const clearProtectedBricks = useBrickStore((s) => s.clearProtectedBricks);

  const [autoWalkOn, setAutoWalkOn] = useState(false);
  const [followCamOn, setFollowCamOn] = useState(false);
  const [collisionOn, setCollisionOn] = useState(true);
  const [aliveSpeed, setAliveSpeed] = useState<number>(1);
  const [aliveMoveBuild, setAliveMoveBuild] = useState(false);
  const [raceHud, setRaceHud] = useState({
    elapsedMs: 0,
    currentIndex: 0,
    total: 5,
    finished: false,
    bestTimeMs: raceRuntime.bestTimeMs,
  });

  // 바닥판에 세팅된 조종 가능 피규어·자동차 목록 생성
  const controllableActors = useMemo(() => {
    const counts = new Map<string, number>();
    const raw = bricks
      .map((b) => ({ brick: b, type: getBrickType(b.typeId) }))
      .filter(({ brick }) => isControllableActor(brick.typeId));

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

  // 레이스 모드 타이머 UI 주기적 갱신 (100ms 간격)
  useEffect(() => {
    if (playMode !== 'race') return;
    const timer = window.setInterval(() => {
      setRaceHud({
        elapsedMs: raceRuntime.elapsedMs,
        currentIndex: raceRuntime.currentIndex,
        total: raceRuntime.totalCheckpoints,
        finished: raceRuntime.finished,
        bestTimeMs: raceRuntime.bestTimeMs,
      });
    }, 100);
    return () => window.clearInterval(timer);
  }, [playMode]);

  // PC 키보드(화살표 / WASD / 스페이스바 점프 / E 포효 / H 경적 / C 따라가는 카메라) 지원
  useEffect(() => {
    if (playMode !== 'drive' && playMode !== 'walk' && playMode !== 'race') {
      stopEngineSound();
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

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
      if ((playMode === 'drive' || playMode === 'race') && (e.key === 'h' || e.key === 'H')) {
        playHornSound(soundEnabled);
      }
      if (e.key === 'c' || e.key === 'C') {
        const next = !followCameraTarget.enabled;
        followCameraTarget.enabled = next;
        playInputState.followCamera = next;
        setFollowCamOn(next);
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
      stopEngineSound();
    };
  }, [playMode, soundEnabled]);

  if (playMode === 'none') return null;

  const switchMode = (next: PlayMode) => {
    playInputState.rocketLaunched = false;
    playInputState.smashTriggered = false;
    playInputState.autoWalk = false;
    playInputState.cannonShots = [];
    setAutoWalkOn(false);
    stopEngineSound();

    if (next === 'none' || next === 'rocket' || next === 'smash') {
      followCameraTarget.enabled = false;
      followCameraTarget.active = false;
      playInputState.followCamera = false;
      setFollowCamOn(false);
      playInputState.resetSignal += 1;
    }
    if (next === 'race') {
      playInputState.raceResetSignal += 1;
    }
    setPlayMode(next);
  };

  const handleSelectActor = (actorId: string | null, isVehicle?: boolean) => {
    setSelectedPlayTargetId(actorId);
    if (actorId !== null && typeof isVehicle === 'boolean' && playMode !== 'race') {
      setPlayMode(isVehicle ? 'drive' : 'walk');
    }
  };

  const handleToggleFollowCam = () => {
    const next = !followCamOn;
    followCameraTarget.enabled = next;
    playInputState.followCamera = next;
    setFollowCamOn(next);
  };

  const handleToggleCollision = () => {
    const next = !collisionOn;
    playInputState.collisionEnabled = next;
    setCollisionOn(next);
  };

  const handleDinoRoar = () => {
    playInputState.roarSignal += 1;
    if (soundEnabled) playDinoRoarSound();
  };

  const handleToggleAutoWalk = () => {
    const next = !autoWalkOn;
    playInputState.autoWalk = next;
    setAutoWalkOn(next);
  };

  const isDriveLike = playMode === 'drive' || playMode === 'race';

  return (
    <div className="font-play pointer-events-none fixed bottom-4 left-1/2 z-30 flex max-w-[95vw] -translate-x-1/2 flex-col items-center gap-2">
      {/* 🏁 레이스 미션 상단 HUD 배지 */}
      {playMode === 'race' && (
        <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-2.5 rounded-2xl border-2 border-amber-300 bg-slate-900/90 px-4 py-2 text-white shadow-2xl backdrop-blur-md">
          <span className="flex items-center gap-1 text-sm font-extrabold text-amber-300">
            <Flag className="h-4 w-4" />
            체크포인트 {Math.min(raceHud.currentIndex, raceHud.total)} / {raceHud.total}
          </span>
          <span className="rounded-xl bg-white/15 px-2.5 py-0.5 font-mono text-sm font-extrabold">
            ⏱️ {formatRaceTime(raceHud.elapsedMs)}
          </span>
          {raceHud.bestTimeMs !== null && (
            <span className="text-xs font-bold text-emerald-300">
              🏆 최고 {formatRaceTime(raceHud.bestTimeMs)}
            </span>
          )}
          {raceHud.finished && (
            <span className="rounded-xl bg-emerald-500 px-2.5 py-0.5 text-xs font-extrabold text-white">
              🎉 완주 성공!
            </span>
          )}
          <button
            type="button"
            onClick={() => {
              playInputState.raceResetSignal += 1;
            }}
            className="rounded-xl bg-amber-400 px-2.5 py-1 text-xs font-extrabold text-slate-900 active:scale-95"
          >
            다시 달리기
          </button>
        </div>
      )}

      {/* 🎯 조종할 피규어 / 자동차 / 전체 작품 선택 바 + 따라가는 카메라 / 충돌 토글 */}
      {(playMode === 'drive' || playMode === 'walk' || playMode === 'race') && (
        <div className="pointer-events-auto flex max-w-[92vw] items-center gap-1.5 overflow-x-auto rounded-2xl border-2 border-[#FFD502] bg-white/95 px-2.5 py-1.5 shadow-xl backdrop-blur-md no-scrollbar">
          <span className="shrink-0 px-1 text-[11px] font-extrabold text-slate-500">
            🎯 조종:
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

          <div className="mx-0.5 h-6 w-px shrink-0 bg-slate-200" />

          {/* 🎥 따라가는 3인칭 카메라 토글 */}
          <button
            type="button"
            onClick={handleToggleFollowCam}
            title="자동차·피규어 뒤를 따라가는 3인칭 시점 (단축키 C)"
            className={`flex h-9 shrink-0 items-center gap-1 rounded-xl px-2.5 text-xs font-extrabold transition active:scale-95 ${
              followCamOn
                ? 'bg-indigo-600 text-white shadow-sm ring-2 ring-indigo-200'
                : 'bg-slate-100 text-slate-700 hover:bg-indigo-50'
            }`}
          >
            <Video className="h-3.5 w-3.5" />
            <span>{followCamOn ? '따라가기 ON' : '따라가는 카메라'}</span>
          </button>

          {/* 🧱 브릭 충돌 ON/OFF */}
          <button
            type="button"
            onClick={handleToggleCollision}
            title="다른 브릭에 부딪히면 팡! 날아가게 하기"
            className={`flex h-9 shrink-0 items-center gap-1 rounded-xl px-2.5 text-xs font-extrabold transition active:scale-95 ${
              collisionOn
                ? 'bg-orange-500 text-white shadow-sm'
                : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
            }`}
          >
            <ShieldAlert className="h-3.5 w-3.5" />
            <span>충돌 {collisionOn ? 'ON' : 'OFF'}</span>
          </button>
        </div>
      )}

      {/* 상단 플레이 모드 선택 바 */}
      <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-1.5 rounded-2xl border-2 border-white bg-white/95 p-1.5 shadow-2xl backdrop-blur-md">
        <button
          type="button"
          onClick={() => switchMode('alive')}
          className={`flex h-10 items-center gap-1.5 rounded-xl px-3 text-xs font-extrabold transition active:scale-95 ${
            playMode === 'alive'
              ? 'bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white shadow-sm'
              : 'bg-violet-50 text-violet-700 hover:bg-violet-100'
          }`}
        >
          <Sparkles className="h-4 w-4" />
          <span>살아 움직이기</span>
        </button>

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
          onClick={() => switchMode('race')}
          className={`flex h-10 items-center gap-1.5 rounded-xl px-3 text-xs font-extrabold transition active:scale-95 ${
            playMode === 'race' ? 'bg-amber-500 text-white shadow-sm' : 'bg-amber-50 text-amber-800'
          }`}
        >
          <Flag className="h-4 w-4" />
          <span>레이스</span>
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

        {/* 🛡️ 부서지지 않게 보호할 브릭 클릭 선택 토글 */}
        <button
          type="button"
          onClick={toggleProtectPickMode}
          title="3D 화면에서 부서지지 않았으면 하는 브릭을 클릭해 보호하세요!"
          className={`flex h-10 items-center gap-1 rounded-xl px-3 text-xs font-extrabold transition active:scale-95 ${
            protectPickMode
              ? 'bg-emerald-600 text-white shadow-sm ring-2 ring-emerald-200'
              : protectedBrickIds.length > 0
                ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                : 'bg-slate-100 text-slate-700 hover:bg-emerald-50'
          }`}
        >
          <ShieldCheck className="h-4 w-4" />
          <span>
            {protectPickMode
              ? `보호 고르는 중 (${protectedBrickIds.length})`
              : protectedBrickIds.length > 0
                ? `보호됨 ${protectedBrickIds.length}`
                : '안부서지게 보호'}
          </span>
        </button>

        {protectedBrickIds.length > 0 && (
          <button
            type="button"
            onClick={clearProtectedBricks}
            title="모든 보호 해제"
            className="h-10 rounded-xl bg-slate-100 px-2 text-[11px] font-extrabold text-slate-500 hover:bg-rose-50 hover:text-rose-600 active:scale-95"
          >
            해제
          </button>
        )}

        <button
          type="button"
          onClick={() => switchMode('none')}
          className="flex h-10 items-center gap-1 rounded-xl bg-slate-800 px-3 text-xs font-extrabold text-white active:scale-95"
        >
          <X className="h-4 w-4" />
          <span>조립으로</span>
        </button>
      </div>

      {/* ✨ 살아 움직이기 (모든 자동차·피규어 + 직접 만든 공룡/작품 자율 애니메이션!) */}
      {playMode === 'alive' && (
        <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-2 rounded-3xl border-2 border-violet-200 bg-white/95 px-4 py-2.5 shadow-2xl backdrop-blur-md">
          <span className="text-xs font-extrabold text-violet-700">
            ✨ {controllableActors.length > 0
              ? `자동차·피규어 ${controllableActors.length}명이 움직여요!`
              : '아래 버튼으로 만든 공룡·작품을 움직여 보세요!'}
          </span>

          <button
            type="button"
            onClick={() => {
              const next = !aliveMoveBuild;
              playInputState.aliveMoveBuild = next;
              setAliveMoveBuild(next);
            }}
            className={`flex h-9 items-center gap-1 rounded-xl px-3 text-xs font-extrabold transition active:scale-95 ${
              aliveMoveBuild
                ? 'bg-emerald-500 text-white shadow-sm ring-2 ring-emerald-200'
                : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
            }`}
          >
            <span>🦕</span>
            <span>{aliveMoveBuild ? '만든 공룡·작품 걷는 중!' : '만든 공룡·작품도 움직이기'}</span>
          </button>

          <div className="h-6 w-px bg-slate-200" />

          <div className="flex items-center gap-1">
            {[
              { val: 0.6, label: '🐢 느리게' },
              { val: 1, label: '⚡ 보통' },
              { val: 1.65, label: '🚀 신나게' },
            ].map((sp) => (
              <button
                key={sp.val}
                type="button"
                onClick={() => {
                  playInputState.aliveSpeed = sp.val;
                  setAliveSpeed(sp.val);
                }}
                className={`h-9 rounded-xl px-2.5 text-xs font-extrabold transition active:scale-95 ${
                  aliveSpeed === sp.val
                    ? 'bg-violet-600 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-700 hover:bg-violet-50'
                }`}
              >
                {sp.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => (playInputState.resetSignal += 1)}
            title="모두 제자리로"
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-slate-600 active:scale-90"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* 🚗 운전하기 & 🏁 레이스 전용 컨트롤 패드 (가속/드리프트 + 경적!) */}
      {isDriveLike && (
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

          <div className="h-12 w-px bg-slate-200" />

          {/* 📯 경적(빵빵!) 버튼 */}
          <button
            type="button"
            onClick={() => playHornSound(soundEnabled)}
            title="자동차 경적 울리기 (단축키 H)"
            className="flex h-12 items-center gap-1 rounded-2xl bg-amber-400 px-3 text-xs font-extrabold text-slate-900 shadow-md active:scale-90"
          >
            <Volume2 className="h-4 w-4" />
            <span>빵빵!</span>
          </button>

          <button
            type="button"
            onClick={() => (playInputState.resetSignal += 1)}
            title="모두 제자리로"
            className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-600 active:scale-90"
          >
            <RotateCcw className="h-5 w-5" />
          </button>
        </div>
      )}

      {/* 🦕 공룡·피규어 직접 조종 패드 */}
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

      {/* 💥 무너뜨리기 컨트롤 (마우스 왼쪽 클릭 지점 대포알 발사 지원!) */}
      {playMode === 'smash' && (
        <div className="pointer-events-auto flex flex-col items-center gap-1.5">
          <div className="rounded-full bg-slate-900/80 px-3.5 py-1 text-xs font-extrabold text-amber-300 shadow backdrop-blur-md">
            🎯 화면에서 원하는 곳을 왼쪽 클릭하면 그 지점에서 대포알이 펑! 발사돼요!
          </div>
          <div className="flex items-center gap-2.5 rounded-3xl border-2 border-white bg-white/95 p-2.5 shadow-2xl">
            <button
              type="button"
              onClick={() => {
                playInputState.smashTriggered = true;
              }}
              className="flex h-14 items-center gap-2 rounded-2xl bg-gradient-to-r from-rose-500 to-red-600 px-5 text-sm font-extrabold text-white shadow-lg active:scale-95 sm:text-base"
            >
              <Bomb className="h-5 w-5" />
              <span>💥 전체 대포알 발사!</span>
            </button>
            <button
              type="button"
              onClick={() => {
                playInputState.smashTriggered = false;
                playInputState.cannonShots = [];
                playInputState.resetSignal += 1;
              }}
              className="flex h-14 items-center gap-1.5 rounded-2xl bg-emerald-500 px-4 text-sm font-extrabold text-white shadow-md active:scale-95"
            >
              <RotateCcw className="h-5 w-5" />
              <span>마법 복구!</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
