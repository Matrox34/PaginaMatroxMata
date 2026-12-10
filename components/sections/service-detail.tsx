'use client';

import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import type { Service } from '@/lib/data';
import { Globe, Network, Cctv, Megaphone } from 'lucide-react';

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Globe,
  Network,
  Cctv,
  Megaphone,
};

/* ---- Animated visuals per service ---- */

function WebVisual() {
  return (
    <div className="relative flex h-full w-full items-end justify-center gap-3 p-6 pb-10">
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.2, duration: 0.6 }}
          className="w-1/4 rounded-t-xl border border-b-0 p-2"
          style={{
            borderColor: 'var(--mm-border)',
            background: 'var(--mm-panel)',
            height: `${55 + i * 18}%`,
          }}
        >
          <div className="mb-2 flex gap-1">
            {[0, 1, 2].map((d) => (
              <span key={d} className="h-1.5 w-1.5 rounded-full" style={{ background: 'var(--mm-red)' }} />
            ))}
          </div>
          {[0, 1, 2, 3].map((line) => (
            <motion.div
              key={line}
              className="mb-1.5 h-1.5 rounded-full"
              style={{ background: 'var(--mm-purple)', opacity: 0.5 }}
              initial={{ width: 0 }}
              animate={{ width: `${90 - line * 18}%` }}
              transition={{ delay: 0.5 + i * 0.2 + line * 0.12, duration: 0.4 }}
            />
          ))}
        </motion.div>
      ))}
    </div>
  );
}

function NetworkVisual() {
  const steps = ['Diagnóstico', 'Cableado', 'Configuración', 'Pruebas'];
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center gap-4 p-6">
      <div className="relative">
        <motion.div
          className="absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full border-2"
          style={{ borderColor: 'var(--mm-purple)' }}
          animate={{ scale: [1, 1.6], opacity: [0.7, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
        <motion.div
          className="flex h-24 w-24 items-center justify-center rounded-full"
          style={{ background: 'linear-gradient(135deg, var(--mm-purple), var(--mm-purple-deep))' }}
          animate={{ boxShadow: ['0 0 0px var(--mm-glow-1)', '0 0 30px var(--mm-glow-1)', '0 0 0px var(--mm-glow-1)'] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <Network className="h-10 w-10 text-white" />
        </motion.div>
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        {steps.map((s, i) => (
          <motion.span
            key={s}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 + i * 0.3 }}
            className="rounded-full border px-3 py-1 text-[10px] font-bold uppercase tracking-wider"
            style={{
              borderColor: i === 3 ? 'var(--mm-red)' : 'var(--mm-border)',
              color: i === 3 ? 'var(--mm-red)' : 'var(--mm-text-muted)',
            }}
          >
            {s}
          </motion.span>
        ))}
      </div>
    </div>
  );
}

function CameraVisual() {
  return (
    <div className="relative flex h-full w-full items-center justify-center p-6">
      <motion.div
        className="relative"
        animate={{ rotate: [-4, 4, -4] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div
          className="flex h-20 w-32 items-center justify-center rounded-2xl"
          style={{ background: 'linear-gradient(135deg, var(--mm-panel), var(--mm-surface))', border: '1px solid var(--mm-border)' }}
        >
          <Cctv className="h-9 w-9" style={{ color: 'var(--mm-red)' }} />
        </div>
        <motion.div
          className="absolute left-1/2 top-full h-24 w-px origin-top"
          style={{ background: 'linear-gradient(to bottom, var(--mm-red), transparent)' }}
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 1.6, repeat: Infinity }}
        />
      </motion.div>
      <motion.div
        className="absolute bottom-6 flex gap-1.5"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        {[0, 1, 2].map((d) => (
          <motion.span
            key={d}
            className="h-1.5 w-1.5 rounded-full"
            style={{ background: 'var(--mm-red)' }}
            animate={{ opacity: [0.2, 1, 0.2] }}
            transition={{ duration: 1, delay: d * 0.3, repeat: Infinity }}
          />
        ))}
      </motion.div>
    </div>
  );
}

function MarketingVisual() {
  const socials = ['IG', 'FB', 'TT', 'YT'];
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center gap-5 p-6">
      <div className="relative">
        <motion.div
          className="flex h-20 w-20 items-center justify-center rounded-3xl"
          style={{ background: 'linear-gradient(135deg, var(--mm-red), var(--mm-red-deep))' }}
          animate={{ scale: [1, 1.06, 1] }}
          transition={{ duration: 2.2, repeat: Infinity }}
        >
          <Megaphone className="h-9 w-9 text-white" />
        </motion.div>
        {socials.map((s, i) => {
          const angle = (i / socials.length) * Math.PI * 2;
          return (
            <motion.span
              key={s}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border px-2 py-0.5 text-[9px] font-bold"
              style={{
                borderColor: 'var(--mm-border)',
                background: 'var(--mm-surface)',
                x: Math.cos(angle) * 64,
                y: Math.sin(angle) * 64,
              }}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 + i * 0.18, type: 'spring' }}
            >
              {s}
            </motion.span>
          );
        })}
      </div>
      <div className="flex h-10 items-end gap-1.5">
        {[0, 1, 2, 3, 4, 5].map((b) => (
          <motion.span
            key={b}
            className="w-2.5 rounded-t-md"
            style={{ background: b % 2 === 0 ? 'var(--mm-purple)' : 'var(--mm-red)' }}
            initial={{ height: 4 }}
            animate={{ height: [4, 12 + b * 5, 8 + b * 3] }}
            transition={{ delay: 0.5 + b * 0.1, duration: 0.8 }}
          />
        ))}
      </div>
    </div>
  );
}

const VISUALS: Record<string, React.ComponentType> = {
  'Páginas Web': WebVisual,
  'Redes e Infraestructura TI': NetworkVisual,
  'Cámaras de Seguridad': CameraVisual,
  'Imagen Digital y Marketing': MarketingVisual,
};

export function ServiceDetail({
  service,
  onBack,
}: {
  service: Service;
  onBack: () => void;
}) {
  const Icon = ICONS[service.icon] ?? Globe;
  const Visual = VISUALS[service.title] ?? WebVisual;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, rotateX: 8 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      exit={{ opacity: 0, y: -30 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="overflow-hidden rounded-3xl border"
      style={{ borderColor: 'var(--mm-border)', background: 'var(--mm-surface)' }}
    >
      <div className="grid lg:grid-cols-2">
        <div className="relative min-h-[16rem] overflow-hidden lg:min-h-full">
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 30% 30%, var(--mm-glow-1), transparent 70%)',
            }}
          />
          <Visual />
        </div>

        <div className="p-6 sm:p-10">
          <button
            onClick={onBack}
            className="mb-6 inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-bold uppercase tracking-wider transition-all hover:gap-3"
            style={{ borderColor: 'var(--mm-border)', color: 'var(--mm-text-muted)' }}
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Todos los servicios
          </button>

          <div className="flex items-center gap-4">
            <motion.span
              initial={{ scale: 0, rotate: -30 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.2, type: 'spring' }}
              className="flex h-14 w-14 items-center justify-center rounded-2xl text-white"
              style={{
                background: 'linear-gradient(135deg, var(--mm-purple), var(--mm-red))',
              }}
            >
              <Icon className="h-7 w-7" />
            </motion.span>
            <h3 className="font-display text-2xl font-black uppercase">{service.title}</h3>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-muted-mm sm:text-base">
            {service.description}
          </p>

          <div className="mt-6 space-y-3">
            {service.features.map((f, i) => (
              <motion.div
                key={f}
                initial={{ opacity: 0, x: -18 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.12 }}
                className="flex items-center gap-3 rounded-xl border px-4 py-3 text-sm"
                style={{ borderColor: 'var(--mm-border)', background: 'var(--mm-panel)' }}
              >
                <span
                  className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[10px] font-black text-white"
                  style={{
                    background:
                      i % 2 === 0
                        ? 'var(--mm-purple)'
                        : 'var(--mm-red)',
                  }}
                >
                  {i + 1}
                </span>
                {f}
              </motion.div>
            ))}
          </div>

          <div
            className="mt-7 inline-block rounded-full px-5 py-2 font-display text-sm font-bold text-white"
            style={{
              background: 'linear-gradient(135deg, var(--mm-purple), var(--mm-red))',
            }}
          >
            {service.from}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
