'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { WolfLogo } from './wolf-logo';
import { ThemeToggle } from './theme-toggle';
import { MusicToggle } from './music-toggle';

const LINKS = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'servicios', label: 'Servicios' },
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'proceso', label: 'Proceso' },
  { id: 'contacto', label: 'Contacto' },
];

export function Header({ active }: { active: string }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 transition-all duration-300"
      style={{
        background: scrolled || open ? 'var(--mm-surface)' : 'transparent',
        borderBottom: `1px solid ${scrolled || open ? 'var(--mm-border)' : 'transparent'}`,
        backdropFilter: scrolled || open ? 'blur(14px)' : 'none',
      }}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <a
          href="#inicio"
          className="flex items-center gap-2 transition-transform hover:scale-105"
        >
          <WolfLogo size={34} />
          <span className="font-display text-sm font-bold tracking-[0.2em] uppercase">
            Matrox<span className="gradient-text-mm">Mata</span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 md:flex">
          {LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="relative rounded-full px-4 py-2 text-sm font-medium transition-colors"
              style={{
                color:
                  active === link.id
                    ? 'var(--mm-text)'
                    : 'var(--mm-text-muted)',
              }}
            >
              {active === link.id && (
                <motion.span
                  layoutId="mm-nav-pill"
                  className="absolute inset-0 rounded-full"
                  style={{
                    background:
                      'linear-gradient(135deg, var(--mm-glow-1), var(--mm-glow-2))',
                    border: '1px solid var(--mm-border)',
                  }}
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
              <span className="relative">{link.label}</span>
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <MusicToggle />
          <ThemeToggle />
          <button
            className="flex h-9 w-9 items-center justify-center rounded-full border transition-colors md:hidden"
            style={{ borderColor: 'var(--mm-border)' }}
            onClick={() => setOpen((v) => !v)}
            aria-label="Abrir menú"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden md:hidden"
          >
            <div className="flex flex-col gap-1 px-4 pb-4">
              {LINKS.map((link, i) => (
                <motion.a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(event) => {
                    event.preventDefault();
                    const target = document.getElementById(link.id);
                    if (!target) {
                      console.error(`No se encontró la sección "${link.id}".`);
                      return;
                    }

                    window.history.pushState(null, '', `#${link.id}`);
                    setOpen(false);
                    // Espera al cierre de 300 ms para evitar que la animación interrumpa el scroll.
                    window.setTimeout(
                      () => target.scrollIntoView({ behavior: 'smooth' }),
                      350
                    );
                  }}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="rounded-xl px-4 py-3 text-sm font-medium transition-colors"
                  style={{
                    background:
                      active === link.id ? 'var(--mm-panel)' : 'transparent',
                    color:
                      active === link.id
                        ? 'var(--mm-text)'
                        : 'var(--mm-text-muted)',
                  }}
                >
                  {link.label}
                </motion.a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
