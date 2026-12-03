import React, { useEffect, useMemo, useState } from 'react';
import QRCode from 'qrcode';
import { X, Copy, Check, Download, Share2 } from 'lucide-react';
import { useBrickStore } from '../store/useBrickStore';
import { buildShareUrl } from '../utils/shareBuild';

/**
 * 작품 공유 모달 (링크 복사 + QR 코드 생성)
 * 링크나 QR 코드를 친구에게 보내면 내 레고 작품이 친구 화면에 그대로 열립니다!
 */
export const ShareModal: React.FC = () => {
  const shareModalOpen = useBrickStore((s) => s.shareModalOpen);
  const bricks = useBrickStore((s) => s.bricks);
  const boardSize = useBrickStore((s) => s.boardSize);
  const closeShareModal = useBrickStore((s) => s.closeShareModal);

  const [qrDataUrl, setQrDataUrl] = useState<string | null>(null);
  const [qrTooLong, setQrTooLong] = useState(false);
  const [copied, setCopied] = useState(false);

  const shareUrl = useMemo(() => {
    if (!shareModalOpen || bricks.length === 0) return '';
    return buildShareUrl(bricks, boardSize);
  }, [shareModalOpen, bricks, boardSize]);

  useEffect(() => {
    if (!shareUrl) return;
    let cancelled = false;
    QRCode.toDataURL(shareUrl, {
      width: 240,
      margin: 2,
      color: { dark: '#0F172A', light: '#FFFFFF' },
    })
      .then((url) => {
        if (!cancelled) {
          setQrDataUrl(url);
          setQrTooLong(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setQrDataUrl(null);
          setQrTooLong(true);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [shareUrl]);

  if (!shareModalOpen) return null;

  const handleCopy = async () => {
    if (!shareUrl) return;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // 클립보드 권한이 없는 경우 fallback
      const input = document.createElement('input');
      input.value = shareUrl;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDownloadQr = () => {
    if (!qrDataUrl) return;
    const link = document.createElement('a');
    link.href = qrDataUrl;
    link.download = `브릭랜드_QR_${Date.now()}.png`;
    link.click();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-3 backdrop-blur-sm sm:p-6">
      <div className="w-full max-w-md overflow-hidden rounded-3xl border-4 border-sky-200 bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-100 bg-gradient-to-r from-sky-50 to-indigo-50 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500 to-indigo-600 text-white shadow-md">
              <Share2 className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-brand text-xl text-slate-800">친구에게 작품 공유</h2>
              <p className="text-xs font-bold text-slate-500">
                링크나 QR 코드를 찍으면 내 작품이 바로 열려요!
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={closeShareModal}
            aria-label="닫기"
            className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-slate-600 shadow-sm active:scale-90"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex flex-col items-center gap-4 p-5">
          {bricks.length === 0 ? (
            <p className="py-8 text-center text-sm font-bold text-slate-400">
              먼저 브릭을 하나 이상 놓아야 공유할 수 있어요!
            </p>
          ) : (
            <>
              {/* QR 코드 */}
              <div className="flex flex-col items-center rounded-3xl border-2 border-slate-100 bg-slate-50 p-4">
                {qrDataUrl && !qrTooLong ? (
                  <>
                    <img
                      src={qrDataUrl}
                      alt="작품 공유 QR 코드"
                      className="h-52 w-52 rounded-2xl border-2 border-white shadow-md"
                    />
                    <button
                      type="button"
                      onClick={handleDownloadQr}
                      className="mt-3 flex items-center gap-1 rounded-xl bg-white px-3 py-1.5 text-xs font-extrabold text-slate-700 shadow-sm hover:bg-slate-100 active:scale-95"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>QR 이미지 저장</span>
                    </button>
                  </>
                ) : (
                  <p className="max-w-xs py-6 text-center text-xs font-bold text-amber-700">
                    브릭이 아주 많아 QR 코드 용량을 넘었어요!
                    <br />
                    아래 링크 복사 버튼이나 &apos;우리반 전시실&apos;에 올려서 공유해 주세요.
                  </p>
                )}
              </div>

              {/* 공유 링크 복사 */}
              <div className="w-full">
                <p className="mb-1.5 text-xs font-extrabold text-slate-500">
                  공유 링크 (브릭 {bricks.length}개 · {boardSize}×{boardSize})
                </p>
                <div className="flex gap-2">
                  <input
                    type="text"
                    readOnly
                    value={shareUrl}
                    className="h-11 flex-1 rounded-2xl border-2 border-slate-200 bg-slate-50 px-3 text-xs font-bold text-slate-600 outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleCopy}
                    className={`flex h-11 shrink-0 items-center gap-1.5 rounded-2xl px-4 text-xs font-extrabold text-white shadow-md transition active:scale-95 ${
                      copied ? 'bg-emerald-500' : 'bg-sky-500 hover:bg-sky-600'
                    }`}
                  >
                    {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                    <span>{copied ? '복사됨!' : '링크 복사'}</span>
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
