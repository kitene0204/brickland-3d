import React, { useState } from 'react';
import { Sparkles, ChevronRight, ChevronLeft, Palette } from 'lucide-react';
import {
  BRICK_CATALOG,
  BRICK_CATEGORIES,
  BRICK_COLORS,
  type BrickCategory,
  type BrickType,
  getBrickType,
} from '../types/brick';
import { SPECIAL_REWARD_COLORS } from '../data/dailyChallenges';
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
        className="flex h-8 w-10 items-center justify-center rounded-lg border border-black/10 text-xl shadow-inner"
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
  // 긴 브릭(1×12, 2×16 등)도 버튼 밖으로 삐져나오지 않게 돌기를 더 작게
  const dotSize = cols >= 10 ? 2.5 : cols >= 7 || rows >= 4 ? 3.5 : cols >= 5 ? 4.5 : 6;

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
 * 우측 브릭·피규어 사이드바
 * 아이패드에서 중앙 3D 조립 공간을 전혀 가리지 않도록 오른쪽에 세로 패널로 배치했습니다.
 * 보상 상자에서 해금한 스페셜 컬러(황금·실버·야광)도 색상 팔레트에 반짝이며 추가됩니다!
 */
export const BottomDock: React.FC = () => {
  const selectedTypeId = useBrickStore((s) => s.selectedTypeId);
  const selectedColor = useBrickStore((s) => s.selectedColor);
  const selectedTransparent = useBrickStore((s) => s.selectedTransparent);
  const toolMode = useBrickStore((s) => s.toolMode);
  const playMode = useBrickStore((s) => s.playMode);
  const unlockedRewards = useBrickStore((s) => s.unlockedRewards);

  const selectBrickType = useBrickStore((s) => s.selectBrickType);
  const selectColor = useBrickStore((s) => s.selectColor);

  const selectedBrick = getBrickType(selectedTypeId);

  const [categoryState, setCategoryState] = useState<{
    category: BrickCategory;
    syncedTypeId: string;
  }>({ category: selectedBrick.category, syncedTypeId: selectedTypeId });
  const [dockCollapsed, setDockCollapsed] = useState(false);
  const [colorOpen, setColorOpen] = useState(false);

  const activeCategory =
    categoryState.syncedTypeId === selectedTypeId
      ? categoryState.category
      : selectedBrick.category;

  const setActiveCategory = (category: BrickCategory) => {
    setCategoryState({ category, syncedTypeId: selectedTypeId });
  };

  // 플레이 모드(운전·로켓발사·걷기·무너뜨리기) 중에는 브릭함을 숨겨 화면을 넓게 씁니다!
  if (playMode !== 'none') return null;

  const visibleBricks = BRICK_CATALOG.filter((b) => b.category === activeCategory);
  const unlockedSpecials = SPECIAL_REWARD_COLORS.filter((c) => unlockedRewards.includes(c.id));

  // 접힌 상태: 오른쪽 하단에 작은 알약 버튼만 남겨 3D 공간 100% 확보!
  if (dockCollapsed) {
    return (
      <aside className="fixed bottom-3 right-3 z-20 sm:right-4">
        <div className="flex items-center gap-2 rounded-full border-2 border-white bg-white/95 px-3 py-1.5 shadow-xl backdrop-blur-md">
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
            <ChevronLeft className="h-4 w-4" />
            <span>브릭함</span>
          </button>
        </div>
      </aside>
    );
  }

  return (
    <aside className="fixed top-20 bottom-3 right-3 z-20 flex w-[235px] flex-col overflow-hidden rounded-3xl border-2 border-white border-t-4 border-t-[#FFD502] bg-white/93 p-2.5 shadow-2xl backdrop-blur-md sm:right-4 sm:w-[275px]">
      {/* 상단 컨트롤 줄: 색상 토글 + 접기 버튼 */}
      <div className="flex items-center justify-between gap-1.5 border-b border-slate-100 pb-2">
        <button
          type="button"
          onClick={() => setColorOpen((o) => !o)}
          className={`flex h-8 flex-1 items-center justify-center gap-1.5 rounded-xl px-2.5 text-xs font-extrabold transition active:scale-95 ${
            colorOpen
              ? 'bg-slate-800 text-white shadow-sm'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          <span
            className="h-4 w-4 shrink-0 rounded-full border border-slate-300"
            style={{ backgroundColor: selectedColor, opacity: selectedTransparent ? 0.7 : 1 }}
          />
          <Palette className="h-3.5 w-3.5" />
          <span>{colorOpen ? '색상 닫기' : '색상 선택'}</span>
        </button>

        <button
          type="button"
          onClick={() => setDockCollapsed(true)}
          title="브릭함 접기"
          className="flex h-8 items-center gap-0.5 rounded-xl bg-sky-50 px-2.5 text-xs font-extrabold text-sky-700 transition active:scale-95 hover:bg-sky-100"
        >
          <span>접기</span>
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      {/* 색상 팔레트 (해금된 스페셜 메탈릭/야광 컬러 + 기본 15색) */}
      {colorOpen && (
        <div className="border-b border-slate-100 py-2">
          {unlockedSpecials.length > 0 && (
            <div className="mb-2 rounded-xl bg-amber-50/90 p-1.5">
              <p className="mb-1 px-1 text-[10px] font-extrabold text-amber-700">
                ✨ 해금된 스페셜 컬러
              </p>
              <div className="flex flex-wrap gap-1.5">
                {unlockedSpecials.map((sc) => {
                  const isSelected = selectedColor.toLowerCase() === sc.hex.toLowerCase() && !selectedTransparent;
                  return (
                    <button
                      key={sc.id}
                      type="button"
                      onClick={() => selectColor(sc.hex, false)}
                      title={sc.name}
                      className={`relative flex h-8 w-8 items-center justify-center rounded-full border-2 transition active:scale-90 ${
                        isSelected
                          ? 'scale-110 border-slate-900 ring-3 ring-amber-400 shadow-md'
                          : 'border-amber-300 hover:scale-105'
                      }`}
                      style={{ backgroundColor: sc.hex }}
                    >
                      <span className="text-xs drop-shadow">{sc.emoji}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <div className="grid grid-cols-5 gap-1.5">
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
                  className={`relative mx-auto flex h-8 w-8 items-center justify-center rounded-full border-2 transition active:scale-90 ${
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
        </div>
      )}

      {/* 13개 브릭·피규어 카테고리 탭 */}
      <div className="flex flex-wrap gap-1 border-b border-slate-100 py-2">
        {BRICK_CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className={`flex h-7 items-center gap-1 rounded-lg px-2 text-[11px] font-extrabold transition active:scale-95 ${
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

      {/* 선택된 카테고리의 브릭·피규어 목록 */}
      <div className="no-scrollbar mt-2 grid flex-1 grid-cols-2 content-start gap-1.5 overflow-y-auto pr-0.5 sm:grid-cols-3">
        {visibleBricks.map((brick) => {
          const isSelected = selectedTypeId === brick.id && toolMode === 'build';
          return (
            <button
              key={brick.id}
              type="button"
              onClick={() => selectBrickType(brick.id)}
              className={`flex h-16 flex-col items-center justify-center gap-1 rounded-xl px-1 transition active:scale-95 ${
                isSelected
                  ? 'bg-[#FFD502]/20 ring-2 ring-[#E3000B] shadow-sm'
                  : 'bg-slate-100 hover:bg-slate-200/80'
              }`}
            >
              <BrickMiniIcon
                brick={brick}
                color={selectedColor}
                isTransparent={selectedTransparent}
              />
              <span
                className={`w-full truncate text-center text-[10px] font-extrabold ${
                  isSelected ? 'text-sky-800' : 'text-slate-600'
                }`}
              >
                {brick.name}
              </span>
            </button>
          );
        })}
      </div>
    </aside>
  );
};
