'use client';

import { useEffect, useState } from 'react';
import { useTheme } from 'next-themes';
import { Moon, Sun } from 'lucide-react';

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  // Esperamos a montar el componente para leer el tema real sin parpadeos.
  const isDark = mounted ? resolvedTheme !== 'light' : true;

  return (
    <button
      type="button"
      onClick={() => mounted && setTheme(isDark ? 'light' : 'dark')}
      aria-label={isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
      aria-pressed={!isDark}
      title={isDark ? 'Activar modo claro' : 'Activar modo oscuro'}
      className="relative flex h-9 w-16 items-center rounded-full border px-1 transition-all duration-300 hover:scale-105"
      style={{
        borderColor: 'var(--mm-border)',
        background: 'var(--mm-panel)',
      }}
    >
      <span
        className="flex h-7 w-7 items-center justify-center rounded-full transition-transform duration-500"
        style={{
          transform: isDark ? 'translateX(0)' : 'translateX(28px)',
          background: 'linear-gradient(135deg, var(--mm-purple), var(--mm-red))',
        }}
      >
        {isDark ? (
          <Moon className="h-4 w-4 text-white" />
        ) : (
          <Sun className="h-4 w-4 text-white" />
        )}
      </span>
    </button>
  );
}
