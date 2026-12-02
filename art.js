/**
 * Custom white-outlined cute stickers and animated romantic SVG scenes
 * so the site renders crisply with zero external asset dependencies.
 */
window.PROPOSAL_ART = (() => {
  function stickerFrame(innerSvg, extraFilter = "") {
    return `
      <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" ${extraFilter}>
        <defs>
          <filter id="stickerOutline" x="-15%" y="-15%" width="130%" height="130%">
            <feMorphology in="SourceAlpha" result="DILATED" operator="dilate" radius="4.5" />
            <feFlood flood-color="#ffffff" flood-opacity="0.98" result="WHITE" />
            <feComposite in="WHITE" in2="DILATED" operator="in" result="OUTLINE" />
            <feMerge>
              <feMergeNode in="OUTLINE" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <g filter="url(#stickerOutline)">
          ${innerSvg}
        </g>
      </svg>
    `;
  }

  function cuteCatHead({ teary = false, bow = false, bouquet = false, crown = false, blush = true } = {}) {
    const ears = `
      <path d="M48 82 L38 38 L78 58 Z" fill="#f7eef3" stroke="#362231" stroke-width="4" stroke-linejoin="round"/>
      <path d="M51 74 L45 48 L70 60 Z" fill="#ffb6d3"/>
      <path d="M152 82 L162 38 L122 58 Z" fill="#f7eef3" stroke="#362231" stroke-width="4" stroke-linejoin="round"/>
      <path d="M149 74 L155 48 L130 60 Z" fill="#ffb6d3"/>
    `;

    const body = `
      <ellipse cx="100" cy="152" rx="44" ry="30" fill="#f7eef3" stroke="#362231" stroke-width="4"/>
      <ellipse cx="100" cy="102" rx="58" ry="48" fill="#fff9fc" stroke="#362231" stroke-width="4"/>
    `;

    const eyes = teary
      ? `
        <ellipse cx="77" cy="98" rx="11" ry="13" fill="#231420"/>
        <ellipse cx="123" cy="98" rx="11" ry="13" fill="#231420"/>
        <circle cx="73" cy="93" r="4.5" fill="#ffffff"/>
        <circle cx="119" cy="93" r="4.5" fill="#ffffff"/>
        <circle cx="80" cy="103" r="2.2" fill="#9be7ff"/>
        <circle cx="126" cy="103" r="2.2" fill="#9be7ff"/>
        <path d="M68 112 Q74 125 79 112 Z" fill="#7dd3fc" opacity="0.9"/>
        <path d="M121 112 Q126 125 132 112 Z" fill="#7dd3fc" opacity="0.9"/>
      `
      : `
        <ellipse cx="77" cy="99" rx="9.5" ry="11.5" fill="#231420"/>
        <ellipse cx="123" cy="99" rx="9.5" ry="11.5" fill="#231420"/>
        <circle cx="74" cy="94" r="3.8" fill="#ffffff"/>
        <circle cx="120" cy="94" r="3.8" fill="#ffffff"/>
        <circle cx="80" cy="103" r="1.8" fill="#ffffff"/>
        <circle cx="126" cy="103" r="1.8" fill="#ffffff"/>
      `;

    const blushSvg = blush
      ? `
        <ellipse cx="60" cy="112" rx="10" ry="6" fill="#ff7eb6" opacity="0.65"/>
        <ellipse cx="140" cy="112" rx="10" ry="6" fill="#ff7eb6" opacity="0.65"/>
      `
      : "";

    const mouth = teary
      ? `<path d="M91 116 Q100 110 109 116" fill="none" stroke="#362231" stroke-width="3.2" stroke-linecap="round"/>`
      : `<path d="M91 113 Q96 120 100 114 Q104 120 109 113" fill="none" stroke="#362231" stroke-width="3.2" stroke-linecap="round"/>`;

    const nose = `<polygon points="96,107 104,107 100,112" fill="#ff6ba8"/>`;

    const whiskers = `
      <path d="M44 103 L58 106 M43 114 L58 113" stroke="#362231" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M156 103 L142 106 M157 114 L142 113" stroke="#362231" stroke-width="2.5" stroke-linecap="round"/>
    `;

    const bowSvg = bow
      ? `
        <g transform="translate(132 52) rotate(18)">
          <path d="M0 0 L-18 -10 L-16 10 Z" fill="#ff4d94" stroke="#362231" stroke-width="2.5"/>
          <path d="M0 0 L18 -10 L16 10 Z" fill="#ff4d94" stroke="#362231" stroke-width="2.5"/>
          <circle cx="0" cy="0" r="5.5" fill="#ff9ec7" stroke="#362231" stroke-width="2.5"/>
        </g>
      `
      : "";

    const bouquetSvg = bouquet
      ? `
        <g transform="translate(100 144)">
          <polygon points="-24,-4 24,-4 0,34" fill="#ff9ec7" stroke="#362231" stroke-width="3"/>
          <circle cx="-14" cy="-8" r="9" fill="#ffffff" stroke="#362231" stroke-width="2.5"/>
          <circle cx="0" cy="-14" r="10" fill="#ffd6e8" stroke="#362231" stroke-width="2.5"/>
          <circle cx="14" cy="-8" r="9" fill="#ffffff" stroke="#362231" stroke-width="2.5"/>
          <circle cx="-14" cy="-8" r="3" fill="#ff4d94"/>
          <circle cx="0" cy="-14" r="3.5" fill="#ff4d94"/>
          <circle cx="14" cy="-8" r="3" fill="#ff4d94"/>
        </g>
      `
      : `
        <ellipse cx="76" cy="148" rx="11" ry="8" fill="#fff9fc" stroke="#362231" stroke-width="3"/>
        <ellipse cx="124" cy="148" rx="11" ry="8" fill="#fff9fc" stroke="#362231" stroke-width="3"/>
      `;

    const crownSvg = crown
      ? `
        <g fill="#ff4d94" stroke="#ffffff" stroke-width="2">
          <path d="M62 42 C62 35, 70 35, 72 41 C74 35, 82 35, 82 42 C82 48, 72 54, 72 54 C72 54, 62 48, 62 42 Z"/>
          <path d="M90 32 C90 24, 99 24, 101 31 C103 24, 112 24, 112 32 C112 39, 101 46, 101 46 C101 46, 90 39, 90 32 Z"/>
          <path d="M120 42 C120 35, 128 35, 130 41 C132 35, 140 35, 140 42 C140 48, 130 54, 130 54 C130 54, 120 48, 120 42 Z"/>
        </g>
      `
      : "";

    return stickerFrame(`${ears}${body}${eyes}${blushSvg}${nose}${mouth}${whiskers}${bowSvg}${bouquetSvg}${crownSvg}`);
  }

  function florkHeart() {
    return stickerFrame(`
      <g>
        <path d="M66 36 C66 26, 77 26, 79 34 C81 26, 92 26, 92 36 C92 44, 79 52, 79 52 C79 52, 66 44, 66 36 Z" fill="#ff4d94"/>
        <path d="M116 32 C116 24, 125 24, 127 30 C129 24, 138 24, 138 32 C138 38, 127 45, 127 45 C127 45, 116 38, 116 32 Z" fill="#ff85b8"/>
        <path d="M64 176 C62 122, 62 72, 98 70 C134 68, 136 118, 136 176 Z" fill="#ffffff" stroke="#1f1421" stroke-width="4.5" stroke-linejoin="round"/>
        <circle cx="88" cy="96" r="4" fill="#1f1421"/>
        <circle cx="112" cy="95" r="4" fill="#1f1421"/>
        <path d="M95 106 Q101 112 107 106" fill="none" stroke="#1f1421" stroke-width="3" stroke-linecap="round"/>
        <path d="M68 124 Q84 134 94 134" fill="none" stroke="#1f1421" stroke-width="4" stroke-linecap="round"/>
        <path d="M132 124 Q118 134 108 134" fill="none" stroke="#1f1421" stroke-width="4" stroke-linecap="round"/>
        <path d="M80 128 C80 114, 97 114, 100 126 C103 114, 120 114, 120 128 C120 144, 100 156, 100 156 C100 156, 80 144, 80 128 Z" fill="#ff4d94" stroke="#1f1421" stroke-width="3.2"/>
      </g>
    `);
  }

  function envelopeSvg() {
    return `
      <svg viewBox="0 0 120 92" xmlns="http://www.w3.org/2000/svg">
        <rect x="8" y="18" width="104" height="68" rx="12" fill="#fff7fb" stroke="#ff7eb6" stroke-width="3"/>
        <path d="M10 22 L60 56 L110 22" fill="#ffd6e8"/>
        <path d="M10 82 L48 52 M110 82 L72 52" stroke="#f9a8d4" stroke-width="2.5" stroke-linecap="round"/>
        <g class="envelope-flap">
          <path d="M10 20 L60 56 L110 20 Z" fill="#ffffff" stroke="#ff7eb6" stroke-width="3" stroke-linejoin="round"/>
          <path d="M51 44 C51 38, 59 38, 60 43 C61 38, 69 38, 69 44 C69 50, 60 56, 60 56 C60 56, 51 50, 51 44 Z" fill="#ff4d94"/>
        </g>
      </svg>
    `;
  }

  function bigHeartSvg() {
    return `
      <svg viewBox="0 0 160 150" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="heartGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#ff7ab8"/>
            <stop offset="55%" stop-color="#ff3d8b"/>
            <stop offset="100%" stop-color="#c81d77"/>
          </linearGradient>
        </defs>
        <path d="M80 136 C80 136, 16 94, 16 48 C16 24, 36 12, 56 12 C69 12, 76 19, 80 28 C84 19, 91 12, 104 12 C124 12, 144 24, 144 48 C144 94, 80 136, 80 136 Z"
          fill="url(#heartGrad)" stroke="#ffb8d9" stroke-width="3"/>
        <ellipse cx="52" cy="40" rx="14" ry="8" transform="rotate(-28 52 40)" fill="#ffffff" opacity="0.28"/>
      </svg>
    `;
  }

  const stickers = {
    introCat: () => cuteCatHead({ blush: true }),
    tearyCat: () => cuteCatHead({ teary: true, blush: true }),
    bouquetCat: () => cuteCatHead({ bow: true, bouquet: true, blush: true }),
    florkHeart: () => florkHeart(),
    crownCat: () => cuteCatHead({ crown: true, blush: true }),
  };

  function coupleSilhouette(x = 165, y = 212) {
    return `
      <g transform="translate(${x} ${y})" fill="#190b22">
        <circle cx="-12" cy="-34" r="9"/>
        <path d="M-23 -23 Q-12 -26 -2 -18 L-4 14 L-21 14 Z"/>
        <circle cx="11" cy="-31" r="8.2"/>
        <path d="M2 -20 Q12 -24 22 -16 L24 14 L4 14 Z"/>
        <path d="M-2 -10 Q4 -6 7 -10" stroke="#190b22" stroke-width="4" fill="none" stroke-linecap="round"/>
      </g>
    `;
  }

  const scenes = {
    blossomTree: () => `
      <svg viewBox="0 0 340 300" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="skyBlossom" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#30113d"/>
            <stop offset="55%" stop-color="#8b2b68"/>
            <stop offset="100%" stop-color="#f79bb7"/>
          </linearGradient>
        </defs>
        <rect width="340" height="300" fill="url(#skyBlossom)"/>
        <circle cx="248" cy="96" r="44" fill="#ffe1c6" opacity="0.85"/>
        <path d="M0 232 Q110 206 220 226 Q285 236 340 218 L340 300 L0 300 Z" fill="#210d2a"/>
        <path d="M84 226 Q92 150 76 92 M88 158 Q126 126 154 128" stroke="#361430" stroke-width="11" fill="none" stroke-linecap="round"/>
        <circle cx="72" cy="84" r="48" fill="#ff85b8" opacity="0.88"/>
        <circle cx="122" cy="96" r="42" fill="#ffa8cc" opacity="0.85"/>
        <circle cx="42" cy="110" r="34" fill="#ff6ca8" opacity="0.82"/>
        <circle cx="164" cy="120" r="28" fill="#ffc2db" opacity="0.8"/>
        <g fill="#ffd6e8">
          <circle cx="205" cy="116" r="3"><animate attributeName="cy" values="105;210" dur="5s" repeatCount="indefinite"/></circle>
          <circle cx="255" cy="140" r="2.5"><animate attributeName="cy" values="120;220" dur="6.2s" repeatCount="indefinite"/></circle>
          <circle cx="142" cy="150" r="3"><animate attributeName="cy" values="130;225" dur="4.6s" repeatCount="indefinite"/></circle>
        </g>
        ${coupleSilhouette(210, 214)}
      </svg>
    `,
    sunsetShore: () => `
      <svg viewBox="0 0 340 300" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="skyShore" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#1b123a"/>
            <stop offset="52%" stop-color="#b5336a"/>
            <stop offset="100%" stop-color="#ffb48a"/>
          </linearGradient>
        </defs>
        <rect width="340" height="300" fill="url(#skyShore)"/>
        <circle cx="170" cy="164" r="46" fill="#ffd9a0" opacity="0.92"/>
        <rect x="0" y="178" width="340" height="62" fill="#2e1542" opacity="0.78"/>
        <ellipse cx="170" cy="196" rx="54" ry="5" fill="#ffd9a0" opacity="0.48"/>
        <ellipse cx="170" cy="210" rx="34" ry="4" fill="#ff9ec7" opacity="0.45"/>
        <path d="M0 232 Q160 214 340 236 L340 300 L0 300 Z" fill="#180a22"/>
        ${coupleSilhouette(128, 224)}
      </svg>
    `,
    starryNight: () => `
      <svg viewBox="0 0 340 300" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="skyStars" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#09061a"/>
            <stop offset="65%" stop-color="#221044"/>
            <stop offset="100%" stop-color="#4e1956"/>
          </linearGradient>
        </defs>
        <rect width="340" height="300" fill="url(#skyStars)"/>
        <circle cx="272" cy="64" r="24" fill="#fff3dc" opacity="0.9"/>
        <g fill="#ffffff">
          <circle cx="48" cy="48" r="1.8" opacity="0.9"><animate attributeName="opacity" values="0.3;1;0.3" dur="2.6s" repeatCount="indefinite"/></circle>
          <circle cx="102" cy="74" r="2.2" opacity="0.8"><animate attributeName="opacity" values="0.2;1;0.2" dur="3.1s" repeatCount="indefinite"/></circle>
          <circle cx="158" cy="42" r="1.5" opacity="0.9"/>
          <circle cx="204" cy="88" r="2" opacity="0.85"><animate attributeName="opacity" values="0.4;1;0.4" dur="2.2s" repeatCount="indefinite"/></circle>
          <circle cx="294" cy="128" r="1.7" opacity="0.85"/>
          <circle cx="66" cy="124" r="1.5" opacity="0.7"/>
        </g>
        <path d="M74 64 L138 92" stroke="#ffd1ea" stroke-width="2" stroke-linecap="round" opacity="0.75"/>
        <path d="M0 228 Q170 194 340 232 L340 300 L0 300 Z" fill="#11071b"/>
        ${coupleSilhouette(170, 206)}
      </svg>
    `,
    lanternGlow: () => `
      <svg viewBox="0 0 340 300" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="skyLantern" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#140824"/>
            <stop offset="65%" stop-color="#451347"/>
            <stop offset="100%" stop-color="#9e2a6b"/>
          </linearGradient>
        </defs>
        <rect width="340" height="300" fill="url(#skyLantern)"/>
        <g>
          <rect x="64" y="64" width="22" height="30" rx="6" fill="#ffbe76" opacity="0.92">
            <animate attributeName="y" values="70;56;70" dur="5s" repeatCount="indefinite"/>
          </rect>
          <rect x="132" y="42" width="26" height="34" rx="7" fill="#ffd28e" opacity="0.95">
            <animate attributeName="y" values="46;32;46" dur="6s" repeatCount="indefinite"/>
          </rect>
          <rect x="218" y="76" width="20" height="28" rx="6" fill="#ff9ec7" opacity="0.88">
            <animate attributeName="y" values="82;66;82" dur="4.8s" repeatCount="indefinite"/>
          </rect>
          <rect x="268" y="48" width="18" height="24" rx="5" fill="#ffd28e" opacity="0.82"/>
          <rect x="176" y="108" width="16" height="22" rx="5" fill="#ffbe76" opacity="0.8"/>
        </g>
        <path d="M0 226 Q170 208 340 228 L340 300 L0 300 Z" fill="#14071d"/>
        ${coupleSilhouette(170, 212)}
      </svg>
    `,
  };

  return {
    getSticker: (key) => (stickers[key] ? stickers[key]() : stickers.introCat()),
    getScene: (key) => (scenes[key] ? scenes[key]() : scenes.starryNight()),
    envelopeSvg,
    bigHeartSvg,
  };
})();
