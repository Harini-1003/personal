import { useMemo } from 'react';

/**
 * Falling organic SVG rose petals with gentle 3D sway.
 */
export default function RosePetals({ count = 16 }) {
  const petals = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: `${(i * 17.3 + 3) % 98}%`,
        size: 14 + (i % 4) * 5,
        duration: 11 + (i % 6) * 2.5,
        delay: -((i * 1.9) % 13),
        sway: `${i % 2 === 0 ? 1 : -1}${32 + (i % 4) * 16}px`,
        opacity: 0.45 + (i % 3) * 0.14,
        color:
          i % 3 === 0
            ? '#e76f8f'
            : i % 3 === 1
              ? '#f5a9bc'
              : '#c94063',
      })),
    [count]
  );

  return (
    <div
      className="ambient-motion-layer pointer-events-none fixed inset-0 z-10 overflow-hidden"
      aria-hidden="true"
    >
      {petals.map((petal) => (
        <div
          key={petal.id}
          className="absolute top-0"
          style={{
            left: petal.left,
            width: petal.size,
            height: petal.size * 1.35,
            '--petal-sway': petal.sway,
            '--petal-opacity': petal.opacity,
            animation: `fallPetal ${petal.duration}s linear ${petal.delay}s infinite`,
          }}
        >
          <svg viewBox="0 0 24 32" className="h-full w-full drop-shadow-sm">
            <path
              fill={petal.color}
              d="M12 1C18.5 5 23 12 21.5 20.5 20.3 27 16 30.8 12 31 8 30.8 3.7 27 2.5 20.5 1 12 5.5 5 12 1z"
            />
            <path
              fill="rgba(255,245,247,0.28)"
              d="M12 3C15.8 7 18.2 12.2 17.5 18.5 17 22 15 24.8 12.5 26 14 21 14 11 12 3z"
            />
          </svg>
        </div>
      ))}
    </div>
  );
}
