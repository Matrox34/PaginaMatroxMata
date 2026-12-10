'use client';

import { motion } from 'framer-motion';
import { WolfLogo } from './wolf-logo';
import { SERVICES } from '@/lib/data';

const DISK_COLORS = [
  { label: 'Lado A', sub: 'Bienvenido' },
  { label: 'Lado B', sub: 'Servicios' },
  { label: 'Lado C', sub: 'Proyectos' },
  { label: 'Lado D', sub: 'Contacto' },
];

function Vinyl({
  index,
  active,
  onSelect,
}: {
  index: number;
  active: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      onClick={onSelect}
      aria-label={`Cambiar a sección ${DISK_COLORS[index].sub}`}
      className="group/disk relative shrink-0 rounded-full outline-none"
      style={{ width: 'var(--disk-size)', height: 'var(--disk-size)' }}
    >
      <div
        className={`vinyl-spin absolute inset-0 rounded-full ${active ? '' : 'opacity-80'}`}
        style={{
          background: 'var(--mm-vinyl)',
          backgroundSize: '200% 200%',
          animationPlayState: active ? 'running' : 'paused',
          boxShadow: active
            ? '0 0 40px var(--mm-glow-1), inset 0 0 30px rgba(0,0,0,0.35)'
            : 'inset 0 0 20px rgba(0,0,0,0.3)',
        }}
      >
        {/* Grooves */}
        <div className="absolute inset-[8%] rounded-full border" style={{ borderColor: 'var(--mm-vinyl-groove)' }} />
        <div className="absolute inset-[18%] rounded-full border" style={{ borderColor: 'var(--mm-vinyl-groove)' }} />
        <div className="absolute inset-[28%] rounded-full border" style={{ borderColor: 'var(--mm-vinyl-groove)' }} />
        <div className="absolute inset-[38%] rounded-full border" style={{ borderColor: 'var(--mm-vinyl-groove)' }} />

        {/* Center label */}
        <div
          className={`absolute inset-[40%] flex flex-col items-center justify-center rounded-full transition-transform duration-500 ${active ? 'scale-110' : ''}`}
          style={{
            background:
              index % 2 === 0
                ? 'linear-gradient(135deg, var(--mm-purple), var(--mm-purple-deep))'
                : 'linear-gradient(135deg, var(--mm-red), var(--mm-red-deep))',
          }}
        >
          <WolfLogo size={18} className="opacity-90" />
        </div>

        {/* Spindle hole */}
        <div
          className="absolute left-1/2 top-1/2 h-[6%] w-[6%] -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{ background: 'var(--mm-bg)' }}
        />
      </div>

      {active && (
        <motion.div
          layoutId="mm-active-ring"
          className="pointer-events-none absolute -inset-2 rounded-full border-2"
          style={{ borderColor: 'var(--mm-purple)' }}
          transition={{ type: 'spring', stiffness: 300, damping: 28 }}
        />
      )}
    </button>
  );
}

function Tonearm({ engaged }: { engaged: boolean }) {
  return (
    <div
      className={`pointer-events-none absolute -top-3 right-0 z-10 hidden origin-top-right md:block ${engaged ? 'tonearm-on' : 'tonearm-off'}`}
      style={{ width: 90, height: 150 }}
    >
      <div
        className="absolute right-6 top-0 h-10 w-10 rounded-full border-2"
        style={{ borderColor: 'var(--mm-text-muted)', background: 'var(--mm-panel)' }}
      />
      <div
        className={`absolute right-11 top-5 h-32 w-1 origin-top ${engaged ? '' : '-rotate-[28deg]'}`}
        style={{
          background: 'linear-gradient(to bottom, var(--mm-text-muted), var(--mm-red))',
          transform: engaged ? 'rotate(0deg)' : undefined,
          transition: 'transform 0.7s cubic-bezier(0.34,1.56,0.64,1)',
          borderRadius: 2,
        }}
      />
    </div>
  );
}

// Selector visual de secciones: cada vinilo corresponde al índice de DISK_SECTIONS en app/page.tsx.
export function DiskCarousel({
  active,
  onChange,
  orientation = 'horizontal',
}: {
  active: number;
  onChange: (i: number) => void;
  orientation?: 'horizontal' | 'vertical';
}) {
  const vertical = orientation === 'vertical';

  return (
    <div className="relative">
      <Tonearm engaged={active >= 0} />
      <div
        className={`flex items-center ${vertical ? 'flex-col gap-1.5' : 'gap-4 sm:gap-6'}`}
        style={
          {
            '--disk-size': vertical
              ? 'clamp(34px, 6.2vh, 70px)'
              : 'clamp(60px, 13vw, 88px)',
          } as React.CSSProperties
        }
      >
        {DISK_COLORS.map((disk, i) => (
          <div key={i} className="flex flex-col items-center gap-1.5">
            <Vinyl
              index={i}
              active={active === i}
              onSelect={() => onChange(i)}
            />
            <span
              className="text-[9px] font-bold uppercase tracking-[0.2em] transition-colors"
              style={{
                color: active === i ? 'var(--mm-text)' : 'var(--mm-text-muted)',
              }}
            >
              {disk.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function DiskTrackLabels() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-[0.06]">
      {SERVICES.map((s, i) => (
        <div
          key={i}
          className="whitespace-nowrap font-display text-6xl font-bold uppercase"
          style={{ transform: `rotate(${-20 + i * 14}deg) translateY(${i * 80}px)` }}
        >
          {s.title} · {s.title} · {s.title}
        </div>
      ))}
    </div>
  );
}
