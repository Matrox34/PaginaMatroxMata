'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { supabase, isContactFormConfigured } from '@/lib/supabase';
import { SERVICE_OPTIONS } from '@/lib/data';
import { ScrollReveal } from '../scroll-reveal';

type Status = 'idle' | 'sending' | 'sent' | 'error';

export function ContactSection() {
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    const payload = {
      name: String(data.get('name') || '').trim(),
      email: String(data.get('email') || '').trim(),
      service: String(data.get('service') || ''),
      budget: String(data.get('budget') || ''),
      message: String(data.get('message') || '').trim(),
    };

    if (!payload.name || !payload.email || !payload.message || !payload.service) {
      setStatus('error');
      setErrorMsg('Completa tu nombre, correo, servicio y mensaje.');
      return;
    }

    setStatus('sending');
    setErrorMsg('');

    // El formulario guarda el mensaje en Supabase. Nunca mostramos éxito
    // si faltan las credenciales o si el servicio devuelve un error.
    if (!isContactFormConfigured) {
      setStatus('error');
      setErrorMsg('El formulario aún no está configurado. Intenta más tarde o contáctame por correo.');
      return;
    }

    try {
      const { error } = await supabase.from('contact_messages').insert(payload);
      if (error) throw error;
      setStatus('sent');
      form.reset();
    } catch (error) {
      console.error('Error al guardar el mensaje de contacto:', error);
      setStatus('error');
      setErrorMsg('No se pudo enviar tu mensaje. Intenta de nuevo más tarde.');
    }
  }

  const inputStyle = {
    borderColor: 'var(--mm-border)',
    background: 'var(--mm-panel)',
    color: 'var(--mm-text)',
  };

  return (
    <div className="relative">
      <div
        className="pointer-events-none absolute -left-24 top-0 h-72 w-72 rounded-full glow-orb"
        style={{ background: 'var(--mm-glow-1)' }}
      />
      <ScrollReveal>
        <p
          className="mb-2 text-xs font-bold tracking-[0.3em] uppercase"
          style={{ color: 'var(--mm-red)' }}
        >
          Último track · Hablemos
        </p>
        <h2 className="font-display text-3xl font-black uppercase sm:text-4xl">
          ¿Listo para <span className="gradient-text-mm">sonar más fuerte</span>?
        </h2>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-mm">
          Cuéntame tu idea y te respondo en menos de 24 horas con una propuesta
          clara de tiempos y costos.
        </p>
      </ScrollReveal>

      <ScrollReveal delay={140}>
        <form
          onSubmit={handleSubmit}
          className="relative mt-10 overflow-hidden rounded-3xl border p-6 sm:p-10"
          style={{ borderColor: 'var(--mm-border)', background: 'var(--mm-surface)' }}
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="mb-1.5 block text-xs font-bold uppercase tracking-wider">
                Nombre
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                placeholder="Tu nombre"
                className="w-full rounded-xl border px-4 py-3 text-sm outline-none transition-all focus:ring-2"
                style={inputStyle}
              />
            </div>
            <div>
              <label htmlFor="email" className="mb-1.5 block text-xs font-bold uppercase tracking-wider">
                Correo
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                placeholder="tu@correo.com"
                className="w-full rounded-xl border px-4 py-3 text-sm outline-none transition-all focus:ring-2"
                style={inputStyle}
              />
            </div>
            <div>
              <label htmlFor="service" className="mb-1.5 block text-xs font-bold uppercase tracking-wider">
                Servicio de interés
              </label>
              <select
                id="service"
                name="service"
                required
                defaultValue=""
                className="w-full rounded-xl border px-4 py-3 text-sm outline-none"
                style={inputStyle}
              >
                <option value="" disabled>
                  Selecciona un servicio
                </option>
                {SERVICE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="budget" className="mb-1.5 block text-xs font-bold uppercase tracking-wider">
                Presupuesto (opcional)
              </label>
              <select
                id="budget"
                name="budget"
                defaultValue=""
                className="w-full rounded-xl border px-4 py-3 text-sm outline-none"
                style={inputStyle}
              >
                <option value="">Prefiero hablarlo</option>
                <option>Menos de $200 USD</option>
                <option>$200 – $500 USD</option>
                <option>$500 – $1,000 USD</option>
                <option>Más de $1,000 USD</option>
              </select>
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="message" className="mb-1.5 block text-xs font-bold uppercase tracking-wider">
                Tu proyecto
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={4}
                placeholder="Cuéntame qué necesitas..."
                className="w-full resize-none rounded-xl border px-4 py-3 text-sm outline-none"
                style={inputStyle}
              />
            </div>
          </div>

          <motion.button
            type="submit"
            disabled={status === 'sending'}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            className="mt-7 inline-flex items-center gap-2 rounded-full px-8 py-3.5 font-display text-sm font-bold uppercase text-white disabled:opacity-60"
            style={{
              background: 'linear-gradient(135deg, var(--mm-purple), var(--mm-red))',
              boxShadow: '0 10px 30px var(--mm-glow-2)',
            }}
          >
            {status === 'sending' ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> Enviando...
              </>
            ) : (
              <>
                <Send className="h-4 w-4" /> Enviar mensaje
              </>
            )}
          </motion.button>

          <AnimatePresence>
            {status === 'sent' && (
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-4 flex items-center gap-2 text-sm font-semibold"
                style={{ color: 'var(--mm-purple)' }}
              >
                <CheckCircle2 className="h-4 w-4" /> ¡Mensaje enviado! Te
                responderé muy pronto.
              </motion.p>
            )}
            {status === 'error' && (
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-4 flex items-center gap-2 text-sm font-semibold"
                style={{ color: 'var(--mm-red)' }}
              >
                <AlertCircle className="h-4 w-4" /> {errorMsg}
              </motion.p>
            )}
          </AnimatePresence>
        </form>
      </ScrollReveal>
    </div>
  );
}
