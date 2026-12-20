import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * Original adorable animated twin teddy bears holding a glowing heart together.
 * Supports dynamic emotional moods:
 * 'happy' | 'surprised' | 'blushing' | 'crying' | 'pleading' | 'confused' | 'hopeful' | 'puppy' | 'ecstatic' | 'gentle'
 * Easter egg: click the bears for a cute cuddle reaction!
 */
export default function TeddyBear({ mood = 'happy', reactions = [], className = '' }) {
  const [reaction, setReaction] = useState(null);
  const [bounceKey, setBounceKey] = useState(0);

  const isSad = mood === 'crying' || mood === 'pleading' || mood === 'puppy';
  const isBlush = mood === 'blushing' || mood === 'ecstatic' || mood === 'puppy';
  const isHappy = mood === 'happy' || mood === 'ecstatic' || mood === 'hopeful';

  const handleClick = () => {
    setBounceKey((k) => k + 1);
    if (reactions.length > 0) {
      const msg = reactions[Math.floor(Math.random() * reactions.length)];
      setReaction(msg);
      window.setTimeout(() => setReaction(null), 2400);
    }
  };

  const renderEyes = (cx, side) => {
    if (mood === 'ecstatic' || mood === 'gentle') {
      return (
        <g stroke="#3d2219" strokeWidth="2.6" strokeLinecap="round" fill="none">
          <path d={`M${cx - 6} 90 Q${cx} 82 ${cx + 6} 90`} />
        </g>
      );
    }
    if (mood === 'surprised' || mood === 'confused') {
      return (
        <g>
          <circle cx={cx} cy="88" r="5" fill="#2e1812" />
          <circle cx={cx - 1.6} cy="86.2" r="1.8" fill="#fff" />
        </g>
      );
    }
    if (mood === 'crying') {
      return (
        <g>
          <circle cx={cx} cy="89" r="4.5" fill="#2e1812" />
          <circle cx={cx - 1.4} cy="87.4" r="1.6" fill="#fff" />
          {/* Animated teardrop */}
          <motion.path
            d={`M${cx + (side === 'left' ? -3 : 3)} 95 q-3 6 0 9 q3 -3 0 -9z`}
            fill="#a7dcff"
            initial={{ opacity: 0, y: 0 }}
            animate={{ opacity: [0, 1, 1, 0], y: [0, 5, 14, 20] }}
            transition={{ duration: 1.5, repeat: Infinity, delay: side === 'left' ? 0 : 0.4 }}
          />
        </g>
      );
    }
    if (mood === 'puppy' || mood === 'hopeful' || mood === 'pleading') {
      return (
        <g>
          <circle cx={cx} cy="88" r="5.3" fill="#2e1812" />
          <circle cx={cx - 1.8} cy="86" r="2.2" fill="#fff" />
          <circle cx={cx + 1.8} cy="90" r="1.1" fill="#fff" />
        </g>
      );
    }
    return (
      <g>
        <circle cx={cx} cy="88" r="4.3" fill="#2e1812" />
        <circle cx={cx - 1.4} cy="86.5" r="1.5" fill="#fff" />
      </g>
    );
  };

  const renderMouth = (cx) => {
    if (mood === 'surprised') {
      return <ellipse cx={cx} cy="105" rx="3.5" ry="4.5" fill="#3d2219" />;
    }
    if (isSad) {
      return (
        <path
          d={`M${cx - 7} 108 Q${cx} 101 ${cx + 7} 108`}
          fill="none"
          stroke="#3d2219"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      );
    }
    if (mood === 'confused') {
      return (
        <path
          d={`M${cx - 7} 106 Q${cx - 2} 103 ${cx + 2} 106 T${cx + 7} 105`}
          fill="none"
          stroke="#3d2219"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      );
    }
    if (mood === 'ecstatic') {
      return (
        <path
          d={`M${cx - 9} 103 Q${cx} 113 ${cx + 9} 103`}
          fill="#d95c7c"
          stroke="#3d2219"
          strokeWidth="2"
          strokeLinecap="round"
        />
      );
    }
    return (
      <path
        d={`M${cx - 7} 103 Q${cx - 3} 108 ${cx} 104 Q${cx + 3} 108 ${cx + 7} 103`}
        fill="none"
        stroke="#3d2219"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    );
  };

  const renderBrows = (cx) => {
    if (isSad) {
      return (
        <g stroke="#523125" strokeWidth="2.2" strokeLinecap="round">
          <path d={`M${cx - 17} 79 L${cx - 8} 76`} />
          <path d={`M${cx + 8} 76 L${cx + 17} 79`} />
        </g>
      );
    }
    if (mood === 'confused') {
      return (
        <g stroke="#523125" strokeWidth="2.2" strokeLinecap="round">
          <path d={`M${cx - 17} 76 L${cx - 8} 78`} />
          <path d={`M${cx + 8} 76 L${cx + 17} 73`} />
        </g>
      );
    }
    if (mood === 'surprised') {
      return (
        <g stroke="#523125" strokeWidth="2.2" strokeLinecap="round" fill="none">
          <path d={`M${cx - 17} 76 Q${cx - 12} 72 ${cx - 8} 76`} />
          <path d={`M${cx + 8} 76 Q${cx + 12} 72 ${cx + 17} 76`} />
        </g>
      );
    }
    return null;
  };

  return (
    <div className={`relative inline-flex flex-col items-center ${className}`}>
      {/* Cute Easter egg reaction bubble */}
      <AnimatePresence>
        {reaction && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.85 }}
            animate={{ opacity: 1, y: -8, scale: 1 }}
            exit={{ opacity: 0, y: -22, scale: 0.9 }}
            className="glass-panel absolute -top-11 z-30 whitespace-nowrap rounded-full px-4 py-1.5 font-script text-lg text-cream-50 shadow-glow"
          >
            {reaction}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        key={bounceKey}
        type="button"
        onClick={handleClick}
        aria-label="Cute animated teddy bears holding a heart. Click for a surprise cuddle reaction."
        initial={{ scale: 0.96 }}
        animate={
          mood === 'ecstatic'
            ? { y: [0, -10, 0], scale: [1, 1.04, 1] }
            : isSad
              ? { y: [0, 2, 0], rotate: [-1.2, 1.2, -1.2] }
              : { y: [0, -5, 0], scale: 1 }
        }
        transition={{
          duration: mood === 'ecstatic' ? 0.9 : 3.2,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        whileTap={{ scale: 0.95 }}
        className="cursor-pointer focus:outline-none"
      >
        <svg
          viewBox="0 0 340 210"
          className="h-[175px] w-[285px] drop-shadow-[0_18px_32px_rgba(32,6,17,0.45)] sm:h-[205px] sm:w-[335px]"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="bearBrown" cx="35%" cy="28%" r="72%">
              <stop offset="0%" stopColor="#d9a679" />
              <stop offset="68%" stopColor="#b2794f" />
              <stop offset="100%" stopColor="#895634" />
            </radialGradient>
            <radialGradient id="bearCream" cx="35%" cy="28%" r="72%">
              <stop offset="0%" stopColor="#fff4e6" />
              <stop offset="70%" stopColor="#ead0b5" />
              <stop offset="100%" stopColor="#cfa786" />
            </radialGradient>
            <radialGradient id="sharedHeart" cx="35%" cy="28%" r="72%">
              <stop offset="0%" stopColor="#ffc5d6" />
              <stop offset="48%" stopColor="#e64973" />
              <stop offset="100%" stopColor="#9c183c" />
            </radialGradient>
          </defs>

          {/* Soft glow behind the couple */}
          <ellipse cx="170" cy="182" rx="115" ry="18" fill="rgba(26, 4, 13, 0.35)" />

          {/* ── LEFT BEAR (Warm Caramel Brown) ── */}
          <g transform="translate(8, 12)">
            {/* Ears */}
            <circle cx="62" cy="54" r="17" fill="url(#bearBrown)" />
            <circle cx="62" cy="54" r="9.5" fill="#f3c5c0" />
            <circle cx="118" cy="54" r="17" fill="url(#bearBrown)" />
            <circle cx="118" cy="54" r="9.5" fill="#f3c5c0" />
            {/* Body */}
            <ellipse cx="92" cy="144" rx="41" ry="42" fill="url(#bearBrown)" />
            <ellipse cx="92" cy="146" rx="23" ry="25" fill="#f3dec8" opacity="0.92" />
            {/* Feet */}
            <ellipse cx="68" cy="176" rx="16" ry="12" fill="url(#bearBrown)" />
            <ellipse cx="68" cy="176" rx="9" ry="7" fill="#f3c5c0" />
            {/* Head */}
            <ellipse cx="90" cy="92" rx="42" ry="37" fill="url(#bearBrown)" />
            {/* Snout */}
            <ellipse cx="90" cy="103" rx="15" ry="12" fill="#f8e8d6" />
            <ellipse cx="90" cy="97" rx="5.2" ry="3.8" fill="#3d2219" />
            {/* Cheeks */}
            <ellipse
              cx="63"
              cy="101"
              rx={isBlush ? 10 : 7.5}
              ry={isBlush ? 6 : 4.5}
              fill="#f189a3"
              opacity={isBlush ? 0.8 : 0.45}
            />
            <ellipse
              cx="117"
              cy="101"
              rx={isBlush ? 10 : 7.5}
              ry={isBlush ? 6 : 4.5}
              fill="#f189a3"
              opacity={isBlush ? 0.8 : 0.45}
            />
            {renderBrows(90)}
            {renderEyes(76, 'left')}
            {renderEyes(104, 'right')}
            {renderMouth(90)}
            {/* Bow tie */}
            <path d="M90 128 l-11 -6 v12 z M90 128 l11 -6 v12 z" fill="#b52447" />
            <circle cx="90" cy="128" r="3.5" fill="#f0cbb8" />
          </g>

          {/* ── RIGHT BEAR (Soft Vanilla Cream) ── */}
          <g transform="translate(152, 12)">
            {/* Ears */}
            <circle cx="62" cy="54" r="17" fill="url(#bearCream)" />
            <circle cx="62" cy="54" r="9.5" fill="#f7c8d3" />
            <circle cx="118" cy="54" r="17" fill="url(#bearCream)" />
            <circle cx="118" cy="54" r="9.5" fill="#f7c8d3" />
            {/* Body */}
            <ellipse cx="88" cy="144" rx="41" ry="42" fill="url(#bearCream)" />
            <ellipse cx="88" cy="146" rx="23" ry="25" fill="#fffaf3" opacity="0.95" />
            {/* Feet */}
            <ellipse cx="112" cy="176" rx="16" ry="12" fill="url(#bearCream)" />
            <ellipse cx="112" cy="176" rx="9" ry="7" fill="#f7c8d3" />
            {/* Head */}
            <ellipse cx="90" cy="92" rx="42" ry="37" fill="url(#bearCream)" />
            {/* Little rose hair bow */}
            <g transform="translate(115, 56) rotate(22)">
              <path d="M0 0 l-10 -6 v12 z M0 0 l10 -6 v12 z" fill="#e24b75" />
              <circle cx="0" cy="0" r="3.5" fill="#ffe7be" />
            </g>
            {/* Snout */}
            <ellipse cx="90" cy="103" rx="15" ry="12" fill="#fffaf4" />
            <ellipse cx="90" cy="97" rx="5.2" ry="3.8" fill="#54332a" />
            {/* Cheeks */}
            <ellipse
              cx="63"
              cy="101"
              rx={isBlush ? 10 : 7.5}
              ry={isBlush ? 6 : 4.5}
              fill="#f189a3"
              opacity={isBlush ? 0.85 : 0.5}
            />
            <ellipse
              cx="117"
              cy="101"
              rx={isBlush ? 10 : 7.5}
              ry={isBlush ? 6 : 4.5}
              fill="#f189a3"
              opacity={isBlush ? 0.85 : 0.5}
            />
            {renderBrows(90)}
            {renderEyes(76, 'left')}
            {renderEyes(104, 'right')}
            {renderMouth(90)}
          </g>

          {/* ── SHARED GLOWING HEART HELD BETWEEN THEM ── */}
          <motion.g
            transform="translate(170, 146)"
            animate={{ scale: isHappy ? [1, 1.09, 1] : [1, 1.03, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          >
            <path
              d="M0 34C0 34 -34 12 -34 -12c0-11 8.5-19 18.8-19 6 0 11.4 3.2 15.2 8.2 3.8-5 9.2-8.2 15.2-8.2 10.3 0 18.8 8 18.8 19C34 12 0 34 0 34z"
              fill="url(#sharedHeart)"
              stroke="#ffe7be"
              strokeWidth="1.5"
              className="drop-shadow-[0_0_16px_rgba(247,169,188,0.85)]"
            />
            <path
              d="M-21 -14c2-4.5 6-7 10.5-7"
              fill="none"
              stroke="rgba(255,248,242,0.68)"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
          </motion.g>

          {/* Cute arms hugging the shared heart */}
          <ellipse
            cx="134"
            cy="148"
            rx="16"
            ry="11"
            transform="rotate(-14 134 148)"
            fill="url(#bearBrown)"
          />
          <ellipse
            cx="206"
            cy="148"
            rx="16"
            ry="11"
            transform="rotate(14 206 148)"
            fill="url(#bearCream)"
          />

          {/* Tiny floating sparkle hearts around ecstatic / happy bears */}
          {(mood === 'ecstatic' || mood === 'blushing') && (
            <g>
              <motion.path
                d="M170 46c0 0-8-5-8-10 0-3 2.5-5 5-5 1.5 0 2.5 1 3 2 .5-1 1.5-2 3-2 2.5 0 5 2 5 5 0 5-8 10-8 10z"
                fill="#ff9ebb"
                animate={{ y: [0, -14, -22], opacity: [0, 1, 0] }}
                transition={{ duration: 1.9, repeat: Infinity }}
              />
              <motion.path
                d="M140 58c0 0-6-4-6-8 0-2.5 2-4 4-4 1.2 0 1.8.8 2 1.5.2-.7.8-1.5 2-1.5 2 0 4 1.5 4 4 0 4-6 8-6 8z"
                fill="#ffe3a8"
                animate={{ y: [0, -12, -20], opacity: [0, 1, 0] }}
                transition={{ duration: 2.1, repeat: Infinity, delay: 0.5 }}
              />
              <motion.path
                d="M202 58c0 0-6-4-6-8 0-2.5 2-4 4-4 1.2 0 1.8.8 2 1.5.2-.7.8-1.5 2-1.5 2 0 4 1.5 4 4 0 4-6 8-6 8z"
                fill="#f7a9bc"
                animate={{ y: [0, -12, -20], opacity: [0, 1, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, delay: 0.9 }}
              />
            </g>
          )}
        </svg>
      </motion.button>
    </div>
  );
}
