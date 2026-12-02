/**
 * Gentle Web Audio API romantic music-box / warm pad melody
 * and subtle UI chimes—works offline without external audio files.
 */
window.PROPOSAL_AUDIO = (() => {
  let ctx = null;
  let masterGain = null;
  let isPlaying = false;
  let loopTimer = null;
  let stepIndex = 0;

  // Romantic progression: Fmaj7 -> Em7 -> Dm7 -> Cmaj7 (in Hz)
  const melody = [
    349.23, 440.0, 523.25, 659.25, 523.25, 440.0,
    329.63, 392.0, 493.88, 587.33, 493.88, 392.0,
    293.66, 349.23, 440.0, 523.25, 440.0, 349.23,
    261.63, 329.63, 392.0, 493.88, 523.25, 392.0,
  ];

  function ensureContext() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      ctx = new AudioCtx();
      masterGain = ctx.createGain();
      masterGain.gain.value = 0.22;
      masterGain.connect(ctx.destination);
    }
    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function playNote(freq, duration = 0.75, volume = 0.16, type = "sine") {
    const audio = ensureContext();
    if (!audio || !masterGain) return;

    const now = audio.currentTime;
    const osc = audio.createOscillator();
    const subOsc = audio.createOscillator();
    const gain = audio.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    subOsc.type = "triangle";
    subOsc.frequency.setValueAtTime(freq * 0.5, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    subOsc.connect(gain);
    gain.connect(masterGain);

    osc.start(now);
    subOsc.start(now);
    osc.stop(now + duration + 0.05);
    subOsc.stop(now + duration + 0.05);
  }

  function tickMelody() {
    if (!isPlaying) return;
    const freq = melody[stepIndex % melody.length];
    playNote(freq, 0.9, 0.14, "sine");
    stepIndex += 1;
    loopTimer = window.setTimeout(tickMelody, 460);
  }

  function toggle() {
    if (isPlaying) {
      isPlaying = false;
      window.clearTimeout(loopTimer);
      return false;
    }
    ensureContext();
    isPlaying = true;
    tickMelody();
    return true;
  }

  function playChime() {
    if (!isPlaying) return;
    playNote(523.25, 0.35, 0.12, "sine");
    window.setTimeout(() => playNote(659.25, 0.45, 0.12, "sine"), 90);
  }

  function playCelebration() {
    if (!isPlaying) return;
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
      window.setTimeout(() => playNote(freq, 0.8, 0.14, "sine"), idx * 110);
    });
  }

  return {
    toggle,
    playChime,
    playCelebration,
    getIsPlaying: () => isPlaying,
  };
})();
