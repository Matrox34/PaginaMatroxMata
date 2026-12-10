
'use client';

import { useEffect, useRef, useState } from 'react';

export function MusicToggle() {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState('');

  // Limpiar el reproductor al desmontar el componente.
  useEffect(() => {
    const audio = audioRef.current;

    return () => {
      if (audio) {
        audio.pause();
        audio.currentTime = 0;
        audio.removeAttribute('src');
        audio.load();
      }
    };
  }, []);

  // Reproducir o pausar la canción.
  const toggle = async () => {
    const audio = audioRef.current;

    if (!audio) return;

    setError('');

    // Si está reproduciéndose, pausarla.
    if (!audio.paused) {
      audio.pause();
      return;
    }

    try {
      // Recuperar el contexto de reproducción.
      if (audio.ended) {
        audio.currentTime = 0;
      }

      // Esperar a que el navegador comience a reproducir.
      await audio.play();

      setPlaying(true);
    } catch (err) {
      console.error('Error al reproducir MatroxMata:', err);

      setPlaying(false);

      setError(
        'No se pudo reproducir la canción. Comprueba que el archivo MP3 exista en public/music.'
      );
    }
  };

  // Actualizar el estado según el reproductor real.
  const handlePlay = () => {
    setPlaying(true);
    setError('');
  };

  const handlePause = () => {
    setPlaying(false);
  };

  const handleError = () => {
    setPlaying(false);

    const audio = audioRef.current;

    if (audio?.error) {
      console.error(
        'Código de error de audio:',
        audio.error.code,
        audio.error.message
      );
    }

    setError(
      'Archivo de música no disponible. Revisa public/music/matrox-theme.mp3.'
    );
  };

  return (
    <>
      {/* Reproductor de música */}
      <audio
        ref={audioRef}
        src="./app/public/music/matrox-theme.mp3"
        preload="none"
        loop
        onPlay={handlePlay}
        onPause={handlePause}
        onEnded={handlePause}
        onError={handleError}
      />

      {/* Botón original de MatroxMata */}
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? 'Pausar música' : 'Reproducir música'}
        aria-pressed={playing}
        title={
          error
            ? error
            : playing
              ? 'Pausar música'
              : 'Reproducir música'
        }
        className="relative flex h-9 items-center gap-2 rounded-full border px-3 transition-all duration-300 hover:scale-105"
        style={{
          borderColor: 'var(--mm-border)',
          background: playing
            ? 'var(--mm-panel)'
            : 'transparent',
        }}
      >
        {/* Ecualizador animado */}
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
                animationDuration: playing
                  ? '0.9s'
                  : '1.6s',
                animationPlayState: playing
                  ? 'running'
                  : 'paused',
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
