import React, { useEffect, useRef, useState } from 'react';
import {
  Undo2,
  Redo2,
  Volume2,
  VolumeX,
  Trash2,
  RefreshCw,
  Blocks,
  BookOpen,
  Grid3X3,
  Image as ImageIcon,
  Play,
  Camera,
  Gift,
  MessageSquareText,
  ChevronDown,
  Share2,
  Users,
  Radio,
} from 'lucide-react';
import {
  BOARD_COLOR_OPTIONS,
  BOARD_SIZE_OPTIONS,
  getBoardColorOption,
} from '../types/brick';
import { useBrickStore } from '../store/useBrickStore';
import {
  MS_VOICE_STYLES,
  getSelectedMsVoiceStyle,
  previewMsVoice,
  setSelectedMsVoiceStyle,
  type MsVoiceStyleId,
} from '../utils/speech';

/**
 * 상단 툴바 컴포넌트
 * 조립도, 내 전시실, 놀기(플레이 모드), 사진 찍기, 보상 상자/오늘의 도전,
 * 바닥판 크기 선택, 되돌리기/다시하기, 360° 회전, 소리, 목소리 안내, 전체 지우기를 제공합니다.
 */
export const TopBar: React.FC = () => {
  const boardSize = useBrickStore((s) => s.boardSize);
  const boardColor = useBrickStore((s) => s.boardColor);
  const brickCount = useBrickStore((s) => s.bricks.length);
  const canUndo = useBrickStore((s) => s.past.length > 0);
  const canRedo = useBrickStore((s) => s.future.length > 0);
  const soundEnabled = useBrickStore((s) => s.soundEnabled);
  const voiceEnabled = useBrickStore((s) => s.voiceEnabled);
  const autoRotate = useBrickStore((s) => s.autoRotate);
  const activeBlueprintId = useBrickStore((s) => s.activeBlueprintId);
  const playMode = useBrickStore((s) => s.playMode);
  const savedCount = useBrickStore((s) => s.savedCreations.length);
  const classGalleryCount = useBrickStore((s) => s.classGalleryCount);
  const studentProfile = useBrickStore((s) => s.studentProfile);
  const collabRoomCode = useBrickStore((s) => s.collabRoomCode);
  const collabPeerCount = useBrickStore((s) => s.collabPeers.length);

  const setBoardSize = useBrickStore((s) => s.setBoardSize);
  const setBoardColor = useBrickStore((s) => s.setBoardColor);
  const undo = useBrickStore((s) => s.undo);
  const redo = useBrickStore((s) => s.redo);
  const toggleSound = useBrickStore((s) => s.toggleSound);
  const toggleVoice = useBrickStore((s) => s.toggleVoice);
  const toggleAutoRotate = useBrickStore((s) => s.toggleAutoRotate);
  const clearAll = useBrickStore((s) => s.clearAll);
  const openMissionModal = useBrickStore((s) => s.openMissionModal);
  const openGalleryModal = useBrickStore((s) => s.openGalleryModal);
  const openPhotoModal = useBrickStore((s) => s.openPhotoModal);
  const openRewardsModal = useBrickStore((s) => s.openRewardsModal);
  const openShareModal = useBrickStore((s) => s.openShareModal);
  const openClassModal = useBrickStore((s) => s.openClassModal);
  const openCollabModal = useBrickStore((s) => s.openCollabModal);
  const setPlayMode = useBrickStore((s) => s.setPlayMode);

  const [confirmClear, setConfirmClear] = useState(false);
  const [sizeMenuOpen, setSizeMenuOpen] = useState(false);
  const [voiceMenuOpen, setVoiceMenuOpen] = useState(false);
  const [selectedVoiceStyle, setSelectedVoiceStyle] = useState<MsVoiceStyleId>(() =>
    getSelectedMsVoiceStyle()
  );
  const voiceMenuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!voiceMenuOpen) return;
    const handlePointerDown = (e: PointerEvent) => {
      if (voiceMenuRef.current && !voiceMenuRef.current.contains(e.target as Node)) {
        setVoiceMenuOpen(false);
      }
    };
    window.addEventListener('pointerdown', handlePointerDown);
    return () => window.removeEventListener('pointerdown', handlePointerDown);
  }, [voiceMenuOpen]);

  const handleSelectVoiceStyle = (styleId: MsVoiceStyleId) => {
    setSelectedVoiceStyle(styleId);
    setSelectedMsVoiceStyle(styleId);
    if (!voiceEnabled) {
      toggleVoice();
    }
    previewMsVoice(styleId);
    setVoiceMenuOpen(false);
  };

  return (
    <>
      <header className="pointer-events-none fixed top-0 left-0 right-0 z-20 flex flex-wrap items-center justify-between gap-2 px-3 py-2.5 sm:px-4">
        {/* 왼쪽: 로고 + 핵심 재미 버튼 5종 (조립도 / 전시실 / 놀기 / 사진 / 보상) + 바닥판 크기 */}
        <div className="pointer-events-auto flex flex-wrap items-center gap-1.5">
          <div className="flex items-center gap-2 rounded-2xl bg-white/95 px-2.5 py-1.5 shadow-lg backdrop-blur-md border-2 border-[#FFD502]">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#E3000B] text-white shadow-sm ring-2 ring-[#FFD502]/70">
              <Blocks className="h-4 w-4" />
            </div>
            <div className="hidden leading-tight xl:block">
              <h1 className="font-brand text-base tracking-tight text-slate-900">
                브릭랜드 <span className="text-[#E3000B]">3D</span>
              </h1>
              <p className="font-badge text-xs font-bold text-slate-500">
                브릭 <span className="text-[#E3000B]">{brickCount}</span>개
              </p>
            </div>
          </div>

          {/* 조립도 미션 */}
          <button
            type="button"
            onClick={openMissionModal}
            className={`flex h-11 items-center gap-1 rounded-2xl px-3 text-xs font-extrabold shadow-lg transition active:scale-95 border-2 border-white sm:text-sm ${
              activeBlueprintId
                ? 'bg-[#E3000B] text-white ring-2 ring-[#FFD502]'
                : 'bg-gradient-to-r from-sky-500 to-indigo-500 text-white hover:brightness-105'
            }`}
          >
            <BookOpen className="h-4 w-4" />
            <span>조립도</span>
          </button>

          {/* 우리반 & 내 작품 전시실 */}
          <button
            type="button"
            onClick={openGalleryModal}
            className="flex h-11 items-center gap-1 rounded-2xl bg-gradient-to-r from-violet-500 to-purple-600 px-3 text-xs font-extrabold text-white shadow-lg transition active:scale-95 border-2 border-white hover:brightness-105 sm:text-sm"
          >
            <ImageIcon className="h-4 w-4" />
            <span>전시실</span>
            {(classGalleryCount > 0 || savedCount > 0) && (
              <span className="font-badge ml-0.5 rounded-full bg-white/25 px-1.5 py-0.5 text-xs font-bold">
                {classGalleryCount > 0 ? classGalleryCount : savedCount}
              </span>
            )}
          </button>

          {/* 만든 걸로 놀기 (플레이 모드) */}
          <button
            type="button"
            onClick={() => setPlayMode(playMode === 'none' ? 'drive' : 'none')}
            disabled={brickCount === 0 && playMode === 'none'}
            title="만든 작품으로 운전·로켓발사·걷기·무너뜨리기 놀기!"
            className={`flex h-11 items-center gap-1 rounded-2xl px-3 text-xs font-extrabold shadow-lg transition active:scale-95 border-2 border-white disabled:opacity-45 sm:text-sm ${
              playMode !== 'none'
                ? 'bg-rose-500 text-white ring-2 ring-rose-300'
                : 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white hover:brightness-105'
            }`}
          >
            <Play className="h-4 w-4 fill-current" />
            <span>{playMode !== 'none' ? '놀기 끝' : '놀기'}</span>
          </button>

          {/* 사진관 (배경 변경 + 기념사진 저장) */}
          <button
            type="button"
            onClick={openPhotoModal}
            title="배경을 바꾸고 멋진 기념사진 찍기!"
            className="flex h-11 items-center gap-1 rounded-2xl bg-gradient-to-r from-pink-500 to-rose-500 px-3 text-xs font-extrabold text-white shadow-lg transition active:scale-95 border-2 border-white hover:brightness-105 sm:text-sm"
          >
            <Camera className="h-4 w-4" />
            <span className="hidden sm:inline">사진</span>
          </button>

          {/* 보상 상자 & 오늘의 도전 (레고 시그니처 옐로우 포인트) */}
          <button
            type="button"
            onClick={openRewardsModal}
            title="오늘의 도전 & 황금·야광 브릭 보상 상자!"
            className="flex h-11 items-center gap-1 rounded-2xl bg-[#FFD502] px-3 text-xs font-extrabold text-slate-900 shadow-lg transition active:scale-95 border-2 border-white hover:brightness-105 sm:text-sm"
          >
            <Gift className="h-4 w-4 text-[#E3000B]" />
            <span className="hidden md:inline">보상</span>
          </button>

          {/* 링크·QR 공유 버튼 */}
          <button
            type="button"
            onClick={openShareModal}
            disabled={brickCount === 0}
            title="내 작품을 링크나 QR 코드로 친구에게 공유하기!"
            className="flex h-11 items-center gap-1 rounded-2xl bg-gradient-to-r from-cyan-500 to-sky-500 px-3 text-xs font-extrabold text-white shadow-lg transition active:scale-95 border-2 border-white hover:brightness-105 disabled:opacity-45 sm:text-sm"
          >
            <Share2 className="h-4 w-4" />
            <span className="hidden lg:inline">공유</span>
          </button>

          {/* 실시간 공동작업(같이 만들기) 버튼 */}
          <button
            type="button"
            onClick={openCollabModal}
            title="친구들과 실시간으로 함께 레고 만들기!"
            className={`flex h-11 items-center gap-1 rounded-2xl px-3 text-xs font-extrabold shadow-lg transition active:scale-95 border-2 border-white sm:text-sm ${
              collabRoomCode
                ? 'bg-emerald-500 text-white ring-2 ring-emerald-200'
                : 'bg-teal-600 text-white hover:brightness-105'
            }`}
          >
            <Radio className={`h-4 w-4 ${collabRoomCode ? 'animate-pulse' : ''}`} />
            <span>
              {collabRoomCode ? `${collabRoomCode} (${collabPeerCount})` : '같이하기'}
            </span>
          </button>

          {/* 우리반 클라우드 로그인 / 자동 저장 상태 버튼 */}
          <button
            type="button"
            onClick={openClassModal}
            title="우리반 로그인 & 클라우드 자동 저장·이어서 하기"
            className={`flex h-11 items-center gap-1 rounded-2xl px-3 text-xs font-extrabold shadow-lg transition active:scale-95 border-2 border-white sm:text-sm ${
              studentProfile
                ? 'bg-emerald-600 text-white'
                : 'bg-indigo-600 text-white hover:brightness-105'
            }`}
          >
            <Users className="h-4 w-4" />
            <span>
              {studentProfile
                ? `${studentProfile.studentNumber}번 ${studentProfile.studentName}`
                : '우리반'}
            </span>
          </button>

          {/* 바닥판 크기 & 색깔 선택 버튼 (16×16 ~ 64×64 + 8가지 테마색) */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setSizeMenuOpen((o) => !o)}
              title="레고 바닥판 크기 및 색깔 바꾸기"
              className="flex h-11 items-center gap-1.5 rounded-2xl bg-white/95 px-2.5 text-xs font-extrabold text-slate-700 shadow-lg backdrop-blur-md border-2 border-white transition active:scale-95 hover:bg-emerald-50"
            >
              <span
                className="h-3.5 w-3.5 rounded-full border border-black/15 shadow-inner"
                style={{ backgroundColor: getBoardColorOption(boardColor).base }}
              />
              <Grid3X3 className="h-4 w-4 text-emerald-600" />
              <span className="font-badge text-sm font-bold">
                {boardSize}×{boardSize}
              </span>
            </button>

            {sizeMenuOpen && (
              <div className="absolute top-13 left-0 z-30 flex w-60 flex-col gap-2 rounded-2xl border-2 border-emerald-100 bg-white p-2.5 shadow-2xl">
                <div>
                  <p className="mb-1.5 px-1.5 text-[11px] font-extrabold text-slate-400">
                    🎨 바닥판 색깔 선택
                  </p>
                  <div className="grid grid-cols-4 gap-1.5">
                    {BOARD_COLOR_OPTIONS.map((opt) => {
                      const active = boardColor === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setBoardColor(opt.id)}
                          title={opt.label}
                          className={`flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-[10px] font-extrabold transition active:scale-95 ${
                            active
                              ? 'bg-sky-50 text-sky-800 ring-2 ring-sky-400'
                              : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
                          }`}
                        >
                          <span
                            className="h-5 w-5 rounded-full border border-black/15 shadow-inner"
                            style={{ backgroundColor: opt.base }}
                          />
                          <span>{opt.label.split(' ')[1]}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="h-px bg-slate-100" />

                <div className="flex flex-col gap-1">
                  <p className="px-1.5 text-[11px] font-extrabold text-slate-400">
                    📐 바닥판 크기 선택
                  </p>
                  {BOARD_SIZE_OPTIONS.map((opt) => {
                    const isCurrent = boardSize === opt.size;
                    return (
                      <button
                        key={opt.size}
                        type="button"
                        onClick={() => {
                          setBoardSize(opt.size);
                          setSizeMenuOpen(false);
                        }}
                        className={`flex items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-extrabold transition active:scale-95 ${
                          isCurrent
                            ? 'bg-emerald-500 text-white shadow-sm'
                            : 'bg-slate-50 text-slate-700 hover:bg-emerald-50'
                        }`}
                      >
                        <span>{opt.label}</span>
                        <span className={isCurrent ? 'text-emerald-100' : 'text-slate-400'}>
                          {opt.desc}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* 오른쪽: 되돌리기 / 다시실행 / 360° / 효과음 / 목소리 / 모두 치우기 */}
        <div className="pointer-events-auto flex items-center gap-1 rounded-2xl bg-white/95 p-1 shadow-lg backdrop-blur-md border-2 border-white">
          <button
            type="button"
            onClick={undo}
            disabled={!canUndo}
            title="되돌리기 (Ctrl+Z)"
            className={`flex h-10 items-center gap-1 rounded-xl px-2 text-xs font-extrabold transition active:scale-95 sm:px-2.5 ${
              canUndo
                ? 'bg-sky-500 text-white shadow-sm hover:bg-sky-600'
                : 'bg-slate-100 text-slate-400 opacity-50'
            }`}
          >
            <Undo2 className="h-4 w-4" />
            <span className="hidden lg:inline">되돌리기</span>
          </button>

          <button
            type="button"
            onClick={redo}
            disabled={!canRedo}
            title="다시 실행 (Ctrl+Y)"
            className={`flex h-10 items-center gap-1 rounded-xl px-2 text-xs font-extrabold transition active:scale-95 sm:px-2.5 ${
              canRedo
                ? 'bg-indigo-500 text-white shadow-sm hover:bg-indigo-600'
                : 'bg-slate-100 text-slate-400 opacity-50'
            }`}
          >
            <Redo2 className="h-4 w-4" />
            <span className="hidden lg:inline">다시실행</span>
          </button>

          <div className="mx-0.5 h-6 w-px bg-slate-200" />

          <button
            type="button"
            onClick={toggleAutoRotate}
            title="360도 자동 회전 감상"
            className={`flex h-10 items-center gap-1 rounded-xl px-2.5 font-bold transition active:scale-95 ${
              autoRotate
                ? 'bg-amber-400 text-slate-900 shadow-md ring-2 ring-amber-300'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <RefreshCw className={`h-4 w-4 ${autoRotate ? 'animate-spin' : ''}`} />
            <span className="hidden text-xs xl:inline">360°</span>
          </button>

          <button
            type="button"
            onClick={toggleSound}
            title={soundEnabled ? '효과음 끄기' : '효과음 켜기'}
            className={`flex h-10 w-10 items-center justify-center rounded-xl transition active:scale-95 ${
              soundEnabled
                ? 'bg-sky-100 text-sky-600'
                : 'bg-slate-100 text-slate-400'
            }`}
          >
            {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
          </button>

          {/* 마이크로소프트 Neural 예쁜 여자 목소리 안내 ON/OFF + 톤 선택 팝오버 */}
          <div ref={voiceMenuRef} className="relative flex items-center">
            <button
              type="button"
              onClick={toggleVoice}
              title={voiceEnabled ? '목소리 안내 끄기' : '목소리 안내 켜기'}
              className={`flex h-10 items-center justify-center gap-1 rounded-l-xl pl-2 pr-1.5 text-xs font-extrabold transition active:scale-95 ${
                voiceEnabled
                  ? 'bg-emerald-100 text-emerald-700'
                  : 'bg-slate-100 text-slate-400'
              }`}
            >
              <MessageSquareText className="h-4 w-4" />
              <span className="hidden xl:inline">{voiceEnabled ? '음성' : '무음'}</span>
            </button>
            <button
              type="button"
              onClick={() => setVoiceMenuOpen((v) => !v)}
              title="예쁜 MS 여자 목소리 고르기"
              aria-label="예쁜 MS 여자 목소리 고르기"
              className={`flex h-10 w-6 items-center justify-center rounded-r-xl border-l transition active:scale-95 ${
                voiceEnabled
                  ? 'border-emerald-200 bg-emerald-100 text-emerald-700 hover:bg-emerald-200/70'
                  : 'border-slate-200 bg-slate-100 text-slate-500 hover:bg-slate-200/70'
              }`}
            >
              <ChevronDown className="h-3.5 w-3.5" />
            </button>

            {voiceMenuOpen && (
              <div className="absolute right-0 top-12 z-40 w-60 rounded-2xl border-2 border-emerald-100 bg-white p-2 shadow-2xl">
                <div className="mb-1.5 px-2 pt-0.5">
                  <p className="text-xs font-extrabold text-slate-800">
                    🎙️ MS 예쁜 여자 목소리
                  </p>
                  <p className="text-[10px] font-bold text-slate-400">
                    Microsoft SunHi Neural 기반
                  </p>
                </div>
                <div className="flex flex-col gap-1">
                  {MS_VOICE_STYLES.map((style) => {
                    const isSelected = selectedVoiceStyle === style.id;
                    return (
                      <button
                        key={style.id}
                        type="button"
                        onClick={() => handleSelectVoiceStyle(style.id)}
                        className={`flex items-center gap-2 rounded-xl px-2.5 py-2 text-left transition active:scale-98 ${
                          isSelected
                            ? 'bg-emerald-500 text-white shadow-sm'
                            : 'bg-slate-50 text-slate-700 hover:bg-emerald-50'
                        }`}
                      >
                        <span className="text-base">{style.emoji}</span>
                        <div className="min-w-0 flex-1 leading-tight">
                          <p className="text-xs font-extrabold">{style.label}</p>
                          <p
                            className={`truncate text-[10px] font-semibold ${
                              isSelected ? 'text-emerald-100' : 'text-slate-400'
                            }`}
                          >
                            {style.desc}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => brickCount > 0 && setConfirmClear(true)}
            disabled={brickCount === 0}
            title="모두 치우기"
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-50 text-rose-500 transition active:scale-95 hover:bg-rose-100 disabled:opacity-35"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </header>

      {/* 실수 방지용 '모두 치우기' 확인 모달 */}
      {confirmClear && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-3xl bg-white p-6 text-center shadow-2xl border-4 border-rose-100">
            <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-100 text-3xl">
              🧹
            </div>
            <h2 className="text-xl font-extrabold text-slate-800">
              정말 다 치울까요?
            </h2>
            <p className="mt-1.5 text-sm font-medium text-slate-500">
              지금까지 만든 브릭 {brickCount}개가 모두 정리돼요!
              <br />
              (치워도 &apos;되돌리기&apos;로 살릴 수 있어요)
            </p>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setConfirmClear(false)}
                className="h-12 rounded-2xl bg-slate-100 text-base font-bold text-slate-700 active:scale-95"
              >
                아니요
              </button>
              <button
                type="button"
                onClick={() => {
                  clearAll();
                  setConfirmClear(false);
                }}
                className="h-12 rounded-2xl bg-rose-500 text-base font-bold text-white shadow-md active:scale-95"
              >
                네, 치울게요!
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
