'use client';

import { useTranslations } from 'next-intl';

const itemKeys = ['gita', 'vastu', 'rudraksha'] as const;

export default function CommercePreview() {
  const t = useTranslations('Commerce');

  return (
    <section className="py-24 px-6 border-t border-gold/20 bg-surface/40">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-xs font-sans uppercase tracking-widest text-gold border border-gold/40 px-4 py-2">
            {t('badge')}
          </span>
          <h2 className="text-cinematic text-4xl md:text-5xl font-serif mt-6 mb-4 text-text-primary">
            {t('title')}
          </h2>
          <p className="text-text-primary/60 font-sans">{t('subtitle')}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {itemKeys.map((key) => (
            <div key={key} className="border border-gold/30 bg-bg p-6 hover:border-gold transition-colors">
              <p className="text-xs font-sans uppercase tracking-widest text-saffron mb-3">
                {t(`items.${key}.category`)}
              </p>
              <h3 className="font-serif text-lg text-text-primary mb-3 leading-snug">
                {t(`items.${key}.name`)}
              </h3>
              <p className="text-2xl font-serif font-bold text-gold mb-3">
                {t(`items.${key}.price`)}
              </p>
              <p className="font-sans text-sm text-text-primary/60 leading-relaxed mb-6">
                {t(`items.${key}.desc`)}
              </p>
              <button className="w-full border border-saffron text-saffron text-xs font-sans uppercase tracking-widest py-3 hover:bg-saffron hover:text-bg transition-colors">
                {t('cta')}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
