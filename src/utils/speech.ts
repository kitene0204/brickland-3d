// ============================================================================
// 브릭랜드 3D — 마이크로소프트 Neural 예쁜 여자 목소리(선희) 한국어 안내 엔진
// 1순위: Vercel Serverless Function(/api/tts) → Microsoft Edge SunHiNeural MP3 재생
// 2순위: 오프라인·로컬 개발환경 등에서는 브라우저 내장 MS 여성 음성(SunHi/Heami) 자동 폴백
// ============================================================================

export type MsVoiceStyleId = 'sunhi_sweet' | 'sunhi_bright' | 'sunhi_soft' | 'sunhi_story';

export interface MsVoiceStyleOption {
  id: MsVoiceStyleId;
  label: string;
  emoji: string;
  desc: string;
  fallbackRate: number;
  fallbackPitch: number;
}

/** 마이크로소프트 SunHiNeural(선희) 여자 목소리 4가지 예쁜 톤 프리셋 */
export const MS_VOICE_STYLES: MsVoiceStyleOption[] = [
  {
    id: 'sunhi_sweet',
    label: '상냥한 선희',
    emoji: '🌸',
    desc: '밝고 상냥한 MS 기본 여자 목소리',
    fallbackRate: 1.0,
    fallbackPitch: 1.06,
  },
  {
    id: 'sunhi_bright',
    label: '발랄한 햇살',
    emoji: '🎀',
    desc: '통통 튀고 발랄한 선생님 목소리',
    fallbackRate: 1.06,
    fallbackPitch: 1.14,
  },
  {
    id: 'sunhi_soft',
    label: '다정한 언니',
    emoji: '🌼',
    desc: '차분하고 따뜻하게 읽어주는 목소리',
    fallbackRate: 0.94,
    fallbackPitch: 1.01,
  },
  {
    id: 'sunhi_story',
    label: '동화책 요정',
    emoji: '✨',
    desc: '이야기 들려주듯 곱고 예쁜 목소리',
    fallbackRate: 0.96,
    fallbackPitch: 1.11,
  },
];

const VOICE_STYLE_STORAGE_KEY = 'brickland_3d_ms_voice_style_v1';
const MAX_AUDIO_CACHE = 60;

// 같은 안내 문구를 반복해서 읽을 때 즉시 재생되도록 Object URL 메모리에 캐싱
const audioCache = new Map<string, string>();
let currentAudio: HTMLAudioElement | null = null;
let currentAbort: AbortController | null = null;
let playbackSequence = 0;

/** 저장된 MS 여자 목소리 스타일 ID를 불러옵니다 */
export function getSelectedMsVoiceStyle(): MsVoiceStyleId {
  try {
    const saved = localStorage.getItem(VOICE_STYLE_STORAGE_KEY);
    if (saved && MS_VOICE_STYLES.some((v) => v.id === saved)) {
      return saved as MsVoiceStyleId;
    }
  } catch {
    // 저장소 접근 불가 환경 무시
  }
  return 'sunhi_sweet';
}

/** 선택한 MS 여자 목소리 스타일을 저장합니다 */
export function setSelectedMsVoiceStyle(styleId: MsVoiceStyleId) {
  try {
    localStorage.setItem(VOICE_STYLE_STORAGE_KEY, styleId);
  } catch {
    // 저장 공간 부족 무시
  }
}

/** 이모지·기호를 다듬어 성우가 자연스럽게 읽을 수 있는 한국어 문장으로 정제합니다 */
function cleanTextForSpeech(text: string): string {
  return text
    .replace(/×/g, '바이')
    .replace(/[[\]]/g, ' ')
    .replace(/\p{Extended_Pictographic}/gu, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 220);
}

/** 현재 브라우저에서 가장 예쁜 한국어 여성 음성(Microsoft SunHi/Heami 최우선)을 찾습니다 */
function pickBestKoreanFemaleVoice(): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;

  const koVoices = voices.filter((v) => v.lang.toLowerCase().startsWith('ko'));
  if (!koVoices.length) return null;

  const scoreVoice = (v: SpeechSynthesisVoice): number => {
    const name = v.name.toLowerCase();
    let score = 0;

    // Microsoft 한국어 여성 Neural/자연 음성 최우선
    if (name.includes('microsoft')) score += 100;
    if (name.includes('sunhi') || name.includes('선희')) score += 120;
    if (name.includes('natural') || name.includes('online')) score += 45;
    if (name.includes('heami') || name.includes('해미')) score += 70;
    if (name.includes('female') || name.includes('여성')) score += 30;

    // Apple / Google 여성·표준 음성 차순위
    if (name.includes('yuna') || name.includes('유나')) score += 65;
    if (name.includes('google') && name.includes('한국')) score += 40;

    // 남성 음성은 후순위로 제외
    if (
      name.includes('injoon') ||
      name.includes('인준') ||
      name.includes('hyunsu') ||
      name.includes('현수') ||
      name.includes('bongjin') ||
      name.includes('gookmin') ||
      name.includes('minsu') ||
      name.includes('male')
    ) {
      score -= 300;
    }
    return score;
  };

  return [...koVoices].sort((a, b) => scoreVoice(b) - scoreVoice(a))[0] ?? null;
}

/** 브라우저 내장 음성(MS SunHi/Heami 최우선)으로 폴백 재생합니다 */
function speakWithBrowserMsVoice(cleanedText: string, style: MsVoiceStyleOption) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(cleanedText);
    utter.lang = 'ko-KR';
    utter.rate = style.fallbackRate;
    utter.pitch = style.fallbackPitch;

    const bestVoice = pickBestKoreanFemaleVoice();
    if (bestVoice) {
      utter.voice = bestVoice;
    }

    window.speechSynthesis.speak(utter);
  } catch {
    // 음성 엔진 미지원 환경 무시
  }
}

/** Object URL 메모리 캐시에 안전하게 저장합니다 */
function saveAudioCache(key: string, objectUrl: string) {
  if (audioCache.size >= MAX_AUDIO_CACHE) {
    const oldestKey = audioCache.keys().next().value;
    if (oldestKey) {
      const oldUrl = audioCache.get(oldestKey);
      if (oldUrl) URL.revokeObjectURL(oldUrl);
      audioCache.delete(oldestKey);
    }
  }
  audioCache.set(key, objectUrl);
}

/** 현재 재생 중인 안내 음성과 대기 중인 네트워크 요청을 즉시 중단합니다 */
export function stopSpeech() {
  playbackSequence += 1;

  if (currentAbort) {
    currentAbort.abort();
    currentAbort = null;
  }

  if (currentAudio) {
    try {
      currentAudio.pause();
      currentAudio.currentTime = 0;
    } catch {
      // 무시
    }
    currentAudio = null;
  }

  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // 무시
    }
  }
}

/** 마이크로소프트 예쁜 여자 목소리로 한국어 문장을 읽어줍니다 */
export function speakKorean(
  text: string,
  enabled: boolean,
  styleOverride?: MsVoiceStyleId
) {
  if (!enabled || typeof window === 'undefined') return;

  const cleanedText = cleanTextForSpeech(text);
  if (!cleanedText) return;

  const styleId = styleOverride ?? getSelectedMsVoiceStyle();
  const styleOption =
    MS_VOICE_STYLES.find((v) => v.id === styleId) ?? MS_VOICE_STYLES[0];

  stopSpeech();
  const seq = playbackSequence;
  const cacheKey = `${styleId}::${cleanedText}`;

  const playFromUrl = async (url: string) => {
    if (seq !== playbackSequence) return;
    const audio = new Audio(url);
    currentAudio = audio;
    await audio.play();
  };

  const cachedUrl = audioCache.get(cacheKey);
  if (cachedUrl) {
    void playFromUrl(cachedUrl).catch(() => {
      if (seq === playbackSequence) {
        speakWithBrowserMsVoice(cleanedText, styleOption);
      }
    });
    return;
  }

  // Vercel /api/tts 호출 (3.5초 타임아웃 후 실패 시 브라우저 MS 여성 음성으로 즉시 전환)
  const controller = new AbortController();
  currentAbort = controller;
  const timer = window.setTimeout(() => controller.abort(), 3500);

  const apiUrl = `/api/tts?style=${encodeURIComponent(styleId)}&text=${encodeURIComponent(cleanedText)}`;

  void fetch(apiUrl, { signal: controller.signal })
    .then(async (res) => {
      window.clearTimeout(timer);
      const contentType = res.headers.get('content-type') ?? '';
      // Vite 개발 서버(npm run dev)에서 /api/tts가 index.html(200 text/html)을 줄 때를 정확히 걸러냅니다!
      if (!res.ok || !contentType.includes('audio')) {
        throw new Error('TTS API returned non-audio response');
      }
      const blob = await res.blob();
      if (blob.size < 100) {
        throw new Error('TTS audio blob is empty');
      }
      const objectUrl = URL.createObjectURL(blob);
      saveAudioCache(cacheKey, objectUrl);
      await playFromUrl(objectUrl);
    })
    .catch(() => {
      window.clearTimeout(timer);
      if (seq === playbackSequence) {
        speakWithBrowserMsVoice(cleanedText, styleOption);
      }
    });
}

/** 목소리 선택 메뉴에서 예쁜 여자 목소리를 바로 들어보는 미리듣기 함수 */
export function previewMsVoice(styleId: MsVoiceStyleId) {
  speakKorean('안녕하세요! 브릭랜드에서 멋진 레고를 함께 만들어 봐요!', true, styleId);
}
