
'use client';

import { useEffect, useRef, useState } from 'react';

export function MusicToggle() {
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Detener la reproducción cuando se desmonta el componente.
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }
    };
  }, []);

  // Reproducir o pausar la canción.
  const toggle = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      try {
        await audio.play();
        setPlaying(true);
      } catch (error) {
        console.error('No se pudo reproducir la música:', error);
        setPlaying(false);
      }
    }
  };

  return (
    <>
      {/* Archivo musical alojado en public/music */}
      <audio
        ref={audioRef}
        src="/music/matrox-theme.mp3"
        loop
        preload="none"
        onEnded={() => setPlaying(false)}
        onPause={() => setPlaying(false)}
        onPlay={() => setPlaying(true)}
      />

      <button
        onClick={toggle}
        aria-label={playing ? 'Pausar música' : 'Reproducir música'}
        aria-pressed={playing}
        className="relative flex h-9 items-center gap-2 rounded-full border px-3 transition-all duration-300 hover:scale-105"
        style={{
          borderColor: 'var(--mm-border)',
          background: playing ? 'var(--mm-panel)' : 'transparent',
        }}
      >
        {/* Ecualizador visual */}
        <div className="flex h-4 items-end gap-[2px]">
          {[0, 1, 2, 3].map((i) => (
            <span
              key={i}
              className={`eq-bar w-[3px] rounded-full ${
                playing ? '' : 'opacity-40'
              }`}
              style={{
                height: '100%',
                background:
                  i % 2 === 0
                    ? 'var(--mm-purple)'
                    : 'var(--mm-red)',
                animationDelay: `${i * 0.15}s`,
                animationDuration: playing ? '0.9s' : '1.6s',
              }}
            />
          ))}
        </div>

        <span className="hidden text-[10px] font-semibold uppercase tracking-widest sm:inline">
          {playing ? 'ON' : 'OFF'}
        </span>
      </button>
    </>
  );
}
