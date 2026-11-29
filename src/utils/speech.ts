// ============================================================================
// 브릭랜드 3D — 한국어 목소리 안내 (Web Speech API TTS)
// 글을 덜 읽는 어린이도 조립도 단계 설명과 완성 축하 멘트를 귀로 들으며 조립할 수 있습니다.
// ============================================================================

/** 친절한 한국어 목소리로 문장을 읽어주는 함수 */
export function speakKorean(text: string, enabled: boolean) {
  if (!enabled || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'ko-KR';
    utter.rate = 1.02;
    utter.pitch = 1.12; // 아이들이 듣기 좋은 밝고 경쾌한 톤
    window.speechSynthesis.speak(utter);
  } catch {
    // 음성 엔진 미지원 환경에서는 조용히 무시
  }
}

/** 현재 재생 중인 안내 음성을 즉시 멈추는 함수 */
export function stopSpeech() {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // 무시
  }
}
