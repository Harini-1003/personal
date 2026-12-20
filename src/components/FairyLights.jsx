import { useMemo } from 'react';

/**
 * Soft fairy lights string along the upper canopy plus warm floating bokeh orbs.
 */
export default function FairyLights({ intensity = 'normal' }) {
  const stringLights = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => {
        const x = (i / 17) * 100;
        const sag = Math.sin((i / 17) * Math.PI) * 34;
        return {
          id: i,
          left: `${x}%`,
          top: `${16 + sag}px`,
          size: i % 3 === 0 ? 7 : 5,
          delay: `${(i * 0.37).toFixed(2)}s`,
          duration: `${(2.8 + (i % 4) * 0.7).toFixed(2)}s`,
          color: i % 2 === 0 ? '#ffe7be' : '#ffd2e0',
        };
      }),
    []
  );

  const bokehOrbs = useMemo(() => {
    const count = intensity === 'high' ? 14 : 9;
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: `${(i * 19.7 + 7) % 96}%`,
      top: `${(i * 29.3 + 12) % 90}%`,
      size: 65 + (i % 4) * 48,
      duration: `${(5.5 + (i % 5) * 1.4).toFixed(2)}s`,
      delay: `${(i * 0.6).toFixed(2)}s`,
      color:
        i % 3 === 0
          ? 'rgba(247, 169, 188, 0.14)'
          : i % 3 === 1
            ? 'rgba(230, 194, 128, 0.12)'
            : 'rgba(228, 212, 244, 0.13)',
    }));
  }, [intensity]);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Subtle film grain */}
      <div className="film-grain absolute inset-0" />

      {/* Warm atmospheric bokeh orbs */}
      {bokehOrbs.map((orb) => (
        <span
          key={orb.id}
          className="animate-twinkle absolute rounded-full blur-2xl"
          style={{
            left: orb.left,
            top: orb.top,
            width: orb.size,
            height: orb.size,
            backgroundColor: orb.color,
            '--twinkle-duration': orb.duration,
            '--twinkle-delay': orb.delay,
          }}
        />
      ))}

      {/* Delicate fairy-light curve along the top edge */}
      <svg
        className="absolute left-0 top-0 h-20 w-full opacity-45"
        viewBox="0 0 1000 80"
        preserveAspectRatio="none"
      >
        <path
          d="M0 16 Q500 84 1000 16"
          fill="none"
          stroke="rgba(240, 203, 184, 0.35)"
          strokeWidth="1.2"
        />
      </svg>

      {stringLights.map((light) => (
        <span
          key={light.id}
          className="animate-twinkle absolute -translate-x-1/2 rounded-full"
          style={{
            left: light.left,
            top: light.top,
            width: light.size,
            height: light.size,
            backgroundColor: light.color,
            boxShadow: `0 0 ${light.size * 3.2}px ${light.size}px rgba(255, 224, 184, 0.42)`,
            '--twinkle-duration': light.duration,
            '--twinkle-delay': light.delay,
          }}
        />
      ))}
    </div>
  );
}
