'use client';

import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { useReveal } from '@/hooks/useReveal';

export default function WaitlistForm() {
  const t = useTranslations('Waitlist');
  const [email, setEmail]         = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading]     = useState(false);
  const ref = useReveal();

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || loading) return;
    setLoading(true);
    const existing = JSON.parse(localStorage.getItem('sanatan_waitlist') || '[]');
    existing.push({ email, timestamp: new Date().toISOString() });
    localStorage.setItem('sanatan_waitlist', JSON.stringify(existing));
    setTimeout(() => { setLoading(false); setSubmitted(true); }, 600);
  };

  return (
    <section className="py-32 px-6 bg-surface/50">
      <div ref={ref} className="reveal max-w-xl mx-auto text-center">

        <span className="label-text">{t('badge')}</span>
        <h2 className="heading-lg mt-5 mb-5" style={{ fontSize:'clamp(2rem,4.5vw,3.5rem)' }}>
          {t('title')}
        </h2>
        <p className="body-text mb-12 text-lg">{t('subtitle')}</p>

        {submitted ? (
          <p className="font-display italic text-gold text-3xl animate-fade-in">{t('success')}</p>
        ) : (
          <form onSubmit={submit} className="flex border border-gold/35 hover:border-gold transition-colors duration-300 focus-within:border-gold">
            <input
              type="email"
              required
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder={t('placeholder')}
              className="flex-1 bg-bg px-6 py-5 font-sans text-base text-brown-700 placeholder-brown-300 outline-none border-r border-gold/25"
            />
            <button
              type="submit"
              disabled={loading}
              className="bg-gold text-bg px-8 py-5 font-sans text-xs uppercase tracking-widest hover:bg-espresso transition-colors duration-300 disabled:opacity-60 whitespace-nowrap"
            >
              {loading ? '...' : t('cta')}
            </button>
          </form>
        )}

      </div>
    </section>
  );
}
