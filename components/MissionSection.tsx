'use client';

import { useTranslations } from 'next-intl';
import { useReveal } from '@/hooks/useReveal';

const cards = [
  { key: 'mission',    accent: 'saffron', num: '01', sanskrit: 'लक्ष्य' },
  { key: 'vision',     accent: 'gold',    num: '02', sanskrit: 'दृष्टि' },
  { key: 'belief',     accent: 'maroon',  num: '03', sanskrit: 'आस्था'  },
  { key: 'commitment', accent: 'gold',    num: '04', sanskrit: 'संकल्प' },
] as const;

const accentStyles = {
  saffron: { bar: 'from-saffron/80 to-transparent', label: 'text-saffron', heading: 'group-hover:text-saffron', border: 'hover:border-saffron/50' },
  gold:    { bar: 'from-gold to-transparent',       label: 'text-gold',    heading: 'group-hover:text-gold',    border: 'hover:border-gold/60'    },
  maroon:  { bar: 'from-maroon to-transparent',     label: 'text-maroon',  heading: 'group-hover:text-maroon',  border: 'hover:border-maroon/50'  },
};

export default function MissionSection() {
  const t         = useTranslations('Mission');
  const headerRef = useReveal();
  const gridRef   = useReveal(0.05);

  return (
    <section id="mission" className="py-32 px-6 bg-bg">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div ref={headerRef} className="reveal text-center mb-6">
          <span className="label-text">{t('badge')}</span>
          <h2 className="heading-lg mt-5" style={{ fontSize: 'clamp(2.5rem,5vw,4rem)' }}>
            {t('title')}
          </h2>
        </div>

        {/* Thin gold rule */}
        <div className="w-16 h-px bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mb-20" />

        {/* Cards */}
        <div ref={gridRef} className="reveal grid grid-cols-1 md:grid-cols-2 gap-6">
          {cards.map(({ key, accent, num, sanskrit }) => {
            const s = accentStyles[accent];
            return (
              <div
                key={key}
                className={`group relative border border-gold/20 bg-surface overflow-hidden p-10 md:p-12
                  hover:shadow-glass-hover transition-all duration-400 ${s.border}`}
              >
                {/* Sanskrit watermark */}
                <span
                  className="absolute -bottom-3 -right-1 font-display font-bold leading-none select-none pointer-events-none"
                  style={{ fontSize: '7rem', color: 'rgba(197,155,39,0.06)' }}
                >
                  {sanskrit}
                </span>

                {/* Top row: number + accent line */}
                <div className="flex items-center gap-3 mb-8">
                  <span className={`font-sans text-[0.65rem] font-semibold uppercase tracking-[0.25em] ${s.label}`}>
                    {num}
                  </span>
                  <div className={`flex-1 h-px bg-gradient-to-r ${s.bar} opacity-40`} />
                </div>

                {/* Heading */}
                <h3
                  className={`font-display text-3xl md:text-4xl text-espresso ${s.heading} transition-colors duration-300 mb-5 relative z-10`}
                  style={{ fontWeight: 600, lineHeight: 1.15 }}
                >
                  {t(`cards.${key}.title`)}
                </h3>

                {/* Divider */}
                <div className={`h-px w-10 mb-5 bg-gradient-to-r ${s.bar} opacity-50`} />

                {/* Body */}
                <p className="font-sans text-brown-600 leading-relaxed text-[0.95rem] relative z-10">
                  {t(`cards.${key}.desc`)}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
