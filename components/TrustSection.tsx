'use client';

import { useTranslations } from 'next-intl';
import { useEffect, useRef, useState } from 'react';
import { useReveal } from '@/hooks/useReveal';

const statKeys = ['years', 'texts', 'languages', 'zero'] as const;

/** Animate a number from 0 to target over ~1.2s once triggered */
function AnimatedStat({ value, isMaroon }: { value: string; isMaroon: boolean }) {
  const [display, setDisplay] = useState('0');
  const ref = useRef<HTMLParagraphElement>(null);
  const triggered = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !triggered.current) {
        triggered.current = true;
        const numMatch = value.match(/\d[\d,]*/);
        if (!numMatch) { setDisplay(value); return; }
        const target = parseInt(numMatch[0].replace(/,/g, ''), 10);
        const suffix = value.replace(numMatch[0], '');
        const duration = 1200;
        const startTime = performance.now();
        const animate = (now: number) => {
          const elapsed = now - startTime;
          const progress = Math.min(elapsed / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
          const current = Math.floor(eased * target);
          setDisplay(current.toLocaleString() + suffix);
          if (progress < 1) requestAnimationFrame(animate);
        };
        requestAnimationFrame(animate);
        observer.unobserve(el);
      }
    }, { threshold: 0.5 });
    observer.observe(el);
    return () => observer.disconnect();
  }, [value]);

  return (
    <p
      ref={ref}
      className={`font-display font-bold leading-none ${isMaroon ? 'text-maroon' : 'text-gold'}`}
      style={{ fontSize: 'clamp(2.8rem,5.5vw,4.2rem)' }}
    >
      {display}
    </p>
  );
}

export default function TrustSection() {
  const t = useTranslations('Trust');
  const headerRef = useReveal();

  return (
    <section id="trust" className="py-32 px-6 bg-surface/50">
      <div className="max-w-5xl mx-auto text-center">

        <div ref={headerRef} className="reveal">
          <span className="label-text">{t('badge')}</span>
          <h2 className="heading-lg mt-5 mb-20" style={{ fontSize:'clamp(2.5rem,5vw,4rem)' }}>
            {t('title')}
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-gold/20 border border-gold/20">
          {statKeys.map((key) => (
            <div key={key} className="py-14 px-4 flex flex-col items-center gap-3 bg-bg hover:bg-surface transition-colors duration-300 group">
              <AnimatedStat value={t(`stats.${key}.value`)} isMaroon={key === 'zero'} />
              <div className="w-8 h-px bg-gold/35 group-hover:w-14 transition-all duration-300" />
              <p className="font-sans text-[0.7rem] uppercase tracking-widest text-brown-500">
                {t(`stats.${key}.label`)}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
