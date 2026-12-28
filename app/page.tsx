'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Header } from '@/components/header';
import { Hero } from '@/components/hero';
import { DiskCarousel } from '@/components/disk-carousel';
import { AboutSection } from '@/components/sections/about-section';
import { ServicesSection } from '@/components/sections/services-section';
import { ProjectsSection } from '@/components/sections/projects-section';
import { ProcessSection } from '@/components/sections/process-section';
import { ContactSection } from '@/components/sections/contact-section';
import { WolfLogo } from '@/components/wolf-logo';
import { Mail, MapPin, Instagram, Linkedin, Github } from 'lucide-react';

// Orden de los cuatro discos y sus destinos. 'inicio' corresponde al Hero.
const DISK_SECTIONS = ['inicio', 'servicios', 'proyectos', 'contacto'];

function Marquee() {
  const items = [
    'Páginas Web',
    'Redes',
    'Cámaras',
    'Infraestructura TI',
    'Marketing Digital',
    'Branding',
    'Soporte',
  ];
  const row = [...items, ...items];
  return (
    <div
      className="relative overflow-hidden border-y py-4"
      style={{ borderColor: 'var(--mm-border)' }}
    >
      <div className="marquee-track flex w-max gap-10">
        {row.map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-10 whitespace-nowrap font-display text-sm font-bold uppercase tracking-[0.3em]"
            style={{ color: i % 2 === 0 ? 'var(--mm-purple)' : 'var(--mm-red)' }}
          >
            {item} <span style={{ color: 'var(--mm-text-muted)' }}>◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}

function Footer() {
  const instagramUrl = process.env.NEXT_PUBLIC_INSTAGRAM_URL;

  return (
    <footer
      className="border-t pb-24 pt-14 md:pb-14"
      style={{ borderColor: 'var(--mm-border)', background: 'var(--mm-surface)' }}
    >
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-3">
            <WolfLogo size={40} />
            <span className="font-display text-lg font-black tracking-widest uppercase">
              Matrox<span className="gradient-text-mm">Mata</span>
            </span>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-mm">
            Ingeniería en sistemas al servicio de tu negocio. Tecnología que
            suena bien y funciona mejor.
          </p>
          <div className="mt-5 flex gap-3">
            {[
              { Icon: Instagram, href: process.env.NEXT_PUBLIC_INSTAGRAM_URL, label: 'Instagram' },
              { Icon: Linkedin, href: process.env.NEXT_PUBLIC_LINKEDIN_URL, label: 'LinkedIn' },
              { Icon: Github, href: process.env.NEXT_PUBLIC_GITHUB_URL, label: 'GitHub' },
            ].filter((item) => Boolean(item.href)).map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center rounded-full border transition-all hover:scale-110"
                style={{ borderColor: 'var(--mm-border)' }}
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-display text-xs font-bold uppercase tracking-[0.25em]">
            Contacto
          </h4>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-center gap-3">
              <Mail className="h-4 w-4" style={{ color: 'var(--mm-purple)' }} />
              <a href={`mailto:${process.env.NEXT_PUBLIC_CONTACT_EMAIL || ''}`} className="hover:underline">
                {process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'Configura NEXT_PUBLIC_CONTACT_EMAIL'}
              </a>
            </li>
            {instagramUrl && (
              <li className="flex items-center gap-3">
                <Instagram className="h-4 w-4" style={{ color: 'var(--mm-red)' }} />
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  Instagram
                </a>
              </li>
            )}
            <li className="flex items-center gap-3">
              <MapPin className="h-4 w-4" style={{ color: 'var(--mm-purple)' }} />
              Atención remota y presencial
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-xs font-bold uppercase tracking-[0.25em]">
            Navegación
          </h4>
          <ul className="mt-4 grid grid-cols-2 gap-2 text-sm">
            {['inicio', 'servicios', 'proyectos', 'proceso', 'contacto'].map((id) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className="capitalize transition-colors hover:opacity-70"
                  style={{ color: 'var(--mm-text-muted)' }}
                >
                  {id}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div
        className="mx-auto mt-12 max-w-7xl border-t px-4 pt-6 text-center text-xs text-muted-mm sm:px-6"
        style={{ borderColor: 'var(--mm-border)' }}
      >
        © {new Date().getFullYear()} MatroxMata · Hecho con pasión por la
        tecnología
      </div>
    </footer>
  );
}

export default function Home() {
  const [activeDisk, setActiveDisk] = useState(0);
  const [showRail, setShowRail] = useState(false);
  const [railHiddenByFooter, setRailHiddenByFooter] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = DISK_SECTIONS.indexOf(entry.target.id);
            if (idx !== -1) setActiveDisk(idx);
          }
        }
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );

    DISK_SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => {
      // La navegación aparece después del Hero y se oculta al llegar al footer.
      const hero = document.getElementById('inicio');
      const heroBottom = hero?.getBoundingClientRect().bottom ?? window.innerHeight;
      setShowRail(heroBottom < 100);
      const footer = document.querySelector('footer');
      if (footer) {
        const footerTop = footer.getBoundingClientRect().top;
        setRailHiddenByFooter(footerTop < window.innerHeight - 40);
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const goToSection = (i: number) => {
    const el = document.getElementById(DISK_SECTIONS[i]);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const railVisible = showRail && !railHiddenByFooter;

  return (
    <div className="relative min-h-screen">
      <Header active={DISK_SECTIONS[activeDisk]} />

      <Hero />
      <Marquee />

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:pl-32">
        <main className="min-w-0 space-y-28">
          <motion.section
            id="somos"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="scroll-mt-24"
          >
            <AboutSection />
          </motion.section>

          <motion.section
            id="servicios"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="scroll-mt-24"
          >
            <ServicesSection />
          </motion.section>

          <motion.section
            id="proyectos"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="scroll-mt-24"
          >
            <ProjectsSection />
          </motion.section>

          <motion.section
            id="proceso"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="scroll-mt-24"
          >
            <ProcessSection />
          </motion.section>

          <motion.section
            id="contacto"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="scroll-mt-24"
          >
            <ContactSection />
          </motion.section>
        </main>
      </div>

      {/* Desktop vertical disk rail (left side) */}
      <AnimatePresence>
        {railVisible && (
          <motion.aside
            key="disk-rail"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: railHiddenByFooter ? 0 : 1, x: railHiddenByFooter ? -40 : 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="disk-rail-scrollbar fixed left-3 top-[44%] z-40 hidden max-h-[calc(100dvh-2rem)] -translate-y-1/2 flex-col items-center overflow-y-auto rounded-[1.5rem] border px-2 py-3 backdrop-blur-xl md:flex"
            style={{
              borderColor: 'var(--mm-border)',
              background: 'var(--mm-surface)',
              boxShadow: '0 10px 40px var(--mm-glow-1)',
            }}
          >
            <p
              className="mb-4 text-center text-[9px] font-bold uppercase tracking-[0.3em]"
              style={{ color: 'var(--mm-text-muted)', writingMode: 'vertical-rl' }}
            >
              Cambia de disco
            </p>
            <DiskCarousel
              active={activeDisk}
              onChange={goToSection}
              orientation="vertical"
            />
          </motion.aside>
        )}
      </AnimatePresence>

      <Footer />

      {/* Mobile disk navigation */}
      {railVisible && (
        <nav
          aria-label="Navegación por discos"
          className="fixed inset-x-0 bottom-0 z-40 border-t px-2 py-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] backdrop-blur-xl md:hidden"
          style={{ borderColor: 'var(--mm-border)', background: 'var(--mm-surface)' }}
        >
          <DiskCarousel active={activeDisk} onChange={goToSection} />
        </nav>
      )}
    </div>
  );
}
