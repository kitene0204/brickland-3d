import React from 'react';
import { Camera } from 'lucide-react';
import type { CameraPreset } from '../types/brick';
import { useBrickStore } from '../store/useBrickStore';

const VIEW_BUTTONS: { preset: CameraPreset; label: string }[] = [
  { preset: 'default', label: '기본' },
  { preset: 'front', label: '앞' },
  { preset: 'back', label: '뒤' },
  { preset: 'left', label: '왼쪽' },
  { preset: 'right', label: '오른쪽' },
  { preset: 'top', label: '위' },
];

/**
 * 왼쪽 하단 원터치 카메라 각도 전환 패널
 * 좌측 도구 바 아래쪽에 깔끔하게 배치되어 왼손으로 편하게 각도를 바꿀 수 있습니다.
 */
export const ViewControls: React.FC = () => {
  const cameraPreset = useBrickStore((s) => s.cameraPreset);
  const setCameraPreset = useBrickStore((s) => s.setCameraPreset);

  return (
    <aside className="fixed bottom-3 left-3 z-20 flex flex-col items-center gap-1 rounded-2xl bg-white/92 p-2 shadow-lg backdrop-blur-md border-2 border-white sm:left-4">
      <div className="flex items-center gap-1 text-[11px] font-extrabold text-slate-500">
        <Camera className="h-3.5 w-3.5 text-sky-500" />
        <span>각도 보기</span>
      </div>

      <div className="grid grid-cols-2 gap-1">
        {VIEW_BUTTONS.map((btn) => {
          const isActive = cameraPreset === btn.preset;
          return (
            <button
              key={btn.preset}
              type="button"
              onClick={() => setCameraPreset(btn.preset)}
              className={`h-8 min-w-[48px] rounded-xl px-2 text-xs font-extrabold transition active:scale-95 ${
                isActive
                  ? 'bg-sky-500 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-700 hover:bg-sky-50'
              }`}
            >
              {btn.label}
            </button>
          );
        })}
      </div>
    </aside>
  );
};
