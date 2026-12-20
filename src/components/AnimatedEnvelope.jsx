import { motion } from 'framer-motion';

/**
 * Realistic blush-pink envelope with paper grain, golden trim detailing,
 * 3D opening top flap, heart-shaped wax seal, and emerging parchment letter.
 */
export default function AnimatedEnvelope({
  isOpen,
  isLetterExtracted,
  onOpenSeal,
  monogram = '♥',
}) {
  return (
    <div className="perspective-1200 relative mx-auto flex w-full max-w-[390px] items-center justify-center sm:max-w-[440px]">
      {/* Soft ambient halo under envelope */}
      <div
        className="pointer-events-none absolute -bottom-8 left-1/2 h-16 w-4/5 -translate-x-1/2 rounded-full bg-black/45 blur-2xl"
        aria-hidden="true"
      />

      <motion.div
        animate={
          isOpen
            ? { y: 0, rotate: 0 }
            : { y: [0, -10, 0], rotate: [-0.7, 0.7, -0.7] }
        }
        transition={
          isOpen
            ? { duration: 0.5, ease: 'easeOut' }
            : { duration: 5.2, repeat: Infinity, ease: 'easeInOut' }
        }
        className="preserve-3d relative h-[240px] w-full sm:h-[275px]"
      >
        {/* Envelope back base */}
        <div
          className="envelope-paper absolute inset-0 overflow-hidden rounded-xl border border-champagne-200/55 shadow-paper"
          aria-hidden="true"
        >
          {/* Subtle inner golden geometric liner pattern */}
          <div
            className="absolute inset-2 rounded-lg border border-champagne-200/40"
            style={{
              backgroundImage:
                'radial-gradient(rgba(230, 194, 128, 0.22) 1px, transparent 1px)',
              backgroundSize: '14px 14px',
            }}
          />
        </div>

        {/* Parchment letter sliding up from inside */}
        <motion.div
          initial={false}
          animate={
            isLetterExtracted
              ? { y: -125, scale: 1.03, opacity: 1 }
              : isOpen
                ? { y: -76, scale: 0.99, opacity: 1 }
                : { y: 8, scale: 0.92, opacity: 0.95 }
          }
          transition={{ duration: 0.95, delay: isOpen ? 0.35 : 0, ease: [0.22, 1, 0.36, 1] }}
          className="paper-texture pointer-events-none absolute left-[6%] right-[6%] top-3 z-10 flex h-[86%] flex-col items-center justify-start rounded-lg px-6 pt-5 text-center"
          aria-hidden="true"
        >
          <div className="mb-2 h-[1px] w-16 bg-gradient-to-r from-transparent via-rosegold-300 to-transparent" />
          <p className="font-script text-xl text-burgundy-800/90 sm:text-2xl">
            For My Favourite Person
          </p>
          <div className="mt-3 w-full space-y-2 opacity-45">
            <div className="mx-auto h-1.5 w-4/5 rounded-full bg-rosegold-300/60" />
            <div className="mx-auto h-1.5 w-3/5 rounded-full bg-rosegold-300/50" />
            <div className="mx-auto h-1.5 w-2/3 rounded-full bg-rosegold-300/45" />
          </div>
        </motion.div>

        {/* Left triangular fold */}
        <div
          className="pointer-events-none absolute inset-0 z-20 rounded-xl"
          style={{
            clipPath: 'polygon(0 0, 52% 52%, 0 100%)',
            background: 'linear-gradient(135deg, #f5b8c8 0%, #e796ae 100%)',
            boxShadow: 'inset -1px 0 0 rgba(255,235,240,0.45)',
          }}
          aria-hidden="true"
        />

        {/* Right triangular fold */}
        <div
          className="pointer-events-none absolute inset-0 z-20 rounded-xl"
          style={{
            clipPath: 'polygon(100% 0, 48% 52%, 100% 100%)',
            background: 'linear-gradient(225deg, #f2b0c2 0%, #de8aa4 100%)',
            boxShadow: 'inset 1px 0 0 rgba(255,235,240,0.4)',
          }}
          aria-hidden="true"
        />

        {/* Bottom triangular fold with golden edge line */}
        <div
          className="pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-xl"
          style={{
            clipPath: 'polygon(0 100%, 50% 48%, 100% 100%)',
            background: 'linear-gradient(0deg, #e593ac 0%, #f5bfd0 68%, #fbd9e3 100%)',
          }}
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 400 260"
            className="h-full w-full"
            preserveAspectRatio="none"
          >
            <polyline
              points="0,260 200,125 400,260"
              fill="none"
              stroke="rgba(240, 203, 128, 0.72)"
              strokeWidth="2.4"
            />
          </svg>
        </div>

        {/* Golden corner ornaments */}
        <svg
          className="pointer-events-none absolute inset-0 z-20 h-full w-full rounded-xl"
          viewBox="0 0 400 260"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M12 248 L36 248 M12 248 L12 224"
            stroke="rgba(230,194,128,0.72)"
            strokeWidth="1.6"
            fill="none"
          />
          <path
            d="M388 248 L364 248 M388 248 L388 224"
            stroke="rgba(230,194,128,0.72)"
            strokeWidth="1.6"
            fill="none"
          />
        </svg>

        {/* Top flap — 3D rotating hinge */}
        <motion.div
          initial={false}
          animate={{ rotateX: isOpen ? 180 : 0 }}
          transition={{ duration: 0.75, ease: [0.4, 0, 0.2, 1] }}
          className="preserve-3d pointer-events-none absolute inset-x-0 top-0 h-[58%]"
          style={{
            transformOrigin: 'top center',
            zIndex: isOpen ? 5 : 30,
          }}
          aria-hidden="true"
        >
          {/* Front face of top flap */}
          <div
            className="backface-hidden absolute inset-0 rounded-t-xl"
            style={{
              clipPath: 'polygon(0 0, 100% 0, 50% 98%)',
              background: 'linear-gradient(180deg, #fce1e9 0%, #f1a8bd 65%, #e28aa5 100%)',
              filter: 'drop-shadow(0 6px 10px rgba(72, 14, 34, 0.25))',
            }}
          >
            <svg
              viewBox="0 0 400 150"
              className="h-full w-full"
              preserveAspectRatio="none"
            >
              <polyline
                points="0,0 200,147 400,0"
                fill="none"
                stroke="rgba(230, 194, 128, 0.85)"
                strokeWidth="2.8"
              />
            </svg>
          </div>

          {/* Back face of top flap (gold-dusted blush liner visible when open) */}
          <div
            className="backface-hidden rotate-y-180 absolute inset-0"
            style={{
              clipPath: 'polygon(0 0, 100% 0, 50% 98%)',
              background:
                'radial-gradient(circle at 50% 25%, #fff0f4 0%, #f2bdcc 65%, #d98aa3 100%)',
            }}
          />
        </motion.div>

        {/* Heart-shaped crimson wax seal button */}
        <motion.button
          type="button"
          onClick={onOpenSeal}
          disabled={isOpen}
          aria-label="Tap the red heart wax seal to open your love letter"
          initial={false}
          animate={
            isOpen
              ? { scale: 0, opacity: 0, rotate: -24 }
              : { scale: [1, 1.07, 1], opacity: 1 }
          }
          transition={
            isOpen
              ? { duration: 0.35, ease: 'easeIn' }
              : { duration: 2.2, repeat: Infinity, ease: 'easeInOut' }
          }
          whileHover={!isOpen ? { scale: 1.14 } : undefined}
          whileTap={!isOpen ? { scale: 0.94 } : undefined}
          className="group absolute left-1/2 top-[53%] z-40 flex h-[78px] w-[78px] -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full focus:outline-none sm:h-[86px] sm:w-[86px]"
        >
          {/* Glow ring */}
          {!isOpen && (
            <span
              className="absolute inset-0 rounded-full bg-blush-400/35 blur-md transition group-hover:bg-champagne-200/45"
              aria-hidden="true"
            />
          )}

          {/* Wax seal sculpted SVG */}
          <svg
            viewBox="0 0 100 100"
            className="relative h-full w-full drop-shadow-[0_8px_16px_rgba(45,6,18,0.55)]"
            aria-hidden="true"
          >
            <defs>
              <radialGradient id="waxSealGrad" cx="34%" cy="28%" r="72%">
                <stop offset="0%" stopColor="#e24268" />
                <stop offset="48%" stopColor="#a8183b" />
                <stop offset="88%" stopColor="#6c0c24" />
                <stop offset="100%" stopColor="#4c0618" />
              </radialGradient>
            </defs>
            {/* Organic scalloped wax silhouette */}
            <path
              d="M50 5c6 0 11 4 17 4s11 2 16 7 6 10 8 16 5 11 4 18-3 12-6 17-5 11-10 15-11 6-17 8-12 5-18 3-11-5-17-7-11-5-15-11-4-12-6-18-3-12-1-18 6-11 9-16 6-11 12-14 11-3 17-4 1-0 7 0z"
              fill="url(#waxSealGrad)"
            />
            {/* Embossed rim */}
            <circle
              cx="50"
              cy="50"
              r="34"
              fill="none"
              stroke="rgba(255, 224, 178, 0.45)"
              strokeWidth="1.6"
            />
            {/* Inner heart */}
            <path
              d="M50 67S31 54.5 31 41.2c0-6.2 4.8-10.7 10.6-10.7 3.7 0 6.8 1.9 8.4 4.8 1.6-2.9 4.7-4.8 8.4-4.8 5.8 0 10.6 4.5 10.6 10.7C69 54.5 50 67 50 67z"
              fill="rgba(255, 232, 200, 0.88)"
            />
            <text
              x="50"
              y="50"
              textAnchor="middle"
              dominantBaseline="middle"
              className="fill-burgundy-900 font-serif text-[13px] font-bold"
            >
              {monogram}
            </text>
          </svg>
        </motion.button>
      </motion.div>
    </div>
  );
}
