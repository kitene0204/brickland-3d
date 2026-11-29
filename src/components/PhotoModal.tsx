import React, { useState } from 'react';
import { X, Camera, Download, Sparkles } from 'lucide-react';
import type { SceneBackground } from '../types/brick';
import { useBrickStore } from '../store/useBrickStore';

const BACKGROUNDS: { id: SceneBackground; label: string; emoji: string; desc: string }[] = [
  { id: 'sky', label: '맑은 하늘', emoji: '☀️', desc: '화창한 낮 야외' },
  { id: 'space', label: '별빛 우주', emoji: '🌌', desc: '반짝이는 은하수' },
  { id: 'ocean', label: '푸른 바다', emoji: '🌊', desc: '시원한 바닷가' },
  { id: 'night', label: '반짝 밤도시', emoji: '🌃', desc: '야광 브릭이 빛나요!' },
];

/**
 * 사진 찍기 & 배경 테마 선택 모달 (아빠에게 자랑하기!)
 * 우주·바다·밤도시·맑은하늘 배경을 고르고, 버튼 한 번으로 깔끔한 고화질 PNG 사진을 저장합니다.
 */
export const PhotoModal: React.FC = () => {
  const photoModalOpen = useBrickStore((s) => s.photoModalOpen);
  const sceneBackground = useBrickStore((s) => s.sceneBackground);
  const closePhotoModal = useBrickStore((s) => s.closePhotoModal);
  const setSceneBackground = useBrickStore((s) => s.setSceneBackground);

  const [capturedUrl, setCapturedUrl] = useState<string | null>(null);

  if (!photoModalOpen) return null;

  const handleTakePhoto = () => {
    const canvas = document.querySelector('canvas');
    if (!canvas) return;
    const dataUrl = canvas.toDataURL('image/png');
    setCapturedUrl(dataUrl);
  };

  const handleDownload = () => {
    if (!capturedUrl) return;
    const link = document.createElement('a');
    link.href = capturedUrl;
    link.download = `브릭랜드_내작품_${Date.now()}.png`;
    link.click();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-3 backdrop-blur-sm sm:p-6">
      <div className="w-full max-w-lg overflow-hidden rounded-3xl border-4 border-sky-100 bg-white shadow-2xl">
        {/* 헤더 */}
        <div className="flex items-center justify-between border-b border-slate-100 bg-gradient-to-r from-sky-50 to-indigo-50 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500 to-indigo-500 text-2xl shadow-md">
              📸
            </div>
            <div>
              <h2 className="font-brand text-xl text-slate-800 sm:text-2xl">
                내 작품 사진관
              </h2>
              <p className="font-hand text-lg leading-tight text-slate-600">
                멋진 배경을 고르고 찰칵! 아빠에게 자랑해 보세요!
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              setCapturedUrl(null);
              closePhotoModal();
            }}
            className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-slate-600 shadow-sm active:scale-90"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-5">
          {/* 1. 배경 테마 4종 선택 */}
          <p className="mb-2 text-xs font-extrabold text-slate-500">
            1. 배경 분위기 고르기 (3D 화면이 바로 바뀌어요!)
          </p>
          <div className="grid grid-cols-2 gap-2">
            {BACKGROUNDS.map((bg) => {
              const active = sceneBackground === bg.id;
              return (
                <button
                  key={bg.id}
                  type="button"
                  onClick={() => {
                    setSceneBackground(bg.id);
                    setCapturedUrl(null);
                  }}
                  className={`flex items-center gap-2.5 rounded-2xl border-2 p-3 text-left transition active:scale-95 ${
                    active
                      ? 'border-sky-500 bg-sky-50 shadow-sm'
                      : 'border-slate-200 bg-white hover:bg-slate-50'
                  }`}
                >
                  <span className="text-2xl">{bg.emoji}</span>
                  <div>
                    <p className="text-sm font-extrabold text-slate-800">{bg.label}</p>
                    <p className="text-[11px] font-medium text-slate-500">{bg.desc}</p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* 2. 찰칵 버튼 또는 찍은 사진 미리보기 */}
          <div className="mt-4">
            {!capturedUrl ? (
              <button
                type="button"
                onClick={handleTakePhoto}
                className="flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-sky-500 to-indigo-600 text-base font-extrabold text-white shadow-lg transition active:scale-95"
              >
                <Camera className="h-6 w-6" />
                <span>찰칵! 기념사진 찍기</span>
              </button>
            ) : (
              <div className="flex flex-col items-center gap-3">
                <div className="relative w-full overflow-hidden rounded-2xl border-4 border-amber-200 shadow-md">
                  <img src={capturedUrl} alt="찍은 사진" className="w-full object-contain" />
                  <span className="absolute top-2 left-2 flex items-center gap-1 rounded-full bg-amber-400 px-3 py-1 text-xs font-extrabold text-slate-900 shadow">
                    <Sparkles className="h-3.5 w-3.5" />
                    우와~ 정말 멋져요!
                  </span>
                </div>
                <div className="grid w-full grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setCapturedUrl(null)}
                    className="h-12 rounded-2xl bg-slate-100 text-sm font-extrabold text-slate-700 active:scale-95"
                  >
                    다시 찍기
                  </button>
                  <button
                    type="button"
                    onClick={handleDownload}
                    className="flex h-12 items-center justify-center gap-1.5 rounded-2xl bg-emerald-500 text-sm font-extrabold text-white shadow-md active:scale-95"
                  >
                    <Download className="h-4 w-4" />
                    <span>사진 저장하기!</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
