import React, { useState } from 'react';
import { X, Users, Link2, Check, LogOut, Radio } from 'lucide-react';
import { useBrickStore } from '../store/useBrickStore';
import {
  getUrlRoomCode,
  joinCollabRoom,
  leaveCollabRoom,
} from '../utils/collabRoom';
import { getUrlClassCode, isSupabaseConfigured } from '../utils/supabaseClient';

const QUICK_ROOMS = ['1모둠', '2모둠', '3모둠', '4모둠', '5모둠'];

/**
 * 🤝 실시간 공동작업(같이 만들기) 모달!
 * - 같은 방 이름(예: 1모둠)에 들어온 친구들이 같은 3D 바닥판에서 실시간으로 함께 레고를 조립해요!
 */
export const CollabModal: React.FC = () => {
  const collabModalOpen = useBrickStore((s) => s.collabModalOpen);
  const collabRoomCode = useBrickStore((s) => s.collabRoomCode);
  const collabPeers = useBrickStore((s) => s.collabPeers);
  const studentProfile = useBrickStore((s) => s.studentProfile);

  const closeCollabModal = useBrickStore((s) => s.closeCollabModal);
  const setCollabState = useBrickStore((s) => s.setCollabState);
  const applyCollabSync = useBrickStore((s) => s.applyCollabSync);

  const [roomInput, setRoomInput] = useState(() => getUrlRoomCode() ?? '1모둠');
  const [nameInput, setNameInput] = useState(
    () => studentProfile?.studentName ?? ''
  );
  const [joining, setJoining] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  if (!collabModalOpen) return null;

  const configured = isSupabaseConfigured();

  const handleJoin = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = (nameInput.trim() || studentProfile?.studentName || '').trim();
    if (!cleanName) {
      setErrorMsg('친구들에게 보일 내 이름을 입력해 주세요!');
      return;
    }

    setJoining(true);
    setErrorMsg(null);
    const res = await joinCollabRoom(roomInput, cleanName, {
      getLocalState: () => {
        const s = useBrickStore.getState();
        return { bricks: s.bricks, boardSize: s.boardSize, boardColor: s.boardColor };
      },
      onRemoteSync: (payload) => {
        applyCollabSync(payload.bricks, payload.boardSize, payload.boardColor);
      },
      onPeersChange: (peers) => {
        const curr = useBrickStore.getState().collabRoomCode;
        setCollabState(curr ?? roomInput.trim(), peers);
      },
    });

    setJoining(false);
    if (res.ok && res.roomCode) {
      setCollabState(res.roomCode, useBrickStore.getState().collabPeers);
    } else {
      setErrorMsg(res.error ?? '방 입장에 실패했어요.');
    }
  };

  const handleLeave = () => {
    leaveCollabRoom();
    setCollabState(null, []);
  };

  const handleCopyInvite = async () => {
    const code = collabRoomCode ?? (roomInput.trim() || '1모둠');
    const classCode = studentProfile?.classCode ?? getUrlClassCode();
    const params = new URLSearchParams();
    if (classCode) params.set('class', classCode);
    params.set('room', code);
    const url = `${window.location.origin}${window.location.pathname}?${params.toString()}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // 무시
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-3 backdrop-blur-sm sm:p-6">
      <div className="w-full max-w-md overflow-hidden rounded-3xl border-4 border-emerald-200 bg-white shadow-2xl">
        {/* 헤더 */}
        <div className="flex items-center justify-between border-b border-slate-100 bg-gradient-to-r from-emerald-50 to-teal-50 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-md">
              <Radio className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-brand text-xl text-slate-800">실시간 같이 만들기</h2>
              <p className="text-xs font-bold text-slate-500">
                같은 방 이름으로 들어오면 실시간으로 함께 조립해요!
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={closeCollabModal}
            aria-label="닫기"
            className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-slate-600 shadow-sm active:scale-90"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-5">
          {!configured ? (
            <p className="rounded-2xl bg-amber-50 p-4 text-xs font-bold text-amber-800">
              ⚠️ Supabase 환경 변수가 연결되어 있어야 실시간 공동작업을 사용할 수 있어요.
            </p>
          ) : collabRoomCode ? (
            /* 공동작업 방 접속 중 */
            <div className="flex flex-col gap-3.5">
              <div className="rounded-2xl border-2 border-emerald-200 bg-emerald-50/70 p-4">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500 px-3 py-1 text-xs font-extrabold text-white">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-white" />
                    실시간 연결됨
                  </span>
                  <span className="text-sm font-extrabold text-emerald-800">
                    방 이름: {collabRoomCode}
                  </span>
                </div>

                <p className="mt-3 mb-1.5 text-xs font-extrabold text-slate-600">
                  함께 만드는 친구들 ({collabPeers.length}명)
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {collabPeers.map((peer) => (
                    <span
                      key={peer.peerId}
                      className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-extrabold text-slate-700 shadow-sm"
                    >
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: peer.color }}
                      />
                      {peer.name}
                    </span>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => void handleCopyInvite()}
                className="flex h-11 w-full items-center justify-center gap-1.5 rounded-2xl bg-sky-500 text-sm font-extrabold text-white shadow-md active:scale-95"
              >
                {copied ? <Check className="h-4 w-4" /> : <Link2 className="h-4 w-4" />}
                <span>{copied ? '초대 링크 복사 완료!' : '모둠 친구 초대 링크 복사'}</span>
              </button>

              <button
                type="button"
                onClick={handleLeave}
                className="flex h-10 w-full items-center justify-center gap-1.5 rounded-xl bg-slate-100 text-xs font-extrabold text-slate-600 hover:bg-rose-50 hover:text-rose-600 active:scale-95"
              >
                <LogOut className="h-4 w-4" />
                <span>공동작업 방 나가기</span>
              </button>
            </div>
          ) : (
            /* 방 입장 폼 */
            <form onSubmit={handleJoin} className="flex flex-col gap-3">
              <div>
                <label className="mb-1.5 block text-xs font-extrabold text-slate-600">
                  모둠(방) 고르기 또는 직접 입력
                </label>
                <div className="mb-2 flex flex-wrap gap-1.5">
                  {QUICK_ROOMS.map((rm) => (
                    <button
                      key={rm}
                      type="button"
                      onClick={() => setRoomInput(rm)}
                      className={`h-8 rounded-xl px-3 text-xs font-extrabold transition active:scale-95 ${
                        roomInput === rm
                          ? 'bg-emerald-500 text-white shadow-sm'
                          : 'bg-slate-100 text-slate-600 hover:bg-emerald-50'
                      }`}
                    >
                      {rm}
                    </button>
                  ))}
                </div>
                <input
                  type="text"
                  value={roomInput}
                  onChange={(e) => setRoomInput(e.target.value)}
                  placeholder="방 이름 (예: 1모둠, 우주팀)"
                  required
                  className="h-11 w-full rounded-xl border-2 border-slate-200 px-3 text-sm font-bold text-slate-800 outline-none focus:border-emerald-400"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-extrabold text-slate-600">
                  내 이름 (친구들에게 표시돼요)
                </label>
                <input
                  type="text"
                  value={nameInput || studentProfile?.studentName || ''}
                  onChange={(e) => setNameInput(e.target.value)}
                  placeholder="예: 김민수"
                  required
                  className="h-11 w-full rounded-xl border-2 border-slate-200 px-3 text-sm font-bold text-slate-800 outline-none focus:border-emerald-400"
                />
              </div>

              {errorMsg && (
                <p className="rounded-xl bg-rose-50 px-3 py-2 text-xs font-extrabold text-rose-600">
                  {errorMsg}
                </p>
              )}

              <button
                type="submit"
                disabled={joining}
                className="mt-1 flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 text-sm font-extrabold text-white shadow-lg active:scale-95 disabled:opacity-50"
              >
                <Users className="h-5 w-5" />
                <span>{joining ? '연결 중...' : '🤝 공동작업 방 입장!'}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
