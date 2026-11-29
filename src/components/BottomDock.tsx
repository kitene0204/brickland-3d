import React, { useEffect, useState } from 'react';
import { Sparkles, ChevronDown, ChevronUp, Palette } from 'lucide-react';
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
 * 기본/납작 브릭은 돌기(스터드) 배열을, 특수 브릭·피규어는 직관적인 큰 이모지를 보여주는 아이콘
 */
const BrickMiniIcon: React.FC<{
  brick: BrickType;
  color: string;
  isTransparent: boolean;
}> = ({ brick, color, isTransparent }) => {
  if (brick.icon) {
    return (
      <div
        className="flex h-7 w-10 items-center justify-center rounded-lg border border-black/10 text-lg shadow-inner"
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
  const dotSize = cols >= 5 ? 4.5 : 6.5;

  return (
    <div
      className="flex flex-col items-center justify-center rounded-md p-1 shadow-inner border border-black/15"
      style={{
        backgroundColor: color,
        opacity: isTransparent ? 0.65 : 1,
        minWidth: 28,
        minHeight: brick.category === 'plate' ? 16 : 24,
      }}
    >
      <div
        className="grid gap-[2px]"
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
 * 하단 독: 아이패드에서 3D 조립 공간을 가리지 않도록 '▼ 브릭함 접기 / ▲ 열기' 토글과
 * 슬림한 색상 팔레트 토글을 제공하는 컴팩트 하단 바입니다.
 */
export const BottomDock: React.FC = () => {
  const selectedTypeId = useBrickStore((s) => s.selectedTypeId);
  const selectedColor = useBrickStore((s) => s.selectedColor);
  const selectedTransparent = useBrickStore((s) => s.selectedTransparent);
  const toolMode = useBrickStore((s) => s.toolMode);

  const selectBrickType = useBrickStore((s) => s.selectBrickType);
  const selectColor = useBrickStore((s) => s.selectColor);

  const [activeCategory, setActiveCategory] = useState<BrickCategory>('basic');
  // 브릭함 전체를 접어서 3D 조립 공간을 100% 넓게 쓰는 상태
  const [dockCollapsed, setDockCollapsed] = useState(false);
  // 색상 팔레트 줄을 열고 닫는 상태 (기본 닫힘 -> 필요할 때만 톡 열어 공간 절약!)
  const [colorOpen, setColorOpen] = useState(false);

  const selectedBrick = getBrickType(selectedTypeId);

  useEffect(() => {
    if (selectedBrick && selectedBrick.category !== activeCategory) {
      setActiveCategory(selectedBrick.category);
    }
  }, [selectedTypeId]);

  const visibleBricks = BRICK_CATALOG.filter((b) => b.category === activeCategory);

  // 접힌 상태: 화면 맨 아래에 작은 알약 1줄만 남겨 조립 공간 100% 확보!
  if (dockCollapsed) {
    return (
      <footer className="pointer-events-none fixed bottom-2.5 left-0 right-0 z-20 flex justify-center px-3">
        <div className="pointer-events-auto flex items-center gap-2 rounded-full border-2 border-white bg-white/95 px-3 py-1.5 shadow-xl backdrop-blur-md">
          <span
            className="h-6 w-6 rounded-full border-2 border-slate-300 shadow-inner"
            style={{ backgroundColor: selectedColor, opacity: selectedTransparent ? 0.7 : 1 }}
          />
          <span className="text-xs font-extrabold text-slate-800">
            {selectedBrick.icon ? `${selectedBrick.icon} ` : '🧱 '}
            {selectedBrick.name}
          </span>
          <div className="h-5 w-px bg-slate-200" />
          <button
            type="button"
            onClick={() => setDockCollapsed(false)}
            className="flex h-8 items-center gap-1 rounded-full bg-sky-500 px-3 text-xs font-extrabold text-white shadow-sm active:scale-95"
          >
            <ChevronUp className="h-4 w-4" />
            <span>브릭함 열기</span>
          </button>
        </div>
      </footer>
    );
  }

  return (
    <footer className="pointer-events-none fixed bottom-0 left-0 right-0 z-20 flex flex-col items-center px-2.5 pb-2 sm:px-4 sm:pb-3">
      {/* 상단 작은 손잡이 줄: 현재 모드 팁 + 색상 열기 + 브릭함 접기 버튼 */}
      <div className="pointer-events-auto mb-1 flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => setColorOpen((o) => !o)}
          className={`flex h-8 items-center gap-1.5 rounded-full border-2 border-white px-3 text-xs font-extrabold shadow-md transition active:scale-95 ${
            colorOpen
              ? 'bg-slate-800 text-white'
              : 'bg-white/95 text-slate-700 hover:bg-slate-50'
          }`}
        >
          <span
            className="h-4 w-4 rounded-full border border-slate-300"
            style={{ backgroundColor: selectedColor, opacity: selectedTransparent ? 0.7 : 1 }}
          />
          <Palette className="h-3.5 w-3.5" />
          <span>{colorOpen ? '색상 닫기' : '색상 고르기'}</span>
        </button>

        <button
          type="button"
          onClick={() => setDockCollapsed(true)}
          className="flex h-8 items-center gap-1 rounded-full border-2 border-white bg-white/95 px-3 text-xs font-extrabold text-slate-700 shadow-md transition active:scale-95 hover:bg-slate-50"
        >
          <ChevronDown className="h-4 w-4 text-sky-600" />
          <span>브릭함 접기</span>
        </button>
      </div>

      {/* 슬림해진 메인 하단 독 카드 */}
      <div className="pointer-events-auto flex w-full max-w-5xl flex-col gap-1.5 rounded-2xl bg-white/92 p-2 shadow-2xl backdrop-blur-md border-2 border-white">
        {/* 1줄 (토글): 20가지 색상 팔레트 — 필요할 때만 열려 평소엔 공간 절약! */}
        {colorOpen && (
          <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto border-b border-slate-100 px-1 pb-1.5">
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
                  className={`relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 transition active:scale-90 ${
                    isSelected
                      ? 'scale-110 border-slate-900 ring-3 ring-sky-300 shadow-md'
                      : 'border-slate-300 hover:scale-105'
                  }`}
                  style={{
                    backgroundColor: c.hex,
                    opacity: c.isTransparent ? 0.75 : 1,
                  }}
                >
                  {c.isTransparent && (
                    <Sparkles className="h-3.5 w-3.5 text-white drop-shadow" />
                  )}
                </button>
              );
            })}
          </div>
        )}

        {/* 2줄: 13개 브릭·피규어 카테고리 탭 (닌자고까지 한눈에 다 보이는 컴팩트 2줄) */}
        <div className="flex flex-wrap items-center gap-1">
          {BRICK_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`flex h-7 shrink-0 items-center gap-1 rounded-lg px-2 text-[11px] font-extrabold transition active:scale-95 sm:h-8 sm:px-2.5 sm:text-xs ${
                  isActive
                    ? 'bg-sky-500 text-white shadow-sm'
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
        <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto px-0.5">
          {visibleBricks.map((brick) => {
            const isSelected = selectedTypeId === brick.id && toolMode === 'build';
            return (
              <button
                key={brick.id}
                type="button"
                onClick={() => selectBrickType(brick.id)}
                className={`flex h-13 min-w-[74px] shrink-0 flex-col items-center justify-center gap-0.5 rounded-xl px-2 transition active:scale-95 ${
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
                  className={`text-[10px] font-extrabold whitespace-nowrap ${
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
