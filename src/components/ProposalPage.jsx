import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Heart } from 'lucide-react';
import TeddyBear from './TeddyBear';

/**
 * Full-screen dreamy proposal scene with twin animated teddy bears,
 * playful Yes/No button choreography, changing moods & messages,
 * and a respectful gentle final No option after several attempts.
 */
export default function ProposalPage({
  config,
  teddyReactions,
  onYes,
  onGentleNo,
}) {
  const [noAttempts, setNoAttempts] = useState(0);
  const [noOffset, setNoOffset] = useState({ x: 0, y: 0 });
  const playgroundRef = useRef(null);

  const messageList = config.noMessages;
  const activeNoEntry =
    noAttempts > 0 ? messageList[(noAttempts - 1) % messageList.length] : null;
  const currentMood = activeNoEntry?.mood || 'happy';

  // Gradually enlarge the YES button with each playful NO click (capped for layout harmony)
  const yesScale = Math.min(1 + noAttempts * 0.085, 1.42);
  const reachedGentleLimit = noAttempts >= config.gentleNoAfterAttempts;

  const moveNoButtonPlayfully = () => {
    const area = playgroundRef.current;
    if (!area) {
      const randX = (Math.random() - 0.5) * 140;
      const randY = (Math.random() - 0.5) * 44;
      setNoOffset({ x: randX, y: randY });
      return;
    }

    const rect = area.getBoundingClientRect();
    const maxOffsetX = Math.max(40, Math.min(150, rect.width / 2 - 90));
    const maxOffsetY = 36;

    // Pick a noticeable new spot away from the previous offset
    let nextX = 0;
    let nextY = 0;
    for (let i = 0; i < 6; i += 1) {
      nextX = (Math.random() * 2 - 1) * maxOffsetX;
      nextY = (Math.random() * 2 - 1) * maxOffsetY;
      if (Math.abs(nextX - noOffset.x) > 45 || Math.abs(nextY - noOffset.y) > 18) {
        break;
      }
    }
    setNoOffset({ x: nextX, y: nextY });
  };

  const handlePlayfulNo = () => {
    setNoAttempts((prev) => prev + 1);
    moveNoButtonPlayfully();
  };

  return (
    <motion.section
      key="proposal"
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.04, filter: 'blur(6px)' }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-20 flex min-h-screen flex-col items-center justify-center px-5 py-16 text-center sm:px-8"
    >
      {/* Dreamy spotlight behind the teddy bears */}
      <div
        className="pointer-events-none absolute left-1/2 top-[42%] h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl sm:h-[580px] sm:w-[580px]"
        style={{
          background:
            'radial-gradient(circle, rgba(255,210,224,0.38) 0%, rgba(230,194,128,0.16) 45%, transparent 72%)',
        }}
        aria-hidden="true"
      />

      {/* Eyebrow pill */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.6 }}
        className="glass-panel mb-5 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs uppercase tracking-[0.25em] text-rosegold-100/90"
      >
        <Sparkles className="h-3.5 w-3.5 text-champagne-200" aria-hidden="true" />
        <span>{config.eyebrow}</span>
      </motion.div>

      {/* Adorable animated twin teddy bears holding a glowing heart */}
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.88 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: 0.3, duration: 0.8, type: 'spring', stiffness: 120 }}
        className="mb-3"
      >
        <TeddyBear mood={currentMood} reactions={teddyReactions} />
      </motion.div>

      {/* Playful dynamic message bubble */}
      <div className="mb-4 flex min-h-[48px] items-center justify-center">
        <AnimatePresence mode="wait">
          {activeNoEntry ? (
            <motion.div
              key={`${noAttempts}-${activeNoEntry.text}`}
              initial={{ opacity: 0, y: 10, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.92 }}
              transition={{ duration: 0.35 }}
              role="status"
              aria-live="polite"
              className="glass-panel rounded-full border-blush-200/45 px-5 py-2 font-script text-2xl text-cream-50 shadow-glow"
            >
              {activeNoEntry.text}
            </motion.div>
          ) : (
            <motion.p
              key="intro-sub"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.88 }}
              exit={{ opacity: 0 }}
              className="max-w-md font-serif text-lg italic text-blush-100 sm:text-xl"
            >
              {config.subtitle}
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      {/* Cinematic Proposal Question */}
      <motion.h1
        initial={{ opacity: 0, y: 24, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: 0.5, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="text-rosegold-shimmer font-serif text-5xl font-semibold leading-tight sm:text-6xl md:text-7xl"
      >
        {config.question}
      </motion.h1>

      {/* Interactive Yes / No Playground */}
      <div
        ref={playgroundRef}
        className="relative mt-10 flex min-h-[140px] w-full max-w-xl flex-col items-center justify-center gap-6 sm:flex-row sm:gap-8"
      >
        <motion.button
          type="button"
          onClick={onYes}
          animate={{ scale: yesScale }}
          whileHover={{ scale: yesScale * 1.05 }}
          whileTap={{ scale: yesScale * 0.97 }}
          transition={{ type: 'spring', stiffness: 260, damping: 18 }}
          className="btn-romantic z-20 inline-flex items-center justify-center gap-2 rounded-full px-9 py-4 font-sans text-base font-semibold tracking-wide text-cream-50 sm:px-11 sm:py-4 sm:text-lg"
        >
          <span>{config.yesButton}</span>
        </motion.button>

        {!reachedGentleLimit && (
          <motion.button
            type="button"
            onClick={handlePlayfulNo}
            animate={{ x: noOffset.x, y: noOffset.y }}
            transition={{ type: 'spring', stiffness: 280, damping: 19 }}
            whileHover={{ scale: 1.04 }}
            className="glass-panel z-10 inline-flex items-center justify-center rounded-full border border-cream-100/35 px-8 py-3.5 font-sans text-base font-medium text-cream-100/90 transition hover:border-blush-200/55 hover:bg-burgundy-800/50"
          >
            {config.noButton}
          </motion.button>
        )}
      </div>

      {/* Respectful gentle final options after several playful attempts */}
      <AnimatePresence>
        {reachedGentleLimit && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="glass-panel mt-4 flex max-w-md flex-col items-center gap-3 rounded-2xl px-6 py-5 text-center"
          >
            <p className="font-serif text-base italic text-blush-100/90">
              No pressure at all — I genuinely care about your honest feelings.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={onYes}
                className="inline-flex items-center gap-1.5 rounded-full bg-blush-500/90 px-5 py-2.5 text-sm font-medium text-cream-50 shadow-md transition hover:bg-blush-400"
              >
                <Heart className="h-3.5 w-3.5 fill-cream-50" aria-hidden="true" />
                <span>{config.playfulFinalYesLabel}</span>
              </button>
              <button
                type="button"
                onClick={onGentleNo}
                className="rounded-full border border-cream-100/30 px-5 py-2.5 text-sm font-medium text-cream-100/85 transition hover:border-cream-100/60 hover:bg-white/10"
              >
                {config.gentleNoLabel}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Subtle playful hint */}
      {noAttempts > 0 && !reachedGentleLimit && (
        <p className="mt-4 text-xs tracking-[0.2em] text-rosegold-100/60 uppercase">
          Attempt {noAttempts} of {config.gentleNoAfterAttempts}
        </p>
      )}
    </motion.section>
  );
}
