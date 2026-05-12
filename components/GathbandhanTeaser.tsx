'use client';

import { useTranslations } from 'next-intl';
import { useReveal } from '@/hooks/useReveal';

const GATHBANDHAN_URL = 'https://gathbandhan.omsanatan.org';

export default function GathbandhanTeaser() {
  const t = useTranslations('Gathbandhan');
  const ref = useReveal();

  return (
    <section className="py-32 px-6 bg-gradient-to-b from-maroon-dim via-bg to-bg">
      <div ref={ref} className="reveal max-w-4xl mx-auto text-center">

        <span className="label-text text-maroon">{t('badge')}</span>

        <h2 className="heading-lg mt-5 mb-8" style={{ fontSize:'clamp(2.8rem,6vw,5rem)' }}>
          {t('title')}
        </h2>

        <div className="w-24 h-[2px] bg-gradient-to-r from-maroon via-gold to-maroon mx-auto mb-10" />

        <p className="font-display font-light text-xl md:text-2xl text-brown-600 max-w-2xl mx-auto mb-14" style={{ lineHeight:1.7 }}>
          {t('subtitle')}
        </p>

        <a
          href={GATHBANDHAN_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 border border-maroon text-maroon font-sans text-xs uppercase tracking-[0.2em] px-14 py-5 hover:bg-maroon hover:text-bg transition-all duration-300"
        >
          {t('cta')} →
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
            <polyline points="15 3 21 3 21 9"/>
            <line x1="10" y1="14" x2="21" y2="3"/>
          </svg>
        </a>

      </div>
    </section>
  );
}
