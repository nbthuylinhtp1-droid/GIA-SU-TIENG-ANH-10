import confetti from 'canvas-confetti';

// Web Audio API context helper
let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
  if (!AudioContextClass) return null;
  if (!audioCtx || audioCtx.state === 'closed') {
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

/**
 * Âm thanh chúc mừng mạnh mẽ, hoành tráng khi học sinh trả lời đúng
 * (Grand Victory Fanfare with multi-voice brass chord & sparkling chimes)
 */
export function playVictorySound(): void {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;

    // Fanfare Notes: C4, E4, G4, C5, high E5, high G5, High C6 finale
    const fanfareNotes = [
      { freq: 261.63, start: 0.0, dur: 0.12, type: 'triangle' as OscillatorType, vol: 0.3 }, // C4
      { freq: 329.63, start: 0.1, dur: 0.12, type: 'triangle' as OscillatorType, vol: 0.35 }, // E4
      { freq: 392.00, start: 0.2, dur: 0.14, type: 'triangle' as OscillatorType, vol: 0.4 }, // G4
      { freq: 523.25, start: 0.32, dur: 0.22, type: 'sine' as OscillatorType, vol: 0.45 }, // C5
      { freq: 659.25, start: 0.52, dur: 0.25, type: 'sine' as OscillatorType, vol: 0.45 }, // E5
      { freq: 783.99, start: 0.75, dur: 0.28, type: 'sine' as OscillatorType, vol: 0.5 }, // G5
      // Grand Final Chord simultaneously
      { freq: 523.25, start: 1.0, dur: 0.8, type: 'triangle' as OscillatorType, vol: 0.35 }, // C5
      { freq: 659.25, start: 1.0, dur: 0.8, type: 'triangle' as OscillatorType, vol: 0.35 }, // E5
      { freq: 783.99, start: 1.0, dur: 0.8, type: 'triangle' as OscillatorType, vol: 0.4 }, // G5
      { freq: 1046.50, start: 1.0, dur: 0.9, type: 'sine' as OscillatorType, vol: 0.45 }, // C6
    ];

    fanfareNotes.forEach(n => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = n.type;
      osc.frequency.setValueAtTime(n.freq, now + n.start);

      // Attack & decay
      gain.gain.setValueAtTime(0, now + n.start);
      gain.gain.linearRampToValueAtTime(n.vol, now + n.start + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, now + n.start + n.dur);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now + n.start);
      osc.stop(now + n.start + n.dur + 0.05);
    });

    // Add sparkling cheerful bells
    [1200, 1500, 1800, 2100].forEach((freq, i) => {
      const bellOsc = ctx.createOscillator();
      const bellGain = ctx.createGain();
      const startT = now + 1.05 + i * 0.08;

      bellOsc.type = 'sine';
      bellOsc.frequency.setValueAtTime(freq, startT);

      bellGain.gain.setValueAtTime(0, startT);
      bellGain.gain.linearRampToValueAtTime(0.2, startT + 0.01);
      bellGain.gain.exponentialRampToValueAtTime(0.001, startT + 0.3);

      bellOsc.connect(bellGain);
      bellGain.connect(ctx.destination);

      bellOsc.start(startT);
      bellOsc.stop(startT + 0.35);
    });
  } catch (err) {
    console.error('Error playing victory sound:', err);
  }
}

/**
 * Âm thanh nhẹ nhàng, êm ái, khích lệ khi học sinh chưa trả lời đúng
 * (Gentle uplifting encouragement chord - motivating and positive)
 */
export function playEncouragingSound(): void {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;

    // Soothing gentle warm chord (F major 7 / uplifting gentle pentatonic)
    const gentleNotes = [
      { freq: 349.23, start: 0.0, dur: 0.45, vol: 0.2 }, // F4
      { freq: 440.00, start: 0.08, dur: 0.45, vol: 0.22 }, // A4
      { freq: 523.25, start: 0.16, dur: 0.55, vol: 0.25 }, // C5
      { freq: 659.25, start: 0.24, dur: 0.65, vol: 0.2 }, // E5
    ];

    gentleNotes.forEach(n => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(n.freq, now + n.start);

      // Very soft, smooth attack and warm release
      gain.gain.setValueAtTime(0, now + n.start);
      gain.gain.linearRampToValueAtTime(n.vol, now + n.start + 0.06);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + n.start + n.dur);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now + n.start);
      osc.stop(now + n.start + n.dur + 0.1);
    });
  } catch (err) {
    console.error('Error playing encouraging sound:', err);
  }
}

/**
 * Hiệu ứng tung bông tung hoa, pháo hoa hoành tráng
 * (Grand floral & star celebration confetti blast)
 */
export function triggerGrandCelebration(): void {
  try {
    // Stage 1: Central flower burst with bright orange, royal blue, golden yellow & vibrant colors
    confetti({
      particleCount: 100,
      spread: 90,
      origin: { y: 0.55 },
      colors: ['#2563eb', '#f97316', '#38bdf8', '#fbbf24', '#ec4899', '#10b981'],
      shapes: ['circle', 'square'],
      ticks: 250,
      gravity: 0.8,
      scalar: 1.2,
    });

    // Stage 2: Left floral cannon blast
    setTimeout(() => {
      confetti({
        particleCount: 60,
        angle: 60,
        spread: 70,
        origin: { x: 0.05, y: 0.65 },
        colors: ['#f97316', '#3b82f6', '#fbbf24', '#06b6d4', '#f43f5e'],
        ticks: 300,
        gravity: 0.7,
        scalar: 1.3,
      });
    }, 180);

    // Stage 3: Right floral cannon blast
    setTimeout(() => {
      confetti({
        particleCount: 60,
        angle: 120,
        spread: 70,
        origin: { x: 0.95, y: 0.65 },
        colors: ['#2563eb', '#ea580c', '#38bdf8', '#facc15', '#8b5cf6'],
        ticks: 300,
        gravity: 0.7,
        scalar: 1.3,
      });
    }, 320);

    // Stage 4: Top cascading stars & flowers
    setTimeout(() => {
      confetti({
        particleCount: 80,
        spread: 120,
        origin: { y: 0.25 },
        colors: ['#3b82f6', '#f97316', '#fef08a', '#67e8f9', '#f472b6'],
        ticks: 350,
        gravity: 0.6,
        scalar: 1.1,
      });
    }, 550);
  } catch (e) {
    console.error('Confetti trigger error:', e);
  }
}
