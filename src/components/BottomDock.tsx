import React, { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';
import {
  BRICK_CATALOG,
  BRICK_CATEGORIES,
  BRICK_COLORS,
  type BrickCategory,
  type BrickType,
  getBrickType,
} from '../types/brick';
import { useBrickStore } from '../store/useBrickStore';

/**
 * 기본/납작 브릭은 돌기(스터드) 배열을, 특수 브릭은 직관적인 큰 이모지를 보여주는 아이콘
 */
const BrickMiniIcon: React.FC<{
  brick: BrickType;
  color: string;
  isTransparent: boolean;
}> = ({ brick, color, isTransparent }) => {
  if (brick.icon) {
    return (
      <div
        className="flex h-8 w-11 items-center justify-center rounded-lg border border-black/10 text-xl shadow-inner"
        style={{
          backgroundColor: `${color}28`,
          opacity: isTransparent ? 0.75 : 1,
        }}
      >
        <span>{brick.icon}</span>
      </div>
    );
  }

  const cols = brick.depth;
  const rows = brick.width;
  const dotSize = cols >= 5 ? 5 : 7;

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
        className="grid gap-[2.5px]"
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
 * 하단 독: 20가지 색상 팔레트 + 5개 카테고리 탭 + 31종 브릭 선택 바
 */
export const BottomDock: React.FC = () => {
  const selectedTypeId = useBrickStore((s) => s.selectedTypeId);
  const selectedColor = useBrickStore((s) => s.selectedColor);
  const selectedTransparent = useBrickStore((s) => s.selectedTransparent);
  const toolMode = useBrickStore((s) => s.toolMode);

  const selectBrickType = useBrickStore((s) => s.selectBrickType);
  const selectColor = useBrickStore((s) => s.selectColor);

  const [activeCategory, setActiveCategory] = useState<BrickCategory>('basic');

  // 스포이드 복사나 조립도 미션으로 다른 카테고리 브릭이 자동 선택되면 탭도 맞춰줍니다
  useEffect(() => {
    const selectedBrick = getBrickType(selectedTypeId);
    if (selectedBrick && selectedBrick.category !== activeCategory) {
      setActiveCategory(selectedBrick.category);
    }
  }, [selectedTypeId]);

  const visibleBricks = BRICK_CATALOG.filter((b) => b.category === activeCategory);

  return (
    <footer className="pointer-events-none fixed bottom-0 left-0 right-0 z-20 flex flex-col items-center gap-1.5 px-3 pb-3 sm:px-5 sm:pb-4">
      {/* 현재 모드 안내 배지 */}
      <div className="rounded-full bg-slate-800/75 px-3.5 py-1 text-xs font-bold text-white backdrop-blur-sm">
        {toolMode === 'build' && '🧱 톡! 누르면 조립 · 드래그 회전 · 두 손가락 확대/이동!'}
        {toolMode === 'view' && '👀 돌리기 모드: 손가락으로 작품을 360° 돌려보세요!'}
        {toolMode === 'pan' && '✋ 이동(패닝) 모드: 손가락으로 넓은 바닥판을 쓱쓱 옮겨보세요!'}
        {toolMode === 'erase' && '🧽 지우개 모드: 지우고 싶은 브릭을 톡! 눌러주세요'}
        {toolMode === 'pick' && '💧 복사 모드: 똑같이 쓰고 싶은 브릭을 톡! 눌러주세요'}
      </div>

      {/* 메인 하단 독 카드 */}
      <div className="pointer-events-auto flex w-full max-w-5xl flex-col gap-2 rounded-3xl bg-white/92 p-3 shadow-2xl backdrop-blur-md border-2 border-white">
        {/* 1줄: 20가지 색상 팔레트 (투명 컬러 5종 포함!) */}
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
                className={`relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 transition active:scale-90 sm:h-10 sm:w-10 ${
                  isSelected
                    ? 'scale-110 border-slate-900 ring-4 ring-sky-300 shadow-md'
                    : 'border-slate-300 hover:scale-105'
                }`}
                style={{
                  backgroundColor: c.hex,
                  opacity: c.isTransparent ? 0.75 : 1,
                }}
              >
                {c.isTransparent && (
                  <Sparkles className="h-4 w-4 text-white drop-shadow" />
                )}
              </button>
            );
          })}
        </div>

        {/* 2줄: 13개 브릭·피규어 카테고리 탭 (스크롤 없이 닌자고까지 한눈에 다 보이도록 flex-wrap 적용!) */}
        <div className="flex flex-wrap items-center gap-1.5 border-t border-slate-100 pt-2">
          {BRICK_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`flex h-8 shrink-0 items-center gap-1 rounded-xl px-2.5 text-[11px] font-extrabold transition active:scale-95 sm:h-9 sm:px-3 sm:text-xs ${
                  isActive
                    ? 'bg-sky-500 text-white shadow-sm ring-2 ring-sky-200'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <span>{cat.emoji}</span>
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* 3줄: 선택된 카테고리의 브릭 목록 */}
        <div className="no-scrollbar flex items-center gap-2 overflow-x-auto px-0.5 pb-0.5">
          {visibleBricks.map((brick) => {
            const isSelected = selectedTypeId === brick.id && toolMode === 'build';
            return (
              <button
                key={brick.id}
                type="button"
                onClick={() => selectBrickType(brick.id)}
                className={`flex h-16 min-w-[82px] shrink-0 flex-col items-center justify-center gap-1 rounded-2xl px-2.5 transition active:scale-95 ${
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
                  className={`text-[11px] font-extrabold whitespace-nowrap ${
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
