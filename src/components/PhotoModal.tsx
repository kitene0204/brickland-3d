import React, { useState } from 'react';
import { X, Camera, Download, Sparkles, RotateCcw } from 'lucide-react';
import type { CameraPreset, SceneBackground } from '../types/brick';
import { useBrickStore } from '../store/useBrickStore';

const BACKGROUNDS: { id: SceneBackground; label: string; emoji: string }[] = [
  { id: 'sky', label: '맑은 하늘', emoji: '☀️' },
  { id: 'sunset', label: '황금 노을', emoji: '🌇' },
  { id: 'forest', label: '초록 숲속', emoji: '🌲' },
  { id: 'ocean', label: '푸른 바다', emoji: '🌊' },
  { id: 'snow', label: '겨울 눈나라', emoji: '❄️' },
  { id: 'desert', label: '사막 오아시스', emoji: '🏜️' },
  { id: 'sakura', label: '벚꽃 봄날', emoji: '🌸' },
  { id: 'space', label: '별빛 우주', emoji: '🌌' },
  { id: 'night', label: '반짝 밤도시', emoji: '🌃' },
  { id: 'studio', label: '화이트 스튜디오', emoji: '🎬' },
];

const QUICK_ANGLES: { preset: CameraPreset; label: string }[] = [
  { preset: 'default', label: '기본' },
  { preset: 'front', label: '앞' },
  { preset: 'right', label: '옆' },
  { preset: 'top', label: '위' },
];

/**
 * 라이브 뷰파인더 사진관!
 * - 모달이 화면을 가리지 않아 3D 캔버스를 마우스/터치로 자유롭게 회전·높이 이동·확대하며 원하는 구도를 잡을 수 있어요!
 * - 구도를 맞춘 뒤 '찰칵!' 버튼을 누르면 그 각도와 높이 그대로 고화질 PNG 사진으로 저장됩니다.
 */
export const PhotoModal: React.FC = () => {
  const photoModalOpen = useBrickStore((s) => s.photoModalOpen);
  const sceneBackground = useBrickStore((s) => s.sceneBackground);
  const closePhotoModal = useBrickStore((s) => s.closePhotoModal);
  const setSceneBackground = useBrickStore((s) => s.setSceneBackground);
  const setCameraPreset = useBrickStore((s) => s.setCameraPreset);

  const [capturedUrl, setCapturedUrl] = useState<string | null>(null);
  const [flashing, setFlashing] = useState(false);

  if (!photoModalOpen) return null;

  const handleClose = () => {
    setCapturedUrl(null);
    closePhotoModal();
  };

  const handleTakePhoto = () => {
    const canvas = document.querySelector('canvas');
    if (!canvas) return;
    setFlashing(true);
    const dataUrl = canvas.toDataURL('image/png');
    setTimeout(() => {
      setFlashing(false);
      setCapturedUrl(dataUrl);
    }, 160);
  };

  const handleDownload = () => {
    if (!capturedUrl) return;
    const link = document.createElement('a');
    link.href = capturedUrl;
    link.download = `브릭랜드_내작품_${Date.now()}.png`;
    link.click();
  };

  // 1) 찍은 사진 미리보기 및 저장 화면
  if (capturedUrl) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-3 backdrop-blur-sm sm:p-6">
        <div className="w-full max-w-xl overflow-hidden rounded-3xl border-4 border-sky-200 bg-white shadow-2xl">
          <div className="flex items-center justify-between border-b border-slate-100 bg-gradient-to-r from-sky-50 to-indigo-50 px-5 py-3.5">
            <div className="flex items-center gap-2">
              <span className="text-2xl">📸</span>
              <h2 className="font-brand text-xl text-slate-800">찰칵! 멋진 사진이 찍혔어요!</h2>
            </div>
            <button
              type="button"
              onClick={handleClose}
              aria-label="닫기"
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-slate-600 shadow-sm active:scale-90"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="flex flex-col items-center gap-4 p-5">
            <div className="relative w-full overflow-hidden rounded-2xl border-4 border-amber-200 bg-slate-100 shadow-md">
              <img src={capturedUrl} alt="찍은 사진" className="max-h-[55vh] w-full object-contain" />
              <span className="absolute top-2.5 left-2.5 flex items-center gap-1 rounded-full bg-amber-400 px-3 py-1 text-xs font-extrabold text-slate-900 shadow">
                <Sparkles className="h-3.5 w-3.5" />
                최고의 각도예요!
              </span>
            </div>

            <div className="grid w-full grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setCapturedUrl(null)}
                className="flex h-12 items-center justify-center gap-1.5 rounded-2xl bg-slate-100 text-sm font-extrabold text-slate-700 hover:bg-slate-200 active:scale-95"
              >
                <RotateCcw className="h-4 w-4" />
                <span>각도 다시 잡기</span>
              </button>
              <button
                type="button"
                onClick={handleDownload}
                className="flex h-12 items-center justify-center gap-1.5 rounded-2xl bg-emerald-500 text-sm font-extrabold text-white shadow-md hover:bg-emerald-600 active:scale-95"
              >
                <Download className="h-4 w-4" />
                <span>사진 저장하기!</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 2) 라이브 뷰파인더 모드 (3D 캔버스가 완전히 열려 있어 마우스로 각도·높이·줌 자유 조정!)
  return (
    <div className="pointer-events-none fixed inset-0 z-40 flex flex-col justify-between p-3 sm:p-5">
      {/* 카메라 플래시 효과 */}
      {flashing && <div className="fixed inset-0 z-50 bg-white/85 transition-opacity" />}

      {/* 뷰파인더 4모서리 프레임 */}
      <div className="pointer-events-none fixed inset-6 rounded-3xl border-2 border-dashed border-white/60 sm:inset-10" />

      {/* 상단 안내 & 빠른 시점 & 닫기 바 */}
      <div className="pointer-events-auto mx-auto flex flex-wrap items-center justify-center gap-2 rounded-2xl border-2 border-white bg-slate-900/85 px-4 py-2 text-white shadow-2xl backdrop-blur-md">
        <span className="text-xs font-extrabold text-amber-300 sm:text-sm">
          📸 사진관 뷰파인더
        </span>
        <span className="hidden text-xs font-medium text-slate-200 md:inline">
          왼쪽 드래그: 각도 회전 · 오른쪽 드래그: 높이·위치 이동 · 휠: 확대/축소
        </span>

        <div className="flex items-center gap-1">
          {QUICK_ANGLES.map((a) => (
            <button
              key={a.preset}
              type="button"
              onClick={() => setCameraPreset(a.preset)}
              className="rounded-lg bg-white/15 px-2.5 py-1 text-xs font-extrabold text-white hover:bg-white/25 active:scale-95"
            >
              {a.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={handleClose}
          aria-label="사진관 닫기"
          className="flex h-8 items-center gap-1 rounded-xl bg-rose-500 px-2.5 text-xs font-extrabold text-white active:scale-95"
        >
          <X className="h-4 w-4" />
          <span>닫기</span>
        </button>
      </div>

      {/* 하단 배경 10종 선택 + 찰칵 셔터 바 */}
      <div className="pointer-events-auto mx-auto flex max-w-[96vw] flex-wrap items-center justify-center gap-2 rounded-3xl border-2 border-white bg-white/95 px-3.5 py-2.5 shadow-2xl backdrop-blur-md">
        <div className="no-scrollbar flex max-w-[78vw] items-center gap-1.5 overflow-x-auto sm:max-w-[68vw]">
          {BACKGROUNDS.map((bg) => {
            const active = sceneBackground === bg.id;
            return (
              <button
                key={bg.id}
                type="button"
                onClick={() => setSceneBackground(bg.id)}
                className={`flex h-10 shrink-0 items-center gap-1 rounded-2xl px-3 text-xs font-extrabold transition active:scale-95 ${
                  active
                    ? 'bg-sky-500 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <span>{bg.emoji}</span>
                <span>{bg.label}</span>
              </button>
            );
          })}
        </div>

        <div className="h-8 w-px bg-slate-200" />

        <button
          type="button"
          onClick={handleTakePhoto}
          className="flex h-12 items-center gap-2 rounded-2xl bg-gradient-to-r from-pink-500 to-rose-500 px-5 text-sm font-extrabold text-white shadow-lg transition hover:brightness-105 active:scale-95"
        >
          <Camera className="h-5 w-5" />
          <span>찰칵! 이 각도로 찍기</span>
        </button>
      </div>
    </div>
  );
};
