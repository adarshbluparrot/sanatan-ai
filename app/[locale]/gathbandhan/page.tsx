import { getTranslations } from 'next-intl/server';
import NavBar from '@/components/NavBar';
import Footer from '@/components/Footer';
import GathbandhanForm from '@/components/GathbandhanForm';

export default async function GathbandhanPage() {
  const t = await getTranslations('GathbandhanPage');

  const steps = [
    { num: '०१', title: t('step1Title'), sub: t('step1Sub'), desc: t('step1Desc') },
    { num: '०२', title: t('step2Title'), sub: t('step2Sub'), desc: t('step2Desc') },
    { num: '०३', title: t('step3Title'), sub: t('step3Sub'), desc: t('step3Desc') },
  ];

  return (
    <main className="min-h-screen bg-bg">
      <NavBar />

      {/* Hero banner */}
      <div
        className="pt-32 pb-16 px-6 text-center relative overflow-hidden"
        style={{
          background: `
            radial-gradient(ellipse 80% 50% at 50% -10%, rgba(197,155,39,0.13) 0%, transparent 60%),
            radial-gradient(ellipse 50% 40% at 80% 90%, rgba(139,26,26,0.07) 0%, transparent 55%),
            #FDFBF7
          `,
        }}
      >
        {/* Decorative OM watermark */}
        <div
          aria-hidden
          className="absolute inset-0 flex items-center justify-center pointer-events-none select-none opacity-[0.04]"
        >
          <span className="font-display text-maroon" style={{ fontSize: 'clamp(16rem, 40vw, 32rem)' }}>ॐ</span>
        </div>

        <div className="relative z-10 max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-2 font-sans text-[0.68rem] uppercase tracking-[0.25em] text-maroon/80 border border-maroon/20 px-4 py-2 bg-maroon/[0.04] mb-6">
            {t('badge')}
          </span>

          <h1 className="font-display text-espresso leading-tight mb-4" style={{ fontSize: 'clamp(2.4rem, 6vw, 4.5rem)' }}>
            {t('title')}
          </h1>
          <p className="font-display italic text-maroon/70 mb-2" style={{ fontSize: 'clamp(1.3rem, 3vw, 2rem)' }}>
            Sanatan Gathbandhan
          </p>

          <div className="w-24 h-px bg-gradient-to-r from-transparent via-gold to-transparent mx-auto my-6" />

          <p className="font-display font-light text-brown-600 max-w-2xl mx-auto leading-relaxed" style={{ fontSize: 'clamp(1rem, 2vw, 1.25rem)' }}>
            {t('subtitle')}
          </p>

          <p className="font-display italic text-maroon/50 mt-6 text-sm">
            {t('shloka')} — {t('shlokaMeaning')}
          </p>
        </div>
      </div>

      {/* How it works — 3 pillars */}
      <div className="py-12 px-6 border-y border-gold/15 bg-gradient-to-r from-amber-50/30 via-white/0 to-amber-50/30">
        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8 text-center">
          {steps.map(p => (
            <div key={p.num} className="flex flex-col items-center gap-3">
              <span className="font-display text-4xl text-gold/60">{p.num}</span>
              <div className="w-8 h-px bg-gold/30" />
              <h3 className="font-display text-lg text-espresso">{p.title}</h3>
              <p className="font-sans text-xs uppercase tracking-widest text-maroon/50">{p.sub}</p>
              <p className="font-sans text-sm text-brown-400 leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Form section */}
      <div className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="font-display text-2xl md:text-3xl text-espresso mb-3">
              {t('formTitle')}
            </h2>
            <p className="font-sans text-sm text-brown-400">
              {t('formSubtitle')}
            </p>
          </div>
          <GathbandhanForm />
        </div>
      </div>

      <Footer />
    </main>
  );
}
