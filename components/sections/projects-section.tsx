'use client';

import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Disc3 } from 'lucide-react';
import { PROJECTS } from '@/lib/data';
import { ScrollReveal } from '../scroll-reveal';

const CATEGORIES = ['Todos', 'Web', 'Redes', 'Cámaras', 'Marketing'];

function FlipCard({
  project,
  index,
}: {
  project: (typeof PROJECTS)[number];
  index: number;
}) {
  const [flipped, setFlipped] = useState(false);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      className="group h-full cursor-pointer [perspective:1200px]"
      onClick={() => setFlipped((v) => !v)}
    >
      <div
        className={`relative h-full min-h-[22rem] transition-transform duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] ${
          flipped ? '[transform:rotateY(180deg)]' : ''
        }`}
      >
        {/* Front — disk sleeve */}
        <div
          className="absolute inset-0 overflow-hidden rounded-3xl border [backface-visibility:hidden]"
          style={{ borderColor: 'var(--mm-border)', background: 'var(--mm-surface)' }}
        >
          <div className="relative aspect-[4/3] overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={project.image}
              alt={project.title}
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(to top, rgba(11,5,18,0.85) 0%, transparent 60%)',
              }}
            />
            {/* vinyl peeking out of the sleeve */}
            <motion.div
              className="absolute right-2 top-1/2 hidden h-[78%] w-[78%] -translate-y-1/2 rounded-full sm:block"
              style={{
                background: 'var(--mm-vinyl)',
                boxShadow: '0 0 30px rgba(0,0,0,0.5)',
              }}
              initial={false}
              animate={{ x: ['0%', '52%'] }}
              transition={{ duration: 0.7, delay: 0.15 }}
            >
              <div
                className="absolute inset-[38%] flex items-center justify-center rounded-full"
                style={{
                  background: 'linear-gradient(135deg, var(--mm-purple), var(--mm-red))',
                }}
              >
                <Disc3 className="h-5 w-5 text-white" />
              </div>
            </motion.div>
            <span
              className="absolute left-4 top-4 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white"
              style={{
                background: 'linear-gradient(135deg, var(--mm-purple), var(--mm-red))',
              }}
            >
              {project.category}
            </span>
            <h3 className="absolute bottom-4 left-5 right-5 font-display text-lg font-black uppercase text-white">
              {project.title}
            </h3>
          </div>
          <div className="flex items-center justify-between px-5 py-4">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em]" style={{ color: 'var(--mm-text-muted)' }}>
              Pasa el cursor · Lado B
            </span>
            <Disc3 className="h-4 w-4 vinyl-spin" style={{ color: 'var(--mm-purple)' }} />
          </div>
        </div>

        {/* Back — details */}
        <div
          className="absolute inset-0 flex flex-col overflow-hidden rounded-3xl border p-6 [backface-visibility:hidden] [transform:rotateY(180deg)] sm:p-7"
          style={{ borderColor: 'var(--mm-purple)', background: 'var(--mm-panel)' }}
        >
          <div className="relative mb-4 aspect-[16/9] overflow-hidden rounded-2xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={project.image}
              alt=""
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <span
              className="absolute left-3 top-3 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white"
              style={{ background: 'linear-gradient(135deg, var(--mm-purple), var(--mm-red))' }}
            >
              {project.category}
            </span>
          </div>

          <h3 className="font-display text-base font-black uppercase sm:text-lg">
            {project.title}
          </h3>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-mm">
            {project.description}
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border px-2.5 py-0.5 text-[11px] font-medium"
                style={{ borderColor: 'var(--mm-border)', color: 'var(--mm-text-muted)' }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function ProjectsSection() {
  const [category, setCategory] = useState('Todos');

  const filtered = useMemo(
    () =>
      category === 'Todos'
        ? PROJECTS
        : PROJECTS.filter((p) => p.category === category),
    [category]
  );

  return (
    <div>
      <ScrollReveal>
        <p
          className="mb-2 flex items-center gap-2 text-xs font-bold tracking-[0.3em] uppercase"
          style={{ color: 'var(--mm-red)' }}
        >
          <Disc3 className="h-3.5 w-3.5" /> Lado C · Mixtape
        </p>
        <h2 className="font-display text-3xl font-black uppercase sm:text-4xl">
          Proyectos <span className="gradient-text-mm">donde he trabajado</span>
        </h2>
        <p className="mt-3 max-w-xl text-sm text-muted-mm">
          Cada tarjeta es un disco: al frente la carátula, al darle la vuelta
          encuentras toda la historia.
        </p>
      </ScrollReveal>

      <ScrollReveal delay={120}>
        <div className="mt-8 flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className="relative rounded-full px-5 py-2 text-sm font-semibold transition-colors"
              style={{
                color: category === cat ? '#fff' : 'var(--mm-text-muted)',
              }}
            >
              {category === cat && (
                <motion.span
                  layoutId="mm-project-filter"
                  className="absolute inset-0 rounded-full"
                  style={{
                    background: 'linear-gradient(135deg, var(--mm-purple), var(--mm-red))',
                  }}
                  transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                />
              )}
              <span className="relative">{cat}</span>
            </button>
          ))}
        </div>
      </ScrollReveal>

      <motion.div layout className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filtered.map((project, i) => (
            <FlipCard key={project.title} project={project} index={i} />
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
