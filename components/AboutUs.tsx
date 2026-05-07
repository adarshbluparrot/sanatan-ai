'use client';

import { useTranslations } from 'next-intl';
import { useReveal } from '@/hooks/useReveal';

const memberKeys = ['neeraj', 'lokesh', 'nitin', 'suneel', 'ashok'] as const;

function initials(name: string) {
  return name.split(' ').filter(w => w.length > 2).slice(-2).map(w => w[0]).join('');
}

export default function AboutUs() {
  const t = useTranslations('About');
  const headerRef = useReveal();
  const gridRef   = useReveal(0.05);

  return (
    <section id="about" className="py-32 px-6 bg-bg">
      <div className="max-w-6xl mx-auto">

        <div ref={headerRef} className="reveal text-center mb-20">
          <span className="label-text">{t('badge')}</span>
          <h2 className="heading-lg mt-5 mb-5" style={{ fontSize:'clamp(2.5rem,5vw,4rem)' }}>
            {t('title')}
          </h2>
          <p className="muted-text font-display text-xl md:text-2xl font-light max-w-2xl mx-auto">
            {t('subtitle')}
          </p>
        </div>

        <div ref={gridRef} className="reveal grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {memberKeys.map((key, i) => {
            const name = t(`members.${key}.name`);
            return (
              <div
                key={key}
                className="group border border-gold/20 bg-surface p-9 hover:border-maroon/45 hover:shadow-maroon-hover transition-all duration-300"
                style={{ transitionDelay:`${i * 0.08}s` }}
              >
                <div className="w-16 h-16 border border-gold/45 group-hover:border-maroon flex items-center justify-center mb-7 transition-colors duration-300">
                  <span className="font-display text-2xl font-bold text-gold group-hover:text-maroon transition-colors duration-300">
                    {initials(name)}
                  </span>
                </div>

                <h3 className="font-display text-2xl text-espresso mb-1" style={{ fontWeight:600 }}>{name}</h3>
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
