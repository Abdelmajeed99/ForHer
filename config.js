/**
 * Personalization config for Viktorie's Proposal Website.
 * Edit any text, letter paragraphs, or carousel captions here—
 * you can also set `imageUrl` on any slide to use your own photo.
 */
window.PROPOSAL_CONFIG = {
  herName: "Viktorie",
  yourName: "Yours Forever",
  badgeText: "Made with love, just for Viktorie",

  music: {
    pillLabel: "NEW DROP",
    title: "NEW DROP — Don Toliver",
    youtubeVideoId: "N1cL8kc-YQg",
    startSeconds: 0,
    localSrc: "",
    autoStartOnBegin: true,
  },

  landing: {
    heading: "Viktorie, I have something special to tell you...",
    subtitle: "Something straight from my heart ✨",
    cta: "Tap to Begin",
  },

  questions: [
    {
      id: "trust",
      heading: "Be honest with me, Viktorie...",
      subtext: "This means everything to me 💕",
      question: "Do you trust me?",
      yesLabel: "Yes, I do 💕",
      noLabel: "No 😢",
      noTeases: [
        "No 😢",
        "Wait—really? 🥺",
        "Try again! 💨",
        "Too slow! 😜",
        "Come on, Vik! 💕",
      ],
      sticker: "tearyCat",
    },
    {
      id: "love",
      heading: "One more thing...",
      subtext: "My heart needs to know this 💖",
      question: "Do you love me too?",
      yesLabel: "Yes, I love you! 💘",
      noLabel: "No 😢",
      noTeases: [
        "No 😢",
        "You sure? 🌸",
        "Not catching me!",
        "My heart says yes 💓",
        "Nice try 😘",
      ],
      sticker: "bouquetCat",
    },
    {
      id: "forever",
      heading: "Last question, I promise!",
      subtext: "This one is written in the stars 🌟",
      question: "Viktorie, will you be mine forever?",
      yesLabel: "Yes, forever! 💝",
      noLabel: "Let me think... 🤔",
      sticker: "florkHeart",
      useModalInsteadOfRunaway: true,
    },
  ],

  modal: {
    title: "Just Say YES, Viktorie! 💕",
    body: "Come on, don't keep my heart waiting! You know deep down that what we have is magic. Let's turn this moment into our favorite memory together! 🌟",
    cta: "Yes, I'll Say YES! 💘 ✨",
  },

  carousel: {
    prompt: "Now for the most important part...",
    cta: "See My Message",
    slides: [
      {
        scene: "blossomTree",
        title: "Every Quiet Moment",
        caption: "Even an ordinary afternoon turns golden when you're beside me.",
        imageUrl: "",
      },
      {
        scene: "sunsetShore",
        title: "Our Endless Horizon",
        caption: "No matter where life takes us, my favorite view is always you.",
        imageUrl: "",
      },
      {
        scene: "starryNight",
        title: "Written In The Stars",
        caption: "Out of every wish I've ever made, Viktorie, you're the one that came true.",
        imageUrl: "",
      },
      {
        scene: "lanternGlow",
        title: "A Thousand Tomorrows",
        caption: "Here's to every laugh, every late-night talk, and every dream ahead of us.",
        imageUrl: "",
      },
    ],
  },

  envelope: {
    headingPrefix: "This is just for ",
    headingHighlight: "you, Viktorie...",
    prompt: "Tap to see what's inside",
  },

  letter: {
    salutation: "My Dearest Viktorie,",
    paragraphs: [
      "From the moment you walked into my life, everything shifted into brighter colors. Your smile can soften my hardest days, and your laugh is still my favorite sound in the entire world.",
      "Every moment with you feels like a quiet miracle I never want to take for granted. You've shown me what warmth, patience, and genuine love feel like—and I'm endlessly grateful for every second we share.",
      "You are my best friend, my favorite person to tell everything to, and the calmest place my heart knows. Even on ordinary days, just knowing you're in my corner makes me feel invincible.",
      "Every sunrise reminds me of your warmth, and every night sky reminds me of the sparkle in your eyes. Viktorie, you are the poetry my heart writes and the future I want to choose every single day.",
    ],
    closingLine: "Forever yours,",
    signature: "With all my heart and soul 💕",
    reasonsTitle: "Little things I adore about you",
    reasons: [
      "The way your eyes light up when you're excited",
      "Your kindness and the warmth you bring into every room",
      "How effortlessly you make me smile on any day",
      "Every single laugh we've shared—and all the ones waiting for us",
    ],
    cta: "Yes, I'm Yours Forever!",
  },

  finale: {
    heading: "You made me the happiest!",
    subtitle: "Thank you for saying yes, Viktorie 💝",
    promise: "I promise to choose you, cherish you, and love you forever and always...",
    kissButton: "Send a Kiss 💋",
    replayButton: "Replay All ♥",
  },
};
