import { motion } from 'framer-motion';
import { Sparkles, Heart } from 'lucide-react';

export default function LandingPage({ config, onOpen }) {
  return (
    <motion.section
      key="landing"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.97, filter: 'blur(6px)' }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-20 flex min-h-screen flex-col items-center justify-center px-6 py-16 text-center"
    >
      {/* Radial cinema spotlight behind centerpiece */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-55 blur-3xl sm:h-[560px] sm:w-[560px]"
        style={{
          background:
            'radial-gradient(circle, rgba(240,120,152,0.42) 0%, rgba(230,194,128,0.16) 45%, transparent 72%)',
        }}
        aria-hidden="true"
      />

      {/* Eyebrow pill */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25, duration: 0.7 }}
        className="glass-panel mb-8 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs uppercase tracking-[0.26em] text-rosegold-100/90"
      >
        <Sparkles className="h-3.5 w-3.5 text-champagne-200" aria-hidden="true" />
        <span>{config.eyebrow}</span>
      </motion.div>

      {/* Glowing animated heart centerpiece */}
      <motion.div
        initial={{ opacity: 0, scale: 0.72 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.4, duration: 0.9, type: 'spring', stiffness: 120 }}
        className="relative mb-9 flex items-center justify-center"
      >
        {/* Outer pulsing halo rings */}
        <span
          className="absolute h-36 w-36 rounded-full border border-blush-200/25 sm:h-44 sm:w-44"
          style={{ animation: 'heartbeat 2.4s ease-in-out infinite' }}
          aria-hidden="true"
        />
        <span
          className="absolute h-48 w-48 rounded-full border border-champagne-200/15 sm:h-56 sm:w-56"
          style={{ animation: 'heartbeat 2.4s ease-in-out 0.25s infinite' }}
          aria-hidden="true"
        />

        <div className="animate-heartbeat relative flex h-28 w-28 items-center justify-center sm:h-32 sm:w-32">
          <svg
            viewBox="0 0 120 120"
            className="h-full w-full drop-shadow-[0_0_32px_rgba(240,120,152,0.75)]"
            aria-hidden="true"
          >
            <defs>
              <radialGradient id="landingHeartGrad" cx="35%" cy="30%" r="72%">
                <stop offset="0%" stopColor="#ffd3e1" />
                <stop offset="40%" stopColor="#ec5f88" />
                <stop offset="78%" stopColor="#ad1e47" />
                <stop offset="100%" stopColor="#5e0d28" />
              </radialGradient>
              <linearGradient id="landingHeartRim" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fff3dc" stopOpacity="0.85" />
                <stop offset="50%" stopColor="#f5c6d6" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#e6c280" stopOpacity="0.7" />
              </linearGradient>
            </defs>
            <path
              d="M60 103C60 103 14 73.5 14 39.8 14 23.6 26.8 12 41.6 12c8.7 0 15.6 4.4 18.4 10.6C62.8 16.4 69.7 12 78.4 12 93.2 12 106 23.6 106 39.8 106 73.5 60 103 60 103z"
              fill="url(#landingHeartGrad)"
              stroke="url(#landingHeartRim)"
              strokeWidth="2.2"
            />
            {/* Glossy cinematic highlight */}
            <path
              d="M32 34c3-7 9-11 16-11"
              fill="none"
              stroke="rgba(255,248,242,0.65)"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </motion.div>

      {/* Main Heading */}
      <motion.h1
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.65, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="text-rosegold-shimmer max-w-2xl font-serif text-4xl font-semibold leading-tight tracking-tight sm:text-6xl md:text-[4.1rem]"
      >
        {config.title}
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9, duration: 0.8 }}
        className="mt-5 max-w-md font-serif text-xl italic text-cream-100/85 sm:text-2xl"
      >
        {config.subtitle}
      </motion.p>

      {/* CTA Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.15, duration: 0.8 }}
        className="mt-10 flex flex-col items-center gap-4"
      >
        <button
          type="button"
          onClick={onOpen}
          className="btn-romantic group inline-flex items-center gap-3 rounded-full px-9 py-4 font-sans text-base font-medium tracking-wide text-cream-50 sm:px-11 sm:py-[18px] sm:text-lg"
        >
          <span>{config.ctaLabel}</span>
        </button>

        <p className="inline-flex items-center gap-1.5 text-xs tracking-widest text-rosegold-100/65 uppercase">
          <Heart className="h-3 w-3 fill-blush-300/60 text-blush-300/60" aria-hidden="true" />
          <span>{config.hint}</span>
        </p>
      </motion.div>
    </motion.section>
  );
}
