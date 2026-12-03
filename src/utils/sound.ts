// ============================================================================
// 브릭랜드 3D — 경쾌한 레고 효과음 생성기 (Web Audio API)
// 외부 MP3 파일 없이 브라우저 자체의 소리 엔진으로 "딸깍!", "딩동!", "따다단~" 소리를 만듭니다.
// ============================================================================

let audioCtx: AudioContext | null = null;

/** 아이패드 사파리 등에서는 사용자가 처음 터치할 때 오디오 엔진을 안전하게 깨워야 합니다 */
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

/** 브릭을 끼울 때 나는 기분 좋은 "딸깍!" 소리 */
export function playSnapSound(enabled: boolean) {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'triangle';
  osc.frequency.setValueAtTime(520, now);
  osc.frequency.exponentialRampToValueAtTime(880, now + 0.035);
  osc.frequency.exponentialRampToValueAtTime(320, now + 0.07);

  gain.gain.setValueAtTime(0.22, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + 0.085);
}

/** 브릭을 떼어낼 때(지우개) 나는 "뽁!" 소리 */
export function playDeleteSound(enabled: boolean) {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(420, now);
  osc.frequency.exponentialRampToValueAtTime(160, now + 0.09);

  gain.gain.setValueAtTime(0.2, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + 0.11);
}

/** 브릭을 90도 돌릴 때 나는 가벼운 "착!" 소리 */
export function playRotateSound(enabled: boolean) {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(640, now);
  osc.frequency.exponentialRampToValueAtTime(760, now + 0.04);

  gain.gain.setValueAtTime(0.12, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + 0.055);
}

/** 조립도 미션에서 한 단계를 정확히 맞췄을 때 나는 기분 좋은 "딩동!" 소리 */
export function playStepSuccessSound(enabled: boolean) {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const notes = [587.33, 880]; // 레5 -> 라5
  notes.forEach((freq, idx) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const start = now + idx * 0.07;

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, start);

    gain.gain.setValueAtTime(0.2, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + 0.18);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(start);
    osc.stop(start + 0.19);
  });
}

/** 조립도를 끝까지 완성했을 때 울리는 화려한 축하 팡파르 "따다다단~!" */
export function playVictoryFanfare(enabled: boolean) {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  // 도5 - 미5 - 솔5 - 높은 도6!
  const notes = [
    { freq: 523.25, time: 0, dur: 0.14 },
    { freq: 659.25, time: 0.12, dur: 0.14 },
    { freq: 783.99, time: 0.24, dur: 0.14 },
    { freq: 1046.5, time: 0.36, dur: 0.45 },
  ];

  notes.forEach(({ freq, time, dur }) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const start = now + time;

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, start);

    gain.gain.setValueAtTime(0.24, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + dur);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(start);
    osc.stop(start + dur + 0.02);
  });
}

/** 🚗 자동차 경적 소리 ("빵빵!") */
export function playHornSound(enabled: boolean) {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  [0, 0.2].forEach((offset) => {
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();

    osc1.type = 'sawtooth';
    osc2.type = 'sawtooth';
    osc1.frequency.setValueAtTime(440, now + offset);
    osc2.frequency.setValueAtTime(554.37, now + offset); // 장3도 화음 경적

    gain.gain.setValueAtTime(0.001, now + offset);
    gain.gain.linearRampToValueAtTime(0.11, now + offset + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.15);

    osc1.connect(gain);
    osc2.connect(gain);
    gain.connect(ctx.destination);

    osc1.start(now + offset);
    osc2.start(now + offset);
    osc1.stop(now + offset + 0.16);
    osc2.stop(now + offset + 0.16);
  });
}

/** 💥 브릭 충돌 / 대포알 발사 둔탁한 효과음 */
export function playImpactSound(enabled: boolean, heavy = false) {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = heavy ? 'sawtooth' : 'triangle';
  osc.frequency.setValueAtTime(heavy ? 180 : 280, now);
  osc.frequency.exponentialRampToValueAtTime(heavy ? 45 : 90, now + (heavy ? 0.22 : 0.1));

  gain.gain.setValueAtTime(heavy ? 0.24 : 0.14, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + (heavy ? 0.24 : 0.11));

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + (heavy ? 0.25 : 0.12));
}

/** 🏁 레이스 체크포인트 통과 효과음 */
export function playCheckpointSound(enabled: boolean, index = 0) {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const baseFreq = 523.25 + index * 85;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'triangle';
  osc.frequency.setValueAtTime(baseFreq, now);
  osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.25, now + 0.14);

  gain.gain.setValueAtTime(0.2, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + 0.19);
}

// 🏎️ 부드러운 자동차 엔진음 (운전 중 속도에 따라 높낮이 변화)
let engineOsc: OscillatorNode | null = null;
let engineGain: GainNode | null = null;

export function updateEngineSound(enabled: boolean, speedRatio: number) {
  const ctx = getAudioContext();
  if (!ctx || !enabled || speedRatio <= 0.03) {
    if (engineGain && ctx) {
      engineGain.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.06);
    }
    return;
  }

  if (!engineOsc || !engineGain) {
    engineOsc = ctx.createOscillator();
    engineGain = ctx.createGain();
    engineOsc.type = 'sawtooth';
    engineOsc.frequency.value = 65;
    engineGain.gain.value = 0.0001;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 260;

    engineOsc.connect(filter);
    filter.connect(engineGain);
    engineGain.connect(ctx.destination);
    engineOsc.start();
  }

  const clamped = Math.min(1, Math.max(0, speedRatio));
  engineOsc.frequency.setTargetAtTime(62 + clamped * 95, ctx.currentTime, 0.05);
  engineGain.gain.setTargetAtTime(0.035 + clamped * 0.045, ctx.currentTime, 0.05);
}

export function stopEngineSound() {
  if (engineGain && audioCtx) {
    engineGain.gain.setTargetAtTime(0.0001, audioCtx.currentTime, 0.04);
  }
}
