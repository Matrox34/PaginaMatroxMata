'use client';

import { motion } from 'framer-motion';
import { Cpu, ShieldCheck, Wrench } from 'lucide-react';
import { ScrollReveal } from '../scroll-reveal';
import { Particles } from '../particles';

const TECH = [
  'Next.js', 'React', 'TypeScript', 'Node.js', 'Supabase',
  'PostgreSQL', 'Tailwind CSS', 'Docker',
];

const NETWORK_BRANDS = ['MikroTik', 'Ubiquiti', 'TP-Link', 'Cat6 / Fibra Óptica'];
const CAMERA_BRANDS = ['Hikvision', 'Dahua', 'Imou', 'NVR / Grabación en nube'];

function NetworkDiagram() {
  const nodes = [
    { x: 50, y: 15, label: 'Internet' },
    { x: 50, y: 48, label: 'Router' },
    { x: 18, y: 78, label: 'Oficina' },
    { x: 50, y: 82, label: 'Cámaras' },
    { x: 82, y: 78, label: 'WiFi' },
  ];
  const edges = [
    [0, 1], [1, 2], [1, 3], [1, 4],
  ];

  return (
    <div className="relative h-full w-full">
      <svg viewBox="0 0 100 100" className="h-full w-full">
        {edges.map(([a, b], i) => (
          <motion.line
            key={i}
            x1={nodes[a].x}
            y1={nodes[a].y}
            x2={nodes[b].x}
            y2={nodes[b].y}
            stroke="url(#mm-net-line)"
            strokeWidth="0.8"
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3 + i * 0.35 }}
          />
        ))}
        <defs>
          <linearGradient id="mm-net-line" x1="0" y1="0" x2="100" y2="100">
            <stop offset="0%" stopColor="#a855f7" />
            <stop offset="100%" stopColor="#e11d48" />
          </linearGradient>
        </defs>
        {nodes.map((n, i) => (
          <motion.circle
            key={i}
            cx={n.x}
            cy={n.y}
            r="4"
            fill={i === 0 ? '#e11d48' : '#a855f7'}
            initial={{ scale: 0, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.25, type: 'spring' }}
          >
            <animate attributeName="r" values="4;5.2;4" dur="2.4s" begin={`${i * 0.4}s`} repeatCount="indefinite" />
          </motion.circle>
        ))}
      </svg>
      {nodes.map((n, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 + i * 0.25 }}
          className="absolute -translate-x-1/2 text-[9px] font-bold uppercase tracking-widest"
          style={{ left: `${n.x}%`, top: `${n.y + 8}%`, color: 'var(--mm-text-muted)' }}
        >
          {n.label}
        </motion.span>
      ))}
    </div>
  );
}

export function AboutSection() {
  return (
    <div className="relative">
      <Particles count={10} />
      <ScrollReveal>
        <p
          className="mb-2 text-xs font-bold tracking-[0.3em] uppercase"
          style={{ color: 'var(--mm-purple)' }}
        >
          Track 01 · Qué somos
        </p>
        <h2 className="font-display text-3xl font-black uppercase sm:text-4xl">
          Tecnología que <span className="gradient-text-mm">compone</span> tu negocio
        </h2>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-mm sm:text-base">
          MatroxMata es el estudio técnico de un ingeniero en sistemas: diseño
          y construyo la base tecnológica completa de tu empresa. Desde el
          cable que conecta tu red hasta la página que vende por ti, con
          herramientas y marcas de primer nivel.
        </p>
      </ScrollReveal>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <ScrollReveal delay={100}>
          <div
            className="h-full rounded-3xl border p-6 sm:p-8"
            style={{ borderColor: 'var(--mm-border)', background: 'var(--mm-surface)' }}
          >
            <div className="mb-5 flex items-center gap-3">
              <span
                className="flex h-11 w-11 items-center justify-center rounded-2xl text-white"
                style={{ background: 'linear-gradient(135deg, var(--mm-purple), var(--mm-purple-deep))' }}
              >
                <Cpu className="h-5 w-5" />
              </span>
              <h3 className="font-display text-base font-bold uppercase">Tecnología que usamos</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {TECH.map((t, i) => (
                <motion.span
                  key={t}
                  whileHover={{ scale: 1.08, rotate: i % 2 === 0 ? 2 : -2 }}
                  className="cursor-default rounded-full border px-3.5 py-1.5 text-xs font-semibold"
                  style={{ borderColor: 'var(--mm-border)' }}
                >
                  {t}
                </motion.span>
              ))}
            </div>
            <p className="mt-5 text-xs leading-relaxed text-muted-mm">
              Desarrollo web moderno con rendimiento superior, bases de datos
              seguras y despliegues profesionales en Hostinger.
            </p>

            <div className="mt-7 mb-5 flex items-center gap-3">
              <span
                className="flex h-11 w-11 items-center justify-center rounded-2xl text-white"
                style={{ background: 'linear-gradient(135deg, var(--mm-red), var(--mm-red-deep))' }}
              >
                <ShieldCheck className="h-5 w-5" />
              </span>
              <h3 className="font-display text-base font-bold uppercase">Marcas que instalamos</h3>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.25em]" style={{ color: 'var(--mm-purple)' }}>
                  Redes
                </p>
                <div className="flex flex-wrap gap-2">
                  {NETWORK_BRANDS.map((b) => (
                    <span key={b} className="rounded-full border px-3 py-1 text-xs" style={{ borderColor: 'var(--mm-border)' }}>
                      {b}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.25em]" style={{ color: 'var(--mm-red)' }}>
                  Cámaras
                </p>
                <div className="flex flex-wrap gap-2">
                  {CAMERA_BRANDS.map((b) => (
                    <span key={b} className="rounded-full border px-3 py-1 text-xs" style={{ borderColor: 'var(--mm-border)' }}>
                      {b}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={220}>
          <div
            className="relative flex h-full min-h-[22rem] flex-col overflow-hidden rounded-3xl border p-6 sm:p-8"
            style={{ borderColor: 'var(--mm-border)', background: 'var(--mm-panel)' }}
          >
            <div className="mb-4 flex items-center gap-3">
              <span
                className="flex h-11 w-11 items-center justify-center rounded-2xl text-white"
                style={{ background: 'linear-gradient(135deg, var(--mm-purple), var(--mm-red))' }}
              >
                <Wrench className="h-5 w-5" />
              </span>
              <h3 className="font-display text-base font-bold uppercase">Así se conecta todo</h3>
            </div>
            <div className="flex-1">
              <NetworkDiagram />
            </div>
            <p className="mt-3 text-center text-xs text-muted-mm">
              Puesta de redes completa: internet → router → oficinas, cámaras y
              WiFi, con cableado certificado y respaldo.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
