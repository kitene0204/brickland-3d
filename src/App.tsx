import { useEffect } from 'react';
import { LegoScene } from './components/LegoScene';
import { TopBar } from './components/TopBar';
import { ViewControls } from './components/ViewControls';
import { ToolSidebar } from './components/ToolSidebar';
import { BottomDock } from './components/BottomDock';
import { MissionHud } from './components/MissionHud';
import { MissionModal } from './components/MissionModal';
import { useBrickStore } from './store/useBrickStore';

/**
 * 브릭랜드 3D 메인 앱 컴포넌트
 * 전체 화면 3D 스테이지 위에 아이패드 친화적 플로팅 UI를 얹어 구성합니다.
 */
export function App() {
  const rotateBrick = useBrickStore((s) => s.rotateBrick);
  const undo = useBrickStore((s) => s.undo);
  const redo = useBrickStore((s) => s.redo);

  // PC에서 사용할 때 편리한 키보드 단축키 지원 (R: 회전, Ctrl+Z: 되돌리기, Ctrl+Y: 다시하기)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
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
      {/* 360도 3D 레고 조립 스테이지 */}
      <LegoScene />

      {/* 상단 툴바 (조립도 미션, 되돌리기, 360° 턴테이블 감상, 소리, 모두 치우기) */}
      <TopBar />

      {/* 조립도 미션 진행 바 & 완성 축하 팝업 */}
      <MissionHud />

      {/* 10종 조립도 선택 팝업 모달 */}
      <MissionModal />

      {/* 좌측 도구 모음 (조립 / 구경 / 지우개 / 복사 / 90° 회전) */}
      <ToolSidebar />

      {/* 우측 원터치 각도 보기 버튼 (기본 / 앞 / 뒤 / 왼쪽 / 오른쪽 / 위) */}
      <ViewControls />

      {/* 하단 색상 팔레트 & 브릭 모양 선택 독 */}
      <BottomDock />
    </main>
  );
}

export default App;
