'use client';

import { useMemo } from 'react';
import { tailwindColor, rgba } from '@/lib/tailwind-colors';

export function Particles({ count = 26 }: { count?: number }) {
  const purple = tailwindColor('mm-purple.500');
  const red = tailwindColor('mm-red.500');

  const particles = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 2 + Math.random() * 4,
        duration: 10 + Math.random() * 18,
        delay: -Math.random() * 20,
        drift: (Math.random() - 0.5) * 160,
        usePurple: i % 2 === 0,
      })),
    [count]
  );

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      {particles.map((p) => (
        <span
          key={p.id}
          className="particle"
          style={
            {
              left: `${p.left}%`,
              width: p.size,
              height: p.size,
              animationDuration: `${p.duration}s`,
              animationDelay: `${p.delay}s`,
              '--mm-px': `${p.drift}px`,
              background: p.usePurple ? purple : red,
              boxShadow: `0 0 8px ${rgba('mm-purple.400', 0.6)}`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
