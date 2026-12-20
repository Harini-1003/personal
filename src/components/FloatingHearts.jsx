import { useMemo, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * Ambient rising translucent hearts.
 * Easter egg: clicking any floating heart reveals a secret love note!
 */
export default function FloatingHearts({
  count = 14,
  messages = [],
  onSecretReveal,
  interactive = true,
}) {
  const [bursts, setBursts] = useState([]);

  const hearts = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const seed = (i + 1) * 37.3;
        return {
          id: i,
          left: `${((seed * 1.7) % 92) + 4}%`,
          size: 16 + (i % 4) * 7,
          duration: 13 + (i % 6) * 2.8,
          delay: -((i * 2.3) % 14),
          drift: `${i % 2 === 0 ? 1 : -1}${18 + (i % 4) * 12}px`,
          rotate: `${i % 2 === 0 ? '' : '-'}${14 + (i % 3) * 10}deg`,
          opacity: 0.34 + (i % 3) * 0.16,
          fill:
            i % 3 === 0
              ? '#f7a9bc'
              : i % 3 === 1
                ? '#f0cbb8'
                : '#e87395',
        };
      }),
    [count]
  );

  const handleHeartClick = useCallback(
    (e, heartId) => {
      if (!interactive) return;
      e.stopPropagation();

      const msg =
        messages.length > 0
          ? messages[Math.floor(Math.random() * messages.length)]
          : 'You are so loved.';

      const burstId = `${heartId}-${Date.now()}`;
      setBursts((prev) => [
        ...prev.slice(-3),
        {
          id: burstId,
          x: Math.min(Math.max(e.clientX, 120), window.innerWidth - 120),
          y: Math.min(Math.max(e.clientY - 20, 90), window.innerHeight - 100),
          message: msg,
        },
      ]);

      onSecretReveal?.(msg);

      window.setTimeout(() => {
        setBursts((prev) => prev.filter((b) => b.id !== burstId));
      }, 2800);
    },
    [interactive, messages, onSecretReveal]
  );

  return (
    <>
      <div
        className="ambient-motion-layer pointer-events-none fixed inset-0 z-10 overflow-hidden"
        aria-hidden={!interactive}
      >
        {hearts.map((heart) => (
          <button
            key={heart.id}
            type="button"
            tabIndex={-1}
            aria-label="Hidden love message heart"
            onClick={(e) => handleHeartClick(e, heart.id)}
            className={`absolute bottom-0 select-none transition-transform duration-200 focus:outline-none ${
              interactive
                ? 'pointer-events-auto cursor-pointer hover:scale-150'
                : 'pointer-events-none'
            }`}
            style={{
              left: heart.left,
              width: heart.size,
              height: heart.size,
              '--heart-scale': 1,
              '--heart-opacity': heart.opacity,
              '--heart-drift': heart.drift,
              '--heart-rotate': heart.rotate,
              animation: `riseHeart ${heart.duration}s linear ${heart.delay}s infinite`,
            }}
          >
            <svg
              viewBox="0 0 24 24"
              className="h-full w-full drop-shadow-[0_0_8px_rgba(247,169,188,0.55)]"
            >
              <path
                fill={heart.fill}
                d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
              />
            </svg>
          </button>
        ))}
      </div>

      {/* Secret love note popups when a floating heart is clicked */}
      <AnimatePresence>
        {bursts.map((burst) => (
          <motion.div
            key={burst.id}
            initial={{ opacity: 0, y: 12, scale: 0.85 }}
            animate={{ opacity: 1, y: -14, scale: 1 }}
            exit={{ opacity: 0, y: -38, scale: 0.92 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="pointer-events-none fixed z-50 -translate-x-1/2 -translate-y-full rounded-full border border-rosegold-200/50 bg-burgundy-900/90 px-4 py-2 text-center shadow-glow backdrop-blur-md"
            style={{ left: burst.x, top: burst.y, maxWidth: '240px' }}
          >
            <p className="font-script text-lg leading-tight text-cream-100">
              {burst.message}
            </p>
          </motion.div>
        ))}
      </AnimatePresence>
    </>
  );
}
