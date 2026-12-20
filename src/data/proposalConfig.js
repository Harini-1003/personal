/**
 * ╔══════════════════════════════════════════════════════════════════╗
 * ║          A LETTER FROM MY HEART — PERSONALIZATION CONFIG         ║
 * ║                                                                  ║
 * ║  Edit ONLY this file to customize names, initials, letter text,  ║
 * ║  messages, music, and optional couple photos.                    ║
 * ╚══════════════════════════════════════════════════════════════════╝
 */

const SENDER_NAME = '[Your Name]';
const RECEIVER_NAME = '[Their Name]';

export const proposalConfig = {
  // ── Names & Initials ──────────────────────────────────────────────
  senderName: SENDER_NAME,
  receiverName: RECEIVER_NAME,
  senderInitial: 'Y',
  receiverInitial: 'T',

  // ── Opening Screen ────────────────────────────────────────────────
  landing: {
    eyebrow: 'A secret surprise',
    title: 'Hey, my favourite person...',
    subtitle: 'I made something special just for you.',
    ctaLabel: 'Open Your Surprise ❤️',
    hint: 'Best experienced with sound on',
  },

  // ── Secret Love Letter ────────────────────────────────────────────
  letter: {
    eyebrow: 'Sealed with all my heart',
    envelopePrompt: 'A little letter for you...',
    sealHint: 'Tap the heart to open.',
    salutation: `Dearest ${RECEIVER_NAME},`,
    paragraphs: [
      'From the moment you became a part of my life, everything started feeling a little more beautiful.',
      'You are my comfort, my happiness, my favourite notification, and the person I want to share all my little moments with.',
      'I love our random conversations, our silly fights, our laughter, and the way you make ordinary days feel special.',
      'If I had to choose someone all over again, I would still choose you.',
      'Every single time.',
      'But today, I have one very important question for you...',
    ],
    signatureLead: 'Forever yours,',
    signatureName: SENDER_NAME,
    ctaLabel: "There's More... 💌",
  },

  // ── Six Reasons I Love You (Flip Cards) ───────────────────────────
  reasonsSection: {
    eyebrow: 'Six little truths',
    title: 'Things I Love About You',
    subtitle: 'Tap each card to reveal a quiet piece of my heart.',
    counterLabel: 'Hearts Opened',
    completedTitle: 'Ready for the most important question?',
    completedSubtitle: 'Take a deep breath... I kept the very best for last.',
    ctaLabel: 'See My Question ✨',
  },

  reasons: [
    {
      id: 'smile',
      title: 'Your Smile',
      icon: 'sparkles',
      message:
        'It has this effortless magic of softening my hardest days. One glimpse of it and the whole room feels warmer.',
    },
    {
      id: 'voice',
      title: 'Your Voice',
      icon: 'music',
      message:
        'Whether you are laughing, rambling about your day, or whispering goodnight, your voice is my favourite melody.',
    },
    {
      id: 'kindness',
      title: 'Your Kindness',
      icon: 'heart-handshake',
      message:
        'The gentle way you treat everyone around you makes me fall for you all over again — quietly, deeply, endlessly.',
    },
    {
      id: 'conversations',
      title: 'Our Silly Conversations',
      icon: 'message-circle-heart',
      message:
        'We can jump from ridiculous jokes to 2 AM dreams in a single minute, and somehow every second feels like home.',
    },
    {
      id: 'care',
      title: 'The Way You Care',
      icon: 'shield-heart',
      message:
        'You notice the tiny details nobody else sees. Being cared for by you feels like the safest, softest place on earth.',
    },
    {
      id: 'being-you',
      title: 'Just Being You',
      icon: 'star',
      message:
        'No grand performance required — your laugh, your quirks, your heart. Simply being you is more than I ever dreamed of.',
    },
  ],

  // ── Final Proposal Scene ──────────────────────────────────────────
  proposal: {
    eyebrow: 'My favourite question',
    question: 'Will you be mine? ❤️',
    subtitle: 'No rush, just my honest heart right here in front of you.',
    yesButton: 'YES, ALWAYS! ❤️',
    noButton: 'NO 🙈',
    gentleNoAfterAttempts: 7,
    gentleNoLabel: 'I need to be honest — No thank you',
    playfulFinalYesLabel: 'Okay, you got me... YES! ❤️',
    // Displayed in order each time the user clicks "NO"
    noMessages: [
      {
        text: 'Wait... are you sure? 🥺',
        mood: 'surprised',
      },
      {
        text: 'My heart just skipped a beat!',
        mood: 'blushing',
      },
      {
        text: 'Even the teddy is crying now!',
        mood: 'crying',
      },
      {
        text: 'But we are such a cute pair!',
        mood: 'pleading',
      },
      {
        text: 'Error 404: Heartbreak not found.',
        mood: 'confused',
      },
      {
        text: 'Okay, let me ask one more time...',
        mood: 'hopeful',
      },
      {
        text: 'I promise unlimited love and chocolates!',
        mood: 'puppy',
      },
    ],
  },

  // ── YES Celebration Screen ────────────────────────────────────────
  celebration: {
    eyebrow: 'The best moment of my life',
    title: 'YOU SAID YES! ❤️',
    subtitle: 'You just made me the happiest person in the universe.',
    message: "Here's to our forever, one beautiful moment at a time.",
    dateNote: 'A memory I will keep forever',
    replayButton: 'Replay Our Story',
    galleryTitle: 'Our Little Moments',
  },

  // ── Gentle NO Ending Screen ───────────────────────────────────────
  gentleEnding: {
    title: 'Thank you for being honest. ❤️',
    message: 'You will always be someone special to me.',
    subNote: 'I wish you nothing but warmth, laughter, and beautiful days ahead.',
    replayButton: 'Replay Our Story',
  },

  // ── Media & Optional Assets ───────────────────────────────────────
  media: {
    /**
     * Place your romantic MP3 file inside `public/audio/romantic-theme.mp3`.
     * If that file is not present yet, the website gracefully plays a soft,
     * built-in Web Audio music-box waltz instead (with zero errors!).
     */
    musicPath: '/audio/romantic-theme.mp3',
    musicTitle: 'Our Song',

    /**
     * Optional couple photos! Place images in `public/images/` and add entries:
     * photos: [
     *   { src: '/images/memory-1.jpg', caption: 'Our favourite evening' },
     *   { src: '/images/memory-2.jpg', caption: 'Still makes me smile' },
     * ]
     * Leave empty `[]` to keep the celebration purely illustrated (no broken images).
     */
    photos: [],
  },

  // ── Easter Eggs ───────────────────────────────────────────────────
  easterEggs: {
    // Clicking any floating heart reveals one of these secret love notes
    heartMessages: [
      'You are my calm in every storm.',
      'I still smile at my phone because of you.',
      'My favourite place is wherever you are.',
      'You make every ordinary day poetic.',
      'I would find you in every lifetime.',
      'Thank you for being my favourite hello.',
      'Every love song quietly reminds me of you.',
      'My heart knew before my words did.',
    ],
    // Clicking the hidden corner rose reveals this compliment
    hiddenRoseTitle: 'You found the secret rose 🌹',
    hiddenRoseMessage:
      'Just in case nobody told you today: you are radiant, deeply cherished, and effortlessly unforgettable.',
    // Clicking the teddy bears triggers one of these cute reactions
    teddyReactions: [
      'Sending you the tightest virtual hug! 🤍',
      'The teddies are rooting for us!',
      'Boop! You found a teddy cuddle.',
      'Promise: unlimited hugs included.',
    ],
  },
};
