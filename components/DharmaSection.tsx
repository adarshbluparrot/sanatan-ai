'use client';

import { useTranslations } from 'next-intl';
import { useReveal } from '@/hooks/useReveal';

const textKeys    = ['rigveda', 'upanishads', 'gita', 'ramayana', 'mahabharata', 'arthashastra'] as const;
const conceptKeys = ['dharma', 'karma', 'moksha', 'atman', 'brahman', 'yoga'] as const;
const pillarKeys  = ['satya', 'ahimsa', 'seva', 'shraddha'] as const;

export default function DharmaSection() {
  const t          = useTranslations('Dharma');
  const headerRef  = useReveal();
  const bodyRef    = useReveal(0.1);
  const shloka1Ref = useReveal(0.15);
  const textsRef   = useReveal(0.08);
  const shloka2Ref = useReveal(0.15);
  const conceptRef = useReveal(0.05);
  const pillarsRef = useReveal(0.05);

  return (
    <section id="dharma" className="py-32 px-6 bg-bg">
      <div className="max-w-6xl mx-auto">

        {/* ── Header ───────────────────────────────────────────── */}
        <div ref={headerRef} className="reveal text-center mb-20">
          <span className="label-text">{t('badge')}</span>
          <h2 className="heading-lg mt-5 mb-5" style={{ fontSize: 'clamp(2.5rem,5vw,4rem)' }}>
            {t('title')}
          </h2>
          <p className="font-display italic text-xl md:text-2xl text-brown-500 font-light max-w-2xl mx-auto">
            {t('subtitle')}
          </p>
        </div>

        {/* ── Three-paragraph body ─────────────────────────────── */}
        <div ref={bodyRef} className="reveal grid md:grid-cols-3 gap-10 mb-24">
          {(['p1', 'p2', 'p3'] as const).map((key) => (
            <p key={key} className="body-text text-[1rem] leading-[1.9]">
              {t(key)}
            </p>
          ))}
        </div>

        {/* ── First Shloka ─────────────────────────────────────── */}
        <div
          ref={shloka1Ref}
          className="reveal relative border border-gold/20 bg-gradient-to-r from-maroon-dim to-transparent p-10 md:p-16 text-center mb-24"
        >
          <span className="absolute top-3 left-3  text-gold/25 text-sm select-none">✦</span>
          <span className="absolute top-3 right-3 text-gold/25 text-sm select-none">✦</span>
          <p className="font-display text-4xl md:text-5xl text-maroon mb-5 leading-snug">{t('shloka')}</p>
          <div className="w-16 h-px bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mb-5" />
          <p className="muted-text font-sans italic">{t('slokaMeaning')}</p>
        </div>

        {/* ── Sacred Texts ─────────────────────────────────────── */}
        <div ref={textsRef} className="reveal mb-24">
          <div className="flex items-center gap-4 mb-10">
            <span className="w-10 h-[2px] bg-gold" />
            <h3 className="font-sans text-xs uppercase tracking-[0.3em] text-gold font-medium">
              {t('textsLabel')}
            </h3>
            <span className="w-10 h-[2px] bg-gold" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {textKeys.map((key, i) => (
              <div
                key={key}
                className="group border border-gold/18 bg-surface p-6 hover:border-gold/50 hover:shadow-glass-hover transition-all duration-300 flex gap-4"
                style={{ transitionDelay: `${i * 0.06}s` }}
              >
                {/* Icon */}
                <div className="text-2xl flex-shrink-0 mt-0.5">{t(`texts.${key}.icon`)}</div>
                <div>
                  <div className="flex items-baseline gap-2 mb-1.5">
                    <h4 className="font-display text-xl text-espresso group-hover:text-maroon transition-colors duration-300" style={{ fontWeight: 600 }}>
                      {t(`texts.${key}.name`)}
                    </h4>
                  </div>
                  <span className="font-sans text-[0.65rem] uppercase tracking-widest text-gold/70 block mb-2">
                    {t(`texts.${key}.period`)}
                  </span>
                  <p className="font-sans text-[0.83rem] text-brown-500 leading-relaxed">
                    {t(`texts.${key}.desc`)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Second Shloka ────────────────────────────────────── */}
        <div
          ref={shloka2Ref}
          className="reveal relative border border-gold/15 bg-gradient-to-l from-maroon-dim to-transparent p-8 md:p-12 text-center mb-24"
        >
          <span className="absolute top-3 left-3  text-gold/20 text-sm select-none">✦</span>
          <span className="absolute top-3 right-3 text-gold/20 text-sm select-none">✦</span>
          <p className="font-display text-3xl md:text-4xl text-maroon mb-4 leading-snug">{t('shloka2')}</p>
          <div className="w-12 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent mx-auto mb-4" />
          <p className="muted-text font-sans italic">{t('shloka2Meaning')}</p>
        </div>

        {/* ── Core Concepts ────────────────────────────────────── */}
        <div ref={conceptRef} className="reveal mb-24">
          <div className="flex items-center gap-4 mb-10">
            <span className="w-10 h-[2px] bg-maroon" />
            <h3 className="font-sans text-xs uppercase tracking-[0.3em] text-maroon font-medium">
              {t('conceptsLabel')}
            </h3>
            <span className="w-10 h-[2px] bg-maroon" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {conceptKeys.map((key, i) => (
              <div
                key={key}
                className="group border border-gold/20 bg-surface p-7 hover:border-maroon/50 hover:shadow-maroon-hover transition-all duration-300"
                style={{ transitionDelay: `${i * 0.07}s` }}
              >
                {/* Sanskrit watermark */}
                <div
                  className="font-display text-gold/10 group-hover:text-maroon/10 transition-colors duration-500 leading-none select-none mb-3"
                  style={{ fontSize: '3.5rem', fontWeight: 700, lineHeight: 1 }}
                  aria-hidden
                >
                  {t(`concepts.${key}.sanskrit`)}
                </div>
                <h3 className="font-display text-2xl md:text-3xl text-espresso group-hover:text-maroon transition-colors duration-300 mb-3" style={{ fontWeight: 600 }}>
                  {t(`concepts.${key}.title`)}
                </h3>
                <p className="font-sans text-[0.85rem] text-brown-600 leading-relaxed">
                  {t(`concepts.${key}.desc`)}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* ── Four Pillars ─────────────────────────────────────── */}
        <div ref={pillarsRef} className="reveal">
          <div className="flex items-center gap-4 mb-10">
            <span className="w-10 h-[2px] bg-saffron" />
            <h3 className="font-sans text-xs uppercase tracking-[0.3em] text-saffron font-medium">
              {t('pillarsLabel')}
            </h3>
            <span className="w-10 h-[2px] bg-saffron" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5">
            {pillarKeys.map((pillar, i) => (
              <div
                key={pillar}
                className="group border border-gold/25 bg-surface p-7 hover:border-saffron/60 hover:shadow-glass-hover transition-all duration-300"
                style={{ transitionDelay: `${i * 0.1}s` }}
              >
                {/* Sanskrit tag */}
                <span className="font-sans text-[0.65rem] uppercase tracking-widest text-saffron/70 block mb-2">
                  {t(`pillars.${pillar}.sanskrit`)}
                </span>
                <h3 className="font-display text-2xl text-gold group-hover:text-saffron transition-colors duration-300 mb-3" style={{ fontWeight: 600 }}>
                  {t(`pillars.${pillar}.title`)}
                </h3>
                <p className="font-sans text-sm text-brown-600 leading-relaxed">
                  {t(`pillars.${pillar}.desc`)}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
