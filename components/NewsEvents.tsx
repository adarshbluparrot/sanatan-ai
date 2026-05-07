'use client';

import { useTranslations } from 'next-intl';
import { useReveal } from '@/hooks/useReveal';

export default function NewsEvents() {
  const t = useTranslations('NewsEvents');
  const newsKeys  = ['n1', 'n2', 'n3'] as const;
  const eventKeys = ['e1', 'e2', 'e3'] as const;
  const headerRef = useReveal();
  const newsRef   = useReveal(0.1);
  const eventRef  = useReveal(0.1);

  return (
    <section id="news" className="py-32 px-6 bg-surface/50">
      <div className="max-w-6xl mx-auto">

        <div ref={headerRef} className="reveal text-center mb-20">
          <span className="label-text text-maroon">{t('badge')}</span>
          <h2 className="heading-lg mt-5 mb-5" style={{ fontSize:'clamp(2.5rem,5vw,4rem)' }}>
            {t('title')}
          </h2>
          <p className="muted-text font-display text-xl font-light max-w-xl mx-auto">{t('subtitle')}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

          {/* News */}
          <div ref={newsRef} className="reveal">
            <div className="flex items-center gap-3 mb-10">
              <span className="w-10 h-[2px] bg-maroon" />
              <h3 className="font-sans text-xs uppercase tracking-[0.3em] text-maroon font-medium">{t('newsLabel')}</h3>
            </div>
            <div className="flex flex-col divide-y divide-gold/12">
              {newsKeys.map((key) => (
                <article key={key} className="group py-8 hover:pl-3 transition-all duration-300 cursor-pointer">
                  <span className="label-text text-gold/65 block mb-3">{t(`news.${key}.date`)}</span>
                  <h4 className="font-display text-2xl md:text-3xl text-espresso group-hover:text-maroon transition-colors duration-300 mb-3 leading-snug" style={{ fontWeight:600 }}>
                    {t(`news.${key}.title`)}
                  </h4>
                  <p className="font-sans text-[0.9rem] text-brown-500 leading-relaxed">
                    {t(`news.${key}.desc`)}
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* Events */}
          <div ref={eventRef} className="reveal reveal-delay-2">
            <div className="flex items-center gap-3 mb-10">
              <span className="w-10 h-[2px] bg-gold" />
              <h3 className="font-sans text-xs uppercase tracking-[0.3em] text-gold font-medium">{t('eventsLabel')}</h3>
            </div>
            <div className="flex flex-col gap-5">
              {eventKeys.map((key) => (
                <div
                  key={key}
                  className="group relative border border-gold/18 bg-bg p-7 hover:border-maroon/45 hover:shadow-maroon-hover transition-all duration-300 overflow-hidden"
                >
                  <div className="pl-0">
                    <div className="flex items-center justify-between mb-4">
                      <span className="label-text text-maroon">{t(`events.${key}.date`)}</span>
                      <span className="font-sans text-xs text-gold bg-gold/10 px-3 py-1">
                        {t(`events.${key}.type`)}
                      </span>
                    </div>
                    <h4 className="font-display text-2xl text-espresso group-hover:text-maroon transition-colors duration-300 mb-2" style={{ fontWeight:600 }}>
                      {t(`events.${key}.title`)}
                    </h4>
                    <p className="font-sans text-sm text-brown-400 mb-3">{t(`events.${key}.location`)}</p>
                    <p className="font-sans text-[0.88rem] text-brown-600 leading-relaxed">{t(`events.${key}.desc`)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
