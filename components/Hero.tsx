'use client';

import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';
import VoiceOrb from './VoiceOrb';

const stats = [
  { value: '5000+', label: 'Years of Wisdom' },
  { value: '108',   label: 'Sacred Texts' },
  { value: '6',     label: 'AI Guides' },
] as const;

const tags = [
  { icon: '🎙', text: 'Voice-First Intelligence' },
  { icon: '✦',  text: 'Zero Hallucination' },
  { icon: '📜', text: 'Ancient Wisdom, Modern Form' },
] as const;

export default function Hero() {
  const t = useTranslations('Hero');
  const [step, setStep]         = useState(0);
  const [orbActive, setOrbActive] = useState(false);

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
          radial-gradient(ellipse 90% 55% at 50% -5%, rgba(197,155,39,0.13) 0%, transparent 60%),
          radial-gradient(ellipse 60% 40% at 80% 80%, rgba(139,26,26,0.06) 0%, transparent 55%),
          radial-gradient(ellipse 60% 40% at 20% 90%, rgba(228,91,26,0.05) 0%, transparent 55%),
          #FDFBF7
        `,
      }}
    >

      {/* ── Background: faint mandala / geometry ─────────────── */}
      <svg
        aria-hidden
        className="absolute inset-0 w-full h-full pointer-events-none select-none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
      >
        {/* Concentric rings centred at top */}
        {[340, 480, 620, 760, 900].map((r, i) => (
          <circle
            key={r}
            cx="50%" cy="0"
            r={r}
            fill="none"
            stroke="rgba(197,155,39,0.07)"
            strokeWidth="1"
            style={{ opacity: 1 - i * 0.15 }}
          />
        ))}
        {/* Subtle cross-hair lines through centre */}
        <line x1="50%" y1="0" x2="50%" y2="100%" stroke="rgba(197,155,39,0.04)" strokeWidth="1" />
        <line x1="0" y1="40%" x2="100%" y2="40%" stroke="rgba(197,155,39,0.04)" strokeWidth="1" />
        {/* Corner ornament — top left */}
        <path d="M 0 120 L 60 120 M 0 120 L 0 180" stroke="rgba(197,155,39,0.18)" strokeWidth="1.5" fill="none" />
        {/* Corner ornament — top right */}
        <path d="M 100% 120 L calc(100% - 60px) 120 M 100% 120 L 100% 180" stroke="rgba(197,155,39,0.18)" strokeWidth="1.5" fill="none" />
      </svg>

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
      {/* Side accent lines */}
      <div className="absolute left-0 top-1/3 h-32 w-px bg-gradient-to-b from-transparent via-gold/20 to-transparent pointer-events-none" />
      <div className="absolute right-0 top-1/3 h-32 w-px bg-gradient-to-b from-transparent via-gold/20 to-transparent pointer-events-none" />

      {/* ── Content ──────────────────────────────────────────── */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center w-full max-w-5xl mx-auto gap-0">


        {/* Main title */}
        <div className={`${cls(2)} w-full`}>
          <h1 className="w-full">
            <span
              className="block font-display font-light text-espresso leading-[1.05]"
              style={{ fontSize: 'clamp(2.6rem, 6.5vw, 5.5rem)' }}
            >
              Welcome to
            </span>
            <span
              className="block font-display italic font-bold leading-[0.95] mt-1"
              style={{
                fontSize: 'clamp(4rem, 11vw, 9.5rem)',
                background: 'linear-gradient(135deg, #6B1010 0%, #C0393A 30%, #8B1A1A 60%, #5C1010 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Sanatan AI
            </span>
          </h1>
        </div>

        {/* Gold divider */}
        <div className={`${cls(3)} my-7 flex items-center gap-4 w-full max-w-sm`}>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent to-gold/50" />
          <span className="font-display text-gold/70 text-base">✦</span>
          <div className="flex-1 h-px bg-gradient-to-l from-transparent to-gold/50" />
        </div>

        {/* Subtitle */}
        <p
          className={`${cls(3)} font-display font-light text-brown-600 max-w-2xl leading-relaxed`}
          style={{ fontSize: 'clamp(1.1rem, 2.3vw, 1.45rem)' }}
        >
          {t('subtitle')}
        </p>

        {/* Voice Orb */}
        <div className={`${cls(4)} mt-12 mb-2`}>
          <VoiceOrb onActiveChange={setOrbActive} />
        </div>

        {/* Stats strip — hidden while orb is active */}
        <div
          className={`${cls(5)} w-full max-w-2xl mt-10 transition-opacity duration-500 ${orbActive ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
        >
          {/* Thin rule */}
          <div className="w-full h-px bg-gradient-to-r from-transparent via-gold/25 to-transparent mb-6" />
          <div className="grid grid-cols-3 gap-4">
            {stats.map(({ value, label }) => (
              <div key={label} className="flex flex-col items-center gap-1">
                <span
                  className="font-display text-maroon leading-none"
                  style={{ fontSize: 'clamp(1.4rem, 3vw, 2rem)', fontWeight: 700 }}
                >
                  {value}
                </span>
                <span className="font-sans text-[0.62rem] uppercase tracking-[0.2em] text-brown-400">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* ── Scroll indicator ─────────────────────────────────── */}
      <div
        className={`${cls(7)} relative z-10 flex flex-col items-center gap-2.5 pb-10 pt-6
          transition-opacity duration-300 ${orbActive ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
      >
        <span className="font-sans text-[0.58rem] uppercase tracking-[0.38em] text-brown-400">
          {t('scroll')}
        </span>
        <svg width="14" height="22" viewBox="0 0 14 22" fill="none" className="animate-bounce">
          <path
            d="M7 1 L7 18 M1 12 L7 18 L13 12"
            stroke="rgba(197,155,39,0.5)"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

    </section>
  );
}
