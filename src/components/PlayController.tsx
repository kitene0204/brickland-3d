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
  SlidersHorizontal,
  ChevronDown,
  ChevronUp,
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

const MODE_LABEL: Record<Exclude<PlayMode, 'none'>, string> = {
  alive: '✨ 살아움직임',
  drive: '🚗 운전하기',
  race: '🏁 레이스',
  walk: '🦕 공룡·피규어',
  rocket: '🚀 로켓 발사',
  smash: '💥 무너뜨리기',
};

/**
 * 만든 작품으로 직접 노는 '플레이 모드' 컨트롤러 UI!
 * 패들렛·아이패드처럼 화면이 작은 환경에서도 중앙 3D 레고 작품이 절대 가려지지 않도록,
 * - 모든 설정(모드/캐릭터/카메라/충돌/보호)은 우측 상단 접이식 슬림 패널에 모으고,
 * - 실제 조작 버튼(방향키·점프·크앙·빵빵·발사)만 우측 하단 모서리에 컴팩트하게 배치합니다!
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

  // 설정 드로어(모드·캐릭터 선택) 열림/접힘 상태 — 선택 후 쏙 접어 3D 화면을 100% 넓게!
  const [menuOpen, setMenuOpen] = useState(true);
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

  const switchMode = (next: PlayMode, autoCollapse = false) => {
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
    if (autoCollapse) {
      setMenuOpen(false);
    }
    setPlayMode(next);
  };

  const handleSelectActor = (actorId: string | null, isVehicle?: boolean) => {
    setSelectedPlayTargetId(actorId);
    if (actorId !== null && typeof isVehicle === 'boolean' && playMode !== 'race') {
      setPlayMode(isVehicle ? 'drive' : 'walk');
    }
    // 조종할 친구를 고르면 메뉴를 쏙 접어 3D 레고 화면을 넓게 보여줍니다!
    setMenuOpen(false);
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
  const currentActor = controllableActors.find((a) => a.id === selectedPlayTargetId);

  return (
    <div className="font-play">
      {/* 🏁 상단 중앙 얇은 1줄 상태 배지 (레이스 타이머 / 무너뜨리기 팁 / 보호 고르기 안내) */}
      {playMode === 'race' && (
        <div className="pointer-events-auto fixed top-16 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2 rounded-full border-2 border-[#FFD502] bg-slate-900/88 px-3.5 py-1.5 text-white shadow-xl backdrop-blur-md">
          <span className="flex items-center gap-1 text-xs font-extrabold text-amber-300">
            <Flag className="h-3.5 w-3.5" />
            {Math.min(raceHud.currentIndex, raceHud.total)}/{raceHud.total}
          </span>
          <span className="rounded-full bg-white/15 px-2 py-0.5 font-mono text-xs font-extrabold">
            ⏱️ {formatRaceTime(raceHud.elapsedMs)}
          </span>
          {raceHud.bestTimeMs !== null && (
            <span className="hidden text-[11px] font-bold text-emerald-300 sm:inline">
              🏆 {formatRaceTime(raceHud.bestTimeMs)}
            </span>
          )}
          {raceHud.finished && (
            <span className="rounded-full bg-emerald-500 px-2 py-0.5 text-[11px] font-extrabold text-white">
              🎉 완주!
            </span>
          )}
          <button
            type="button"
            onClick={() => {
              playInputState.raceResetSignal += 1;
            }}
            className="rounded-full bg-[#FFD502] px-2.5 py-0.5 text-[11px] font-extrabold text-slate-900 active:scale-95"
          >
            다시
          </button>
        </div>
      )}

      {playMode === 'smash' && (
        <div className="pointer-events-none fixed top-16 left-1/2 z-30 -translate-x-1/2 rounded-full bg-slate-900/80 px-3.5 py-1 text-[11px] font-extrabold text-amber-300 shadow backdrop-blur-md">
          🎯 원하는 곳을 터치/클릭하면 대포알이 펑!
        </div>
      )}

      {protectPickMode && (
        <div className="pointer-events-none fixed top-16 left-1/2 z-30 -translate-x-1/2 rounded-full bg-emerald-600/95 px-3.5 py-1 text-[11px] font-extrabold text-white shadow-lg">
          🛡️ 보호할 브릭을 화면에서 톡! 눌러주세요 ({protectedBrickIds.length}개 보호됨)
        </div>
      )}

      {/* ⚙️ 우측 상단 컴팩트 놀이 설정 드로어 (접으면 작은 알약 2개만 남아 중앙 3D 시야 100% 확보!) */}
      <aside className="pointer-events-none fixed top-16 right-3 z-30 flex flex-col items-end gap-1.5 sm:top-20 sm:right-4">
        {/* 항상 보이는 초컴팩트 상단 바: 현재 모드/대상 + 설정 열기/접기 + 조립으로 */}
        <div className="pointer-events-auto flex items-center gap-1 rounded-2xl border-2 border-[#FFD502] bg-white/93 p-1 shadow-xl backdrop-blur-md">
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            className="flex h-9 items-center gap-1.5 rounded-xl bg-slate-100 px-2.5 text-xs font-extrabold text-slate-800 transition hover:bg-amber-50 active:scale-95"
          >
            <SlidersHorizontal className="h-3.5 w-3.5 text-[#E3000B]" />
            <span>{MODE_LABEL[playMode]}</span>
            {currentActor && (playMode === 'drive' || playMode === 'walk' || playMode === 'race') && (
              <span className="max-w-[70px] truncate rounded-lg bg-[#FFD502]/40 px-1.5 py-0.5 text-[10px] text-slate-900">
                {currentActor.icon} {currentActor.label}
              </span>
            )}
            {menuOpen ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
          </button>

          <button
            type="button"
            onClick={() => switchMode('none')}
            title="조립 화면으로 돌아가기"
            className="flex h-9 items-center gap-1 rounded-xl bg-slate-800 px-2.5 text-xs font-extrabold text-white active:scale-95"
          >
            <X className="h-3.5 w-3.5" />
            <span>끝</span>
          </button>
        </div>

        {/* 펼쳤을 때만 나오는 우측 슬림 설정 카드 (중앙 레고 화면을 전혀 가리지 않음!) */}
        {menuOpen && (
          <div className="pointer-events-auto flex max-h-[54vh] w-[220px] flex-col gap-2 overflow-y-auto rounded-2xl border-2 border-white bg-white/95 p-2.5 shadow-2xl backdrop-blur-md no-scrollbar">
            {/* 1. 놀이 모드 6종 (2열 컴팩트 그리드) */}
            <div>
              <p className="mb-1 px-0.5 text-[10px] font-extrabold text-slate-400">
                🎮 놀이 고르기 (고르면 자동으로 접혀요)
              </p>
              <div className="grid grid-cols-2 gap-1">
                <button
                  type="button"
                  onClick={() => switchMode('alive', true)}
                  className={`flex h-8 items-center justify-center gap-1 rounded-xl px-1.5 text-[11px] font-extrabold transition active:scale-95 ${
                    playMode === 'alive'
                      ? 'bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white shadow-sm'
                      : 'bg-violet-50 text-violet-700 hover:bg-violet-100'
                  }`}
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>살아움직임</span>
                </button>

                <button
                  type="button"
                  onClick={() => switchMode('drive', true)}
                  className={`flex h-8 items-center justify-center gap-1 rounded-xl px-1.5 text-[11px] font-extrabold transition active:scale-95 ${
                    playMode === 'drive' ? 'bg-sky-500 text-white shadow-sm' : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  <Car className="h-3.5 w-3.5" />
                  <span>운전하기</span>
                </button>

                <button
                  type="button"
                  onClick={() => switchMode('race', true)}
                  className={`flex h-8 items-center justify-center gap-1 rounded-xl px-1.5 text-[11px] font-extrabold transition active:scale-95 ${
                    playMode === 'race' ? 'bg-amber-500 text-white shadow-sm' : 'bg-amber-50 text-amber-800'
                  }`}
                >
                  <Flag className="h-3.5 w-3.5" />
                  <span>레이스</span>
                </button>

                <button
                  type="button"
                  onClick={() => switchMode('walk', true)}
                  className={`flex h-8 items-center justify-center gap-1 rounded-xl px-1.5 text-[11px] font-extrabold transition active:scale-95 ${
                    playMode === 'walk' ? 'bg-emerald-500 text-white shadow-sm' : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  <Footprints className="h-3.5 w-3.5" />
                  <span>공룡·피규어</span>
                </button>

                <button
                  type="button"
                  onClick={() => switchMode('rocket', true)}
                  className={`flex h-8 items-center justify-center gap-1 rounded-xl px-1.5 text-[11px] font-extrabold transition active:scale-95 ${
                    playMode === 'rocket' ? 'bg-orange-500 text-white shadow-sm' : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  <Rocket className="h-3.5 w-3.5" />
                  <span>로켓 발사</span>
                </button>

                <button
                  type="button"
                  onClick={() => switchMode('smash', true)}
                  className={`flex h-8 items-center justify-center gap-1 rounded-xl px-1.5 text-[11px] font-extrabold transition active:scale-95 ${
                    playMode === 'smash' ? 'bg-rose-500 text-white shadow-sm' : 'bg-rose-50 text-rose-600'
                  }`}
                >
                  <Bomb className="h-3.5 w-3.5" />
                  <span>무너뜨리기</span>
                </button>
              </div>
            </div>

            {/* 2. 조종할 친구 선택 (운전·걷기·레이스) */}
            {(playMode === 'drive' || playMode === 'walk' || playMode === 'race') && (
              <div className="border-t border-slate-100 pt-2">
                <p className="mb-1 px-0.5 text-[10px] font-extrabold text-slate-400">
                  🎯 조종할 친구 (화면 터치도 가능!)
                </p>
                <div className="flex flex-wrap gap-1">
                  <button
                    type="button"
                    onClick={() => handleSelectActor(null)}
                    className={`flex h-7 items-center gap-1 rounded-lg px-2 text-[11px] font-extrabold transition active:scale-95 ${
                      selectedPlayTargetId === null
                        ? 'bg-[#E3000B] text-white shadow-sm'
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
                        className={`flex h-7 items-center gap-1 rounded-lg px-2 text-[11px] font-extrabold transition active:scale-95 ${
                          isSelected
                            ? 'bg-[#FFD502] text-slate-900 shadow-sm ring-1 ring-[#E3000B]'
                            : 'bg-slate-100 text-slate-700 hover:bg-amber-50'
                        }`}
                      >
                        <span>{actor.icon}</span>
                        <span className="max-w-[90px] truncate">{actor.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 3. 빠른 보조 옵션 (카메라 / 충돌 / 안부서지게 보호) */}
            <div className="flex flex-wrap gap-1 border-t border-slate-100 pt-2">
              {(playMode === 'drive' || playMode === 'walk' || playMode === 'race') && (
                <>
                  <button
                    type="button"
                    onClick={handleToggleFollowCam}
                    className={`flex h-8 flex-1 items-center justify-center gap-1 rounded-xl px-2 text-[11px] font-extrabold transition active:scale-95 ${
                      followCamOn
                        ? 'bg-indigo-600 text-white shadow-sm'
                        : 'bg-slate-100 text-slate-700 hover:bg-indigo-50'
                    }`}
                  >
                    <Video className="h-3.5 w-3.5" />
                    <span>{followCamOn ? '카메라 ON' : '따라가기'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleToggleCollision}
                    className={`flex h-8 flex-1 items-center justify-center gap-1 rounded-xl px-2 text-[11px] font-extrabold transition active:scale-95 ${
                      collisionOn
                        ? 'bg-orange-500 text-white shadow-sm'
                        : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    <ShieldAlert className="h-3.5 w-3.5" />
                    <span>충돌 {collisionOn ? 'ON' : 'OFF'}</span>
                  </button>
                </>
              )}

              <div className="flex w-full gap-1">
                <button
                  type="button"
                  onClick={toggleProtectPickMode}
                  className={`flex h-8 flex-1 items-center justify-center gap-1 rounded-xl px-2 text-[11px] font-extrabold transition active:scale-95 ${
                    protectPickMode
                      ? 'bg-emerald-600 text-white shadow-sm'
                      : protectedBrickIds.length > 0
                        ? 'bg-emerald-50 text-emerald-700'
                        : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>
                    {protectPickMode
                      ? `보호 선택 (${protectedBrickIds.length})`
                      : protectedBrickIds.length > 0
                        ? `보호됨 ${protectedBrickIds.length}개`
                        : '안부서지게 보호'}
                  </span>
                </button>
                {protectedBrickIds.length > 0 && (
                  <button
                    type="button"
                    onClick={clearProtectedBricks}
                    className="h-8 rounded-xl bg-rose-50 px-2 text-[11px] font-extrabold text-rose-600 active:scale-95"
                  >
                    해제
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </aside>

      {/* 🕹️ 우측 하단 모서리 전용 조작 버튼 패드 (중앙 레고 화면 절대 안 가림!) */}
      <div className="pointer-events-none fixed right-3 bottom-3 z-30 sm:right-4 sm:bottom-4">
        {/* ✨ 살아 움직이기 */}
        {playMode === 'alive' && (
          <div className="pointer-events-auto flex flex-col items-end gap-1.5 rounded-2xl border-2 border-violet-200 bg-white/90 p-2 shadow-2xl backdrop-blur-md">
            <button
              type="button"
              onClick={() => {
                const next = !aliveMoveBuild;
                playInputState.aliveMoveBuild = next;
                setAliveMoveBuild(next);
              }}
              className={`flex h-9 w-full items-center justify-center gap-1 rounded-xl px-3 text-xs font-extrabold transition active:scale-95 ${
                aliveMoveBuild
                  ? 'bg-emerald-500 text-white shadow-sm'
                  : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
              }`}
            >
              <span>🦕</span>
              <span>{aliveMoveBuild ? '만든 공룡 걷는 중!' : '만든 공룡도 걷기'}</span>
            </button>

            <div className="flex items-center gap-1">
              {[
                { val: 0.6, label: '🐢' },
                { val: 1, label: '⚡' },
                { val: 1.65, label: '🚀' },
              ].map((sp) => (
                <button
                  key={sp.val}
                  type="button"
                  onClick={() => {
                    playInputState.aliveSpeed = sp.val;
                    setAliveSpeed(sp.val);
                  }}
                  className={`h-9 w-10 rounded-xl text-sm font-extrabold transition active:scale-95 ${
                    aliveSpeed === sp.val
                      ? 'bg-violet-600 text-white shadow-sm'
                      : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  {sp.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => (playInputState.resetSignal += 1)}
                title="모두 제자리로"
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-slate-600 active:scale-90"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {/* 🚗 운전하기 & 🏁 레이스 — 우측 하단 컴팩트 방향키 + 빵빵! */}
        {isDriveLike && (
          <div className="pointer-events-auto flex flex-col items-end gap-1.5 rounded-3xl border-2 border-white bg-white/85 p-2 shadow-2xl backdrop-blur-md">
            <div className="flex w-full items-center justify-between gap-1.5">
              <button
                type="button"
                onClick={() => playHornSound(soundEnabled)}
                title="자동차 경적 울리기 (단축키 H)"
                className="flex h-9 flex-1 items-center justify-center gap-1 rounded-xl bg-[#FFD502] px-2.5 text-xs font-extrabold text-slate-900 shadow-sm active:scale-90"
              >
                <Volume2 className="h-3.5 w-3.5" />
                <span>빵빵!</span>
              </button>
              <button
                type="button"
                onClick={() => (playInputState.resetSignal += 1)}
                title="모두 제자리로"
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-slate-600 active:scale-90"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onPointerDown={() => (playInputState.left = true)}
                onPointerUp={() => (playInputState.left = false)}
                onPointerLeave={() => (playInputState.left = false)}
                onPointerCancel={() => (playInputState.left = false)}
                className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-100 text-sky-700 shadow active:scale-90 active:bg-sky-500 active:text-white"
              >
                <ArrowLeft className="h-6 w-6" />
              </button>

              <div className="flex flex-col gap-1.5">
                <button
                  type="button"
                  onPointerDown={() => (playInputState.forward = true)}
                  onPointerUp={() => (playInputState.forward = false)}
                  onPointerLeave={() => (playInputState.forward = false)}
                  onPointerCancel={() => (playInputState.forward = false)}
                  className="flex h-12 w-13 items-center justify-center rounded-2xl bg-sky-500 text-white shadow-md active:scale-90"
                >
                  <ArrowUp className="h-6 w-6" />
                </button>
                <button
                  type="button"
                  onPointerDown={() => (playInputState.backward = true)}
                  onPointerUp={() => (playInputState.backward = false)}
                  onPointerLeave={() => (playInputState.backward = false)}
                  onPointerCancel={() => (playInputState.backward = false)}
                  className="flex h-10 w-13 items-center justify-center rounded-2xl bg-sky-100 text-sky-700 shadow active:scale-90 active:bg-sky-500 active:text-white"
                >
                  <ArrowDown className="h-5 w-5" />
                </button>
              </div>

              <button
                type="button"
                onPointerDown={() => (playInputState.right = true)}
                onPointerUp={() => (playInputState.right = false)}
                onPointerLeave={() => (playInputState.right = false)}
                onPointerCancel={() => (playInputState.right = false)}
                className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-100 text-sky-700 shadow active:scale-90 active:bg-sky-500 active:text-white"
              >
                <ArrowRight className="h-6 w-6" />
              </button>
            </div>
          </div>
        )}

        {/* 🦕 공룡·피규어 — 우측 하단 컴팩트 방향키 + 점프/크앙/자동 */}
        {playMode === 'walk' && (
          <div className="pointer-events-auto flex flex-col items-end gap-1.5 rounded-3xl border-2 border-emerald-200 bg-white/88 p-2 shadow-2xl backdrop-blur-md">
            <div className="flex w-full items-center gap-1">
              <button
                type="button"
                onClick={() => (playInputState.jumpSignal += 1)}
                className="flex h-9 flex-1 items-center justify-center gap-0.5 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 px-2 text-xs font-extrabold text-white shadow-sm active:scale-90"
              >
                <span>🦘</span>
                <span>점프</span>
              </button>
              <button
                type="button"
                onClick={handleDinoRoar}
                className="flex h-9 flex-1 items-center justify-center gap-0.5 rounded-xl bg-gradient-to-r from-rose-500 to-red-600 px-2 text-xs font-extrabold text-white shadow-sm active:scale-90"
              >
                <span>🦖</span>
                <span>크앙</span>
              </button>
              <button
                type="button"
                onClick={handleToggleAutoWalk}
                title="자동 산책 켜기/끄기"
                className={`flex h-9 w-9 items-center justify-center rounded-xl text-sm font-extrabold transition active:scale-95 ${
                  autoWalkOn ? 'bg-emerald-500 text-white shadow-sm' : 'bg-slate-100 text-slate-600'
                }`}
              >
                🐾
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

            <div className="flex items-center gap-1.5">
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
                className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700 shadow active:scale-90 active:bg-emerald-500 active:text-white"
              >
                <ArrowLeft className="h-6 w-6" />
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
                  className="flex h-12 w-13 items-center justify-center rounded-2xl bg-emerald-500 text-white shadow-md active:scale-90"
                >
                  <ArrowUp className="h-6 w-6" />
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
                  className="flex h-10 w-13 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700 shadow active:scale-90 active:bg-emerald-500 active:text-white"
                >
                  <ArrowDown className="h-5 w-5" />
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
                className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700 shadow active:scale-90 active:bg-emerald-500 active:text-white"
              >
                <ArrowRight className="h-6 w-6" />
              </button>
            </div>
          </div>
        )}

        {/* 🚀 로켓 발사 */}
        {playMode === 'rocket' && (
          <div className="pointer-events-auto flex items-center gap-1.5 rounded-2xl border-2 border-white bg-white/92 p-2 shadow-2xl">
            <button
              type="button"
              onClick={() => {
                playInputState.rocketLaunched = true;
              }}
              className="flex h-12 items-center gap-1.5 rounded-xl bg-gradient-to-r from-orange-500 to-red-500 px-4 text-sm font-extrabold text-white shadow-md active:scale-95"
            >
              <Rocket className="h-5 w-5" />
              <span>로켓 발사! 🚀</span>
            </button>
            <button
              type="button"
              onClick={() => {
                playInputState.rocketLaunched = false;
                playInputState.resetSignal += 1;
              }}
              className="flex h-12 items-center gap-1 rounded-xl bg-slate-100 px-3 text-xs font-extrabold text-slate-700 active:scale-95"
            >
              <RotateCcw className="h-4 w-4" />
              <span>착륙</span>
            </button>
          </div>
        )}

        {/* 💥 무너뜨리기 */}
        {playMode === 'smash' && (
          <div className="pointer-events-auto flex items-center gap-1.5 rounded-2xl border-2 border-white bg-white/92 p-2 shadow-2xl">
            <button
              type="button"
              onClick={() => {
                playInputState.smashTriggered = true;
              }}
              className="flex h-12 items-center gap-1.5 rounded-xl bg-gradient-to-r from-rose-500 to-red-600 px-3.5 text-xs font-extrabold text-white shadow-md active:scale-95"
            >
              <Bomb className="h-4 w-4" />
              <span>💥 전체 발사!</span>
            </button>
            <button
              type="button"
              onClick={() => {
                playInputState.smashTriggered = false;
                playInputState.cannonShots = [];
                playInputState.resetSignal += 1;
              }}
              className="flex h-12 items-center gap-1 rounded-xl bg-emerald-500 px-3 text-xs font-extrabold text-white shadow-sm active:scale-95"
            >
              <RotateCcw className="h-4 w-4" />
              <span>✨ 복구</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
