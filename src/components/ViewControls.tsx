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
 * 우측 상단 원터치 카메라 각도 전환 패널
 * 3D 조작이 서툰 아이도 버튼 한 번으로 앞/뒤/좌/우/위에서 작품을 구경할 수 있습니다.
 */
export const ViewControls: React.FC = () => {
  const cameraPreset = useBrickStore((s) => s.cameraPreset);
  const setCameraPreset = useBrickStore((s) => s.setCameraPreset);

  return (
    <aside className="fixed top-20 right-3 z-20 flex flex-col items-center gap-1.5 rounded-2xl bg-white/90 p-2 shadow-lg backdrop-blur-md border-2 border-white sm:right-5">
      <div className="flex items-center gap-1 text-[11px] font-extrabold text-slate-500">
        <Camera className="h-3.5 w-3.5 text-sky-500" />
        <span>각도 보기</span>
      </div>

      <div className="grid grid-cols-2 gap-1.5">
        {VIEW_BUTTONS.map((btn) => {
          const isActive = cameraPreset === btn.preset;
          return (
            <button
              key={btn.preset}
              type="button"
              onClick={() => setCameraPreset(btn.preset)}
              className={`h-10 min-w-[52px] rounded-xl px-2 text-xs font-extrabold transition active:scale-95 ${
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
