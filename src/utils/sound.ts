// ============================================================================
// 브릭랜드 3D — 세련된 택타일(Tactile) 레고 사운드 엔진 (Web Audio API)
// 필터링된 플라스틱 클릭 노이즈 + 따뜻한 마림바/벨 하모닉스 + 펀치감 있는 로우엔드
// ============================================================================

let audioCtx: AudioContext | null = null;
let noiseBuffer: AudioBuffer | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

/** 플라스틱 타격음·충격음에 쓰이는 짧은 화이트 노이즈 버퍼 캐시 */
function getNoiseBuffer(ctx: AudioContext): AudioBuffer {
  if (noiseBuffer && noiseBuffer.sampleRate === ctx.sampleRate) return noiseBuffer;
  const length = Math.floor(ctx.sampleRate * 0.25);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  noiseBuffer = buffer;
  return buffer;
}

/** 따뜻한 마림바/벨 스타일의 음표 하나를 부드럽게 재생하는 도우미 */
function playBellNote(
  ctx: AudioContext,
  freq: number,
  startTime: number,
  duration: number,
  volume = 0.16
) {
  const osc1 = ctx.createOscillator();
  const osc2 = ctx.createOscillator();
  const gain = ctx.createGain();
  const filter = ctx.createBiquadFilter();

  osc1.type = 'sine';
  osc2.type = 'triangle';
  osc1.frequency.setValueAtTime(freq, startTime);
  osc2.frequency.setValueAtTime(freq * 2, startTime); // 부드러운 옥타브 배음

  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(3200, startTime);
  filter.frequency.exponentialRampToValueAtTime(900, startTime + duration);

  const subGain = ctx.createGain();
  subGain.gain.setValueAtTime(0.22, startTime);

  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.linearRampToValueAtTime(volume, startTime + 0.008);
  gain.gain.exponentialRampToValueAtTime(0.0008, startTime + duration);

  osc1.connect(filter);
  osc2.connect(subGain);
  subGain.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);

  osc1.start(startTime);
  osc2.start(startTime);
  osc1.stop(startTime + duration + 0.02);
  osc2.stop(startTime + duration + 0.02);
}

/** 🧱 브릭을 끼울 때: 진짜 레고 플라스틱이 맞물리는 경쾌한 "탁-똑!" 소리 */
export function playSnapSound(enabled: boolean) {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;

  // 1) 14ms 초단기 플라스틱 타격음 (밴드패스 필터 노이즈)
  const noise = ctx.createBufferSource();
  noise.buffer = getNoiseBuffer(ctx);
  const bp = ctx.createBiquadFilter();
  bp.type = 'bandpass';
  bp.frequency.setValueAtTime(2400, now);
  bp.Q.setValueAtTime(2.6, now);
  const nGain = ctx.createGain();
  nGain.gain.setValueAtTime(0.22, now);
  nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.018);

  noise.connect(bp);
  bp.connect(nGain);
  nGain.connect(ctx.destination);
  noise.start(now);
  noise.stop(now + 0.022);

  // 2) 따뜻한 ABS 플라스틱 공명 "똑!"
  const body = ctx.createOscillator();
  const bGain = ctx.createGain();
  body.type = 'sine';
  body.frequency.setValueAtTime(620, now);
  body.frequency.exponentialRampToValueAtTime(290, now + 0.045);

  bGain.gain.setValueAtTime(0.001, now);
  bGain.gain.linearRampToValueAtTime(0.2, now + 0.004);
  bGain.gain.exponentialRampToValueAtTime(0.001, now + 0.055);

  body.connect(bGain);
  bGain.connect(ctx.destination);
  body.start(now);
  body.stop(now + 0.06);
}

/** 🫧 브릭을 떼어낼 때(지우개): 깔끔하고 부드러운 언클립 "뽁~" 소리 */
export function playDeleteSound(enabled: boolean) {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(520, now);
  osc.frequency.exponentialRampToValueAtTime(210, now + 0.075);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.16, now + 0.006);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.085);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.09);
}

/** ⚙️ 브릭 90° 회전 / 선택: 애플워치 크라운 느낌의 정교한 틱 "착!" */
export function playRotateSound(enabled: boolean) {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(980, now);
  osc.frequency.exponentialRampToValueAtTime(1240, now + 0.024);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.095, now + 0.003);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.032);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.036);
}

/** ✨ 조립도 한 단계 완성: 산뜻한 마림바 2화음 "딩-동!" */
export function playStepSuccessSound(enabled: boolean) {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  playBellNote(ctx, 587.33, now, 0.22, 0.14); // D5
  playBellNote(ctx, 880.0, now + 0.065, 0.3, 0.16); // A5
}

/** 🎉 조립도/레이스 완주 축하 팡파르: 화사한 메이저9 아르페지오 차임 */
export function playVictoryFanfare(enabled: boolean) {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const notes = [
    { freq: 523.25, t: 0.0, dur: 0.28 }, // C5
    { freq: 659.25, t: 0.09, dur: 0.28 }, // E5
    { freq: 783.99, t: 0.18, dur: 0.32 }, // G5
    { freq: 987.77, t: 0.27, dur: 0.38 }, // B5
    { freq: 1046.5, t: 0.36, dur: 0.65 }, // C6
  ];
  notes.forEach(({ freq, t, dur }) => playBellNote(ctx, freq, now + t, dur, 0.16));
}

/** 🚗 자동차 경적 소리: 로우패스 필터로 다듬은 세련된 듀얼 톤 "빵-빵!" */
export function playHornSound(enabled: boolean) {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  [0, 0.19].forEach((offset) => {
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc1.type = 'sawtooth';
    osc2.type = 'triangle';
    osc1.frequency.setValueAtTime(415.3, now + offset); // Ab4
    osc2.frequency.setValueAtTime(523.25, now + offset); // C5 (세련된 장3도)

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1400, now + offset);

    gain.gain.setValueAtTime(0.001, now + offset);
    gain.gain.linearRampToValueAtTime(0.09, now + offset + 0.018);
    gain.gain.setValueAtTime(0.085, now + offset + 0.1);
    gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.15);

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc1.start(now + offset);
    osc2.start(now + offset);
    osc1.stop(now + offset + 0.16);
    osc2.stop(now + offset + 0.16);
  });
}

/** 💥 브릭 충돌 / 대포알 발사: 펀치감 있는 로우 서브 + 필터 충격 노이즈 */
export function playImpactSound(enabled: boolean, heavy = false) {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;

  // 1) 깊은 펀치 저음
  const sub = ctx.createOscillator();
  const sGain = ctx.createGain();
  sub.type = 'sine';
  sub.frequency.setValueAtTime(heavy ? 145 : 220, now);
  sub.frequency.exponentialRampToValueAtTime(heavy ? 36 : 72, now + (heavy ? 0.24 : 0.09));

  sGain.gain.setValueAtTime(heavy ? 0.28 : 0.16, now);
  sGain.gain.exponentialRampToValueAtTime(0.001, now + (heavy ? 0.26 : 0.1));

  sub.connect(sGain);
  sGain.connect(ctx.destination);
  sub.start(now);
  sub.stop(now + (heavy ? 0.28 : 0.11));

  // 2) 타격 노이즈 버스트
  const noise = ctx.createBufferSource();
  noise.buffer = getNoiseBuffer(ctx);
  const lp = ctx.createBiquadFilter();
  lp.type = 'lowpass';
  lp.frequency.setValueAtTime(heavy ? 950 : 1800, now);
  lp.frequency.exponentialRampToValueAtTime(180, now + (heavy ? 0.22 : 0.06));
  const nGain = ctx.createGain();
  nGain.gain.setValueAtTime(heavy ? 0.22 : 0.12, now);
  nGain.gain.exponentialRampToValueAtTime(0.001, now + (heavy ? 0.24 : 0.07));

  noise.connect(lp);
  lp.connect(nGain);
  nGain.connect(ctx.destination);
  noise.start(now);
  noise.stop(now + (heavy ? 0.25 : 0.08));
}

/** 🏁 레이스 체크포인트 통과: 펜타토닉으로 맑게 올라가는 크리스탈 차임 */
const RACE_SCALE = [523.25, 587.33, 659.25, 783.99, 1046.5];
export function playCheckpointSound(enabled: boolean, index = 0) {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const freq = RACE_SCALE[index % RACE_SCALE.length];
  playBellNote(ctx, freq, now, 0.26, 0.16);
  playBellNote(ctx, freq * 1.5, now + 0.045, 0.22, 0.09);
}

// 🏎️ 부드러운 전기차/스포츠카 엔진 험 (거친 톱니파 대신 따뜻한 듀얼 트라이앵글 + 로우패스)
let engineOsc1: OscillatorNode | null = null;
let engineOsc2: OscillatorNode | null = null;
let engineGain: GainNode | null = null;

export function updateEngineSound(enabled: boolean, speedRatio: number) {
  const ctx = getAudioContext();
  if (!ctx || !enabled || speedRatio <= 0.03) {
    if (engineGain && ctx) {
      engineGain.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.07);
    }
    return;
  }

  if (!engineOsc1 || !engineOsc2 || !engineGain) {
    engineOsc1 = ctx.createOscillator();
    engineOsc2 = ctx.createOscillator();
    engineGain = ctx.createGain();

    engineOsc1.type = 'triangle';
    engineOsc2.type = 'sine';
    engineOsc1.frequency.value = 72;
    engineOsc2.frequency.value = 144;
    engineGain.gain.value = 0.0001;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 240;

    engineOsc1.connect(filter);
    engineOsc2.connect(filter);
    filter.connect(engineGain);
    engineGain.connect(ctx.destination);
    engineOsc1.start();
    engineOsc2.start();
  }

  const clamped = Math.min(1, Math.max(0, speedRatio));
  const baseFreq = 68 + clamped * 92;
  engineOsc1.frequency.setTargetAtTime(baseFreq, ctx.currentTime, 0.06);
  engineOsc2.frequency.setTargetAtTime(baseFreq * 1.5, ctx.currentTime, 0.06);
  engineGain.gain.setTargetAtTime(0.025 + clamped * 0.035, ctx.currentTime, 0.06);
}

export function stopEngineSound() {
  if (engineGain && audioCtx) {
    engineGain.gain.setTargetAtTime(0.0001, audioCtx.currentTime, 0.05);
  }
}
