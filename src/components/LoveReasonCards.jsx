import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  Music,
  HeartHandshake,
  MessageCircleHeart,
  ShieldCheck,
  Star,
  Heart,
} from 'lucide-react';

const ICON_MAP = {
  sparkles: Sparkles,
  music: Music,
  'heart-handshake': HeartHandshake,
  'message-circle-heart': MessageCircleHeart,
  'shield-heart': ShieldCheck,
  star: Star,
};

export default function LoveReasonCards({ section, reasons, onContinue }) {
  const [openedIds, setOpenedIds] = useState([]);

  const toggleCard = (id) => {
    setOpenedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Track unique cards ever revealed so the glowing heart counter stays encouraging
  const [discoveredIds, setDiscoveredIds] = useState([]);

  const handleCardClick = (id) => {
    toggleCard(id);
    setDiscoveredIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const allOpened = discoveredIds.length === reasons.length;

  return (
    <motion.section
      key="reasons"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -24, filter: 'blur(6px)' }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-20 mx-auto flex min-h-screen w-full max-w-6xl flex-col items-center justify-center px-5 py-20 sm:px-8"
    >
      {/* Header */}
      <div className="mb-10 max-w-2xl text-center">
        <div className="glass-panel mb-5 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs uppercase tracking-[0.24em] text-rosegold-100/90">
          <Sparkles className="h-3.5 w-3.5 text-champagne-200" aria-hidden="true" />
          <span>{section.eyebrow}</span>
        </div>

        <h2 className="text-rosegold-shimmer font-serif text-4xl font-semibold sm:text-5xl md:text-6xl">
          {section.title}
        </h2>
        <p className="mt-3 font-serif text-lg italic text-blush-100/85 sm:text-xl">
          {section.subtitle}
        </p>

        {/* Glowing Heart Counter */}
        <div className="glass-panel mt-7 inline-flex flex-wrap items-center justify-center gap-3 rounded-full px-5 py-2.5">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            {reasons.map((reason) => {
              const lit = discoveredIds.includes(reason.id);
              return (
                <motion.span
                  key={reason.id}
                  animate={lit ? { scale: [1, 1.35, 1] } : { scale: 1 }}
                  transition={{ duration: 0.4 }}
                >
                  <Heart
                    className={`h-4 w-4 transition-all duration-500 ${
                      lit
                        ? 'fill-blush-300 text-blush-200 drop-shadow-[0_0_8px_rgba(247,169,188,0.85)]'
                        : 'text-cream-100/30'
                    }`}
                  />
                </motion.span>
              );
            })}
          </div>
          <span className="text-xs font-medium uppercase tracking-[0.18em] text-cream-100/90">
            {discoveredIds.length} / {reasons.length} {section.counterLabel}
          </span>
        </div>
      </div>

      {/* 6 Interactive 3D Flip Cards */}
      <div className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {reasons.map((reason, index) => {
          const isFlipped = openedIds.includes(reason.id);
          const wasDiscovered = discoveredIds.includes(reason.id);
          const IconComponent = ICON_MAP[reason.icon] || Heart;

          return (
            <motion.div
              key={reason.id}
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 * index, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="perspective-1200 h-[250px] sm:h-[268px]"
            >
              <button
                type="button"
                onClick={() => handleCardClick(reason.id)}
                aria-pressed={isFlipped}
                aria-label={`${reason.title} — ${
                  isFlipped ? 'Showing love message. Click to flip back.' : 'Click to reveal love message.'
                }`}
                className="group relative h-full w-full cursor-pointer text-left focus:outline-none"
              >
                <motion.div
                  animate={{ rotateY: isFlipped ? 180 : 0 }}
                  transition={{ duration: 0.68, ease: [0.22, 1, 0.36, 1] }}
                  className="preserve-3d relative h-full w-full"
                >
                  {/* Front Side */}
                  <div className="backface-hidden glass-panel absolute inset-0 flex flex-col items-center justify-center rounded-2xl p-6 text-center transition duration-300 group-hover:border-champagne-200/50 group-hover:shadow-glow">
                    <span className="absolute right-4 top-4 font-serif text-sm tracking-widest text-rosegold-200/60">
                      0{index + 1}
                    </span>

                    {wasDiscovered && (
                      <span
                        className="absolute left-4 top-4 text-blush-200"
                        aria-hidden="true"
                      >
                        <Heart className="h-4 w-4 fill-blush-300" />
                      </span>
                    )}

                    <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-rosegold-200/40 bg-gradient-to-br from-blush-400/25 via-burgundy-700/35 to-lavender-200/15 shadow-glow transition-transform duration-300 group-hover:scale-110">
                      <IconComponent
                        className="h-7 w-7 text-champagne-200"
                        aria-hidden="true"
                      />
                    </div>

                    <h3 className="font-serif text-2xl font-semibold text-cream-50">
                      {reason.title}
                    </h3>
                    <p className="mt-2.5 text-[11px] uppercase tracking-[0.22em] text-blush-100/65">
                      Tap to open
                    </p>
                  </div>

                  {/* Back Side */}
                  <div className="backface-hidden rotate-y-180 paper-texture absolute inset-0 flex flex-col items-center justify-center rounded-2xl p-7 text-center text-burgundy-900">
                    <div
                      className="pointer-events-none absolute inset-2.5 rounded-xl border border-rosegold-300/40"
                      aria-hidden="true"
                    />
                    <Heart
                      className="mb-3 h-5 w-5 fill-blush-400 text-blush-500"
                      aria-hidden="true"
                    />
                    <p className="font-script text-[1.45rem] leading-snug text-burgundy-900 sm:text-[1.55rem]">
                      {reason.message}
                    </p>
                    <span className="mt-4 font-serif text-xs uppercase tracking-[0.2em] text-burgundy-700/60">
                      {reason.title}
                    </span>
                  </div>
                </motion.div>
              </button>
            </motion.div>
          );
        })}
      </div>

      {/* Reveal CTA after all 6 cards are opened */}
      <div className="mt-12 min-h-[128px] w-full max-w-xl text-center">
        <AnimatePresence mode="wait">
          {allOpened ? (
            <motion.div
              key="all-opened"
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center"
            >
              <h3 className="font-serif text-3xl font-semibold text-cream-50 sm:text-4xl">
                {section.completedTitle}
              </h3>
              <p className="mt-2 font-serif text-lg italic text-blush-100/80">
                {section.completedSubtitle}
              </p>
              <button
                type="button"
                onClick={onContinue}
                className="btn-romantic mt-6 rounded-full px-10 py-4 font-sans text-base font-medium tracking-wide text-cream-50 sm:text-lg"
              >
                {section.ctaLabel}
              </button>
            </motion.div>
          ) : (
            <motion.p
              key="hint"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.75 }}
              exit={{ opacity: 0 }}
              className="font-serif text-base italic text-rosegold-100"
            >
              Open all {reasons.length} cards to unlock the next chapter...
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </motion.section>
  );
}
