import React, { useState } from 'react';
import { X, Save, FolderOpen, PlusSquare, BookOpen, Trash2, Image as ImageIcon } from 'lucide-react';
import { useBrickStore } from '../store/useBrickStore';

/** 현재 3D 캔버스 화면을 작은 썸네일 이미지(JPEG)로 캡처하는 도우미 함수 */
function captureCanvasThumbnail(): string {
  try {
    const canvas = document.querySelector('canvas');
    if (!canvas) return '';
    // 저장 용량을 아끼기 위해 360x240 크기로 가볍게 리사이즈하여 저장
    const tmp = document.createElement('canvas');
    tmp.width = 360;
    tmp.height = 240;
    const ctx = tmp.getContext('2d');
    if (!ctx) return '';
    ctx.drawImage(canvas, 0, 0, tmp.width, tmp.height);
    return tmp.toDataURL('image/jpeg', 0.78);
  } catch {
    return '';
  }
}

/**
 * 내 작품 보관함(전시실) 모달
 * 1) 현재 작품을 이름+썸네일로 저장
 * 2) 저장된 작품 불러오기 / 삭제
 * 3) 마을 만들기: 기존 작품을 지우지 않고 넓은 판에 합쳐서 배치!
 * 4) 자유 조립 → 내 조립도 미션으로 변환해 동생·친구에게 도전시키기!
 */
export const GalleryModal: React.FC = () => {
  const galleryModalOpen = useBrickStore((s) => s.galleryModalOpen);
  const savedCreations = useBrickStore((s) => s.savedCreations);
  const brickCount = useBrickStore((s) => s.bricks.length);

  const closeGalleryModal = useBrickStore((s) => s.closeGalleryModal);
  const saveCurrentCreation = useBrickStore((s) => s.saveCurrentCreation);
  const loadCreation = useBrickStore((s) => s.loadCreation);
  const mergeCreationToBoard = useBrickStore((s) => s.mergeCreationToBoard);
  const startCustomBlueprintMission = useBrickStore((s) => s.startCustomBlueprintMission);
  const deleteCreation = useBrickStore((s) => s.deleteCreation);

  const [title, setTitle] = useState('');
  const [savedNotice, setSavedNotice] = useState(false);

  if (!galleryModalOpen) return null;

  const handleSave = () => {
    if (brickCount === 0) return;
    const cleanName = title.trim() || `나의 멋진 레고 #${savedCreations.length + 1}`;
    const thumb = captureCanvasThumbnail();
    saveCurrentCreation(cleanName, thumb);
    setTitle('');
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-3 backdrop-blur-sm sm:p-6">
      <div className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border-4 border-emerald-100 bg-white shadow-2xl">
        {/* 상단 헤더 */}
        <div className="flex items-center justify-between border-b border-slate-100 bg-gradient-to-r from-emerald-50 to-sky-50 px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 to-teal-500 text-2xl shadow-md">
              🖼️
            </div>
            <div>
              <h2 className="font-brand text-xl text-slate-800 sm:text-2xl">
                내 작품 전시실
              </h2>
              <p className="font-guide text-sm text-slate-500 sm:text-base">
                작품을 저장해 모아 보고, 마을로 합치거나 나만의 조립도로 도전해 보세요!
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={closeGalleryModal}
            aria-label="닫기"
            className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-slate-600 shadow-sm active:scale-90 hover:bg-slate-100"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* 현재 작품 저장 영역 */}
        <div className="flex flex-wrap items-center gap-2 border-b border-slate-100 bg-slate-50 px-5 py-3.5">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="작품 이름 입력 (예: 우리집 레고 자동차)"
            className="h-11 flex-1 min-w-[200px] rounded-2xl border-2 border-slate-200 bg-white px-4 text-sm font-bold text-slate-800 outline-none focus:border-emerald-400"
          />
          <button
            type="button"
            onClick={handleSave}
            disabled={brickCount === 0}
            className="flex h-11 items-center gap-1.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 px-4 text-sm font-extrabold text-white shadow-md transition active:scale-95 disabled:opacity-40"
          >
            <Save className="h-4 w-4" />
            <span>현재 작품 저장 ({brickCount}개)</span>
          </button>
          {savedNotice && (
            <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-extrabold text-emerald-700">
              ✅ 전시실에 저장되었어요!
            </span>
          )}
        </div>

        {/* 저장된 작품 카드 목록 */}
        <div className="grid flex-1 grid-cols-1 gap-4 overflow-y-auto bg-slate-50/60 p-4 sm:grid-cols-2 lg:grid-cols-3 sm:p-5">
          {savedCreations.length === 0 ? (
            <div className="col-span-full flex flex-col items-center justify-center py-14 text-center">
              <ImageIcon className="h-12 w-12 text-slate-300" />
              <p className="mt-3 text-base font-extrabold text-slate-500">
                아직 전시실에 저장된 작품이 없어요!
              </p>
              <p className="mt-1 text-xs font-medium text-slate-400">
                멋진 작품을 만들고 위에서 이름을 적어 저장해 보세요.
              </p>
            </div>
          ) : (
            savedCreations.map((item) => (
              <div
                key={item.id}
                className="flex flex-col overflow-hidden rounded-3xl border-2 border-slate-200/80 bg-white shadow-sm transition hover:shadow-md"
              >
                {/* 3D 썸네일 */}
                <div className="relative h-36 w-full bg-sky-100">
                  {item.thumbnail ? (
                    <img
                      src={item.thumbnail}
                      alt={item.name}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-3xl">🧱</div>
                  )}
                  <span className="font-badge absolute bottom-2 right-2 rounded-full bg-slate-900/70 px-2.5 py-0.5 text-xs font-bold text-white">
                    브릭 {item.bricks.length}개 · {item.boardSize}×{item.boardSize}
                  </span>
                </div>

                {/* 작품 이름 & 액션 버튼 4종 */}
                <div className="flex flex-1 flex-col p-3.5">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-hand text-2xl leading-tight text-slate-800 line-clamp-1">
                        {item.name}
                      </h3>
                      <p className="font-badge text-xs text-slate-400">{item.createdAt}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => deleteCreation(item.id)}
                      title="삭제"
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-rose-500 active:scale-90 hover:bg-rose-100"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="mt-3 grid grid-cols-2 gap-1.5">
                    <button
                      type="button"
                      onClick={() => loadCreation(item.id)}
                      className="flex h-9 items-center justify-center gap-1 rounded-xl bg-sky-500 text-xs font-extrabold text-white shadow-sm active:scale-95"
                    >
                      <FolderOpen className="h-3.5 w-3.5" />
                      <span>불러오기</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => mergeCreationToBoard(item.id)}
                      title="지금 판에 내 작품을 추가로 합쳐 마을 만들기!"
                      className="flex h-9 items-center justify-center gap-1 rounded-xl bg-emerald-500 text-xs font-extrabold text-white shadow-sm active:scale-95"
                    >
                      <PlusSquare className="h-3.5 w-3.5" />
                      <span>마을 합치기</span>
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => startCustomBlueprintMission(item.id)}
                    className="mt-1.5 flex h-9 w-full items-center justify-center gap-1.5 rounded-xl bg-amber-100 text-xs font-extrabold text-amber-900 transition active:scale-95 hover:bg-amber-200"
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    <span>내 조립도로 다시 만들기!</span>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
