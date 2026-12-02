/**
 * Background music controller for Viktorie's Proposal Website.
 * Plays Don Toliver — NEW DROP via the official YouTube IFrame Player API
 * (or an optional local MP3 configured in `config.js`), with automatic
 * fallback to a gentle Web Audio melody if offline or blocked.
 */
window.PROPOSAL_AUDIO = (() => {
  const musicCfg = (window.PROPOSAL_CONFIG && window.PROPOSAL_CONFIG.music) || {};
  const videoId = musicCfg.youtubeVideoId || "N1cL8kc-YQg";
  const startSeconds = Number(musicCfg.startSeconds) || 0;
  const localSrc = musicCfg.localSrc || "";

  let isPlaying = false;
  let ytPlayer = null;
  let ytReady = false;
  let ytFailed = false;
  let pendingPlay = false;
  let localAudio = null;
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
    if (!isPlaying || !ytFailed) return;
    playNote(fallbackMelody[stepIndex % fallbackMelody.length], 0.9, 0.12);
    stepIndex += 1;
    loopTimer = window.setTimeout(tickFallback, 460);
  }

  function startFallback() {
    ytFailed = true;
    ensureContext();
    window.clearTimeout(loopTimer);
    if (isPlaying) tickFallback();
  }

  function initLocalAudio() {
    localAudio = new Audio(localSrc);
    localAudio.loop = true;
    localAudio.volume = 0.75;
    if (startSeconds > 0) {
      localAudio.addEventListener("loadedmetadata", () => {
        localAudio.currentTime = startSeconds;
      }, { once: true });
    }
    localAudio.addEventListener("error", () => {
      startFallback();
    });
  }

  function initYouTubePlayer() {
    if (localSrc || !videoId) return;

    const mountPlayer = () => {
      if (ytPlayer || !window.YT || !window.YT.Player) return;
      const playerVars = {
        autoplay: 0,
        controls: 0,
        disablekb: 1,
        fs: 0,
        modestbranding: 1,
        playsinline: 1,
        rel: 0,
        start: startSeconds,
      };
      if (window.location.protocol.startsWith("http")) {
        playerVars.origin = window.location.origin;
      }

      ytPlayer = new window.YT.Player("ytMusicPlayer", {
        width: "200",
        height: "200",
        videoId,
        playerVars,
        events: {
          onReady: () => {
            ytReady = true;
            if (pendingPlay && isPlaying) {
              pendingPlay = false;
              ytPlayer.unMute();
              ytPlayer.setVolume(80);
              ytPlayer.playVideo();
            }
          },
          onStateChange: (event) => {
            if (event.data === window.YT.PlayerState.ENDED && isPlaying) {
              ytPlayer.seekTo(startSeconds, true);
              ytPlayer.playVideo();
            }
          },
          onError: () => {
            startFallback();
          },
        },
      });
    };

    if (window.YT && window.YT.Player) {
      mountPlayer();
      return;
    }

    const prevReady = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (typeof prevReady === "function") prevReady();
      mountPlayer();
    };

    const existingScript = document.querySelector('script[src*="youtube.com/iframe_api"]');
    if (!existingScript) {
      const tag = document.createElement("script");
      tag.src = "https://www.youtube.com/iframe_api";
      tag.async = true;
      tag.onerror = () => startFallback();
      document.head.appendChild(tag);
    }
  }

  function start() {
    if (isPlaying) return true;
    isPlaying = true;

    if (localSrc) {
      if (!localAudio) initLocalAudio();
      localAudio.play().catch(() => startFallback());
    } else if (!ytFailed) {
      if (ytReady && ytPlayer) {
        ytPlayer.unMute();
        ytPlayer.setVolume(80);
        ytPlayer.playVideo();
      } else {
        pendingPlay = true;
        initYouTubePlayer();
      }
    } else {
      startFallback();
    }

    notifyChange();
    return true;
  }

  function stop() {
    if (!isPlaying) return false;
    isPlaying = false;
    pendingPlay = false;
    window.clearTimeout(loopTimer);

    if (localAudio) {
      localAudio.pause();
    }
    if (ytReady && ytPlayer && typeof ytPlayer.pauseVideo === "function") {
      ytPlayer.pauseVideo();
    }

    notifyChange();
    return false;
  }

  function toggle() {
    return isPlaying ? stop() : start();
  }

  function playChime() {
    if (!isPlaying || !ytFailed) return;
    playNote(523.25, 0.35, 0.1);
    window.setTimeout(() => playNote(659.25, 0.45, 0.1), 90);
  }

  function playCelebration() {
    if (!isPlaying || !ytFailed) return;
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
      window.setTimeout(() => playNote(freq, 0.8, 0.12), idx * 110);
    });
  }

  // Preload YouTube API in background so playback starts immediately on click
  if (localSrc) {
    initLocalAudio();
  } else {
    initYouTubePlayer();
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
