import { useEffect, useRef, useMemo } from 'react';
import { motion } from 'framer-motion';
import { RotateCcw, Sparkles, Heart } from 'lucide-react';
import TeddyBear from './TeddyBear';

/**
 * Unforgettable YES Celebration Screen featuring:
 * - Heart-shaped fireworks, pink & golden confetti, and sparkling stars on canvas
 * - Floating translucent blush & rose-gold balloons
 * - Animated blooming corner roses
 * - Giant glowing animated heart with the couple's initials
 * - Optional personalized couple photo gallery
 * - Replay Our Story button
 */
export default function CelebrationPage({
  config,
  senderInitial,
  receiverInitial,
  photos = [],
  teddyReactions,
  onReplay,
}) {
  const canvasRef = useRef(null);

  const balloons = useMemo(
    () =>
      Array.from({ length: 12 }, (_, i) => ({
        id: i,
        left: `${6 + ((i * 8.4) % 88)}%`,
        delay: `${(i * 0.9) % 7}s`,
        duration: `${11 + (i % 5) * 2.1}s`,
        size: 38 + (i % 3) * 12,
        color:
          i % 4 === 0
            ? 'rgba(247, 169, 188, 0.85)'
            : i % 4 === 1
              ? 'rgba(230, 194, 128, 0.8)'
              : i % 4 === 2
                ? 'rgba(226, 75, 117, 0.78)'
                : 'rgba(228, 212, 244, 0.82)',
      })),
    []
  );

  // Canvas engine: heart-shaped fireworks + pink/golden confetti + sparkling stars
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const colors = ['#ffb3c6', '#ff6b93', '#ffe5a8', '#e6c280', '#f4eefc', '#fff4ec'];
    const particles = [];
    const confetti = [];
    const stars = Array.from({ length: 42 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 0.8 + Math.random() * 2,
      phase: Math.random() * Math.PI * 2,
      speed: 0.02 + Math.random() * 0.04,
    }));

    // Seed initial confetti
    const spawnConfetti = (count) => {
      for (let i = 0; i < count; i += 1) {
        confetti.push({
          x: Math.random() * width,
          y: -20 - Math.random() * height * 0.5,
          w: 5 + Math.random() * 7,
          h: 8 + Math.random() * 10,
          vx: (Math.random() - 0.5) * 1.4,
          vy: 1.6 + Math.random() * 2.4,
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 0.14,
          color: colors[Math.floor(Math.random() * colors.length)],
        });
      }
    };
    spawnConfetti(75);

    // Heart-shaped firework burst generator using parametric heart curve
    const launchHeartFirework = (cx, cy, scale = 1) => {
      const count = 46;
      const baseColor = colors[Math.floor(Math.random() * colors.length)];
      for (let i = 0; i < count; i += 1) {
        const t = (i / count) * Math.PI * 2;
        const hx = 16 * Math.pow(Math.sin(t), 3);
        const hy =
          -(
            13 * Math.cos(t) -
            5 * Math.cos(2 * t) -
            2 * Math.cos(3 * t) -
            Math.cos(4 * t)
          );
        const speed = (0.14 + Math.random() * 0.04) * scale;
        particles.push({
          x: cx,
          y: cy,
          vx: hx * speed,
          vy: hy * speed,
          alpha: 1,
          decay: 0.011 + Math.random() * 0.008,
          r: 2.2 + Math.random() * 1.8,
          color: i % 3 === 0 ? '#ffe7b3' : baseColor,
        });
      }
    };

    // Launch celebratory opening volley
    launchHeartFirework(width * 0.25, height * 0.3, 1.05);
    launchHeartFirework(width * 0.75, height * 0.28, 1.05);
    window.setTimeout(
      () => launchHeartFirework(width * 0.5, height * 0.22, 1.25),
      450
    );

    const fireworkTimer = window.setInterval(() => {
      const cx = width * (0.16 + Math.random() * 0.68);
      const cy = height * (0.15 + Math.random() * 0.34);
      launchHeartFirework(cx, cy, 0.85 + Math.random() * 0.45);
    }, 1750);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Sparkling stars
      for (const s of stars) {
        s.phase += s.speed;
        const a = 0.25 + 0.75 * Math.abs(Math.sin(s.phase));
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 240, 212, ${a.toFixed(2)})`;
        ctx.fill();
      }

      // Heart firework particles
      for (let i = particles.length - 1; i >= 0; i -= 1) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.032; // gentle gravity
        p.vx *= 0.985;
        p.alpha -= p.decay;

        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Falling pink & golden confetti
      for (const c of confetti) {
        c.x += c.vx + Math.sin(c.rot) * 0.35;
        c.y += c.vy;
        c.rot += c.vrot;

        if (c.y > height + 30) {
          c.y = -20;
          c.x = Math.random() * width;
        }

        ctx.save();
        ctx.translate(c.x, c.y);
        ctx.rotate(c.rot);
        ctx.fillStyle = c.color;
        ctx.globalAlpha = 0.85;
        ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
        ctx.restore();
      }

      animId = window.requestAnimationFrame(render);
    };

    render();

    return () => {
      window.cancelAnimationFrame(animId);
      window.clearInterval(fireworkTimer);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <motion.section
      key="celebration"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.9 }}
      className="relative z-20 flex min-h-screen flex-col items-center justify-center overflow-hidden px-5 py-20 text-center sm:px-8"
    >
      {/* Fireworks & Confetti Canvas */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none fixed inset-0 z-10 h-full w-full"
        aria-hidden="true"
      />

      {/* Floating translucent balloons */}
      <div
        className="ambient-motion-layer pointer-events-none fixed inset-0 z-0 overflow-hidden"
        aria-hidden="true"
      >
        {balloons.map((b) => (
          <div
            key={b.id}
            className="absolute bottom-0"
            style={{
              left: b.left,
              width: b.size,
              animation: `floatBalloon ${b.duration} linear ${b.delay} infinite`,
            }}
          >
            <svg viewBox="0 0 60 110" className="w-full drop-shadow-md">
              <defs>
                <radialGradient id={`bal-${b.id}`} cx="35%" cy="28%" r="72%">
                  <stop offset="0%" stopColor="rgba(255,255,255,0.8)" />
                  <stop offset="45%" stopColor={b.color} />
                  <stop offset="100%" stopColor="rgba(120,24,56,0.65)" />
                </radialGradient>
              </defs>
              <path
                d="M30 68 C32 82 26 92 30 108"
                stroke="rgba(255,235,212,0.55)"
                strokeWidth="1.2"
                fill="none"
              />
              <ellipse cx="30" cy="34" rx="22" ry="28" fill={`url(#bal-${b.id})`} />
              <polygon points="26,61 34,61 30,68" fill={b.color} />
            </svg>
          </div>
        ))}
      </div>

      {/* Decorative blooming corner roses */}
      <svg
        viewBox="0 0 120 120"
        className="pointer-events-none fixed bottom-3 left-3 z-10 h-24 w-24 opacity-80 sm:h-32 sm:w-32"
        aria-hidden="true"
      >
        <g transform="translate(55,68)">
          <path d="M-8 10 C-36 -8 -44 18 -14 28 Z" fill="#3a6b4f" opacity="0.85" />
          <path d="M10 12 C38 -4 44 22 14 28 Z" fill="#2e5840" opacity="0.85" />
          <circle cx="0" cy="0" r="22" fill="#a82046" />
          <circle cx="-4" cy="-3" r="16" fill="#d9446e" />
          <circle cx="3" cy="-2" r="11" fill="#f07898" />
          <circle cx="0" cy="1" r="6" fill="#ffd2df" />
        </g>
      </svg>
      <svg
        viewBox="0 0 120 120"
        className="pointer-events-none fixed bottom-3 right-3 z-10 h-24 w-24 -scale-x-100 opacity-80 sm:h-32 sm:w-32"
        aria-hidden="true"
      >
        <g transform="translate(55,68)">
          <path d="M-8 10 C-36 -8 -44 18 -14 28 Z" fill="#3a6b4f" opacity="0.85" />
          <path d="M10 12 C38 -4 44 22 14 28 Z" fill="#2e5840" opacity="0.85" />
          <circle cx="0" cy="0" r="22" fill="#a82046" />
          <circle cx="-4" cy="-3" r="16" fill="#d9446e" />
          <circle cx="3" cy="-2" r="11" fill="#f07898" />
          <circle cx="0" cy="1" r="6" fill="#ffd2df" />
        </g>
      </svg>

      {/* Main Content */}
      <div className="relative z-20 flex w-full max-w-3xl flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-panel mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs uppercase tracking-[0.26em] text-champagne-200"
        >
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{config.eyebrow}</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, scale: 0.78 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.35, duration: 0.85, type: 'spring', stiffness: 120 }}
          className="text-rosegold-shimmer font-serif text-5xl font-bold leading-tight tracking-tight sm:text-7xl"
        >
          {config.title}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.75 }}
          className="mt-4 max-w-xl font-serif text-2xl italic text-cream-50/95 sm:text-3xl"
        >
          {config.subtitle}
        </motion.p>

        {/* Giant Glowing Animated Heart with Couple's Initials */}
        <motion.div
          initial={{ opacity: 0, scale: 0.65 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8, duration: 0.9, type: 'spring', stiffness: 110 }}
          className="animate-heartbeat relative my-9 flex h-48 w-48 items-center justify-center sm:h-56 sm:w-56"
        >
          <span
            className="absolute inset-0 rounded-full bg-blush-400/35 blur-3xl"
            aria-hidden="true"
          />
          <svg
            viewBox="0 0 180 165"
            className="h-full w-full drop-shadow-[0_0_40px_rgba(247,169,188,0.85)]"
            aria-hidden="true"
          >
            <defs>
              <radialGradient id="celebHeartGrad" cx="35%" cy="28%" r="74%">
                <stop offset="0%" stopColor="#ffdbe6" />
                <stop offset="38%" stopColor="#ed5f89" />
                <stop offset="78%" stopColor="#b01d47" />
                <stop offset="100%" stopColor="#5c0d26" />
              </radialGradient>
              <linearGradient id="celebRim" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#fff4dc" />
                <stop offset="50%" stopColor="#f5c6d6" />
                <stop offset="100%" stopColor="#e6c280" />
              </linearGradient>
            </defs>
            <path
              d="M90 152C90 152 14 104 14 50.5 14 25.5 34 8 56.5 8c13.5 0 25.5 6.8 33.5 17C98 14.8 110 8 123.5 8 146 8 166 25.5 166 50.5 166 104 90 152 90 152z"
              fill="url(#celebHeartGrad)"
              stroke="url(#celebRim)"
              strokeWidth="3"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center pb-3">
            <span className="font-display text-4xl tracking-wider text-cream-50 drop-shadow-[0_2px_10px_rgba(60,8,24,0.65)] sm:text-5xl">
              {senderInitial} <span className="mx-1 text-2xl text-champagne-200 sm:text-3xl">&amp;</span> {receiverInitial}
            </span>
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0, duration: 0.75 }}
          className="font-script text-3xl text-champagne-200 sm:text-4xl"
        >
          {config.message}
        </motion.p>

        {/* Ecstatic celebrating teddy bears */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.15, duration: 0.8 }}
          className="mt-5"
        >
          <TeddyBear mood="ecstatic" reactions={teddyReactions} />
        </motion.div>

        {/* Optional personalized couple photo gallery (only renders when photos are provided) */}
        {photos.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.35, duration: 0.8 }}
            className="mt-12 w-full"
          >
            <h2 className="mb-6 flex items-center justify-center gap-2 font-serif text-3xl text-cream-50">
              <Heart className="h-5 w-5 fill-blush-300 text-blush-200" aria-hidden="true" />
              <span>{config.galleryTitle}</span>
            </h2>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3">
              {photos.map((photo, index) => (
                <figure
                  key={photo.src || index}
                  className="glass-panel overflow-hidden rounded-2xl p-2.5"
                >
                  <img
                    src={photo.src}
                    alt={photo.caption || `Cherished memory ${index + 1}`}
                    loading="lazy"
                    className="h-56 w-full rounded-xl object-cover"
                  />
                  {photo.caption && (
                    <figcaption className="mt-3 font-script text-xl text-cream-100">
                      {photo.caption}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          </motion.div>
        )}

        {/* Replay button */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.7 }}
          className="mt-10"
        >
          <button
            type="button"
            onClick={onReplay}
            className="glass-panel inline-flex items-center gap-2.5 rounded-full border border-champagne-200/45 px-8 py-3.5 text-sm font-medium uppercase tracking-[0.18em] text-cream-50 transition hover:border-champagne-200/80 hover:bg-burgundy-800/45 hover:shadow-glow"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>{config.replayButton}</span>
          </button>
        </motion.div>
      </div>
    </motion.section>
  );
}
