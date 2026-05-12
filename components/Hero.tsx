'use client';

import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';
import Image from 'next/image';

const statsValues = ['5000+', '108', '6'] as const;
const featuresData = [
  { sanskrit: 'संवादः', roman: 'Saṁvādaḥ', key: 'interaction' },
  { sanskrit: 'श्रुतिः', roman: 'Śrutiḥ',   key: 'knowledge'   },
  { sanskrit: 'प्रज्ञा',  roman: 'Prajñā',   key: 'intelligence'},
  { sanskrit: 'तत्त्वम्', roman: 'Tattvam',  key: 'truth'       },
] as const;

export default function Hero() {
  const t = useTranslations('Hero');
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setStep(1), 150),
      setTimeout(() => setStep(2), 500),
      setTimeout(() => setStep(3), 850),
      setTimeout(() => setStep(4), 1150),
      setTimeout(() => setStep(5), 1450),
      setTimeout(() => setStep(6), 1750),
      setTimeout(() => setStep(7), 2050),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  const cls = (s: number) =>
    `transition-all duration-700 ease-out ${step >= s ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`;

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col text-center px-6 pt-28 overflow-hidden"
      style={{
        background: `
          radial-gradient(ellipse 90% 55% at 50% -5%, rgba(197,155,39,0.15) 0%, transparent 60%),
          radial-gradient(ellipse 60% 40% at 80% 80%, rgba(139,26,26,0.08) 0%, transparent 55%),
          radial-gradient(ellipse 60% 40% at 20% 90%, rgba(228,91,26,0.06) 0%, transparent 55%),
          #FDFBF7
        `,
      }}
    >

      {/* ── OM image watermark ────────────────────────────── */}
      <div
        aria-hidden
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
        style={{ zIndex: 0 }}
      >
        <div style={{ width: 'clamp(320px, 55vw, 680px)', opacity: 0.06, position: 'relative', aspectRatio: '1' }}>
          <Image
            src="/om.png"
            alt=""
            fill
            className="object-contain"
            priority
          />
        </div>
      </div>

      {/* ── Background geometry ───────────────────────────── */}
      <svg
        aria-hidden
        className="absolute inset-0 w-full h-full pointer-events-none select-none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
      >
        {[340, 500, 660, 820, 980].map((r, i) => (
          <circle
            key={r}
            cx="50%" cy="50%"
            r={r}
            fill="none"
            stroke="rgba(197,155,39,0.06)"
            strokeWidth="1"
            style={{ opacity: 1 - i * 0.15 }}
          />
        ))}
        {/* Diagonal lines */}
        <line x1="0" y1="0" x2="100%" y2="100%" stroke="rgba(197,155,39,0.03)" strokeWidth="1" />
        <line x1="100%" y1="0" x2="0" y2="100%" stroke="rgba(197,155,39,0.03)" strokeWidth="1" />
        {/* Corner ornaments */}
        <path d="M 0 120 L 60 120 M 0 120 L 0 180" stroke="rgba(197,155,39,0.22)" strokeWidth="1.5" fill="none" />
        <path d="M 100% 120 L calc(100% - 60px) 120 M 100% 120 L 100% 180" stroke="rgba(197,155,39,0.22)" strokeWidth="1.5" fill="none" />
        <path d="M 0 calc(100% - 80px) L 60 calc(100% - 80px) M 0 calc(100% - 80px) L 0 calc(100% - 140px)" stroke="rgba(197,155,39,0.12)" strokeWidth="1" fill="none" />
        <path d="M 100% calc(100% - 80px) L calc(100% - 60px) calc(100% - 80px) M 100% calc(100% - 80px) L 100% calc(100% - 140px)" stroke="rgba(197,155,39,0.12)" strokeWidth="1" fill="none" />
      </svg>

      {/* ── Floating Sanskrit letters ──────────────────────── */}
      {[
        { char: 'धर्म', top: '18%', left: '6%',  size: '1.1rem', opacity: 0.12, delay: '0s'    },
        { char: 'सत्य', top: '30%', right: '5%', size: '1rem',   opacity: 0.10, delay: '0.5s'  },
        { char: 'ज्ञान', top: '62%', left: '4%',  size: '1rem',   opacity: 0.10, delay: '1s'    },
        { char: 'शांति', top: '72%', right: '6%', size: '1rem',   opacity: 0.09, delay: '1.5s'  },
        { char: '✦',   top: '20%', right: '12%', size: '1.2rem', opacity: 0.18, delay: '0.3s'  },
        { char: '✦',   top: '75%', left: '10%',  size: '0.9rem', opacity: 0.15, delay: '0.8s'  },
      ].map((f, i) => (
        <div
          key={i}
          aria-hidden
          className="absolute pointer-events-none select-none font-display font-bold text-maroon hidden md:block"
          style={{
            top: f.top, left: (f as any).left, right: (f as any).right,
            fontSize: f.size, opacity: f.opacity,
            animation: `pulse 4s ease-in-out ${f.delay} infinite`,
          }}
        >
          {f.char}
        </div>
      ))}

      {/* Floating dot clusters */}
      <div className="absolute bottom-24 left-10 flex gap-2.5 pointer-events-none opacity-30">
        {[0,1,2,3].map(i => (
          <div key={i} className="orb-round bg-gold"
            style={{ width:'5px', height:'5px', animation:`pulse 3s ease-in-out ${i*0.4}s infinite` }} />
        ))}
      </div>
      <div className="absolute bottom-28 right-10 flex gap-2.5 pointer-events-none opacity-25">
        {[0,1,2,3].map(i => (
          <div key={i} className="orb-round bg-saffron"
            style={{ width:'4px', height:'4px', animation:`pulse 3.5s ease-in-out ${i*0.35}s infinite` }} />
        ))}
      </div>

      {/* ── Content ──────────────────────────────────────────── */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center w-full max-w-5xl mx-auto">

        {/* Badge */}
        <div className={`${cls(1)} mb-6`}>
          <span
            className="inline-flex items-center gap-2 font-sans text-[0.68rem] uppercase tracking-[0.25em] text-maroon/80 border border-maroon/20 px-4 py-2 bg-maroon/[0.04]"
          >
            {t('badge')}
          </span>
        </div>

        {/* Main title */}
        <div className={`${cls(2)} w-full`}>
          <h1 className="w-full">
            <span
              className="block font-display font-light text-espresso leading-[1.05]"
              style={{ fontSize: 'clamp(2.6rem, 6.5vw, 5.5rem)' }}
            >
              {t('welcomeTo')}
            </span>
            <span
              className="block font-display italic font-bold leading-[0.95] mt-1"
              style={{
                fontSize: 'clamp(3rem, 8vw, 8rem)',
                background: 'linear-gradient(135deg, #6B1010 0%, #C0393A 30%, #8B1A1A 60%, #5C1010 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              {t('brandName')}
            </span>
          </h1>
        </div>


        {/* Gold divider */}
        <div className={`${cls(3)} my-7 flex items-center gap-4 w-full max-w-sm`}>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent to-gold/50" />
          <span className="font-display text-gold/70 text-base">✦</span>
          <div className="flex-1 h-px bg-gradient-to-l from-transparent to-gold/50" />
        </div>

        {/* Animated marquee text */}
        <div className="hero-marquee-wrap overflow-hidden w-full max-w-2xl mb-6">
          <p className="hero-marquee-text font-display text-maroon text-center"
            style={{ fontSize: 'clamp(1.2rem, 2.8vw, 1.75rem)', fontWeight: 600, letterSpacing: '0.04em' }}>
            राष्ट्र का गौरव सनातन
          </p>
        </div>

        {/* Subtitle */}
        <p
          className={`${cls(3)} font-display font-light text-brown-600 max-w-2xl leading-relaxed`}
          style={{ fontSize: 'clamp(1.1rem, 2.3vw, 1.45rem)' }}
        >
          {t('subtitle')}
        </p>

        {/* Feature pills */}
        <div className={`${cls(4)} flex flex-wrap items-center justify-center gap-3 mt-8`}>
          {featuresData.map(({ sanskrit, roman, key }) => (
            <span
              key={roman}
              className="inline-flex flex-col items-center font-sans border border-gold/25 px-5 py-2.5 bg-white/60 text-center"
            >
              <span className="font-display text-maroon text-base leading-tight" style={{ fontWeight: 600 }}>
                {sanskrit}
              </span>
              <span className="text-[0.6rem] tracking-[0.15em] text-gold/80 italic mt-0.5">{roman}</span>
              <span className="text-[0.58rem] uppercase tracking-[0.2em] text-brown-400 mt-0.5">{t(`features.${key}`)}</span>
            </span>
          ))}
        </div>

        {/* CTA button */}
        <div className={`${cls(5)} mt-8`}>
          <button
            onClick={() => document.getElementById('dharma')?.scrollIntoView({ behavior: 'smooth' })}
            className="group relative overflow-hidden font-sans text-xs uppercase tracking-[0.25em] px-10 py-4 text-white transition-all duration-300"
            style={{ background: 'linear-gradient(135deg, #8B1A1A, #C0393A)' }}
          >
            <span className="absolute inset-0 bg-gold translate-y-[100%] group-hover:translate-y-0 transition-transform duration-300 ease-in-out z-0" />
            <span className="relative z-10 group-hover:text-espresso transition-colors duration-300">
              {t('cta')}
            </span>
          </button>
        </div>

        {/* Stats strip */}
        <div className={`${cls(6)} w-full max-w-2xl mt-12`}>
          <div className="w-full h-px bg-gradient-to-r from-transparent via-gold/25 to-transparent mb-8" />
          <div className="grid grid-cols-3 gap-4">
            {statsValues.map((value, i) => (
              <div key={value} className="flex flex-col items-center gap-1.5">
                <span
                  className="font-display text-maroon leading-none"
                  style={{ fontSize: 'clamp(2.8rem, 6vw, 5rem)', fontWeight: 700 }}
                >
                  {value}
                </span>
                <span className="font-sans text-[0.75rem] uppercase tracking-[0.2em] text-brown-400">
                  {t(`stats.${['years', 'texts', 'guides'][i]}`)}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>

    </section>
  );
}
