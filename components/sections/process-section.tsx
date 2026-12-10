'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';
import { PROCESS_STEPS, FAQS } from '@/lib/data';
import { ScrollReveal } from '../scroll-reveal';
import {
  Search, PencilRuler, Hammer, Rocket,
} from 'lucide-react';

const STEP_ICONS = [Search, PencilRuler, Hammer, Rocket];

function FaqDisk({ open }: { open: boolean }) {
  return (
    <motion.div
      className="relative shrink-0"
      animate={{ rotate: open ? 360 : 0 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      style={{ width: 44, height: 44 }}
    >
      <div
        className="absolute inset-0 rounded-full"
        style={{
          background: 'var(--mm-vinyl)',
          boxShadow: open
            ? '0 0 18px var(--mm-glow-1)'
            : 'inset 0 0 10px rgba(0,0,0,0.3)',
        }}
      />
      <div className="absolute inset-[22%] rounded-full" style={{ background: 'var(--mm-purple)' }} />
      <div
        className="absolute left-1/2 top-1/2 h-[8%] w-[8%] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{ background: 'var(--mm-bg)' }}
      />
      <motion.div
        className="absolute inset-0 rounded-full"
        animate={{ boxShadow: open ? '0 0 22px var(--mm-glow-2)' : '0 0 0px transparent' }}
      />
    </motion.div>
  );
}

function FaqItem({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08, duration: 0.5 }}
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center gap-4 rounded-2xl border px-5 py-4 text-left transition-colors sm:gap-6 sm:px-7 sm:py-5"
        style={{
          borderColor: open ? 'var(--mm-purple)' : 'var(--mm-border)',
          background: open ? 'var(--mm-panel)' : 'var(--mm-surface)',
        }}
      >
        <FaqDisk open={open} />
        <span className="flex-1 font-display text-base font-bold sm:text-lg">
          {q}
        </span>
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.3 }}
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white"
          style={{ background: open ? 'var(--mm-red)' : 'var(--mm-purple)' }}
        >
          <Plus className="h-4 w-4" />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p
              className="px-5 pb-5 pt-4 text-sm leading-relaxed sm:px-7 sm:pl-[5.5rem] sm:text-base"
              style={{ color: 'var(--mm-text)' }}
            >
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export function ProcessSection() {
  return (
    <div>
      <ScrollReveal>
        <p
          className="mb-2 text-xs font-bold tracking-[0.3em] uppercase"
          style={{ color: 'var(--mm-purple)' }}
        >
          Lado D · Cómo trabajamos
        </p>
        <h2 className="font-display text-3xl font-black uppercase sm:text-4xl">
          El <span className="gradient-text-mm">proceso</span>, paso a paso
        </h2>
      </ScrollReveal>

      <div className="mt-12 grid gap-8 md:grid-cols-4">
        {PROCESS_STEPS.map((step, i) => {
          const Icon = STEP_ICONS[i];
          return (
            <ScrollReveal key={step.title} delay={i * 120}>
              <div className="relative">
                {i < PROCESS_STEPS.length - 1 && (
                  <div
                    className="absolute left-14 top-7 hidden h-px w-[calc(100%-3.5rem)] md:block"
                    style={{
                      background:
                        'linear-gradient(to right, var(--mm-purple), var(--mm-red))',
                      opacity: 0.4,
                    }}
                  />
                )}
                <motion.div
                  whileHover={{ scale: 1.08, rotate: -4 }}
                  className="relative z-10 mb-5 flex h-14 w-14 items-center justify-center rounded-2xl text-white"
                  style={{
                    background:
                      i % 2 === 0
                        ? 'linear-gradient(135deg, var(--mm-purple), var(--mm-purple-deep))'
                        : 'linear-gradient(135deg, var(--mm-red), var(--mm-red-deep))',
                    boxShadow: '0 8px 24px var(--mm-glow-1)',
                  }}
                >
                  <Icon className="h-6 w-6" />
                  <span
                    className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full font-display text-[11px] font-black"
                    style={{ background: 'var(--mm-bg)', color: 'var(--mm-red)' }}
                  >
                    {i + 1}
                  </span>
                </motion.div>
                <h3 className="font-display text-sm font-bold uppercase">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-mm">
                  {step.description}
                </p>
              </div>
            </ScrollReveal>
          );
        })}
      </div>

      <ScrollReveal delay={200}>
        <div className="mt-16">
          <h3 className="font-display text-xl font-bold uppercase sm:text-2xl">
            Preguntas <span className="gradient-text-mm">frecuentes</span>
          </h3>
          <div className="mt-6 space-y-3">
            {FAQS.map((faq, i) => (
              <FaqItem key={i} q={faq.q} a={faq.a} index={i} />
            ))}
          </div>
        </div>
      </ScrollReveal>
    </div>
  );
}
