'use client';

import { useTranslations } from 'next-intl';
import Link from 'next/link';
import Image from 'next/image';
import NavBar from '@/components/NavBar';
import Footer from '@/components/Footer';

const GOLD     = '#B8860B';
const GOLD_LT  = '#C59B27';
const BG       = '#FAF7F2';
const BG_CARD  = '#FFFFFF';
const TEXT     = '#1A1008';
const MUTED    = '#6B5C3E';
const BORDER   = 'rgba(184,134,11,0.22)';
const MAROON   = '#8B1A1A';

export default function SpiritualGuidePage() {
  const t = useTranslations('SpiritualGuide');

  return (
    <div style={{ background: BG, minHeight: '100vh', fontFamily: 'Inter, sans-serif', color: TEXT }}>
      <NavBar />

      {/* ── HERO ──────────────────────────────────────────── */}
      <section style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        paddingTop: '6rem',
        background: `linear-gradient(160deg, #FDF8EE 0%, #FAF7F2 50%, #F5EDD8 100%)`,
      }}>
        {/* Subtle gold radial */}
        <div style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          background: 'radial-gradient(ellipse 70% 55% at 50% 35%, rgba(197,155,39,0.10) 0%, transparent 70%)',
        }} />

        {/* Decorative large OM watermark */}
        <div style={{
          position: 'absolute', top: '50%', left: '50%',
          transform: 'translate(-50%, -50%)',
          fontSize: '40vw', lineHeight: 1,
          color: 'rgba(184,134,11,0.04)',
          fontFamily: 'serif', pointerEvents: 'none',
          userSelect: 'none',
        }}>ॐ</div>

        <div style={{ position: 'relative', zIndex: 1, maxWidth: '860px', margin: '0 auto', padding: '4rem 2rem', textAlign: 'center' }}>

          {/* Badge */}
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.6rem',
            border: `1px solid ${BORDER}`,
            padding: '0.45rem 1.4rem', marginBottom: '2.5rem',
            background: 'rgba(184,134,11,0.06)',
          }}>
            <span style={{ color: GOLD_LT, fontSize: '0.75rem' }}>ॐ</span>
            <span style={{ color: MUTED, fontSize: '0.62rem', textTransform: 'uppercase', letterSpacing: '0.22em' }}>
              {t('hero.preHeading')}
            </span>
          </div>

          {/* Portrait */}
          <div style={{
            width: '280px', height: '340px',
            margin: '0 auto 2.5rem',
            position: 'relative',
            border: `3px solid ${GOLD_LT}`,
            boxShadow: `0 12px 60px rgba(184,134,11,0.22), 0 0 0 8px rgba(184,134,11,0.08)`,
            overflow: 'hidden',
          }}>
            <Image
              src="/team/guide.avif"
              alt="Pujya Shri Govind Dev Giri Ji Maharaj"
              fill
              style={{ objectFit: 'cover', objectPosition: 'top' }}
              priority
            />
          </div>

          {/* Title */}
          <h1 style={{
            fontSize: 'clamp(2rem, 5vw, 3.4rem)', fontWeight: 400,
            lineHeight: 1.15, letterSpacing: '-0.01em', marginBottom: '1.25rem',
            color: TEXT, fontFamily: 'Georgia, serif',
          }}>
            {t('hero.title')}
          </h1>

          {/* Designations */}
          <div style={{ marginBottom: '2.5rem' }}>
            <p style={{ color: GOLD, fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.18em', marginBottom: '0.4rem', fontWeight: 600 }}>
              {t('hero.designation1')}
            </p>
            <p style={{ color: MUTED, fontSize: '0.68rem', textTransform: 'uppercase', letterSpacing: '0.14em' }}>
              {t('hero.designation2')}
            </p>
          </div>

          {/* Gold divider */}
          <div style={{
            width: '60px', height: '2px',
            background: `linear-gradient(to right, transparent, ${GOLD_LT}, transparent)`,
            margin: '0 auto 2.5rem',
          }} />

          {/* Hero quote */}
          <blockquote style={{
            fontSize: 'clamp(1rem, 2.2vw, 1.2rem)', fontStyle: 'italic',
            fontWeight: 400, lineHeight: 1.85,
            color: '#3D2E10',
            maxWidth: '700px', margin: '0 auto',
            fontFamily: 'Georgia, serif',
            borderLeft: `3px solid ${GOLD_LT}`,
            paddingLeft: '1.75rem', textAlign: 'left',
            background: 'rgba(184,134,11,0.04)',
            padding: '1.5rem 1.75rem',
          }}>
            &ldquo;{t('hero.quote')}&rdquo;
          </blockquote>
        </div>

        {/* Bottom fade */}
        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0, height: '100px',
          background: `linear-gradient(to bottom, transparent, ${BG})`,
          pointerEvents: 'none',
        }} />
      </section>

      {/* ── GUIDING LIGHT ─────────────────────────────────── */}
      <section style={{ padding: '6rem 2rem', background: BG }}>
        <div style={{ maxWidth: '880px', margin: '0 auto' }}>
          <div style={{ marginBottom: '1.25rem', textAlign: 'center' }}>
            <span style={{ color: GOLD, fontSize: '0.62rem', textTransform: 'uppercase', letterSpacing: '0.28em', fontWeight: 600 }}>
              {t('guidingLight.badge')}
            </span>
          </div>
          <h2 style={{
            fontSize: 'clamp(1.5rem, 3.5vw, 2.4rem)', fontWeight: 400,
            textAlign: 'center', marginBottom: '3rem',
            fontFamily: 'Georgia, serif', color: TEXT,
          }}>
            {t('guidingLight.title')}
          </h2>
          <div className="guide-text-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2.5rem' }}>
            <p style={{ color: MUTED, fontSize: '0.95rem', lineHeight: 1.9, borderTop: `2px solid ${BORDER}`, paddingTop: '1.5rem' }}>
              {t('guidingLight.para1')}
            </p>
            <p style={{ color: MUTED, fontSize: '0.95rem', lineHeight: 1.9, borderTop: `2px solid ${BORDER}`, paddingTop: '1.5rem' }}>
              {t('guidingLight.para2')}
            </p>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div style={{ height: '1px', background: `linear-gradient(to right, transparent, ${BORDER}, transparent)`, margin: '0 3rem' }} />

      {/* ── STEWARDSHIP CARDS ─────────────────────────────── */}
      <section style={{ padding: '6rem 2rem', background: BG }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ marginBottom: '1.25rem', textAlign: 'center' }}>
            <span style={{ color: GOLD, fontSize: '0.62rem', textTransform: 'uppercase', letterSpacing: '0.28em', fontWeight: 600 }}>
              {t('stewardship.badge')}
            </span>
          </div>
          <h2 style={{
            fontSize: 'clamp(1.5rem, 3.5vw, 2.4rem)', fontWeight: 400,
            textAlign: 'center', marginBottom: '3.5rem',
            fontFamily: 'Georgia, serif', color: TEXT,
          }}>
            {t('stewardship.title')}
          </h2>

          <div className="stewardship-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }}>
            {(['card1', 'card2', 'card3'] as const).map((card) => (
              <div key={card} className="sg-card" style={{
                border: `1px solid ${BORDER}`,
                padding: '2.25rem 2rem',
                position: 'relative',
                background: BG_CARD,
                boxShadow: '0 2px 16px rgba(184,134,11,0.06)',
              }}>
                {/* Corner accents */}
                <span style={{ position: 'absolute', top: -1, left: -1, width: 16, height: 16, borderTop: `2px solid ${GOLD_LT}`, borderLeft: `2px solid ${GOLD_LT}` }} />
                <span style={{ position: 'absolute', bottom: -1, right: -1, width: 16, height: 16, borderBottom: `2px solid ${GOLD_LT}`, borderRight: `2px solid ${GOLD_LT}` }} />

                <h3 style={{
                  color: MAROON, fontSize: '0.78rem', fontWeight: 700,
                  textTransform: 'uppercase', letterSpacing: '0.08em',
                  marginBottom: '1rem', lineHeight: 1.45,
                }}>
                  {t(`stewardship.${card}.title`)}
                </h3>
                <p style={{ color: MUTED, fontSize: '0.84rem', lineHeight: 1.85 }}>
                  {t(`stewardship.${card}.desc`)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CLOSING ───────────────────────────────────────── */}
      <section style={{
        padding: '7rem 2rem', textAlign: 'center',
        background: `linear-gradient(to bottom, ${BG}, #F0E8D0)`,
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          background: 'radial-gradient(ellipse 60% 60% at 50% 50%, rgba(139,26,26,0.04) 0%, transparent 70%)',
        }} />
        <div style={{ position: 'relative', zIndex: 1, maxWidth: '700px', margin: '0 auto' }}>
          <div style={{ fontSize: '3.5rem', color: `${GOLD_LT}50`, marginBottom: '2rem', fontFamily: 'serif' }}>ॐ</div>
          <p style={{
            fontSize: 'clamp(1.3rem, 3vw, 1.9rem)', fontWeight: 400, fontStyle: 'italic',
            fontFamily: 'Georgia, serif', color: GOLD, lineHeight: 1.6, marginBottom: '0.5rem',
          }}>
            {t('closing.line1')}
          </p>
          <p style={{
            fontSize: 'clamp(1.3rem, 3vw, 1.9rem)', fontWeight: 400, fontStyle: 'italic',
            fontFamily: 'Georgia, serif', color: GOLD, lineHeight: 1.6, marginBottom: '3rem',
          }}>
            {t('closing.line2')}
          </p>
          <Link href="/" className="sg-cta" style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
            border: `1.5px solid ${GOLD}`, color: GOLD,
            fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.22em',
            padding: '0.9rem 2.25rem', textDecoration: 'none', fontWeight: 600,
          }}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polyline points="15 18 9 12 15 6" />
            </svg>
            {t('closing.cta')}
          </Link>
        </div>
      </section>

      <Footer />

      <style>{`
        .sg-card { transition: box-shadow 0.3s, border-color 0.3s; }
        .sg-card:hover { box-shadow: 0 8px 32px rgba(184,134,11,0.14) !important; border-color: rgba(197,155,39,0.5) !important; }
        .sg-cta { transition: background 0.3s, color 0.3s; }
        .sg-cta:hover { background: #B8860B !important; color: #FAF7F2 !important; }
        @media (max-width: 768px) {
          .guide-text-grid { grid-template-columns: 1fr !important; }
          .stewardship-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 1024px) {
          .stewardship-grid { grid-template-columns: 1fr 1fr !important; }
        }
      `}</style>
    </div>
  );
}
