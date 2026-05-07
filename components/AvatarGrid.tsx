'use client';

import { useTranslations } from 'next-intl';
import { useReveal } from '@/hooks/useReveal';

const avatarKeys = ['gyana', 'dharma', 'shakti', 'itihasa', 'jeevan', 'artha'] as const;

/* Per-avatar accent colours — all from the design system */
const accentMap = {
  gyana:   { border: 'hover:border-gold/70',    name: 'hover:text-gold',    tag: 'text-gold',    line: 'bg-gold',    num: '01' },
  dharma:  { border: 'hover:border-maroon/60',  name: 'hover:text-maroon',  tag: 'text-maroon',  line: 'bg-maroon',  num: '02' },
  shakti:  { border: 'hover:border-saffron/70', name: 'hover:text-saffron', tag: 'text-saffron', line: 'bg-saffron', num: '03' },
  itihasa: { border: 'hover:border-gold/70',    name: 'hover:text-gold',    tag: 'text-gold',    line: 'bg-gold',    num: '04' },
  jeevan:  { border: 'hover:border-maroon/60',  name: 'hover:text-maroon',  tag: 'text-maroon',  line: 'bg-maroon',  num: '05' },
  artha:   { border: 'hover:border-saffron/70', name: 'hover:text-saffron', tag: 'text-saffron', line: 'bg-saffron', num: '06' },
} as const;

export default function AvatarGrid() {
  const t         = useTranslations('Avatars');
  const headerRef = useReveal();
  const introRef  = useReveal(0.1);
  const gridRef   = useReveal(0.04);

  return (
    <section id="avatars" className="py-32 px-6 bg-surface/50">
      <div className="max-w-6xl mx-auto">

        {/* ── Header ───────────────────────────────────────────── */}
        <div ref={headerRef} className="reveal text-center mb-10">
          <span className="label-text">{t('badge')}</span>
          <h2
            className="heading-lg mt-5 mb-5"
            style={{ fontSize: 'clamp(2.5rem,5vw,4rem)' }}
          >
            {t('title')}
          </h2>
          <p className="muted-text font-display text-xl md:text-2xl font-light max-w-xl mx-auto">
            {t('subtitle')}
          </p>
        </div>

        {/* ── Intro paragraph ──────────────────────────────────── */}
        <div ref={introRef} className="reveal max-w-3xl mx-auto text-center mb-20">
          <p className="font-sans text-brown-500 leading-relaxed text-[0.95rem]">
            {t('intro')}
          </p>
        </div>

        {/* ── Avatar grid ──────────────────────────────────────── */}
        <div
          ref={gridRef}
          className="reveal grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {avatarKeys.map((key, i) => {
            const acc = accentMap[key];
            return (
              <div
                key={key}
                className={`group relative border border-gold/18 bg-bg overflow-hidden
                  hover:-translate-y-1 hover:shadow-maroon-hover transition-all duration-400 cursor-pointer
                  ${acc.border}`}
                style={{ transitionDelay: `${i * 0.07}s` }}
              >
                {/* Sanskrit name — large background watermark */}
                <div
                  aria-hidden
                  className="absolute bottom-0 right-4 font-display font-bold leading-none
                    text-brown-300/10 group-hover:text-brown-300/[0.07] transition-colors duration-500
                    select-none pointer-events-none"
                  style={{ fontSize: '7rem' }}
                >
                  {t(`list.${key}.sanskrit`)}
                </div>

                <div className="relative z-10 p-8 flex flex-col h-full">

                  {/* ── Top row: number + domain badge ─────────── */}
                  <div className="flex items-center justify-between mb-6">
                    <span
                      className={`font-sans text-[0.6rem] font-bold uppercase tracking-[0.25em] ${acc.tag}`}
                    >
                      {acc.num}
                    </span>
                    <span
                      className="font-sans text-[0.6rem] uppercase tracking-widest
                        text-brown-400 bg-surface border border-gold/15 px-2.5 py-1"
                    >
                      {t(`list.${key}.domain`)}
                    </span>
                  </div>

                  {/* ── Icon ────────────────────────────────────── */}
                  <div
                    className="text-5xl mb-5 inline-block transition-transform duration-300
                      group-hover:scale-105 w-14 h-14 flex items-center justify-center
                      bg-surface border border-gold/15"
                  >
                    {t(`list.${key}.icon`)}
                  </div>

                  {/* ── Name + role ─────────────────────────────── */}
                  <h3
                    className={`font-display text-4xl text-espresso mb-1
                      transition-colors duration-300 ${acc.name}`}
                    style={{ fontWeight: 600, lineHeight: 1.05 }}
                  >
                    {t(`list.${key}.name`)}
                  </h3>
                  <p className={`font-sans text-xs uppercase tracking-[0.22em] mb-5 ${acc.tag}`}>
                    {t(`list.${key}.title`)}
                  </p>

                  {/* ── Animated divider ────────────────────────── */}
                  <div
                    className={`h-px w-10 mb-5 transition-all duration-500 group-hover:w-full ${acc.line}`}
                    style={{ opacity: 0.35 }}
                  />

                  {/* ── Description ─────────────────────────────── */}
                  <p className="font-sans text-[0.875rem] text-brown-600 leading-[1.85] mb-6 flex-1">
                    {t(`list.${key}.desc`)}
                  </p>

                  {/* ── Tags ────────────────────────────────────── */}
                  <p className={`font-sans text-[0.72rem] font-medium tracking-wide mb-2 ${acc.tag}`}>
                    {t(`list.${key}.tags`)}
                  </p>

                  {/* ── Source ──────────────────────────────────── */}
                  <p className="font-sans text-[0.68rem] text-brown-400 italic mb-6">
                    {t(`list.${key}.source`)}
                  </p>

                  {/* ── CTA — slides up on hover ─────────────────── */}
                  <div
                    className="flex items-center gap-2
                      opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0
                      transition-all duration-300"
                  >
                    <span className={`font-sans text-xs uppercase tracking-widest ${acc.tag}`}>
                      {t('cta')}
                    </span>
                    <span
                      className={`text-sm transition-transform duration-200
                        group-hover:translate-x-1 ${acc.tag}`}
                    >
                      →
                    </span>
                  </div>

                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
