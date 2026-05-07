'use client';

import { useTranslations } from 'next-intl';
import { useReveal } from '@/hooks/useReveal';

const memberKeys = ['neeraj', 'lokesh', 'nitin', 'suneel', 'ashok'] as const;

function initials(name: string) {
  return name.split(' ').filter(w => w.length > 2).slice(-2).map(w => w[0]).join('');
}

export default function AboutUs() {
  const t           = useTranslations('About');
  const trustRef    = useReveal();
  const guideRef    = useReveal(0.1);
  const servicesRef = useReveal(0.1);
  const headerRef   = useReveal();
  const gridRef     = useReveal(0.05);

  return (
    <section id="about" className="py-32 px-6 bg-bg">
      <div className="max-w-6xl mx-auto">

        {/* ── Trust intro ──────────────────────────────────────── */}
        <div ref={trustRef} className="reveal mb-24">
          <div className="text-center mb-14">
            <span className="label-text text-saffron">{t('trustBadge')}</span>
            <h2 className="heading-lg mt-5 mb-0" style={{ fontSize: 'clamp(2rem,4.5vw,3.5rem)' }}>
              {t('trustTitle')}
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-10 mb-0">
            {(['trustDesc1', 'trustDesc2', 'trustDesc3'] as const).map(key => (
              <p key={key} className="body-text text-[0.95rem] leading-[1.9]">{t(key)}</p>
            ))}
          </div>
        </div>

        {/* ── Spiritual Guide ───────────────────────────────────── */}
        <div ref={guideRef} className="reveal mb-24">
          <div className="flex items-center gap-4 mb-10">
            <span className="w-10 h-[2px] bg-gold" />
            <h3 className="font-sans text-xs uppercase tracking-[0.3em] text-gold font-medium">{t('guideLabel')}</h3>
            <span className="w-10 h-[2px] bg-gold" />
          </div>

          <div className="border border-gold/25 bg-surface p-10 md:p-14 relative overflow-hidden">
            {/* Large ॐ watermark */}
            <span
              aria-hidden
              className="absolute -right-4 -bottom-6 font-display text-gold/5 select-none pointer-events-none leading-none"
              style={{ fontSize: '14rem', fontWeight: 700 }}
            >ॐ</span>

            <div className="relative z-10 grid md:grid-cols-[auto_1fr] gap-10 items-start">
              {/* Avatar */}
              <div className="w-20 h-20 border-2 border-gold/50 flex items-center justify-center flex-shrink-0">
                <span className="font-display text-3xl font-bold text-gold">GG</span>
              </div>

              <div>
                <span className="font-sans text-[0.62rem] uppercase tracking-[0.22em] text-gold block mb-2">
                  {t('guideLabel')}
                </span>
                <h3 className="font-display text-3xl md:text-4xl text-espresso mb-1" style={{ fontWeight: 600 }}>
                  {t('guideName')}
                </h3>
                <p className="font-sans text-sm text-saffron mb-6 tracking-wide">{t('guideRole')}</p>
                <div className="h-px w-16 bg-gold/30 mb-6" />
                <p className="font-sans text-[0.95rem] text-brown-600 leading-relaxed max-w-2xl">
                  {t('guideBio')}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ── Services + Contact ───────────────────────────────── */}
        <div ref={servicesRef} className="reveal mb-24 grid md:grid-cols-2 gap-8">

          {/* Services */}
          <div className="border border-gold/20 bg-surface p-8">
            <span className="font-sans text-[0.62rem] uppercase tracking-[0.22em] text-saffron block mb-5">
              {t('servicesLabel')}
            </span>
            <div className="flex flex-col gap-3 mb-5">
              {(['service1', 'service2'] as const).map(key => (
                <div key={key} className="flex items-center gap-3">
                  <span className="w-1.5 h-1.5 bg-gold rounded-full flex-shrink-0" />
                  <span className="font-display text-xl text-espresso" style={{ fontWeight: 600 }}>
                    {t(key)}
                  </span>
                </div>
              ))}
            </div>
            <div className="h-px bg-gold/15 mb-5" />
            <p className="font-sans text-[0.88rem] text-brown-500 leading-relaxed">{t('servicesDesc')}</p>
          </div>

          {/* Contact */}
          <div className="border border-gold/20 bg-surface p-8">
            <span className="font-sans text-[0.62rem] uppercase tracking-[0.22em] text-gold block mb-5">
              {t('contactLabel')}
            </span>

            <div className="flex flex-col gap-4">
              {/* Phones */}
              <div>
                <span className="font-sans text-[0.6rem] uppercase tracking-widest text-brown-400 block mb-2">📞 Phone</span>
                <a href={`tel:${t('phone1').replace(/\s/g,'')}`}
                  className="font-sans text-espresso text-[0.95rem] hover:text-gold transition-colors block mb-1">
                  {t('phone1')}
                </a>
                <a href={`tel:${t('phone2').replace(/\s/g,'')}`}
                  className="font-sans text-espresso text-[0.95rem] hover:text-gold transition-colors block">
                  {t('phone2')}
                </a>
              </div>

              <div className="h-px bg-gold/12" />

              {/* Emails */}
              <div>
                <span className="font-sans text-[0.6rem] uppercase tracking-widest text-brown-400 block mb-2">📧 Email</span>
                <a href={`mailto:${t('email1')}`}
                  className="font-sans text-espresso text-[0.88rem] hover:text-gold transition-colors block mb-1 break-all">
                  {t('email1')}
                </a>
                <a href={`mailto:${t('email2')}`}
                  className="font-sans text-espresso text-[0.88rem] hover:text-gold transition-colors block break-all">
                  {t('email2')}
                </a>
              </div>

              <div className="h-px bg-gold/12" />

              {/* Hashtags */}
              <div className="flex gap-3 flex-wrap">
                {['#OmSanatan', '#SwamiGovindaDevGiri'].map(tag => (
                  <span key={tag} className="font-sans text-[0.72rem] text-gold/70 tracking-wide">{tag}</span>
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* ── Team header ───────────────────────────────────────── */}
        <div ref={headerRef} className="reveal text-center mb-16">
          <span className="label-text">{t('badge')}</span>
          <h2 className="heading-lg mt-5 mb-5" style={{ fontSize: 'clamp(2.5rem,5vw,4rem)' }}>
            {t('title')}
          </h2>
          <p className="muted-text font-display text-xl md:text-2xl font-light max-w-2xl mx-auto">
            {t('subtitle')}
          </p>
        </div>

        {/* ── Team grid ─────────────────────────────────────────── */}
        <div ref={gridRef} className="reveal grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {memberKeys.map((key, i) => {
            const name = t(`members.${key}.name`);
            return (
              <div
                key={key}
                className="group border border-gold/20 bg-surface p-9 hover:border-maroon/45 hover:shadow-maroon-hover transition-all duration-300"
                style={{ transitionDelay: `${i * 0.08}s` }}
              >
                <div className="w-16 h-16 border border-gold/45 group-hover:border-maroon flex items-center justify-center mb-7 transition-colors duration-300">
                  <span className="font-display text-2xl font-bold text-gold group-hover:text-maroon transition-colors duration-300">
                    {initials(name)}
                  </span>
                </div>

                <h3 className="font-display text-2xl text-espresso mb-1" style={{ fontWeight: 600 }}>{name}</h3>
                <p className="label-text text-saffron mb-1">{t(`members.${key}.role`)}</p>
                <p className="font-sans text-sm text-gold group-hover:text-maroon transition-colors duration-300 mb-5">
                  {t(`members.${key}.org`)}
                </p>

                <div className="h-px w-10 bg-gold/30 group-hover:w-full group-hover:bg-maroon/25 transition-all duration-400 mb-5" />

                <p className="font-sans text-[0.9rem] text-brown-600 leading-relaxed">
                  {t(`members.${key}.bio`)}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
