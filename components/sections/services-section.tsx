'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Globe,
  Network,
  Cctv,
  Megaphone,
  CheckCircle2,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import { SERVICES, type Service } from '@/lib/data';
import { ServiceDetail } from './service-detail';
import { ScrollReveal } from '../scroll-reveal';
import { Particles } from '../particles';

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Globe,
  Network,
  Cctv,
  Megaphone,
};

export function ServicesSection() {
  const [hovered, setHovered] = useState<number | null>(null);
  const [selected, setSelected] = useState<Service | null>(null);

  return (
    <div className="relative">
      <Particles count={14} />
      <div className="relative">
        <ScrollReveal>
          <p
            className="mb-2 flex items-center gap-2 text-xs font-bold tracking-[0.3em] uppercase"
            style={{ color: 'var(--mm-purple)' }}
          >
            <Sparkles className="h-3.5 w-3.5" /> Lado B · Tracklist
          </p>
          <h2 className="font-display text-3xl font-black uppercase sm:text-4xl">
            Servicios que <span className="gradient-text-mm">suenan</span>
          </h2>
        </ScrollReveal>

        <AnimatePresence mode="wait">
          {selected ? (
            <div key="detail" className="mt-10">
              <ServiceDetail
                service={selected}
                onBack={() => setSelected(null)}
              />
            </div>
          ) : (
            <div key="grid" className="mt-10 grid gap-5 sm:grid-cols-2">
          {SERVICES.map((service, i) => {
            const Icon = ICONS[service.icon] ?? Globe;
            return (
              <ScrollReveal key={service.title} delay={i * 90}>
                <motion.div
                  onHoverStart={() => setHovered(i)}
                  onHoverEnd={() => setHovered(null)}
                  whileHover={{ y: -6 }}
                  onClick={() => setSelected(service)}
                  className="group relative h-full cursor-pointer overflow-hidden rounded-3xl border p-6 sm:p-8"
                  style={{
                    borderColor: 'var(--mm-border)',
                    background: 'var(--mm-surface)',
                  }}
                >
                  {/* hover glow */}
                  <div
                    className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                    style={{
                      background:
                        i % 2 === 0 ? 'var(--mm-glow-1)' : 'var(--mm-glow-2)',
                    }}
                  />

                  <div className="relative">
                    <div
                      className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl text-white transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110"
                      style={{
                        background:
                          i % 2 === 0
                            ? 'linear-gradient(135deg, var(--mm-purple), var(--mm-purple-deep))'
                            : 'linear-gradient(135deg, var(--mm-red), var(--mm-red-deep))',
                      }}
                    >
                      <Icon className="h-7 w-7" />
                    </div>

                    <h3 className="font-display text-lg font-bold uppercase">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-mm">
                      {service.description}
                    </p>

                    <ul className="mt-5 space-y-2.5">
                      {service.features.map((f) => (
                        <li key={f} className="flex items-start gap-2.5 text-sm">
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0"
                            style={{ color: 'var(--mm-purple)' }}
                          />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>

                    <div
                      className="mt-6 flex items-center justify-between"
                    >
                      <span
                        className="inline-block rounded-full border px-4 py-1.5 text-sm font-bold"
                        style={{
                          borderColor: 'var(--mm-border)',
                          color: i % 2 === 0 ? 'var(--mm-purple)' : 'var(--mm-red)',
                        }}
                      >
                        {service.from}
                      </span>
                      <span
                        className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider transition-all group-hover:gap-3"
                        style={{ color: 'var(--mm-text-muted)' }}
                      >
                        Ver detalle <ArrowRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </motion.div>
              </ScrollReveal>
            );
          })}
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
