'use client';

import { useEffect, useState } from 'react';
import { useTheme } from 'next-themes';
import { Moon, Sun } from 'lucide-react';

export function ThemeToggle() {
  const { setTheme } = useTheme();
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains('dark'));
  }, []);

  function toggleTheme() {
    // La clase del documento controla las paletas CSS declaradas en globals.css.
    const nextIsDark = !document.documentElement.classList.contains('dark');
    const nextTheme = nextIsDark ? 'dark' : 'light';

    setIsDark(nextIsDark);
    setTheme(nextTheme);
    const root = document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(nextTheme);
    root.style.colorScheme = nextTheme;

    try {
      // next-themes también usa esta clave para restaurar el tema al volver a cargar.
      localStorage.setItem('theme', nextTheme);
    } catch (error) {
      console.error('No se pudo guardar la preferencia de tema:', error);
    }
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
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
