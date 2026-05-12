'use client';

import { useTranslations } from 'next-intl';
import { useReveal } from '@/hooks/useReveal';
import Image from 'next/image';
import { useState } from 'react';

const memberKeys = ['neeraj', 'lokesh', 'nitin', 'suneel', 'ashok', 'jitendra'] as const;

function initials(name: string) {
  return name.split(' ').filter(w => w.length > 2).slice(-2).map(w => w[0]).join('');
}

const photoMap: Record<string, string> = {
  neeraj:   '/team/neeraj.jpeg',
  lokesh:   '/team/lokesh.png',
  nitin:    '/team/nitin.png',
  suneel:   '/team/suneel.jpeg',
  ashok:    '/team/ashok.jpg',
  jitendra: '/team/jitendra.jpg',
};

function MemberAvatar({ memberKey, name }: { memberKey: string; name: string }) {
  const [imgError, setImgError] = useState(false);
  const src = photoMap[memberKey];

  if (src && !imgError) {
    return (
      <div className="w-full aspect-square overflow-hidden mb-0 relative bg-surface">
        <Image
          src={src}
          alt={name}
          fill
          className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
          onError={() => setImgError(true)}
        />
      </div>
    );
  }

  // Fallback: initials block
  return (
    <div className="w-full aspect-square flex items-center justify-center bg-surface border-b border-gold/20 mb-0">
      <span className="font-display text-5xl font-bold text-gold/40">
        {initials(name)}
      </span>
    </div>
  );
}

export default function AboutUs() {
  const t         = useTranslations('About');
  const trustRef  = useReveal();
  const guideRef  = useReveal(0.1);
  const headerRef = useReveal();
  const gridRef   = useReveal(0.05);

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
              <div key={key} className="flex flex-col h-full">
                <div className="w-8 h-[2px] bg-gold/50 mb-5" />
                <p className="font-sans text-[0.95rem] text-brown-600 leading-[1.9] flex-1">{t(key)}</p>
              </div>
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
            <span
              aria-hidden
              className="absolute -right-4 -bottom-6 font-display text-gold/5 select-none pointer-events-none leading-none"
              style={{ fontSize: '14rem', fontWeight: 700 }}
            >ॐ</span>

            <div className="relative z-10 grid md:grid-cols-[auto_1fr] gap-10 items-start">
              {/* Guide photo or initials */}
              <div className="w-56 h-64 flex-shrink-0 overflow-hidden border-2 border-gold/40 relative">
                <GuideAvatar />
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
                className="group border border-gold/20 bg-surface hover:border-maroon/45 hover:shadow-maroon-hover transition-all duration-300 overflow-hidden flex flex-col"
                style={{ transitionDelay: `${i * 0.08}s` }}
              >
                {/* Photo */}
                <MemberAvatar memberKey={key} name={name} />

                {/* Info */}
                <div className="p-7 flex flex-col flex-1">
                  <h3 className="font-display text-2xl text-espresso mb-1" style={{ fontWeight: 600 }}>{name}</h3>
                  <p className="label-text text-saffron mb-1">{t(`members.${key}.role`)}</p>
                  <p className="font-sans text-sm text-gold group-hover:text-maroon transition-colors duration-300 mb-1">
                    {t(`members.${key}.org`)}
                  </p>
                  {key !== 'neeraj' && (
                    <p className="font-sans text-xs text-maroon/70 mb-4 tracking-wide">
                      {t(`members.${key}.omSanatan`)}
                    </p>
                  )}
                  {key === 'neeraj' && <div className="mb-4" />}
                  <div className="h-px w-10 bg-gold/30 group-hover:w-full group-hover:bg-maroon/25 transition-all duration-400 mb-4" />
                  <p className="font-sans text-[0.88rem] text-brown-600 leading-relaxed">
                    {t(`members.${key}.bio`)}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

function GuideAvatar() {
  const [imgError, setImgError] = useState(false);
  if (!imgError) {
    return (
      <Image
        src="/team/guide.avif"
        alt="Pujya Shri Govind Dev Giri Ji Maharaj"
        fill
        className="object-cover object-top"
        onError={() => setImgError(true)}
      />
    );
  }
  return (
    <div className="w-full h-full flex items-center justify-center bg-surface">
      <span className="font-display text-3xl font-bold text-gold">GG</span>
    </div>
  );
}
