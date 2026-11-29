import React from 'react';
import { Sparkles } from 'lucide-react';
import { BRICK_CATALOG, BRICK_COLORS, type BrickType } from '../types/brick';
import { useBrickStore } from '../store/useBrickStore';

/**
 * 각 브릭의 가로x세로 돌기(스터드) 모양을 한눈에 보여주는 귀여운 미니 아이콘
 */
const BrickMiniIcon: React.FC<{
  brick: BrickType;
  color: string;
  isTransparent: boolean;
}> = ({ brick, color, isTransparent }) => {
  const cols = brick.depth;
  const rows = brick.width;
  const dotSize = cols >= 5 ? 6 : 8;

  return (
    <div
      className="flex flex-col items-center justify-center rounded-md p-1 shadow-inner border border-black/15"
      style={{
        backgroundColor: color,
        opacity: isTransparent ? 0.65 : 1,
        minWidth: 30,
        minHeight: brick.category === 'plate' ? 18 : 26,
      }}
    >
      <div
        className="grid gap-[3px]"
        style={{ gridTemplateColumns: `repeat(${cols}, ${dotSize}px)` }}
      >
        {Array.from({ length: rows * cols }).map((_, idx) => (
          <span
            key={idx}
            className="rounded-full bg-white/45 shadow-sm"
            style={{ width: dotSize, height: dotSize }}
          />
        ))}
      </div>
    </div>
  );
};

/**
 * 하단 독: 색상 팔레트 + 브릭 모양 선택 바
 * 아이패드에서 손가락으로 좌우 스크롤하며 편하게 고를 수 있도록 크게 구성했습니다.
 */
export const BottomDock: React.FC = () => {
  const selectedTypeId = useBrickStore((s) => s.selectedTypeId);
  const selectedColor = useBrickStore((s) => s.selectedColor);
  const selectedTransparent = useBrickStore((s) => s.selectedTransparent);
  const toolMode = useBrickStore((s) => s.toolMode);

  const selectBrickType = useBrickStore((s) => s.selectBrickType);
  const selectColor = useBrickStore((s) => s.selectColor);

  return (
    <footer className="pointer-events-none fixed bottom-0 left-0 right-0 z-20 flex flex-col items-center gap-2 px-3 pb-3 sm:px-5 sm:pb-4">
      {/* 현재 모드 안내 배지 (아이패드 터치 팁) */}
      <div className="rounded-full bg-slate-800/75 px-3.5 py-1 text-xs font-bold text-white backdrop-blur-sm">
        {toolMode === 'build' && '🧱 바닥이나 브릭을 톡! 누르면 조립, 드래그하면 360° 회전!'}
        {toolMode === 'view' && '👀 구경 모드: 손가락으로 작품을 마음껏 돌려보세요!'}
        {toolMode === 'erase' && '🧽 지우개 모드: 지우고 싶은 브릭을 톡! 눌러주세요'}
        {toolMode === 'pick' && '💧 복사 모드: 똑같이 쓰고 싶은 브릭을 톡! 눌러주세요'}
      </div>

      {/* 메인 하단 독 카드 */}
      <div className="pointer-events-auto flex w-full max-w-4xl flex-col gap-2.5 rounded-3xl bg-white/92 p-3 shadow-2xl backdrop-blur-md border-2 border-white">
        {/* 1. 색상 팔레트 */}
        <div className="no-scrollbar flex items-center gap-2 overflow-x-auto px-1 py-0.5">
          {BRICK_COLORS.map((c) => {
            const isSelected =
              selectedColor === c.hex &&
              Boolean(selectedTransparent) === Boolean(c.isTransparent);

            return (
              <button
                key={c.id}
                type="button"
                onClick={() => selectColor(c.hex, c.isTransparent)}
                title={c.name}
                className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 transition active:scale-90 ${
                  isSelected
                    ? 'scale-110 border-slate-900 ring-4 ring-sky-300 shadow-md'
                    : 'border-slate-300 hover:scale-105'
                }`}
                style={{
                  backgroundColor: c.hex,
                  opacity: c.isTransparent ? 0.72 : 1,
                }}
              >
                {c.isTransparent && (
                  <Sparkles className="h-4 w-4 text-sky-900 drop-shadow" />
                )}
              </button>
            );
          })}
        </div>

        {/* 2. 브릭 모양 선택 바 */}
        <div className="no-scrollbar flex items-center gap-2 overflow-x-auto px-0.5 pb-0.5">
          {BRICK_CATALOG.map((brick) => {
            const isSelected = selectedTypeId === brick.id && toolMode === 'build';
            return (
              <button
                key={brick.id}
                type="button"
                onClick={() => selectBrickType(brick.id)}
                className={`flex h-16 min-w-[78px] shrink-0 flex-col items-center justify-center gap-1 rounded-2xl px-2.5 transition active:scale-95 ${
                  isSelected
                    ? 'bg-sky-100 ring-2 ring-sky-500 shadow-sm'
                    : 'bg-slate-100 hover:bg-slate-200/80'
                }`}
              >
                <BrickMiniIcon
                  brick={brick}
                  color={selectedColor}
                  isTransparent={selectedTransparent}
                />
                <span
                  className={`text-[11px] font-extrabold ${
                    isSelected ? 'text-sky-800' : 'text-slate-600'
                  }`}
                >
                  {brick.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </footer>
  );
};
