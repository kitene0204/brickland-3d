import { useEffect } from 'react';
import { LegoScene } from './components/LegoScene';
import { TopBar } from './components/TopBar';
import { ViewControls } from './components/ViewControls';
import { ToolSidebar } from './components/ToolSidebar';
import { BottomDock } from './components/BottomDock';
import { MissionHud } from './components/MissionHud';
import { MissionModal } from './components/MissionModal';
import { GalleryModal } from './components/GalleryModal';
import { PhotoModal } from './components/PhotoModal';
import { RewardsModal } from './components/RewardsModal';
import { PlayController } from './components/PlayController';
import { useBrickStore } from './store/useBrickStore';

/**
 * 브릭랜드 3D 메인 앱 컴포넌트
 * 전체 화면 3D 스테이지 위에 아이패드 친화적 플로팅 UI와
 * 전시실·사진관·보상상자·플레이 모드 컨트롤러를 모두 배치합니다.
 */
export function App() {
  const rotateBrick = useBrickStore((s) => s.rotateBrick);
  const undo = useBrickStore((s) => s.undo);
  const redo = useBrickStore((s) => s.redo);

  // PC에서 사용할 때 편리한 키보드 단축키 지원 (R: 회전, Ctrl+Z: 되돌리기, Ctrl+Y: 다시하기)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // 입력창(작품 이름 입력 등)에 타이핑 중일 때는 단축키를 무시
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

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
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [rotateBrick, undo, redo]);

  return (
    <main className="relative h-screen w-screen overflow-hidden bg-sky-100">
      {/* 360도 3D 레고 조립 스테이지 (배경 테마·플레이 모드·3D 폭죽 포함) */}
      <LegoScene />

      {/* 상단 툴바 (조립도, 전시실, 놀기, 사진, 보상, 바닥판, 되돌리기, 360°, 소리, 음성, 지우기) */}
      <TopBar />

      {/* 조립도 미션 진행 바 & 완성 축하 팝업 */}
      <MissionHud />

      {/* 모달들: 조립도 선택 / 내 작품 전시실 / 기념사진관 / 보상 상자 & 오늘의 도전 */}
      <MissionModal />
      <GalleryModal />
      <PhotoModal />
      <RewardsModal />

      {/* 만든 작품으로 노는 플레이 모드 컨트롤러 (운전 / 로켓 발사 / 공룡 걷기 / 대포알 무너뜨리기) */}
      <PlayController />

      {/* 좌측 도구 모음 (조립 / 돌리기 / 이동 / 지우개 / 복사 / 90° 회전) */}
      <ToolSidebar />

      {/* 좌측 하단 원터치 각도 보기 버튼 (기본 / 앞 / 뒤 / 왼쪽 / 오른쪽 / 위) */}
      <ViewControls />

      {/* 우측 색상 팔레트(스페셜 컬러 포함) & 브릭·피규어 선택 패널 */}
      <BottomDock />
    </main>
  );
}

export default App;
