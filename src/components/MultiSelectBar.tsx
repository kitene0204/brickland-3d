import React from 'react';
import {
  ArrowUp,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ChevronUp,
  ChevronDown,
  Copy,
  Trash2,
  CheckSquare,
  X,
  Group,
} from 'lucide-react';
import { useBrickStore } from '../store/useBrickStore';

/**
 * 다중 선택('선택' 도구) 모드에서 선택한 여러 브릭을
 * 한꺼번에 상하좌우·높이 이동 / 통째로 복사 / 일괄 삭제하는 플로팅 컨트롤 바!
 */
export const MultiSelectBar: React.FC = () => {
  const toolMode = useBrickStore((s) => s.toolMode);
  const playMode = useBrickStore((s) => s.playMode);
  const selectedBrickIds = useBrickStore((s) => s.selectedBrickIds);
  const brickCount = useBrickStore((s) => s.bricks.length);

  const selectAllBricks = useBrickStore((s) => s.selectAllBricks);
  const clearSelectedBricks = useBrickStore((s) => s.clearSelectedBricks);
  const moveSelectedBricks = useBrickStore((s) => s.moveSelectedBricks);
  const smartDuplicateBricks = useBrickStore((s) => s.smartDuplicateBricks);
  const toggleGroupSelectedBricks = useBrickStore((s) => s.toggleGroupSelectedBricks);
  const deleteSelectedBricks = useBrickStore((s) => s.deleteSelectedBricks);

  if (playMode !== 'none' || toolMode !== 'select') return null;

  const count = selectedBrickIds.length;

  return (
    <div className="pointer-events-none fixed bottom-4 left-1/2 z-30 flex max-w-[94vw] -translate-x-1/2 flex-col items-center gap-2">
      <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-2 rounded-3xl border-2 border-sky-300 bg-white/95 px-3.5 py-2.5 shadow-2xl backdrop-blur-md">
        {/* 선택 개수 & 전체선택/해제 */}
        <div className="flex items-center gap-1.5">
          <span className="rounded-xl bg-sky-100 px-2.5 py-1.5 text-xs font-extrabold text-sky-800">
            ✨ {count}개 선택됨
          </span>
          <button
            type="button"
            onClick={selectAllBricks}
            disabled={brickCount === 0}
            className="flex h-9 items-center gap-1 rounded-xl bg-slate-100 px-2.5 text-xs font-extrabold text-slate-700 hover:bg-slate-200 active:scale-95 disabled:opacity-40"
          >
            <CheckSquare className="h-3.5 w-3.5" />
            <span>전체</span>
          </button>
          {count > 0 && (
            <button
              type="button"
              onClick={clearSelectedBricks}
              className="flex h-9 items-center gap-0.5 rounded-xl bg-slate-100 px-2 text-xs font-extrabold text-slate-500 hover:bg-slate-200 active:scale-95"
            >
              <X className="h-3.5 w-3.5" />
              <span>해제</span>
            </button>
          )}
        </div>

        {count === 0 ? (
          <span className="text-xs font-bold text-slate-500">
            3D 화면에서 옮기거나 복사할 브릭들을 톡톡 눌러 고르세요!
          </span>
        ) : (
          <>
            <div className="h-7 w-px bg-slate-200" />

            {/* 한꺼번에 이동 패드 (전후좌우 + 위/아래) */}
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => moveSelectedBricks(-1, 0, 0)}
                title="왼쪽으로 1칸 이동"
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-50 text-sky-700 hover:bg-sky-500 hover:text-white active:scale-90"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => moveSelectedBricks(0, 0, -1)}
                title="뒤쪽으로 1칸 이동"
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-50 text-sky-700 hover:bg-sky-500 hover:text-white active:scale-90"
              >
                <ArrowUp className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => moveSelectedBricks(0, 0, 1)}
                title="앞쪽으로 1칸 이동"
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-50 text-sky-700 hover:bg-sky-500 hover:text-white active:scale-90"
              >
                <ArrowDown className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => moveSelectedBricks(1, 0, 0)}
                title="오른쪽으로 1칸 이동"
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-50 text-sky-700 hover:bg-sky-500 hover:text-white active:scale-90"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => moveSelectedBricks(0, 1, 0)}
                title="1층 위로 올리기"
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-50 text-amber-700 hover:bg-amber-500 hover:text-white active:scale-90"
              >
                <ChevronUp className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => moveSelectedBricks(0, -1, 0)}
                title="1층 아래로 내리기"
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-50 text-amber-700 hover:bg-amber-500 hover:text-white active:scale-90"
              >
                <ChevronDown className="h-4 w-4" />
              </button>
            </div>

            <div className="h-7 w-px bg-slate-200" />

            {/* 한꺼번에 복제(Ctrl+D) & 그룹 묶기(Ctrl+G) & 삭제 */}
            <button
              type="button"
              onClick={smartDuplicateBricks}
              title="행동 복제 (Ctrl+D)"
              className="flex h-9 items-center gap-1 rounded-xl bg-gradient-to-r from-violet-500 to-purple-600 px-3 text-xs font-extrabold text-white shadow-sm active:scale-95"
            >
              <Copy className="h-3.5 w-3.5" />
              <span>복제 (Ctrl+D)</span>
            </button>

            {count >= 2 && (
              <button
                type="button"
                onClick={toggleGroupSelectedBricks}
                title="선택한 브릭 그룹 묶기/해제 (Ctrl+G)"
                className="flex h-9 items-center gap-1 rounded-xl bg-amber-400 px-3 text-xs font-extrabold text-slate-900 shadow-sm active:scale-95"
              >
                <Group className="h-3.5 w-3.5" />
                <span>그룹 (Ctrl+G)</span>
              </button>
            )}

            <button
              type="button"
              onClick={deleteSelectedBricks}
              className="flex h-9 items-center gap-1 rounded-xl bg-rose-50 px-2.5 text-xs font-extrabold text-rose-600 hover:bg-rose-500 hover:text-white active:scale-95"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>삭제</span>
            </button>
          </>
        )}
      </div>
    </div>
  );
};
