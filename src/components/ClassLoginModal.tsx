import React, { useState } from 'react';
import { X, Cloud, CloudUpload, CloudDownload, LogOut, CheckCircle2, Users, Link2, Check } from 'lucide-react';
import { useBrickStore } from '../store/useBrickStore';
import {
  getUrlClassCode,
  isSupabaseConfigured,
  loadStudentDraft,
  loginOrRegisterStudent,
  saveStudentDraft,
} from '../utils/supabaseClient';

/**
 * 우리반 학생 로그인 & 클라우드 이어서 하기 모달 (20명 교실용!)
 * - 반 코드 + 출석 번호(1~20번) + 이름 + 4자리 PIN으로 5초 만에 로그인!
 * - 학교 컴퓨터에서 만들던 작품을 집에 가서도 그대로 이어서 만들 수 있어요!
 */
export const ClassLoginModal: React.FC = () => {
  const classModalOpen = useBrickStore((s) => s.classModalOpen);
  const studentProfile = useBrickStore((s) => s.studentProfile);
  const bricks = useBrickStore((s) => s.bricks);
  const boardSize = useBrickStore((s) => s.boardSize);

  const closeClassModal = useBrickStore((s) => s.closeClassModal);
  const setStudentProfile = useBrickStore((s) => s.setStudentProfile);
  const loadRemoteBuild = useBrickStore((s) => s.loadRemoteBuild);

  const urlClassCode = getUrlClassCode();
  const [classCode, setClassCode] = useState(urlClassCode ?? 'brick1');
  const [studentNumber, setStudentNumber] = useState(1);
  const [studentName, setStudentName] = useState('');
  const [pin, setPin] = useState('');
  const [loading, setLoading] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [linkCopied, setLinkCopied] = useState(false);

  const handleCopyClassLink = async (code: string) => {
    const clean = code.trim().toLowerCase() || 'brick1';
    const url = `${window.location.origin}${window.location.pathname}?class=${encodeURIComponent(clean)}`;
    try {
      await navigator.clipboard.writeText(url);
      setLinkCopied(true);
      setTimeout(() => setLinkCopied(false), 2000);
    } catch {
      // 클립보드 권한 없는 환경 무시
    }
  };

  if (!classModalOpen) return null;

  const configured = isSupabaseConfigured();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);
    setStatusMsg(null);

    const res = await loginOrRegisterStudent(classCode, studentNumber, studentName, pin);
    if (res.error || !res.profile) {
      setErrorMsg(res.error ?? '로그인에 실패했어요.');
      setLoading(false);
      return;
    }

    // 기존에 클라우드에 저장해 둔 작업을 먼저 불러온 뒤 로그인 상태를 확정 (느린 Wi-Fi에서 빈 판이 덮어쓰이는 것 방지!)
    const draft = await loadStudentDraft(res.profile.studentId);
    if (draft.bricks && draft.bricks.length > 0 && draft.boardSize) {
      loadRemoteBuild(draft.bricks, draft.boardSize);
      setStudentProfile(res.profile);
      setStatusMsg(
        `환영해요 ${res.profile.studentName}! 저장해 둔 작품(${draft.bricks.length}개)을 이어서 불러왔어요! 🎉`
      );
    } else if (bricks.length > 0) {
      setStudentProfile(res.profile);
      await saveStudentDraft(res.profile.studentId, bricks, boardSize);
      setStatusMsg(
        `환영해요 ${res.profile.studentName}! 지금 만들던 작품을 클라우드에 안전하게 저장했어요! ☁️`
      );
    } else {
      setStudentProfile(res.profile);
      setStatusMsg(`환영해요 ${res.profile.studentName}! 이제 만들면 자동으로 저장돼요! ✨`);
    }

    setLoading(false);
  };

  const handleManualSave = async () => {
    if (!studentProfile) return;
    setLoading(true);
    setErrorMsg(null);
    const res = await saveStudentDraft(studentProfile.studentId, bricks, boardSize);
    if (res.ok) {
      setStatusMsg(`지금 상태(브릭 ${bricks.length}개)를 클라우드에 저장했어요! ✅`);
    } else {
      setErrorMsg(`저장 실패: ${res.error}`);
    }
    setLoading(false);
  };

  const handleManualLoad = async () => {
    if (!studentProfile) return;
    setLoading(true);
    setErrorMsg(null);
    const draft = await loadStudentDraft(studentProfile.studentId);
    if (draft.error) {
      setErrorMsg(`불러오기 실패: ${draft.error}`);
    } else if (draft.bricks && draft.bricks.length > 0 && draft.boardSize) {
      loadRemoteBuild(draft.bricks, draft.boardSize);
      setStatusMsg(`클라우드에 저장된 작품(${draft.bricks.length}개)을 불러왔어요! 🧱`);
    } else {
      setStatusMsg('아직 클라우드에 저장된 작업이 없어요.');
    }
    setLoading(false);
  };

  const handleLogout = () => {
    setStudentProfile(null);
    setPin('');
    setStatusMsg(null);
    setErrorMsg(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-3 backdrop-blur-sm sm:p-6">
      <div className="w-full max-w-md overflow-hidden rounded-3xl border-4 border-indigo-200 bg-white shadow-2xl">
        {/* 헤더 */}
        <div className="flex items-center justify-between border-b border-slate-100 bg-gradient-to-r from-indigo-50 to-sky-50 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-sky-500 text-white shadow-md">
              <Users className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-brand text-xl text-slate-800">우리반 클라우드 저장</h2>
              <p className="text-xs font-bold text-slate-500">
                학교에서도 집에서도 만들던 레고를 이어서 해요!
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={closeClassModal}
            aria-label="닫기"
            className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-slate-600 shadow-sm active:scale-90"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-5">
          {!configured ? (
            <div className="rounded-2xl bg-amber-50 p-4 text-xs font-bold text-amber-800">
              ⚠️ 아직 Supabase 환경 변수(`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`)가 연결되지 않았어요.
            </div>
          ) : studentProfile ? (
            /* 로그인 완료 상태 */
            <div className="flex flex-col gap-3.5">
              <div className="flex items-center justify-between rounded-2xl border-2 border-emerald-200 bg-emerald-50/70 p-4">
                <div>
                  <span className="inline-block rounded-full bg-indigo-500 px-2.5 py-0.5 text-[11px] font-extrabold text-white">
                    반 코드: {studentProfile.classCode}
                  </span>
                  <p className="mt-1 text-lg font-extrabold text-slate-800">
                    {studentProfile.studentNumber}번 {studentProfile.studentName}
                  </p>
                  <p className="flex items-center gap-1 text-xs font-bold text-emerald-700">
                    <Cloud className="h-3.5 w-3.5" />
                    브릭을 놓으면 2초마다 자동 저장 중!
                  </p>
                </div>
                <CheckCircle2 className="h-9 w-9 text-emerald-500" />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={handleManualSave}
                  disabled={loading}
                  className="flex h-12 items-center justify-center gap-1.5 rounded-2xl bg-sky-500 text-sm font-extrabold text-white shadow-md active:scale-95 disabled:opacity-50"
                >
                  <CloudUpload className="h-4 w-4" />
                  <span>지금 저장하기</span>
                </button>
                <button
                  type="button"
                  onClick={handleManualLoad}
                  disabled={loading}
                  className="flex h-12 items-center justify-center gap-1.5 rounded-2xl bg-indigo-500 text-sm font-extrabold text-white shadow-md active:scale-95 disabled:opacity-50"
                >
                  <CloudDownload className="h-4 w-4" />
                  <span>이어서 불러오기</span>
                </button>
              </div>

              {statusMsg && (
                <p className="rounded-xl bg-emerald-50 px-3 py-2 text-xs font-extrabold text-emerald-700">
                  {statusMsg}
                </p>
              )}
              {errorMsg && (
                <p className="rounded-xl bg-rose-50 px-3 py-2 text-xs font-extrabold text-rose-600">
                  {errorMsg}
                </p>
              )}

              <button
                type="button"
                onClick={() => void handleCopyClassLink(studentProfile.classCode)}
                className="flex h-10 w-full items-center justify-center gap-1.5 rounded-xl bg-indigo-50 text-xs font-extrabold text-indigo-700 hover:bg-indigo-100 active:scale-95"
              >
                {linkCopied ? <Check className="h-4 w-4 text-emerald-600" /> : <Link2 className="h-4 w-4" />}
                <span>
                  {linkCopied
                    ? '전용 링크가 복사되었어요!'
                    : `우리반(${studentProfile.classCode}) 전용 접속 링크 복사`}
                </span>
              </button>

              <button
                type="button"
                onClick={handleLogout}
                className="flex h-10 w-full items-center justify-center gap-1.5 rounded-xl bg-slate-100 text-xs font-extrabold text-slate-600 hover:bg-rose-50 hover:text-rose-600 active:scale-95"
              >
                <LogOut className="h-4 w-4" />
                <span>다른 친구로 바꾸기 (로그아웃)</span>
              </button>
            </div>
          ) : (
            /* 학생 로그인 / 첫 등록 폼 */
            <form onSubmit={handleLogin} className="flex flex-col gap-3">
              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="mb-1 block text-xs font-extrabold text-slate-600">
                    반 코드
                  </label>
                  <input
                    type="text"
                    value={classCode}
                    onChange={(e) => setClassCode(e.target.value)}
                    placeholder="예: brick1"
                    className="h-11 w-full rounded-xl border-2 border-slate-200 px-3 text-sm font-bold text-slate-800 outline-none focus:border-indigo-400"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-extrabold text-slate-600">
                    출석 번호 (1~20번)
                  </label>
                  <select
                    value={studentNumber}
                    onChange={(e) => setStudentNumber(Number(e.target.value))}
                    className="h-11 w-full rounded-xl border-2 border-slate-200 bg-white px-3 text-sm font-bold text-slate-800 outline-none focus:border-indigo-400"
                  >
                    {Array.from({ length: 30 }, (_, i) => i + 1).map((num) => (
                      <option key={num} value={num}>
                        {num}번
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-extrabold text-slate-600">
                  내 이름
                </label>
                <input
                  type="text"
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  placeholder="예: 김민수"
                  required
                  className="h-11 w-full rounded-xl border-2 border-slate-200 px-3 text-sm font-bold text-slate-800 outline-none focus:border-indigo-400"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-extrabold text-slate-600">
                  나만의 비밀번호 (숫자 4자리)
                </label>
                <input
                  type="password"
                  inputMode="numeric"
                  maxLength={8}
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  placeholder="예: 1234 (처음 입력한 번호가 내 비밀번호가 돼요!)"
                  required
                  className="h-11 w-full rounded-xl border-2 border-slate-200 px-3 text-sm font-bold text-slate-800 outline-none focus:border-indigo-400"
                />
              </div>

              {errorMsg && (
                <p className="rounded-xl bg-rose-50 px-3 py-2 text-xs font-extrabold text-rose-600">
                  {errorMsg}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="mt-1 flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-500 to-sky-500 text-sm font-extrabold text-white shadow-lg active:scale-95 disabled:opacity-50"
              >
                <Cloud className="h-5 w-5" />
                <span>{loading ? '연결 중...' : '우리반 로그인 & 이어서 하기!'}</span>
              </button>

              <button
                type="button"
                onClick={() => void handleCopyClassLink(classCode)}
                className="flex h-9 w-full items-center justify-center gap-1.5 rounded-xl bg-slate-100 text-xs font-extrabold text-slate-600 hover:bg-indigo-50 hover:text-indigo-700 active:scale-95"
              >
                {linkCopied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Link2 className="h-3.5 w-3.5" />}
                <span>
                  {linkCopied
                    ? '전용 링크 복사됨! 학생들에게 공유해 주세요'
                    : `선생님용: '${classCode.trim() || 'brick1'}' 반 전용 링크 복사`}
                </span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
