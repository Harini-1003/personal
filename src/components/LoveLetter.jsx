import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';
import AnimatedEnvelope from './AnimatedEnvelope';

export default function LoveLetter({
  config,
  senderInitial,
  receiverInitial,
  onContinue,
}) {
  // 'sealed' -> 'opening' -> 'reading'
  const [stage, setStage] = useState('sealed');
  const [visibleChars, setVisibleChars] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  // Check reduced motion preference once
  const prefersReducedMotion = useMemo(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);

  const fullText = useMemo(() => config.paragraphs.join('\n\n'), [config.paragraphs]);

  const handleOpenSeal = () => {
    if (stage !== 'sealed') return;
    setStage('opening');
    window.setTimeout(() => {
      setStage('reading');
      if (prefersReducedMotion) {
        setVisibleChars(fullText.length);
        setIsFinished(true);
      }
    }, 1350);
  };

  // Smooth typewriter reveal while reading
  useEffect(() => {
    if (stage !== 'reading' || isFinished || prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      setVisibleChars((prev) => {
        if (prev >= fullText.length) {
          window.clearInterval(timer);
          setIsFinished(true);
          return fullText.length;
        }
        return prev + 2;
      });
    }, 28);

    return () => window.clearInterval(timer);
  }, [stage, isFinished, fullText.length, prefersReducedMotion]);

  const handleRevealAll = () => {
    setVisibleChars(fullText.length);
    setIsFinished(true);
  };

  const renderedParagraphs = useMemo(() => {
    const sliced = fullText.slice(0, visibleChars);
    return sliced.split('\n\n');
  }, [fullText, visibleChars]);

  const monogram =
    senderInitial && receiverInitial ? `${senderInitial}&${receiverInitial}` : '♥';

  return (
    <motion.section
      key="letter"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -22, filter: 'blur(6px)' }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-20 flex min-h-screen flex-col items-center justify-center px-5 py-20 sm:px-8"
    >
      <AnimatePresence mode="wait">
        {stage !== 'reading' ? (
          <motion.div
            key="envelope-view"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.06, y: -30 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="flex w-full max-w-xl flex-col items-center text-center"
          >
            <div className="glass-panel mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs uppercase tracking-[0.24em] text-rosegold-100/90">
              <Sparkles className="h-3.5 w-3.5 text-champagne-200" aria-hidden="true" />
              <span>{config.eyebrow}</span>
            </div>

            <h2 className="font-serif text-3xl font-semibold text-cream-50 sm:text-5xl">
              {config.envelopePrompt}
            </h2>
            <p className="mt-3 mb-14 font-serif text-lg italic text-blush-100/85 sm:text-xl">
              {config.sealHint}
            </p>

            <AnimatedEnvelope
              isOpen={stage === 'opening'}
              isLetterExtracted={stage === 'opening'}
              onOpenSeal={handleOpenSeal}
              monogram={monogram}
            />

            {stage === 'sealed' && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: [0.45, 0.95, 0.45] }}
                transition={{ duration: 2.5, repeat: Infinity }}
                className="mt-12 text-xs uppercase tracking-[0.22em] text-champagne-200/80"
              >
                Click the crimson wax seal
              </motion.p>
            )}
          </motion.div>
        ) : (
          <motion.div
            key="letter-card"
            initial={{ opacity: 0, y: 60, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-2xl"
          >
            {/* Subtle decorative floating hearts around the letter */}
            <span
              className="pointer-events-none absolute -left-5 -top-6 hidden text-blush-200/60 sm:block"
              style={{ animation: 'floatSlow 4.2s ease-in-out infinite' }}
              aria-hidden="true"
            >
              <Heart className="h-7 w-7 fill-blush-300/45" />
            </span>
            <span
              className="pointer-events-none absolute -right-4 top-1/3 hidden text-champagne-200/65 sm:block"
              style={{ animation: 'floatSlow 4.9s ease-in-out 0.6s infinite' }}
              aria-hidden="true"
            >
              <Heart className="h-6 w-6 fill-rosegold-200/50" />
            </span>
            <span
              className="pointer-events-none absolute -bottom-5 left-8 hidden text-blush-200/55 sm:block"
              style={{ animation: 'floatSlow 5.1s ease-in-out 1.1s infinite' }}
              aria-hidden="true"
            >
              <Heart className="h-5 w-5 fill-blush-300/45" />
            </span>

            {/* Parchment reading card */}
            <article className="paper-texture relative overflow-hidden rounded-2xl px-7 py-10 text-burgundy-900 sm:px-12 sm:py-14">
              {/* Gold filigree inner frame */}
              <div
                className="pointer-events-none absolute inset-3 rounded-xl border border-rosegold-300/45 sm:inset-4"
                aria-hidden="true"
              />

              {/* Top decorative wax seal emblem */}
              <div className="relative mb-6 flex flex-col items-center">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-blush-500 to-burgundy-800 text-cream-50 shadow-md">
                  <Heart className="h-5 w-5 fill-cream-50" aria-hidden="true" />
                </div>
                <div className="mt-4 h-[1px] w-28 bg-gradient-to-r from-transparent via-rosegold-400/70 to-transparent" />
              </div>

              {/* Salutation */}
              <h2 className="font-script text-3xl font-bold text-burgundy-800 sm:text-4xl">
                {config.salutation}
              </h2>

              {/* Typewriter letter body */}
              <div
                className="mt-6 min-h-[260px] space-y-5 font-script text-[1.45rem] leading-[1.65] text-burgundy-900/95 sm:min-h-[290px] sm:text-[1.7rem]"
                aria-live="polite"
              >
                {renderedParagraphs.map((paragraph, idx) => {
                  const isLastActive = idx === renderedParagraphs.length - 1;
                  return (
                    <p
                      key={idx}
                      className={
                        idx === 4 ? 'font-bold text-burgundy-700' : undefined
                      }
                    >
                      {paragraph}
                      {isLastActive && !isFinished && (
                        <span
                          className="ml-1 inline-block h-6 w-[2px] animate-pulse bg-burgundy-700 align-middle"
                          aria-hidden="true"
                        />
                      )}
                    </p>
                  );
                })}
              </div>

              {/* Skip typewriter button */}
              {!isFinished && (
                <div className="mt-5 flex justify-end">
                  <button
                    type="button"
                    onClick={handleRevealAll}
                    className="text-xs font-medium uppercase tracking-[0.18em] text-burgundy-700/65 underline decoration-rosegold-300 underline-offset-4 transition hover:text-burgundy-900"
                  >
                    Read full letter
                  </button>
                </div>
              )}

              {/* Signature & Continue button */}
              <AnimatePresence>
                {isFinished && (
                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    className="mt-8 border-t border-rosegold-300/40 pt-6"
                  >
                    <p className="font-serif text-lg italic text-burgundy-800/80">
                      {config.signatureLead}
                    </p>
                    <p className="mt-1 font-display text-4xl text-burgundy-800 sm:text-5xl">
                      {config.signatureName}
                    </p>

                    <div className="mt-9 flex justify-center">
                      <button
                        type="button"
                        onClick={onContinue}
                        className="btn-romantic rounded-full px-9 py-4 font-sans text-base font-medium tracking-wide text-cream-50 sm:text-lg"
                      >
                        {config.ctaLabel}
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </article>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}
