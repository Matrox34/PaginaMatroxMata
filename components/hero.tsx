'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Play } from 'lucide-react';
import { Particles } from './particles';
import { WolfLogo } from './wolf-logo';

const ROLES = [
  'Ingeniero en Sistemas',
  'Desarrollador Web',
  'Especialista en Redes',
  'Cámaras de Seguridad',
  'Marketing Digital',
];

function useTypewriter(words: string[]) {
  const [text, setText] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[wordIndex];
    const speed = deleting ? 40 : 90;
    const timer = setTimeout(() => {
      if (!deleting) {
        const next = word.slice(0, text.length + 1);
        setText(next);
        if (next === word) setTimeout(() => setDeleting(true), 1600);
      } else {
        const next = word.slice(0, text.length - 1);
        setText(next);
        if (next === '') {
          setDeleting(false);
          setWordIndex((i) => (i + 1) % words.length);
        }
      }
    }, speed);
    return () => clearTimeout(timer);
  }, [text, deleting, wordIndex, words]);

  return text;
}

export function Hero() {
  const typed = useTypewriter(ROLES);

  return (
    <section id="inicio" className="relative flex min-h-[88vh] scroll-mt-24 items-center overflow-hidden pt-24">
      <div
        className="pointer-events-none absolute -left-32 top-1/4 h-96 w-96 rounded-full glow-orb"
        style={{ background: 'var(--mm-glow-1)' }}
      />
      <div
        className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full glow-orb"
        style={{ background: 'var(--mm-glow-2)' }}
      />
      <Particles count={22} />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span
              className="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.25em]"
              style={{ borderColor: 'var(--mm-border)', color: 'var(--mm-purple)' }}
            >
              <span
                className="h-2 w-2 animate-pulse rounded-full"
                style={{ background: 'var(--mm-red)' }}
              />
              Disponible para nuevos proyectos
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-6 font-display text-4xl font-black uppercase leading-[1.1] sm:text-6xl"
          >
            Matrox<span className="gradient-text-mm">Mata</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-5 min-h-[3.5rem] font-display text-base font-bold sm:text-xl"
            style={{ color: 'var(--mm-text-muted)' }}
          >
            {typed}
            <span className="animate-pulse" style={{ color: 'var(--mm-red)' }}>
              |
            </span>
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-4 max-w-lg text-sm leading-relaxed text-muted-mm sm:text-base"
          >
            Como ingeniero en sistemas construyo la base tecnológica de tu
            negocio: páginas web, redes, cámaras, infraestructura TI y una
            imagen de marca que deja huella. Cada sección de este sitio es un
            disco: cámbialo y explora.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <motion.a
              href="#contacto"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-display text-sm font-bold uppercase text-white"
              style={{
                background: 'linear-gradient(135deg, var(--mm-purple), var(--mm-red))',
                boxShadow: '0 10px 30px var(--mm-glow-2)',
              }}
            >
              Iniciar proyecto
            </motion.a>
            <motion.a
              href="#proyectos"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 rounded-full border px-7 py-3.5 font-display text-sm font-bold uppercase"
              style={{ borderColor: 'var(--mm-border)' }}
            >
              <Play className="h-4 w-4" /> Ver proyectos
            </motion.a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.85, rotate: -6 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto hidden lg:block"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
            className="relative h-[26rem] w-[26rem]"
          >
            <div
              className="absolute inset-0 rounded-full"
              style={{
                background: 'var(--mm-vinyl)',
                boxShadow: '0 0 80px var(--mm-glow-1), inset 0 0 60px rgba(0,0,0,0.4)',
              }}
            />
            {[12, 22, 32, 42].map((inset) => (
              <div
                key={inset}
                className="absolute rounded-full border"
                style={{
                  inset: `${inset / 2}%`,
                  borderColor: 'var(--mm-vinyl-groove)',
                }}
              />
            ))}
            <div
              className="absolute inset-[32%] flex items-center justify-center rounded-full"
              style={{
                background: 'linear-gradient(135deg, var(--mm-purple), var(--mm-red))',
              }}
            >
              <WolfLogo size={90} className="opacity-95" />
            </div>
            <div
              className="absolute left-1/2 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full"
              style={{ background: 'var(--mm-bg)' }}
            />
          </motion.div>
        </motion.div>
      </div>

      <motion.a
        href="#servicios"
        aria-label="Bajar a servicios"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.8, repeat: Infinity }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2"
      >
        <ArrowDown className="h-5 w-5" style={{ color: 'var(--mm-text-muted)' }} />
      </motion.a>
    </section>
  );
}
