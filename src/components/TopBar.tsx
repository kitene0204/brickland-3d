import React, { useState } from 'react';
import {
  Undo2,
  Redo2,
  Volume2,
  VolumeX,
  Trash2,
  RefreshCw,
  Blocks,
  BookOpen,
  Grid3X3,
} from 'lucide-react';
import { BOARD_SIZE_OPTIONS } from '../types/brick';
import { useBrickStore } from '../store/useBrickStore';

/**
 * 상단 툴바 컴포넌트
 * 조립도 미션, 바닥판 크기 선택(16/24/32), 되돌리기/다시하기, 턴테이블 회전, 소리, 전체 지우기를 제공합니다.
 */
export const TopBar: React.FC = () => {
  const boardSize = useBrickStore((s) => s.boardSize);
  const brickCount = useBrickStore((s) => s.bricks.length);
  const canUndo = useBrickStore((s) => s.past.length > 0);
  const canRedo = useBrickStore((s) => s.future.length > 0);
  const soundEnabled = useBrickStore((s) => s.soundEnabled);
  const autoRotate = useBrickStore((s) => s.autoRotate);
  const activeBlueprintId = useBrickStore((s) => s.activeBlueprintId);

  const setBoardSize = useBrickStore((s) => s.setBoardSize);
  const undo = useBrickStore((s) => s.undo);
  const redo = useBrickStore((s) => s.redo);
  const toggleSound = useBrickStore((s) => s.toggleSound);
  const toggleAutoRotate = useBrickStore((s) => s.toggleAutoRotate);
  const clearAll = useBrickStore((s) => s.clearAll);
  const openMissionModal = useBrickStore((s) => s.openMissionModal);

  const [confirmClear, setConfirmClear] = useState(false);
  const [sizeMenuOpen, setSizeMenuOpen] = useState(false);

  return (
    <>
      <header className="pointer-events-none fixed top-0 left-0 right-0 z-20 flex items-center justify-between gap-2 px-3 py-3 sm:px-5">
        {/* 왼쪽: 로고 + 조립도 미션 버튼 + 바닥판 크기 선택 */}
        <div className="pointer-events-auto flex items-center gap-2">
          <div className="flex items-center gap-2.5 rounded-2xl bg-white/90 px-3 py-2 shadow-lg backdrop-blur-md border-2 border-white">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-red-500 to-orange-500 text-white shadow-sm">
              <Blocks className="h-5 w-5" />
            </div>
            <div className="hidden leading-tight sm:block">
              <h1 className="text-base font-extrabold tracking-tight text-slate-800">
                브릭랜드 <span className="text-sky-600">3D</span>
              </h1>
              <p className="text-xs font-bold text-slate-500">
                내 브릭 <span className="text-orange-500">{brickCount}</span>개
              </p>
            </div>
          </div>

          {/* 조립도 미션 열기 버튼 */}
          <button
            type="button"
            onClick={openMissionModal}
            className={`flex h-12 items-center gap-1.5 rounded-2xl px-3.5 text-sm font-extrabold shadow-lg transition active:scale-95 border-2 border-white ${
              activeBlueprintId
                ? 'bg-gradient-to-r from-amber-400 to-orange-500 text-white'
                : 'bg-gradient-to-r from-sky-500 to-indigo-500 text-white hover:brightness-105'
            }`}
          >
            <BookOpen className="h-5 w-5" />
            <span>조립도</span>
          </button>

          {/* 바닥판 크기 선택 버튼 (16×16 / 24×24 / 32×32) */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setSizeMenuOpen((o) => !o)}
              title="레고 바닥판 크기 바꾸기"
              className="flex h-12 items-center gap-1.5 rounded-2xl bg-white/90 px-3 text-xs font-extrabold text-emerald-700 shadow-lg backdrop-blur-md border-2 border-white transition active:scale-95 hover:bg-emerald-50 sm:text-sm"
            >
              <Grid3X3 className="h-4 w-4 text-emerald-600" />
              <span>
                {boardSize}×{boardSize}
              </span>
            </button>

            {sizeMenuOpen && (
              <div className="absolute top-14 left-0 z-30 flex w-48 flex-col gap-1.5 rounded-2xl border-2 border-emerald-100 bg-white p-2 shadow-2xl">
                <p className="px-2 pt-0.5 text-[11px] font-extrabold text-slate-400">
                  레고 바닥판 크기 선택
                </p>
                {BOARD_SIZE_OPTIONS.map((opt) => {
                  const isCurrent = boardSize === opt.size;
                  return (
                    <button
                      key={opt.size}
                      type="button"
                      onClick={() => {
                        setBoardSize(opt.size);
                        setSizeMenuOpen(false);
                      }}
                      className={`flex items-center justify-between rounded-xl px-3 py-2.5 text-left text-xs font-extrabold transition active:scale-95 ${
                        isCurrent
                          ? 'bg-emerald-500 text-white shadow-sm'
                          : 'bg-slate-50 text-slate-700 hover:bg-emerald-50'
                      }`}
                    >
                      <span>{opt.label}</span>
                      <span className={isCurrent ? 'text-emerald-100' : 'text-slate-400'}>
                        {opt.desc}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* 오른쪽: 아이패드용 큼직한 액션 버튼들 (되돌리기 / 다시실행 한글 라벨 항상 표시!) */}
        <div className="pointer-events-auto flex items-center gap-1.5 rounded-2xl bg-white/95 p-1.5 shadow-lg backdrop-blur-md border-2 border-white">
          <button
            type="button"
            onClick={undo}
            disabled={!canUndo}
            title="되돌리기 (Ctrl+Z)"
            className={`flex h-11 items-center gap-1 rounded-xl px-2.5 text-xs font-extrabold transition active:scale-95 sm:px-3 sm:text-sm ${
              canUndo
                ? 'bg-sky-500 text-white shadow-sm hover:bg-sky-600'
                : 'bg-slate-100 text-slate-400 opacity-50'
            }`}
          >
            <Undo2 className="h-4 w-4 sm:h-5 sm:w-5" />
            <span>되돌리기</span>
          </button>

          <button
            type="button"
            onClick={redo}
            disabled={!canRedo}
            title="다시 실행 (Ctrl+Y)"
            className={`flex h-11 items-center gap-1 rounded-xl px-2.5 text-xs font-extrabold transition active:scale-95 sm:px-3 sm:text-sm ${
              canRedo
                ? 'bg-indigo-500 text-white shadow-sm hover:bg-indigo-600'
                : 'bg-slate-100 text-slate-400 opacity-50'
            }`}
          >
            <Redo2 className="h-4 w-4 sm:h-5 sm:w-5" />
            <span>다시실행</span>
          </button>

          <div className="mx-0.5 h-7 w-px bg-slate-200" />

          <button
            type="button"
            onClick={toggleAutoRotate}
            title="360도 자동 회전 감상"
            className={`flex h-11 items-center gap-1.5 rounded-xl px-3 font-bold transition active:scale-95 ${
              autoRotate
                ? 'bg-amber-400 text-slate-900 shadow-md ring-2 ring-amber-300'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <RefreshCw className={`h-5 w-5 ${autoRotate ? 'animate-spin' : ''}`} />
            <span className="hidden text-sm md:inline">
              {autoRotate ? '빙글빙글!' : '360°'}
            </span>
          </button>

          <button
            type="button"
            onClick={toggleSound}
            title={soundEnabled ? '소리 끄기' : '소리 켜기'}
            className={`flex h-11 w-11 items-center justify-center rounded-xl transition active:scale-95 ${
              soundEnabled
                ? 'bg-sky-100 text-sky-600'
                : 'bg-slate-100 text-slate-400'
            }`}
          >
            {soundEnabled ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5" />}
          </button>

          <button
            type="button"
            onClick={() => brickCount > 0 && setConfirmClear(true)}
            disabled={brickCount === 0}
            title="모두 치우기"
            className="flex h-11 w-11 items-center justify-center rounded-xl bg-rose-50 text-rose-500 transition active:scale-95 hover:bg-rose-100 disabled:opacity-35"
          >
            <Trash2 className="h-5 w-5" />
          </button>
        </div>
      </header>

      {/* 실수 방지용 '모두 치우기' 확인 모달 */}
      {confirmClear && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-3xl bg-white p-6 text-center shadow-2xl border-4 border-rose-100">
            <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-100 text-3xl">
              🧹
            </div>
            <h2 className="text-xl font-extrabold text-slate-800">
              정말 다 치울까요?
            </h2>
            <p className="mt-1.5 text-sm font-medium text-slate-500">
              지금까지 만든 브릭 {brickCount}개가 모두 정리돼요!
              <br />
              (치워도 &apos;되돌리기&apos;로 살릴 수 있어요)
            </p>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setConfirmClear(false)}
                className="h-12 rounded-2xl bg-slate-100 text-base font-bold text-slate-700 active:scale-95"
              >
                아니요
              </button>
              <button
                type="button"
                onClick={() => {
                  clearAll();
                  setConfirmClear(false);
                }}
                className="h-12 rounded-2xl bg-rose-500 text-base font-bold text-white shadow-md active:scale-95"
              >
                네, 치울게요!
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
