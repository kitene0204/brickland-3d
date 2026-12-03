import React from 'react';
import { Hammer, Eye, Hand, Eraser, Pipette, RotateCw, BoxSelect } from 'lucide-react';
import type { ToolMode } from '../types/brick';
import { useBrickStore } from '../store/useBrickStore';

/**
 * 좌측 아이패드용 큼직한 도구 사이드바
 * 조립 / 구경(회전 전용) / 지우개 / 복사(스포이드) / 90도 돌리기 버튼을 제공합니다.
 */
export const ToolSidebar: React.FC = () => {
  const toolMode = useBrickStore((s) => s.toolMode);
  const rotation = useBrickStore((s) => s.rotation);
  const setToolMode = useBrickStore((s) => s.setToolMode);
  const rotateBrick = useBrickStore((s) => s.rotateBrick);

  const tools: {
    mode: ToolMode;
    label: string;
    icon: React.ReactNode;
    activeClass: string;
  }[] = [
    {
      mode: 'build',
      label: '조립',
      icon: <Hammer className="h-5 w-5" />,
      activeClass: 'bg-sky-500 text-white shadow-md ring-2 ring-sky-200',
    },
    {
      mode: 'view',
      label: '돌리기',
      icon: <Eye className="h-5 w-5" />,
      activeClass: 'bg-emerald-500 text-white shadow-md ring-2 ring-emerald-200',
    },
    {
      mode: 'pan',
      label: '이동',
      icon: <Hand className="h-5 w-5" />,
      activeClass: 'bg-amber-500 text-white shadow-md ring-2 ring-amber-200',
    },
    {
      mode: 'erase',
      label: '지우개',
      icon: <Eraser className="h-5 w-5" />,
      activeClass: 'bg-rose-500 text-white shadow-md ring-2 ring-rose-200',
    },
    {
      mode: 'pick',
      label: '복사',
      icon: <Pipette className="h-5 w-5" />,
      activeClass: 'bg-violet-500 text-white shadow-md ring-2 ring-violet-200',
    },
    {
      mode: 'select',
      label: '여러선택',
      icon: <BoxSelect className="h-5 w-5" />,
      activeClass: 'bg-cyan-500 text-white shadow-md ring-2 ring-cyan-200',
    },
  ];

  return (
    <aside className="fixed top-20 left-3 z-20 flex flex-col gap-1.5 rounded-2xl bg-white/92 p-1.5 shadow-lg backdrop-blur-md border-2 border-white sm:left-4">
      {tools.map((t) => {
        const isActive = toolMode === t.mode;
        return (
          <button
            key={t.mode}
            type="button"
            onClick={() => setToolMode(t.mode)}
            className={`flex h-12 w-12 flex-col items-center justify-center gap-0.5 rounded-xl transition active:scale-95 ${
              isActive
                ? t.activeClass
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {t.icon}
            <span className="text-[10px] font-extrabold">{t.label}</span>
          </button>
        );
      })}

      <div className="my-0.5 h-px w-full bg-slate-200" />

      {/* 브릭 90도 돌리기 버튼 (레고 시그니처 옐로우 소프트 포인트) */}
      <button
        type="button"
        onClick={rotateBrick}
        title="브릭 90도 돌리기 (단축키 R)"
        className="flex h-12 w-12 flex-col items-center justify-center gap-0.5 rounded-xl border border-[#FFD502] bg-[#FFD502]/30 text-slate-900 transition active:scale-95 hover:bg-[#FFD502]/55"
      >
        <RotateCw
          className="h-4 w-4 transition-transform duration-200"
          style={{ transform: `rotate(${rotation * 90}deg)` }}
        />
        <span className="text-[10px] font-extrabold">{rotation * 90}°</span>
      </button>
    </aside>
  );
};
