'use client';

import { useEffect, useRef, useState } from 'react';

type WindowWithAudio = Window & {
  __mmAudioCtx?: AudioContext;
  __mmPadNodes?: { gain: GainNode; oscs: OscillatorNode[] };
};

const CHORD = [110, 164.81, 220, 277.18];

function startPad(ctx: AudioContext) {
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0, ctx.currentTime);
  gain.gain.linearRampToValueAtTime(0.05, ctx.currentTime + 1.5);

  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = 900;

  const oscs = CHORD.map((freq, i) => {
    const osc = ctx.createOscillator();
    osc.type = i % 2 === 0 ? 'sine' : 'triangle';
    osc.frequency.value = freq;
    osc.detune.value = (i - 1.5) * 4;
    osc.connect(filter);
    osc.start();
    return osc;
  });

  const lfo = ctx.createOscillator();
  lfo.frequency.value = 0.15;
  const lfoGain = ctx.createGain();
  lfoGain.gain.value = 300;
  lfo.connect(lfoGain);
  lfoGain.connect(filter.frequency);
  lfo.start();

  filter.connect(gain);
  gain.connect(ctx.destination);

  return { gain, oscs };
}

export function MusicToggle() {
  const [playing, setPlaying] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    return () => {
      const w = window as WindowWithAudio;
      if (w.__mmPadNodes) {
        try {
          w.__mmPadNodes.oscs.forEach((o) => o.stop());
        } catch {}
        w.__mmPadNodes = undefined;
      }
      void ctxRef.current?.close();
    };
  }, []);

  const toggle = async () => {
    const w = window as WindowWithAudio;
    if (playing) {
      const nodes = w.__mmPadNodes;
      if (nodes && ctxRef.current) {
        nodes.gain.gain.linearRampToValueAtTime(
          0,
          ctxRef.current.currentTime + 0.4
        );
        setTimeout(() => nodes.oscs.forEach((o) => o.stop()), 500);
      }
      w.__mmPadNodes = undefined;
      setPlaying(false);
      return;
    }

    if (!ctxRef.current) {
      ctxRef.current = new (window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext)();
      w.__mmAudioCtx = ctxRef.current;
    }
    const ctx = ctxRef.current;
    if (ctx.state === 'suspended') await ctx.resume();
    w.__mmPadNodes = startPad(ctx);
    setPlaying(true);
  };

  return (
    <button
      onClick={toggle}
      aria-label={playing ? 'Pausar música' : 'Reproducir música'}
      className="relative flex h-9 items-center gap-2 rounded-full border px-3 transition-all duration-300 hover:scale-105"
      style={{
        borderColor: 'var(--mm-border)',
        background: playing ? 'var(--mm-panel)' : 'transparent',
      }}
    >
      <div className="flex h-4 items-end gap-[2px]">
        {[0, 1, 2, 3].map((i) => (
          <span
            key={i}
            className={`eq-bar w-[3px] rounded-full ${playing ? '' : 'opacity-40'}`}
            style={{
              height: '100%',
              background: i % 2 === 0 ? 'var(--mm-purple)' : 'var(--mm-red)',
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
  );
}
