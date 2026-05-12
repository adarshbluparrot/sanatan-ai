'use client';

import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { useState } from 'react';

const BG     = '#0D0303';
const BORDER = 'rgba(197,155,39,0.25)';
const MUTED  = 'rgba(230,210,185,0.75)';
const GOLD   = '#C59B27';

export default function Footer() {
  const t = useTranslations('Footer');
  const [email, setEmail] = useState('');
  const [sent, setSent]   = useState(false);

  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) { setSent(true); setEmail(''); }
  };

  return (
    <footer style={{ background: BG, fontFamily: 'Inter, sans-serif' }}>

      {/* ── Top gold rule ────────────────────────────────────── */}
      <div style={{ height: '1px', background: `linear-gradient(to right, transparent, ${GOLD}40, transparent)` }} />

      {/* ── Main body ────────────────────────────────────────── */}
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '4rem 2rem 3rem',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '4rem',
          alignItems: 'start',
        }}
        className="footer-grid"
      >

        {/* ── LEFT: logo + brand + tagline ─────────────────── */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
            <Image
              src="/logo.png"
              alt="Sanatan AI"
              width={120}
            height={120}
              className=""
              style={{ opacity: 0.92 }}
            />
            <div>
              <div
                style={{
                  color: '#fff',
                  fontSize: '1.35rem',
                  fontWeight: 700,
                  letterSpacing: '0.06em',
                  fontFamily: 'inherit',
                  lineHeight: 1.1,
                }}
              >
                SANATAN AI
              </div>
              <div style={{ color: MUTED, fontSize: '0.65rem', letterSpacing: '0.18em', marginTop: '0.25rem', textTransform: 'uppercase' }}>
                Om Sanatan Trust
              </div>
            </div>
          </div>

          <p style={{ color: MUTED, fontSize: '0.82rem', lineHeight: 1.8, maxWidth: '380px', marginBottom: '2rem' }}>
            {t('tagline')} Voice-first Dharmic intelligence — rooted in five thousand years of Vedic wisdom, built for the modern seeker.
          </p>

          {/* Nav links */}
          <div style={{ display: 'flex', flexWrap: 'wrap' as const, gap: '0.35rem 1.5rem' }}>
            {(['dharma', 'avatars', 'mission', 'privacy', 'contact'] as const).map(link => (
              <button
                key={link}
                onClick={() => scrollTo(link)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: MUTED,
                  fontSize: '0.65rem',
                  textTransform: 'uppercase' as const,
                  letterSpacing: '0.18em',
                  cursor: 'pointer',
                  padding: 0,
                  transition: 'color 0.2s',
                }}
                onMouseEnter={e => (e.currentTarget.style.color = GOLD)}
                onMouseLeave={e => (e.currentTarget.style.color = MUTED)}
              >
                {t(`links.${link}`)}
              </button>
            ))}
          </div>
        </div>

        {/* ── RIGHT: newsletter + contact ──────────────────── */}
        <div style={{ display: 'flex', flexDirection: 'column' as const, gap: '2.5rem' }}>

          {/* Newsletter with bracket corners */}
          <div>
            <p style={{ color: MUTED, fontSize: '0.65rem', textTransform: 'uppercase' as const, letterSpacing: '0.22em', marginBottom: '0.85rem' }}>
              Join the Waitlist
            </p>
            <form onSubmit={handleSubscribe} style={{ position: 'relative' as const }}>
              {/* Corner brackets */}
              <span style={{ position:'absolute', top:0, left:0,      width:10, height:10, borderTop:`1px solid ${GOLD}60`, borderLeft:`1px solid ${GOLD}60` }} />
              <span style={{ position:'absolute', top:0, right:0,     width:10, height:10, borderTop:`1px solid ${GOLD}60`, borderRight:`1px solid ${GOLD}60` }} />
              <span style={{ position:'absolute', bottom:0, left:0,   width:10, height:10, borderBottom:`1px solid ${GOLD}60`, borderLeft:`1px solid ${GOLD}60` }} />
              <span style={{ position:'absolute', bottom:0, right:0,  width:10, height:10, borderBottom:`1px solid ${GOLD}60`, borderRight:`1px solid ${GOLD}60` }} />

              <div style={{ display: 'flex', border: `1px solid ${BORDER}`, overflow: 'hidden' }}>
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder={sent ? '✓  You are on the list' : 'ENTER EMAIL'}
                  disabled={sent}
                  style={{
                    flex: 1,
                    background: 'transparent',
                    border: 'none',
                    outline: 'none',
                    color: sent ? GOLD : '#fff',
                    fontSize: '0.7rem',
                    letterSpacing: '0.15em',
                    padding: '0.85rem 1rem',
                    fontFamily: 'inherit',
                  }}
                />
                <button
                  type="submit"
                  style={{
                    background: sent ? 'transparent' : '#8B1A1A',
                    border: 'none',
                    borderLeft: `1px solid ${BORDER}`,
                    color: sent ? GOLD : '#fff',
                    fontSize: '0.6rem',
                    letterSpacing: '0.18em',
                    textTransform: 'uppercase' as const,
                    padding: '0 1.25rem',
                    cursor: sent ? 'default' : 'pointer',
                    transition: 'background 0.2s',
                    whiteSpace: 'nowrap' as const,
                  }}
                >
                  {sent ? '✓' : 'Submit'}
                </button>
              </div>
            </form>
          </div>

          {/* Social + Contact two-col */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
            <div>
              <p style={{ color: MUTED, fontSize: '0.65rem', textTransform: 'uppercase' as const, letterSpacing: '0.22em', marginBottom: '0.75rem' }}>
                Social
              </p>
              <div style={{ display: 'flex', flexDirection: 'column' as const, gap: '0.55rem' }}>
                {[
                  {
                    label: 'Instagram',
                    href: 'https://instagram.com/omsanatanai',
                    icon: (
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                      </svg>
                    ),
                  },
                  {
                    label: 'X · Twitter',
                    href: 'https://twitter.com/OmSanatanTrust',
                    icon: (
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                      </svg>
                    ),
                  },
                  {
                    label: 'YouTube',
                    href: 'https://youtube.com/@OmSanatanTrust',
                    icon: (
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                      </svg>
                    ),
                  },
                ].map(s => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      color: MUTED,
                      fontSize: '0.72rem',
                      letterSpacing: '0.04em',
                      textDecoration: 'none',
                      transition: 'color 0.2s',
                    }}
                    onMouseEnter={e => (e.currentTarget.style.color = GOLD)}
                    onMouseLeave={e => (e.currentTarget.style.color = MUTED)}
                  >
                    {s.icon}
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
            <div>
              <p style={{ color: MUTED, fontSize: '0.65rem', textTransform: 'uppercase' as const, letterSpacing: '0.22em', marginBottom: '0.75rem' }}>
                Contact
              </p>
              {['+91 99680 15558', '+91 70114 41873', 'om@sanatan.org'].map(c => (
                <p key={c} style={{ color: '#fff', fontSize: '0.73rem', letterSpacing: '0.02em', opacity: 0.92, marginBottom: '0.35rem', wordBreak: 'break-all' as const }}>
                  {c}
                </p>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* ── Bottom bar ───────────────────────────────────────── */}
      <div style={{ borderTop: `1px solid ${BORDER}`, padding: '1.25rem 2rem' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap' as const, gap: '0.5rem' }}>
          <p style={{ color: MUTED, fontSize: '0.65rem', letterSpacing: '0.12em', margin: 0 }}>
            {t('copyright')}
          </p>
          <p style={{ color: MUTED, fontSize: '0.65rem', letterSpacing: '0.12em', margin: 0 }}>
            Created with devotion by{' '}
            <a
              href="https://bluparrot.in/"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: GOLD, fontWeight: 600, textDecoration: 'none', borderBottom: `1px solid ${GOLD}60`, paddingBottom: '1px', transition: 'color 0.2s' }}
              onMouseEnter={e => (e.currentTarget.style.color = '#fff')}
              onMouseLeave={e => (e.currentTarget.style.color = GOLD)}
            >
              Blu Parrot
            </a>
          </p>
          <p style={{ color: MUTED, fontSize: '0.65rem', letterSpacing: '0.12em', margin: 0 }}>
            Privacy Policy · Terms of Use
          </p>
        </div>
      </div>

      {/* Responsive stacking on mobile */}
      <style>{`
        @media (max-width: 768px) {
          .footer-grid { grid-template-columns: 1fr !important; gap: 2.5rem !important; }
        }
      `}</style>

    </footer>
  );
}
