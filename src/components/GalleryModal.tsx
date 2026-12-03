import React, { useCallback, useEffect, useState } from 'react';
import {
  X,
  Save,
  FolderOpen,
  PlusSquare,
  BookOpen,
  Trash2,
  Image as ImageIcon,
  Users,
  Heart,
  RefreshCw,
  UploadCloud,
  KeyRound,
  ShieldCheck,
} from 'lucide-react';
import { useBrickStore } from '../store/useBrickStore';
import {
  type ClassGalleryItem,
  deleteClassCreation,
  deleteClassCreationAsTeacher,
  getUrlClassCode,
  isSupabaseConfigured,
  likeClassCreation,
  listClassCreations,
  publishClassCreation,
} from '../utils/supabaseClient';

/** 담임 선생님 관리 모드 비밀번호 (학생들이 함부로 남의 작품을 지우지 못하게 보호) */
const TEACHER_PIN = '7777';

/** 현재 3D 캔버스 화면을 깔끔한 1:1 정사각형 썸네일(360×360 JPEG)로 중앙 크롭 캡처 */
function captureCanvasThumbnail(): string {
  try {
    const canvas = document.querySelector('canvas');
    if (!canvas) return '';
    const size = 360;
    const tmp = document.createElement('canvas');
    tmp.width = size;
    tmp.height = size;
    const ctx = tmp.getContext('2d');
    if (!ctx) return '';
    const srcMin = Math.min(canvas.width, canvas.height);
    const sx = (canvas.width - srcMin) / 2;
    const sy = (canvas.height - srcMin) / 2;
    ctx.drawImage(canvas, sx, sy, srcMin, srcMin, 0, 0, size, size);
    return tmp.toDataURL('image/jpeg', 0.78);
  } catch {
    return '';
  }
}

/**
 * 내 작품 보관함 + 🏫 우리반 클라우드 전시실 모달!
 * - 내 기기 보관함: 저장 / 불러오기 / 마을 합치기 / 내 조립도 도전
 * - 우리반 전시실(Supabase): 20명 학생 작품을 한곳에 올리고, 친구 작품 구경·불러오기·좋아요!
 */
export const GalleryModal: React.FC = () => {
  const galleryModalOpen = useBrickStore((s) => s.galleryModalOpen);
  const savedCreations = useBrickStore((s) => s.savedCreations);
  const bricks = useBrickStore((s) => s.bricks);
  const boardSize = useBrickStore((s) => s.boardSize);
  const studentProfile = useBrickStore((s) => s.studentProfile);

  const closeGalleryModal = useBrickStore((s) => s.closeGalleryModal);
  const openClassModal = useBrickStore((s) => s.openClassModal);
  const saveCurrentCreation = useBrickStore((s) => s.saveCurrentCreation);
  const loadCreation = useBrickStore((s) => s.loadCreation);
  const mergeCreationToBoard = useBrickStore((s) => s.mergeCreationToBoard);
  const startCustomBlueprintMission = useBrickStore((s) => s.startCustomBlueprintMission);
  const deleteCreation = useBrickStore((s) => s.deleteCreation);
  const loadRemoteBuild = useBrickStore((s) => s.loadRemoteBuild);
  const mergeRemoteBuild = useBrickStore((s) => s.mergeRemoteBuild);
  const setClassGalleryCount = useBrickStore((s) => s.setClassGalleryCount);

  const [tab, setTab] = useState<'local' | 'class'>(() =>
    isSupabaseConfigured() ? 'class' : 'local'
  );
  const [title, setTitle] = useState('');
  const [savedNotice, setSavedNotice] = useState<string | null>(null);
  const [classItems, setClassItems] = useState<ClassGalleryItem[]>([]);
  const [classLoading, setClassLoading] = useState(false);
  const [classError, setClassError] = useState<string | null>(null);
  const [publishing, setPublishing] = useState(false);
  const [teacherMode, setTeacherMode] = useState(false);
  const [teacherPinOpen, setTeacherPinOpen] = useState(false);
  const [teacherPinInput, setTeacherPinInput] = useState('');
  const [teacherPinError, setTeacherPinError] = useState(false);

  const defaultClassCode = studentProfile?.classCode ?? getUrlClassCode() ?? 'brick1';
  const [customClassCode, setCustomClassCode] = useState<string | null>(null);
  const [classInput, setClassInput] = useState(defaultClassCode);

  const activeClassCode = customClassCode ?? defaultClassCode;

  const fetchClassGallery = useCallback(async () => {
    if (!isSupabaseConfigured()) return;
    setClassLoading(true);
    setClassError(null);
    const res = await listClassCreations(activeClassCode);
    setClassItems(res.items);
    if (!res.error) setClassGalleryCount(res.items.length);
    if (res.error) setClassError(res.error);
    setClassLoading(false);
  }, [activeClassCode, setClassGalleryCount]);

  useEffect(() => {
    if (!galleryModalOpen || tab !== 'class' || !isSupabaseConfigured()) return;
    let cancelled = false;
    void listClassCreations(activeClassCode).then((res) => {
      if (cancelled) return;
      setClassItems(res.items);
      if (!res.error) setClassGalleryCount(res.items.length);
      setClassError(res.error ?? null);
    });
    return () => {
      cancelled = true;
    };
  }, [galleryModalOpen, tab, activeClassCode, setClassGalleryCount]);

  if (!galleryModalOpen) return null;

  const brickCount = bricks.length;

  const handleSaveLocal = () => {
    if (brickCount === 0) return;
    const cleanName = title.trim() || `나의 멋진 레고 #${savedCreations.length + 1}`;
    const thumb = captureCanvasThumbnail();
    saveCurrentCreation(cleanName, thumb);
    setTitle('');
    setSavedNotice('✅ 내 기기 보관함에 저장되었어요!');
    setTimeout(() => setSavedNotice(null), 2500);
  };

  const handlePublishToClass = async () => {
    if (brickCount === 0 || !studentProfile) return;
    setPublishing(true);
    setClassError(null);
    const cleanName = title.trim() || `${studentProfile.studentName}의 멋진 작품`;
    const thumb = captureCanvasThumbnail();
    const res = await publishClassCreation(studentProfile, cleanName, thumb, bricks, boardSize);
    setPublishing(false);
    if (res.ok) {
      setTitle('');
      setSavedNotice('🏫 우리반 전시실에 작품이 올라갔어요!');
      setTimeout(() => setSavedNotice(null), 2500);
      await fetchClassGallery();
    } else {
      setClassError(`올리기 실패: ${res.error}`);
    }
  };

  const handleLike = async (item: ClassGalleryItem) => {
    setClassItems((prev) =>
      prev.map((c) => (c.id === item.id ? { ...c, likes: c.likes + 1 } : c))
    );
    await likeClassCreation(item.id, item.likes);
  };

  const handleDeleteClassItem = async (item: ClassGalleryItem) => {
    const isMine = Boolean(studentProfile && studentProfile.studentId === item.studentId);
    if (!teacherMode && !isMine) return;

    const confirmed = window.confirm(
      `'${item.title}' (${item.studentNumber}번 ${item.studentName}) 작품을 전시실에서 삭제할까요?`
    );
    if (!confirmed) return;

    const ok = teacherMode
      ? await deleteClassCreationAsTeacher(item.id)
      : await deleteClassCreation(item.id, studentProfile!.studentId);

    if (ok) {
      setClassItems((prev) => {
        const next = prev.filter((c) => c.id !== item.id);
        setClassGalleryCount(next.length);
        return next;
      });
    }
  };

  const handleTeacherUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (teacherPinInput.trim() === TEACHER_PIN) {
      setTeacherMode(true);
      setTeacherPinOpen(false);
      setTeacherPinInput('');
      setTeacherPinError(false);
    } else {
      setTeacherPinError(true);
    }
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
                브릭랜드 전시실
              </h2>
              <p className="font-guide text-xs text-slate-500 sm:text-sm">
                내 기기 보관함과 우리반 친구들 공동 전시실을 함께 구경해 보세요!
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

        {/* 탭 전환: 내 기기 보관함 vs 우리반 전시실 */}
        <div className="flex items-center gap-2 border-b border-slate-100 bg-white px-5 py-2.5">
          <button
            type="button"
            onClick={() => setTab('local')}
            className={`flex h-10 items-center gap-1.5 rounded-2xl px-4 text-xs font-extrabold transition active:scale-95 sm:text-sm ${
              tab === 'local'
                ? 'bg-emerald-500 text-white shadow-sm'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            <Save className="h-4 w-4" />
            <span>내 기기 보관함 ({savedCreations.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setTab('class')}
            className={`flex h-10 items-center gap-1.5 rounded-2xl px-4 text-xs font-extrabold transition active:scale-95 sm:text-sm ${
              tab === 'class'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'bg-indigo-50 text-indigo-700 hover:bg-indigo-100'
            }`}
          >
            <Users className="h-4 w-4" />
            <span>🏫 우리반 전시실</span>
            {classItems.length > 0 && (
              <span className="rounded-full bg-white/25 px-1.5 py-0.5 text-[11px]">
                {classItems.length}
              </span>
            )}
          </button>

          {tab === 'class' && (
            <div className="ml-auto flex flex-wrap items-center gap-1.5">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const next = classInput.trim().toLowerCase() || 'brick1';
                  setCustomClassCode(next);
                }}
                className="flex items-center gap-1"
              >
                <span className="text-[11px] font-extrabold text-slate-500">반 코드:</span>
                <input
                  type="text"
                  value={classInput}
                  onChange={(e) => setClassInput(e.target.value)}
                  placeholder="brick1"
                  className="h-9 w-24 rounded-xl border-2 border-indigo-200 bg-indigo-50/50 px-2.5 text-xs font-extrabold text-indigo-800 outline-none focus:border-indigo-500"
                />
                <button
                  type="submit"
                  className="h-9 rounded-xl bg-indigo-100 px-2.5 text-xs font-extrabold text-indigo-700 hover:bg-indigo-200 active:scale-95"
                >
                  보기
                </button>
              </form>
              <button
                type="button"
                onClick={() => {
                  if (teacherMode) {
                    setTeacherMode(false);
                  } else {
                    setTeacherPinOpen((v) => !v);
                    setTeacherPinError(false);
                  }
                }}
                title="담임 선생님 작품 정리(삭제) 모드"
                className={`flex h-9 items-center gap-1 rounded-xl px-2.5 text-xs font-extrabold transition active:scale-95 ${
                  teacherMode
                    ? 'bg-amber-400 text-slate-900 shadow-sm'
                    : 'bg-slate-100 text-slate-600 hover:bg-amber-50 hover:text-amber-800'
                }`}
              >
                {teacherMode ? (
                  <>
                    <ShieldCheck className="h-3.5 w-3.5" />
                    <span>담임 ON</span>
                  </>
                ) : (
                  <>
                    <KeyRound className="h-3.5 w-3.5" />
                    <span>담임 관리</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => void fetchClassGallery()}
                disabled={classLoading}
                title="새로고침"
                className="flex h-9 items-center gap-1 rounded-xl bg-slate-100 px-3 text-xs font-extrabold text-slate-600 hover:bg-slate-200 active:scale-95"
              >
                <RefreshCw className={`h-3.5 w-3.5 ${classLoading ? 'animate-spin' : ''}`} />
                <span className="hidden sm:inline">새로고침</span>
              </button>
            </div>
          )}
        </div>

        {/* 담임 관리 비밀번호 입력 바 */}
        {tab === 'class' && teacherPinOpen && !teacherMode && (
          <form
            onSubmit={handleTeacherUnlock}
            className="flex flex-wrap items-center gap-2 border-b border-amber-100 bg-amber-50 px-5 py-2.5"
          >
            <span className="text-xs font-extrabold text-amber-900">
              🔑 담임 선생님 비밀번호 입력:
            </span>
            <input
              type="password"
              inputMode="numeric"
              value={teacherPinInput}
              onChange={(e) => {
                setTeacherPinInput(e.target.value);
                setTeacherPinError(false);
              }}
              placeholder="4자리 숫자"
              className="h-9 w-32 rounded-xl border-2 border-amber-300 bg-white px-3 text-xs font-bold text-slate-800 outline-none focus:border-amber-500"
            />
            <button
              type="submit"
              className="h-9 rounded-xl bg-amber-500 px-3 text-xs font-extrabold text-white shadow-sm active:scale-95"
            >
              확인
            </button>
            {teacherPinError && (
              <span className="text-xs font-extrabold text-rose-600">비밀번호가 달라요!</span>
            )}
          </form>
        )}

        {/* 현재 작품 저장 / 우리반 전시실 올리기 영역 */}
        <div className="flex flex-wrap items-center gap-2 border-b border-slate-100 bg-slate-50 px-5 py-3.5">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="작품 이름 입력 (예: 우리반 우주 기지)"
            className="h-11 min-w-[200px] flex-1 rounded-2xl border-2 border-slate-200 bg-white px-4 text-sm font-bold text-slate-800 outline-none focus:border-emerald-400"
          />

          {tab === 'local' ? (
            <button
              type="button"
              onClick={handleSaveLocal}
              disabled={brickCount === 0}
              className="flex h-11 items-center gap-1.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 px-4 text-sm font-extrabold text-white shadow-md transition active:scale-95 disabled:opacity-40"
            >
              <Save className="h-4 w-4" />
              <span>내 기기에 저장 ({brickCount}개)</span>
            </button>
          ) : studentProfile ? (
            <button
              type="button"
              onClick={() => void handlePublishToClass()}
              disabled={brickCount === 0 || publishing}
              className="flex h-11 items-center gap-1.5 rounded-2xl bg-gradient-to-r from-indigo-500 to-sky-500 px-4 text-sm font-extrabold text-white shadow-md transition active:scale-95 disabled:opacity-40"
            >
              <UploadCloud className="h-4 w-4" />
              <span>
                {publishing
                  ? '올리는 중...'
                  : `${studentProfile.studentNumber}번 ${studentProfile.studentName} 이름으로 올리기`}
              </span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                closeGalleryModal();
                openClassModal();
              }}
              className="flex h-11 items-center gap-1.5 rounded-2xl bg-indigo-600 px-4 text-sm font-extrabold text-white shadow-md active:scale-95"
            >
              <Users className="h-4 w-4" />
              <span>우리반 로그인하고 올리기</span>
            </button>
          )}

          {savedNotice && (
            <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-extrabold text-emerald-700">
              {savedNotice}
            </span>
          )}
        </div>

        {/* 작품 카드 목록 */}
        {tab === 'local' ? (
          <div className="grid flex-1 auto-rows-max grid-cols-1 gap-4 overflow-y-auto bg-slate-50/60 p-4 sm:grid-cols-2 sm:p-5 lg:grid-cols-3">
            {savedCreations.length === 0 ? (
              <div className="col-span-full flex flex-col items-center justify-center py-14 text-center">
                <ImageIcon className="h-12 w-12 text-slate-300" />
                <p className="mt-3 text-base font-extrabold text-slate-500">
                  아직 내 기기에 저장된 작품이 없어요!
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
                  <div className="relative aspect-square w-full shrink-0 bg-sky-100">
                    {item.thumbnail ? (
                      <img
                        src={item.thumbnail}
                        alt={item.name}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-3xl">🧱</div>
                    )}
                    <span className="font-badge absolute right-2 bottom-2 rounded-full bg-slate-900/70 px-2.5 py-0.5 text-xs font-bold text-white">
                      브릭 {item.bricks.length}개 · {item.boardSize}×{item.boardSize}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-3.5">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-hand line-clamp-1 text-2xl leading-tight text-slate-800">
                          {item.name}
                        </h3>
                        <p className="font-badge text-xs text-slate-400">{item.createdAt}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => deleteCreation(item.id)}
                        title="삭제"
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-rose-500 hover:bg-rose-100 active:scale-90"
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
                      className="mt-1.5 flex h-9 w-full items-center justify-center gap-1.5 rounded-xl bg-amber-100 text-xs font-extrabold text-amber-900 transition hover:bg-amber-200 active:scale-95"
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      <span>내 조립도로 다시 만들기!</span>
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        ) : (
          /* 🏫 우리반 클라우드 전시실 목록 (1:1 정사각형 썸네일!) */
          <div className="grid flex-1 auto-rows-max grid-cols-1 gap-4 overflow-y-auto bg-indigo-50/40 p-4 sm:grid-cols-2 sm:p-5 lg:grid-cols-3">
            {classError && (
              <div className="col-span-full rounded-2xl bg-rose-50 p-4 text-xs font-extrabold text-rose-600">
                ⚠️ {classError} (Supabase SQL Editor에서 테이블을 먼저 생성해 주세요!)
              </div>
            )}

            {!classLoading && classItems.length === 0 && !classError && (
              <div className="col-span-full flex flex-col items-center justify-center py-14 text-center">
                <Users className="h-12 w-12 text-indigo-300" />
                <p className="mt-3 text-base font-extrabold text-slate-600">
                  아직 우리반 전시실({activeClassCode})에 올라온 작품이 없어요!
                </p>
                <p className="mt-1 text-xs font-medium text-slate-400">
                  첫 번째로 멋진 작품을 올려 친구들에게 자랑해 보세요!
                </p>
              </div>
            )}

            {classItems.map((item) => {
              const isMine = Boolean(studentProfile && studentProfile.studentId === item.studentId);
              const canDelete = teacherMode || isMine;
              return (
                <div
                  key={item.id}
                  className="flex flex-col overflow-hidden rounded-3xl border-2 border-indigo-100 bg-white shadow-sm transition hover:shadow-md"
                >
                  <div className="relative aspect-square w-full shrink-0 bg-sky-100">
                    {item.thumbnail ? (
                      <img
                        src={item.thumbnail}
                        alt={item.title}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-3xl">🧱</div>
                    )}
                    <span className="absolute top-2.5 left-2.5 rounded-full bg-indigo-600/90 px-2.5 py-0.5 text-[11px] font-extrabold text-white shadow">
                      {item.studentNumber}번 {item.studentName}
                    </span>
                    <span className="font-badge absolute right-2.5 bottom-2.5 rounded-full bg-slate-900/70 px-2.5 py-0.5 text-xs font-bold text-white">
                      브릭 {item.bricks.length}개 · {item.boardSize}×{item.boardSize}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-3.5">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-hand line-clamp-1 text-2xl leading-tight text-slate-800">
                          {item.title}
                        </h3>
                        <p className="font-badge text-xs text-slate-400">{item.createdAt}</p>
                      </div>
                      {canDelete && (
                        <button
                          type="button"
                          onClick={() => void handleDeleteClassItem(item)}
                          title={teacherMode ? '담임 권한으로 삭제' : '내 작품 삭제'}
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-rose-500 hover:bg-rose-100 active:scale-90"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      )}
                    </div>

                    <div className="mt-3 flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          loadRemoteBuild(item.bricks, item.boardSize);
                          closeGalleryModal();
                        }}
                        className="flex h-9 flex-1 items-center justify-center gap-1 rounded-xl bg-sky-500 text-xs font-extrabold text-white shadow-sm active:scale-95"
                      >
                        <FolderOpen className="h-3.5 w-3.5" />
                        <span>불러오기</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          mergeRemoteBuild(item.bricks, item.boardSize);
                          closeGalleryModal();
                        }}
                        title="내 작품을 유지한 채 친구 블럭을 내 판에 복사해서 합치기!"
                        className="flex h-9 flex-1 items-center justify-center gap-1 rounded-xl bg-emerald-500 text-xs font-extrabold text-white shadow-sm active:scale-95"
                      >
                        <PlusSquare className="h-3.5 w-3.5" />
                        <span>복사·합치기</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => void handleLike(item)}
                        className="flex h-9 items-center gap-1 rounded-xl bg-pink-50 px-2.5 text-xs font-extrabold text-pink-600 hover:bg-pink-100 active:scale-95"
                      >
                        <Heart className="h-3.5 w-3.5 fill-current" />
                        <span>{item.likes}</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
