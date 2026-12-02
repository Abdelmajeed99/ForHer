(() => {
  const cfg = window.PROPOSAL_CONFIG;
  const art = window.PROPOSAL_ART;
  const audio = window.PROPOSAL_AUDIO;

  const TOTAL_STEPS = 8; // Steps 0..7
  let currentStep = 0;
  let carouselIndex = 0;
  let kissCount = 0;

  const stage = document.getElementById("stage");
  const backBtn = document.getElementById("backBtn");
  const progressTrail = document.getElementById("progressTrail");
  const musicToggle = document.getElementById("musicToggle");
  const musicStatusIcon = document.getElementById("musicStatusIcon");
  const musicLabel = document.getElementById("musicLabel");

  const modal = document.getElementById("persuasionModal");
  const modalSticker = document.getElementById("modalSticker");
  const modalTitle = document.getElementById("modalTitle");
  const modalBody = document.getElementById("modalBody");
  const modalYesBtn = document.getElementById("modalYesBtn");
  const modalCloseBtn = document.getElementById("modalCloseBtn");

  // ---------- Ambient Floating Bokeh Canvas ----------
  const ambientCanvas = document.getElementById("ambientCanvas");
  const aCtx = ambientCanvas.getContext("2d");
  const bokehParticles = [];

  function resizeCanvases() {
    ambientCanvas.width = window.innerWidth;
    ambientCanvas.height = window.innerHeight;
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
  }

  function initBokeh() {
    bokehParticles.length = 0;
    const count = Math.min(42, Math.max(20, Math.floor(window.innerWidth / 34)));
    for (let i = 0; i < count; i += 1) {
      bokehParticles.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        r: 1.5 + Math.random() * 3.2,
        vx: (Math.random() - 0.5) * 0.25,
        vy: -0.18 - Math.random() * 0.35,
        alpha: 0.14 + Math.random() * 0.35,
        hue: Math.random() > 0.35 ? "255, 105, 168" : "216, 180, 254",
      });
    }
  }

  function drawAmbient() {
    aCtx.clearRect(0, 0, ambientCanvas.width, ambientCanvas.height);
    for (const p of bokehParticles) {
      p.x += p.vx;
      p.y += p.vy;
      if (p.y < -12) {
        p.y = ambientCanvas.height + 12;
        p.x = Math.random() * ambientCanvas.width;
      }
      if (p.x < -12) p.x = ambientCanvas.width + 12;
      if (p.x > ambientCanvas.width + 12) p.x = -12;

      aCtx.beginPath();
      aCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      aCtx.fillStyle = `rgba(${p.hue}, ${p.alpha})`;
      aCtx.fill();
    }
    requestAnimationFrame(drawAmbient);
  }

  // ---------- Confetti & Heart Fireworks Canvas ----------
  const confettiCanvas = document.getElementById("confettiCanvas");
  const cCtx = confettiCanvas.getContext("2d");
  const confettiPieces = [];
  let confettiRunning = false;

  const CONFETTI_COLORS = ["#ff4d94", "#ff85b8", "#f472b6", "#c084fc", "#fde047", "#ffffff"];

  function launchConfettiBurst(count = 110, originY = 0.45) {
    for (let i = 0; i < count; i += 1) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 3 + Math.random() * 9;
      confettiPieces.push({
        x: confettiCanvas.width * (0.25 + Math.random() * 0.5),
        y: confettiCanvas.height * originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 4.5,
        size: 5 + Math.random() * 6,
        color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
        rotation: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.24,
        isHeart: Math.random() > 0.62,
        life: 1,
      });
    }
    if (!confettiRunning) {
      confettiRunning = true;
      requestAnimationFrame(drawConfetti);
    }
  }

  function drawMiniHeart(ctx, size) {
    ctx.beginPath();
    ctx.moveTo(0, size * 0.35);
    ctx.bezierCurveTo(-size, -size * 0.45, -size * 0.5, -size * 1.1, 0, -size * 0.4);
    ctx.bezierCurveTo(size * 0.5, -size * 1.1, size, -size * 0.45, 0, size * 0.35);
    ctx.fill();
  }

  function drawConfetti() {
    cCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    for (let i = confettiPieces.length - 1; i >= 0; i -= 1) {
      const p = confettiPieces[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.16;
      p.vx *= 0.99;
      p.rotation += p.vr;
      p.life -= 0.0055;

      if (p.life <= 0 || p.y > confettiCanvas.height + 40) {
        confettiPieces.splice(i, 1);
        continue;
      }

      cCtx.save();
      cCtx.globalAlpha = Math.max(0, p.life);
      cCtx.translate(p.x, p.y);
      cCtx.rotate(p.rotation);
      cCtx.fillStyle = p.color;
      if (p.isHeart) {
        drawMiniHeart(cCtx, p.size * 0.9);
      } else {
        cCtx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.65);
      }
      cCtx.restore();
    }

    if (confettiPieces.length > 0) {
      requestAnimationFrame(drawConfetti);
    } else {
      confettiRunning = false;
    }
  }

  // ---------- Global UI Helpers ----------
  function renderProgress() {
    progressTrail.innerHTML = "";
    for (let i = 0; i < TOTAL_STEPS; i += 1) {
      const dot = document.createElement("span");
      dot.className = "progress-dot";
      if (i < currentStep) dot.classList.add("is-done");
      if (i === currentStep) dot.classList.add("is-active");
      progressTrail.appendChild(dot);
    }
    const showBack = currentStep >= 1 && currentStep <= 6;
    backBtn.classList.toggle("is-hidden", !showBack);
  }

  function goToStep(step) {
    currentStep = Math.max(0, Math.min(TOTAL_STEPS - 1, step));
    closeModal();
    renderProgress();
    renderCurrentStep();
  }

  function openModal() {
    modalSticker.innerHTML = art.getSticker("bouquetCat");
    modalTitle.textContent = cfg.modal.title;
    modalBody.textContent = cfg.modal.body;
    modalYesBtn.textContent = `🤍 ${cfg.modal.cta}`;
    modal.classList.remove("is-hidden");
  }

  function closeModal() {
    modal.classList.add("is-hidden");
  }

  // ---------- Step Renderers ----------
  function renderLanding() {
    stage.innerHTML = `
      <section class="step-panel">
        <div class="dedication-badge">✨ ${cfg.badgeText}</div>
        <div class="sticker-wrap">${art.getSticker("introCat")}</div>
        <h1 class="serif-heading display-lg pink-glow-text">${cfg.landing.heading}</h1>
        <p class="subtext">${cfg.landing.subtitle}</p>
        <button id="beginBtn" class="btn-pink-glow" type="button">
          <span aria-hidden="true">♡</span>
          <span>${cfg.landing.cta}</span>
        </button>
      </section>
    `;
    document.getElementById("beginBtn").addEventListener("click", () => {
      if (cfg.music && cfg.music.autoStartOnBegin && !audio.getIsPlaying()) {
        audio.start();
      } else {
        audio.playChime();
      }
      goToStep(1);
    });
  }

  function renderQuestionStep(q, nextStep) {
    stage.innerHTML = `
      <section class="step-panel">
        <div class="sticker-wrap">${art.getSticker(q.sticker)}</div>
        <h1 class="serif-heading display-md white-heading">${q.heading}</h1>
        <p class="subtext">${q.subtext}</p>
        <p class="question-prompt">${q.question}</p>
        <div id="choiceArena" class="choice-arena">
          <button id="yesBtn" class="btn-yes" type="button">${q.yesLabel}</button>
          <button id="noBtn" class="btn-no" type="button">${q.noLabel}</button>
        </div>
        <p id="teaseHint" class="tease-hint" aria-live="polite"></p>
      </section>
    `;

    const arena = document.getElementById("choiceArena");
    const yesBtn = document.getElementById("yesBtn");
    const noBtn = document.getElementById("noBtn");
    const teaseHint = document.getElementById("teaseHint");

    yesBtn.addEventListener("click", () => {
      audio.playChime();
      goToStep(nextStep);
    });

    if (q.useModalInsteadOfRunaway) {
      noBtn.addEventListener("click", () => {
        openModal();
      });
      return;
    }

    // Runaway shrinking + tilting "No" button mechanics
    let dodgeCount = 0;
    const dodge = (event) => {
      if (event) event.preventDefault();
      dodgeCount += 1;

      const scale = Math.max(0.56, 1 - dodgeCount * 0.08);
      const tilt = (Math.random() * 34 - 17).toFixed(1);
      const arenaRect = arena.getBoundingClientRect();
      const btnRect = noBtn.getBoundingClientRect();

      const maxOffsetX = Math.max(40, (arenaRect.width - btnRect.width) / 2);
      const maxOffsetY = 58;
      const offsetX = (Math.random() * 2 - 1) * maxOffsetX;
      const offsetY = (Math.random() * 2 - 1) * maxOffsetY;

      noBtn.style.position = "relative";
      noBtn.style.left = `${offsetX.toFixed(0)}px`;
      noBtn.style.top = `${offsetY.toFixed(0)}px`;
      noBtn.style.transform = `scale(${scale.toFixed(2)}) rotate(${tilt}deg)`;

      const teases = q.noTeases || [q.noLabel];
      noBtn.textContent = teases[dodgeCount % teases.length];

      const yesScale = Math.min(1.3, 1 + dodgeCount * 0.055);
      yesBtn.style.transform = `scale(${yesScale.toFixed(2)})`;

      if (dodgeCount >= 3) {
        teaseHint.textContent = `Pretty sure you meant the green button, ${cfg.herName} 😉`;
      }
    };

    noBtn.addEventListener("mouseenter", dodge);
    noBtn.addEventListener("pointerdown", dodge);
    noBtn.addEventListener("click", dodge);
  }

  function renderCarouselStep() {
    const slides = cfg.carousel.slides;

    stage.innerHTML = `
      <section class="step-panel">
        <div class="carousel-shell">
          <div id="carouselViewport" class="carousel-viewport"></div>
          <div class="carousel-controls">
            <button id="prevSlideBtn" class="carousel-arrow" type="button" aria-label="Previous memory">‹</button>
            <div id="carouselDots" class="carousel-dots"></div>
            <button id="nextSlideBtn" class="carousel-arrow" type="button" aria-label="Next memory">›</button>
          </div>
        </div>
        <p class="italic-transition">${cfg.carousel.prompt}</p>
        <button id="seeMessageBtn" class="btn-pink-glow" type="button">
          <span aria-hidden="true">🤍</span>
          <span>${cfg.carousel.cta} →</span>
        </button>
      </section>
    `;

    const viewport = document.getElementById("carouselViewport");
    const dotsWrap = document.getElementById("carouselDots");

    slides.forEach((slide, idx) => {
      const card = document.createElement("article");
      card.className = "carousel-card";
      const visual = slide.imageUrl
        ? `<img src="${slide.imageUrl}" alt="${slide.title}" />`
        : art.getScene(slide.scene);

      card.innerHTML = `
        <div class="slide-art">
          ${visual}
          <div class="slide-caption">
            <h3>${slide.title}</h3>
            <p>${slide.caption}</p>
          </div>
        </div>
      `;
      card.addEventListener("click", () => {
        if (idx !== carouselIndex) {
          carouselIndex = idx;
          updateCarousel();
        }
      });
      viewport.appendChild(card);

      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "carousel-dot";
      dot.setAttribute("aria-label", `Show slide ${idx + 1}`);
      dot.addEventListener("click", () => {
        carouselIndex = idx;
        updateCarousel();
      });
      dotsWrap.appendChild(dot);
    });

    function updateCarousel() {
      const total = slides.length;
      const prevIdx = (carouselIndex - 1 + total) % total;
      const nextIdx = (carouselIndex + 1) % total;

      [...viewport.children].forEach((card, idx) => {
        card.classList.remove("is-center", "is-left", "is-right", "is-hidden-slide");
        if (idx === carouselIndex) card.classList.add("is-center");
        else if (idx === prevIdx) card.classList.add("is-left");
        else if (idx === nextIdx) card.classList.add("is-right");
        else card.classList.add("is-hidden-slide");
      });

      [...dotsWrap.children].forEach((dot, idx) => {
        dot.classList.toggle("is-active", idx === carouselIndex);
      });
    }

    document.getElementById("prevSlideBtn").addEventListener("click", () => {
      carouselIndex = (carouselIndex - 1 + slides.length) % slides.length;
      updateCarousel();
    });

    document.getElementById("nextSlideBtn").addEventListener("click", () => {
      carouselIndex = (carouselIndex + 1) % slides.length;
      updateCarousel();
    });

    // Touch swipe support
    let touchStartX = null;
    viewport.addEventListener("touchstart", (e) => {
      touchStartX = e.touches[0].clientX;
    }, { passive: true });
    viewport.addEventListener("touchend", (e) => {
      if (touchStartX === null) return;
      const diff = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(diff) > 36) {
        carouselIndex = diff < 0
          ? (carouselIndex + 1) % slides.length
          : (carouselIndex - 1 + slides.length) % slides.length;
        updateCarousel();
      }
      touchStartX = null;
    }, { passive: true });

    document.getElementById("seeMessageBtn").addEventListener("click", () => {
      audio.playChime();
      goToStep(5);
    });

    updateCarousel();
  }

  function renderEnvelopeStep() {
    stage.innerHTML = `
      <section class="step-panel">
        <div id="envelopeTop" class="envelope-top">${art.envelopeSvg()}</div>
        <h1 class="serif-heading display-md white-heading">
          ${cfg.envelope.headingPrefix}<span class="pink-glow-text">${cfg.envelope.headingHighlight}</span>
        </h1>
        <button id="envelopeCard" class="envelope-card" type="button">
          <div class="sticker-wrap sticker-sm">${art.getSticker("introCat")}</div>
          <div class="tap-label">${cfg.envelope.prompt}</div>
        </button>
      </section>
    `;

    const envelopeTop = document.getElementById("envelopeTop");
    const envelopeCard = document.getElementById("envelopeCard");
    envelopeCard.addEventListener("click", () => {
      audio.playChime();
      envelopeTop.classList.add("is-opening-wrap");
      envelopeCard.classList.add("is-opening");
      window.setTimeout(() => goToStep(6), 440);
    }, { once: true });
  }

  function renderLetterStep() {
    const paragraphsHtml = cfg.letter.paragraphs
      .map((text) => `<p class="letter-paragraph">${text}</p>`)
      .join("");
    const reasonsHtml = cfg.letter.reasons
      .map((reason) => `<li>${reason}</li>`)
      .join("");

    stage.innerHTML = `
      <section class="step-panel">
        <div class="sticker-wrap sticker-sm">${art.getSticker("crownCat")}</div>
        <div class="letter-shell">
          <span class="corner-flourish corner-tl" aria-hidden="true"></span>
          <span class="corner-flourish corner-tr" aria-hidden="true"></span>
          <span class="corner-flourish corner-bl" aria-hidden="true"></span>
          <span class="corner-flourish corner-br" aria-hidden="true"></span>
          <div class="letter-scroll">
            <h2 class="letter-salutation">${cfg.letter.salutation}</h2>
            ${paragraphsHtml}
            <div class="reasons-box">
              <p class="reasons-title">✨ ${cfg.letter.reasonsTitle}</p>
              <ul class="reasons-list">${reasonsHtml}</ul>
            </div>
            <div class="letter-divider" aria-hidden="true">♥</div>
            <p class="letter-closing">${cfg.letter.closingLine}</p>
            <p class="letter-signature">${cfg.letter.signature}</p>
          </div>
        </div>
        <button id="finalYesBtn" class="btn-pink-glow" type="button">
          <span aria-hidden="true">🤍</span>
          <span>${cfg.letter.cta}</span>
          <span aria-hidden="true">🤍</span>
        </button>
      </section>
    `;

    document.getElementById("finalYesBtn").addEventListener("click", () => {
      audio.playCelebration();
      goToStep(7);
    });
  }

  function renderFinaleStep() {
    const today = new Date().toLocaleDateString(undefined, {
      month: "long",
      day: "numeric",
      year: "numeric",
    });

    stage.innerHTML = `
      <section class="step-panel">
        <div class="emoji-divider" aria-hidden="true">💕 🎉 💖 ✨ 💕</div>
        <div class="finale-heart-wrap">${art.bigHeartSvg()}</div>
        <h1 class="serif-heading display-lg pink-glow-text">${cfg.finale.heading}</h1>
        <p class="subtext">${cfg.finale.subtitle}</p>
        <p class="italic-transition">${cfg.finale.promise}</p>
        <div class="keepsake-card">
          <span>💍</span>
          <span>Viktorie said YES • ${today}</span>
          <span id="kissCounter" aria-live="polite"></span>
        </div>
        <div class="finale-actions">
          <button id="kissBtn" class="btn-pink-glow" type="button">${cfg.finale.kissButton}</button>
          <button id="replayBtn" class="glass-pill" type="button">${cfg.finale.replayButton}</button>
        </div>
      </section>
    `;

    launchConfettiBurst(130, 0.42);
    window.setTimeout(() => launchConfettiBurst(80, 0.3), 450);

    const kissCounter = document.getElementById("kissCounter");
    const updateKissText = () => {
      kissCounter.textContent = kissCount > 0 ? `• ${kissCount} 💋` : "";
    };
    updateKissText();

    document.getElementById("kissBtn").addEventListener("click", () => {
      kissCount += 1;
      updateKissText();
      audio.playChime();
      launchConfettiBurst(55, 0.52);
    });

    document.getElementById("replayBtn").addEventListener("click", () => {
      kissCount = 0;
      carouselIndex = 0;
      goToStep(0);
    });
  }

  function renderCurrentStep() {
    if (currentStep === 0) return renderLanding();
    if (currentStep >= 1 && currentStep <= 3) {
      return renderQuestionStep(cfg.questions[currentStep - 1], currentStep + 1);
    }
    if (currentStep === 4) return renderCarouselStep();
    if (currentStep === 5) return renderEnvelopeStep();
    if (currentStep === 6) return renderLetterStep();
    return renderFinaleStep();
  }

  // ---------- Global Event Bindings ----------
  function syncMusicPill(playing) {
    const label = (cfg.music && cfg.music.pillLabel) || "On";
    musicToggle.setAttribute("aria-pressed", String(playing));
    musicToggle.classList.toggle("is-playing", playing);
    musicStatusIcon.textContent = playing ? "🔊" : "🔇";
    musicLabel.textContent = playing ? label : "Off";
  }

  audio.onChange(syncMusicPill);

  musicToggle.addEventListener("click", () => {
    audio.toggle();
  });

  backBtn.addEventListener("click", () => {
    if (currentStep > 0) goToStep(currentStep - 1);
  });

  modalCloseBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  modalYesBtn.addEventListener("click", () => {
    audio.playChime();
    goToStep(4);
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.classList.contains("is-hidden")) {
      closeModal();
    }
  });

  window.addEventListener("resize", () => {
    resizeCanvases();
    initBokeh();
  });

  // Boot
  resizeCanvases();
  initBokeh();
  requestAnimationFrame(drawAmbient);
  goToStep(0);
})();
