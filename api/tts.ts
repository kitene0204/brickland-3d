import { metric } from '@vercel/functions';
import { MsEdgeTTS, OUTPUT_FORMAT } from 'msedge-tts';

/** Vercel Serverless Function 최대 실행 시간(초) */
export const maxDuration = 30;

const MS_VOICE_ID = 'ko-KR-SunHiNeural';

/** 마이크로소프트 SunHiNeural(선희) 여성 목소리 기반 4가지 예쁜 톤 프리셋 */
const VOICE_STYLES: Record<string, { rate: string; pitch: string }> = {
  sunhi_sweet: { rate: '+2%', pitch: '+4Hz' },   // 🌸 상냥한 선희 (기본)
  sunhi_bright: { rate: '+7%', pitch: '+10Hz' }, // 🎀 발랄한 햇살
  sunhi_soft: { rate: '-4%', pitch: '+0Hz' },    // 🌼 다정한 언니
  sunhi_story: { rate: '-2%', pitch: '+8Hz' },   // ✨ 동화책 요정
};

/** 이모지·제어문자 제거 및 XML/SSML 안전 문자열 정제 */
function sanitizeSpeechText(raw: string): string {
  return raw
    .replace(/\p{Cc}/gu, ' ')
    .replace(/×/g, '바이')
    .replace(/\p{Extended_Pictographic}/gu, '')
    .replace(/[&<>]/g, (ch) => (ch === '&' ? '그리고' : ' '))
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 220);
}

/**
 * GET /api/tts?text=...&style=sunhi_sweet
 * 마이크로소프트 Edge Read Aloud Neural 여성 음성(ko-KR-SunHiNeural)을 MP3로 합성해 반환합니다.
 */
export async function GET(request: Request): Promise<Response> {
  const startedAt = performance.now();
  const { searchParams } = new URL(request.url);
  const rawStyle = searchParams.get('style') ?? 'sunhi_sweet';
  const styleKey = rawStyle in VOICE_STYLES ? rawStyle : 'sunhi_sweet';
  const prosody = VOICE_STYLES[styleKey];
  const cleanedText = sanitizeSpeechText(searchParams.get('text') ?? '');

  if (!cleanedText) {
    metric('tts.synthesized', 1, { outcome: 'invalid', style: styleKey });
    return Response.json({ error: '읽을 문장이 비어 있습니다.' }, { status: 400 });
  }

  let tts: MsEdgeTTS | null = null;

  try {
    tts = new MsEdgeTTS({ connectionTimeoutMs: 8000, synthesisTimeoutMs: 12000 });
    await tts.setMetadata(MS_VOICE_ID, OUTPUT_FORMAT.AUDIO_24KHZ_96KBITRATE_MONO_MP3);

    const { audioStream } = tts.toStream(cleanedText, {
      rate: prosody.rate,
      pitch: prosody.pitch,
    });

    const chunks: Buffer[] = [];
    for await (const chunk of audioStream) {
      chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
    }

    const audioBuffer = Buffer.concat(chunks);
    if (audioBuffer.length === 0) {
      throw new Error('Empty audio stream received from Microsoft TTS');
    }

    metric('tts.synthesized', 1, { outcome: 'success', style: styleKey });
    metric('tts.latency_ms', Math.round(performance.now() - startedAt), { style: styleKey });

    return new Response(new Uint8Array(audioBuffer), {
      status: 200,
      headers: {
        'Content-Type': 'audio/mpeg',
        'Content-Length': String(audioBuffer.length),
        // 같은 안내 문구는 CDN/브라우저에서 오래 캐시해 빠르고 안정적으로 재생!
        'Cache-Control': 'public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400',
      },
    });
  } catch (error) {
    metric('tts.synthesized', 1, { outcome: 'error', style: styleKey });
    metric('tts.latency_ms', Math.round(performance.now() - startedAt), { style: styleKey });
    const message = error instanceof Error ? error.message : 'MS TTS synthesis failed';
    return Response.json({ error: message }, { status: 502 });
  } finally {
    tts?.close();
  }
}
