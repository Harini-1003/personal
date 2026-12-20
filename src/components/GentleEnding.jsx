import { motion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import TeddyBear from './TeddyBear';

/**
 * Calm, kind, respectful ending screen if the user genuinely chooses No.
 * Zero guilt-tripping or pressure.
 */
export default function GentleEnding({ config, onReplay }) {
  return (
    <motion.section
      key="gentle-ending"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.9 }}
      className="relative z-20 flex min-h-screen flex-col items-center justify-center px-6 py-20 text-center"
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25, duration: 0.8 }}
        className="glass-panel flex w-full max-w-xl flex-col items-center rounded-3xl px-8 py-12 sm:px-12"
      >
        <TeddyBear mood="gentle" className="mb-4" />

        <h1 className="font-serif text-4xl font-semibold leading-tight text-cream-50 sm:text-5xl">
          {config.title}
        </h1>

        <p className="mt-5 font-script text-3xl text-blush-100 sm:text-4xl">
          {config.message}
        </p>

        <p className="mt-4 max-w-md font-serif text-lg italic text-lavender-100/75">
          {config.subNote}
        </p>

        <button
          type="button"
          onClick={onReplay}
          className="mt-9 inline-flex items-center gap-2.5 rounded-full border border-cream-100/35 px-7 py-3 text-xs font-medium uppercase tracking-[0.2em] text-cream-100/90 transition hover:border-rosegold-200/60 hover:bg-white/10"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{config.replayButton}</span>
        </button>
      </motion.div>
    </motion.section>
  );
}
