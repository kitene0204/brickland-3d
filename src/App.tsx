import { Suspense, lazy, useEffect } from 'react';
import { LegoScene } from './components/LegoScene';
import { TopBar } from './components/TopBar';
import { ViewControls } from './components/ViewControls';
import { ToolSidebar } from './components/ToolSidebar';
import { BottomDock } from './components/BottomDock';
import { MissionHud } from './components/MissionHud';
import { PlayController } from './components/PlayController';
import { MultiSelectBar } from './components/MultiSelectBar';
import { useBrickStore } from './store/useBrickStore';
import { parseShareHash } from './utils/shareBuild';
import {
  countClassCreations,
  getUrlClassCode,
  isSupabaseConfigured,
  saveStudentDraft,
} from './utils/supabaseClient';
import {
  broadcastCollabState,
  getUrlRoomCode,
  isApplyingRemoteSync,
} from './utils/collabRoom';

// 코드 분할: 모달 컴포넌트는 열릴 때 지연 로딩하여 초기 번들 크기를 줄입니다!
const MissionModal = lazy(() =>
  import('./components/MissionModal').then((m) => ({ default: m.MissionModal }))
);
const GalleryModal = lazy(() =>
  import('./components/GalleryModal').then((m) => ({ default: m.GalleryModal }))
);
const PhotoModal = lazy(() =>
  import('./components/PhotoModal').then((m) => ({ default: m.PhotoModal }))
);
const RewardsModal = lazy(() =>
  import('./components/RewardsModal').then((m) => ({ default: m.RewardsModal }))
);
const ShareModal = lazy(() =>
  import('./components/ShareModal').then((m) => ({ default: m.ShareModal }))
);
const ClassLoginModal = lazy(() =>
  import('./components/ClassLoginModal').then((m) => ({ default: m.ClassLoginModal }))
);
const CollabModal = lazy(() =>
  import('./components/CollabModal').then((m) => ({ default: m.CollabModal }))
);

/**
 * 브릭랜드 3D 메인 앱 컴포넌트
 */
export function App() {
  const rotateBrick = useBrickStore((s) => s.rotateBrick);
  const undo = useBrickStore((s) => s.undo);
  const redo = useBrickStore((s) => s.redo);
  const photoModalOpen = useBrickStore((s) => s.photoModalOpen);
  const studentProfile = useBrickStore((s) => s.studentProfile);
  const collabRoomCode = useBrickStore((s) => s.collabRoomCode);
  const bricks = useBrickStore((s) => s.bricks);
  const boardSize = useBrickStore((s) => s.boardSize);
  const boardColor = useBrickStore((s) => s.boardColor);
  const loadRemoteBuild = useBrickStore((s) => s.loadRemoteBuild);
  const openCollabModal = useBrickStore((s) => s.openCollabModal);
  const setClassGalleryCount = useBrickStore((s) => s.setClassGalleryCount);

  // 0) 우리반 전시실 작품 개수를 상단 배지에 자동 표시
  useEffect(() => {
    if (!isSupabaseConfigured()) return;
    const code = studentProfile?.classCode ?? getUrlClassCode() ?? 'brick1';
    void countClassCreations(code).then((cnt) => setClassGalleryCount(cnt));
  }, [studentProfile, setClassGalleryCount]);

  // 1) 링크·QR로 공유받은 작품(#share=...) 또는 공동작업 방 링크(?room=...) 자동 처리!
  useEffect(() => {
    const shared = parseShareHash(window.location.hash);
    if (shared && shared.bricks.length > 0) {
      loadRemoteBuild(shared.bricks, shared.boardSize);
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
    if (getUrlRoomCode()) {
      openCollabModal();
    }
  }, [loadRemoteBuild, openCollabModal]);

  // 1-B) 실시간 공동작업 방에 접속 중일 때 브릭·바닥판 변화를 모둠 친구들에게 실시간 전송!
  useEffect(() => {
    if (!collabRoomCode || isApplyingRemoteSync()) return;
    const timer = window.setTimeout(() => {
      broadcastCollabState(bricks, boardSize, boardColor);
    }, 90);
    return () => window.clearTimeout(timer);
  }, [collabRoomCode, bricks, boardSize, boardColor]);

  // 2) 우리반 학생 로그인 상태일 때 2.5초마다 클라우드 자동 저장 (이어서 하기용!)
  useEffect(() => {
    if (!studentProfile || !isSupabaseConfigured()) return;
    const timer = window.setTimeout(() => {
      void saveStudentDraft(studentProfile.studentId, bricks, boardSize);
    }, 2500);
    return () => window.clearTimeout(timer);
  }, [studentProfile, bricks, boardSize]);

  // 3) PC 키보드 단축키 (Esc: 모달 닫기, R: 회전, Ctrl+Z: 되돌리기, Ctrl+Y: 다시실행)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

      if (e.key === 'Escape') {
        const s = useBrickStore.getState();
        if (s.missionModalOpen) s.closeMissionModal();
        if (s.galleryModalOpen) s.closeGalleryModal();
        if (s.photoModalOpen) s.closePhotoModal();
        if (s.rewardsModalOpen) s.closeRewardsModal();
        if (s.shareModalOpen) s.closeShareModal();
        if (s.classModalOpen) s.closeClassModal();
        if (s.collabModalOpen) s.closeCollabModal();
        return;
      }

      if (e.key === 'r' || e.key === 'R') {
        rotateBrick();
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
        e.preventDefault();
        if (e.shiftKey) {
          redo();
        } else {
          undo();
        }
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'y') {
        e.preventDefault();
        redo();
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'd') {
        e.preventDefault();
        useBrickStore.getState().smartDuplicateBricks();
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'c') {
        e.preventDefault();
        useBrickStore.getState().copySelectedBricks();
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'v') {
        e.preventDefault();
        useBrickStore.getState().pasteClipboardBricks();
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'g') {
        e.preventDefault();
        useBrickStore.getState().toggleGroupSelectedBricks();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [rotateBrick, undo, redo]);

  return (
    <main className="relative h-screen w-screen overflow-hidden bg-sky-100">
      {/* 360도 3D 레고 조립 스테이지 */}
      <LegoScene />

      {/* 사진관 라이브 뷰파인더 모드일 때는 주변 툴바를 숨겨 3D 화면을 100% 넓게 씁니다! */}
      {!photoModalOpen && (
        <>
          <TopBar />
          <MissionHud />
          <PlayController />
          <MultiSelectBar />
          <ToolSidebar />
          <ViewControls />
          <BottomDock />
        </>
      )}

      {/* 코드 분할된 모달들 */}
      <Suspense fallback={null}>
        <MissionModal />
        <GalleryModal />
        <PhotoModal />
        <RewardsModal />
        <ShareModal />
        <ClassLoginModal />
        <CollabModal />
      </Suspense>
    </main>
  );
}

export default App;
