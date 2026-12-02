/**
 * Background music controller for Viktorie's Proposal Website.
 * Plays the configured audio track (`assets/new-drop.mp3`), with automatic
 * fallback to a gentle Web Audio melody if the audio file is missing.
 */
window.PROPOSAL_AUDIO = (() => {
  const musicCfg = (window.PROPOSAL_CONFIG && window.PROPOSAL_CONFIG.music) || {};
  const localSrc = musicCfg.localSrc || "assets/music.mp3";
  const startSeconds = Number(musicCfg.startSeconds) || 0;
  const targetVolume = typeof musicCfg.volume === "number"
    ? Math.max(0, Math.min(1, musicCfg.volume))
    : 0.32;

  const audioEl = document.getElementById("bgMusic");
  let isPlaying = false;
  let useFallback = false;
  let changeListener = null;

  // Fallback Web Audio synth state
  let ctx = null;
  let masterGain = null;
  let loopTimer = null;
  let stepIndex = 0;
  const fallbackMelody = [
    349.23, 440.0, 523.25, 659.25, 523.25, 440.0,
    329.63, 392.0, 493.88, 587.33, 493.88, 392.0,
    293.66, 349.23, 440.0, 523.25, 440.0, 349.23,
    261.63, 329.63, 392.0, 493.88, 523.25, 392.0,
  ];

  function notifyChange() {
    if (typeof changeListener === "function") {
      changeListener(isPlaying);
    }
  }

  function ensureContext() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      ctx = new AudioCtx();
      masterGain = ctx.createGain();
      masterGain.gain.value = 0.2;
      masterGain.connect(ctx.destination);
    }
    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function playNote(freq, duration = 0.75, volume = 0.14) {
    const audio = ensureContext();
    if (!audio || !masterGain) return;
    const now = audio.currentTime;
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(masterGain);
    osc.start(now);
    osc.stop(now + duration + 0.05);
  }

  function tickFallback() {
    if (!isPlaying || !useFallback) return;
    playNote(fallbackMelody[stepIndex % fallbackMelody.length], 0.9, 0.12);
    stepIndex += 1;
    loopTimer = window.setTimeout(tickFallback, 460);
  }

  function activateFallback() {
    useFallback = true;
    ensureContext();
    window.clearTimeout(loopTimer);
    if (isPlaying) tickFallback();
  }

  if (audioEl && localSrc) {
    audioEl.src = localSrc;
    audioEl.loop = true;
    audioEl.volume = targetVolume;
    audioEl.dataset.state = "idle";
    audioEl.dataset.volume = String(targetVolume);
    audioEl.addEventListener("loadedmetadata", () => {
      if (startSeconds > 0) {
        audioEl.currentTime = startSeconds;
      }
      audioEl.dataset.duration = String(Math.round(audioEl.duration || 0));
    }, { once: true });
    audioEl.addEventListener("play", () => {
      audioEl.dataset.state = "playing";
    });
    audioEl.addEventListener("pause", () => {
      audioEl.dataset.state = "paused";
    });
    audioEl.addEventListener("timeupdate", () => {
      audioEl.dataset.time = audioEl.currentTime.toFixed(1);
    });
    audioEl.addEventListener("error", () => {
      audioEl.dataset.state = "error";
      activateFallback();
    });
  } else {
    useFallback = true;
  }

  function start() {
    if (isPlaying) return true;
    isPlaying = true;

    if (!useFallback && audioEl) {
      const playPromise = audioEl.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch((err) => {
          // Only fall back on real media decode/load errors, not transient pause race
          if (err && err.name !== "AbortError" && audioEl.error) {
            activateFallback();
          }
        });
      }
    } else {
      activateFallback();
    }

    notifyChange();
    return true;
  }

  function stop() {
    if (!isPlaying) return false;
    isPlaying = false;
    window.clearTimeout(loopTimer);
    if (audioEl) {
      audioEl.pause();
    }
    notifyChange();
    return false;
  }

  function toggle() {
    return isPlaying ? stop() : start();
  }

  function playChime() {
    if (!isPlaying || !useFallback) return;
    playNote(523.25, 0.35, 0.1);
    window.setTimeout(() => playNote(659.25, 0.45, 0.1), 90);
  }

  function playCelebration() {
    if (!isPlaying || !useFallback) return;
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
      window.setTimeout(() => playNote(freq, 0.8, 0.12), idx * 110);
    });
  }

  return {
    start,
    stop,
    toggle,
    playChime,
    playCelebration,
    onChange: (fn) => {
      changeListener = fn;
    },
    getIsPlaying: () => isPlaying,
  };
})();
