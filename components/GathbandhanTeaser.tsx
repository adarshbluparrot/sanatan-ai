'use client';

import { useTranslations } from 'next-intl';
import { useRouter } from '@/i18n/navigation';
import { useReveal } from '@/hooks/useReveal';

export default function GathbandhanTeaser() {
  const t = useTranslations('Gathbandhan');
  const router = useRouter();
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

        <button
          onClick={() => router.push('/gathbandhan')}
          className="border border-maroon text-maroon font-sans text-xs uppercase tracking-[0.2em] px-14 py-5 hover:bg-maroon hover:text-bg transition-all duration-300"
        >
          {t('cta')} →
        </button>

      </div>
    </section>
  );
}
