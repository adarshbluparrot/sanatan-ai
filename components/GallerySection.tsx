'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';

// ─── Gallery data ──────────────────────────────────────────────────────────────
const ITEMS = [
  {
    src: '/team/neeraj.jpeg',
    cat: 'team',
    name: 'Shri Neeraj Raizada',
    role: 'President & Trustee Chairman',
    quote: 'धर्मो रक्षति रक्षितः',
    aspect: 'aspect-[3/4]',
  },
  {
    src: '/team/WhatsApp-Image-2025-08-02-at-14.02.03.jpeg',
    cat: 'moments',
    name: 'Sanatan Gathering',
    role: 'Community & Mission',
    quote: 'वसुधैव कुटुम्बकम्',
    aspect: 'aspect-[4/3]',
  },
  {
    src: '/team/nitin.png',
    cat: 'team',
    name: 'Nitin Kalra',
    role: 'Founder & CEO, Blu Parrot',
    quote: 'तमसो मा ज्योतिर्गमय',
    aspect: 'aspect-[3/4]',
  },
  {
    src: '/team/ashok.jpg',
    cat: 'team',
    name: 'Dr. Ashok Kumar Kainth',
    role: 'Lead Historian',
    quote: 'सत्यमेव जयते',
    aspect: 'aspect-[3/4]',
  },
  {
    src: '/team/images.jpeg',
    cat: 'moments',
    name: 'Dharmic Journey',
    role: 'Sacred Moment',
    quote: 'यत्र योगेश्वरः कृष्णः',
    aspect: 'aspect-square',
  },
  {
    src: '/team/lokesh.png',
    cat: 'team',
    name: 'Shri Lokesh Sharma',
    role: 'Managing Trustee',
    quote: 'अहिंसा परमो धर्मः',
    aspect: 'aspect-[3/4]',
  },
  {
    src: '/team/suneel.jpeg',
    cat: 'team',
    name: 'Suneel Babbar',
    role: 'Director & Filmmaker',
    quote: 'सर्वे भवन्तु सुखिनः',
    aspect: 'aspect-[3/4]',
  },
  {
    src: '/team/WhatsApp_Image_2025-05-26_at_22.58.23-removebg-preview-150x150.png',
    cat: 'moments',
    name: 'Om Sanatan',
    role: 'Sacred Symbol',
    quote: 'ॐ तत् सत्',
    aspect: 'aspect-square',
  },
  {
    src: '/team/jitendra.jpg',
    cat: 'team',
    name: 'Mr. Jitendra Jangid',
    role: 'CEO, FMVODA',
    quote: 'कर्मण्येवाधिकारस्ते',
    aspect: 'aspect-[3/4]',
  },
  {
    src: '/team/Nitin kalra.png',
    cat: 'team',
    name: 'Nitin Kalra',
    role: 'Founder & CEO',
    quote: 'ज्ञानम् परमं ध्येयम्',
    aspect: 'aspect-[4/3]',
  },
] as const;

// ─── Social links ──────────────────────────────────────────────────────────────
const SOCIALS = [
  {
    name: 'Instagram',
    handle: '@omsanatanai',
    href: 'https://instagram.com/omsanatanai',
    gradient: 'linear-gradient(135deg, #405DE6 0%, #833AB4 30%, #C13584 60%, #FD1D1D 100%)',
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
      </svg>
    ),
    stat: 'Follow',
    cta: 'Open Instagram →',
  },
  {
    name: 'X · Twitter',
    handle: '@OmSanatan285553',
    href: 'https://x.com/OmSanatan285553',
    gradient: 'linear-gradient(135deg, #0f0f0f 0%, #1a1a2e 100%)',
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    ),
    stat: 'Follow',
    cta: 'Open X →',
  },
  {
    name: 'YouTube',
    handle: 'Om Sanatan Trust',
    href: 'https://youtube.com/@OmSanatanTrust',
    gradient: 'linear-gradient(135deg, #8B1A1A 0%, #C0393A 100%)',
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
      </svg>
    ),
    stat: 'Subscribe',
    cta: 'Open YouTube →',
  },
];

type Item = typeof ITEMS[number];

// ─── Lightbox ─────────────────────────────────────────────────────────────────
function Lightbox({ item, onClose }: { item: Item; onClose: () => void }) {
  useEffect(() => {
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', esc);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', esc);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center bg-espresso/90 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="relative max-w-2xl w-full max-h-[90vh] flex flex-col"
        onClick={e => e.stopPropagation()}
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute -top-10 right-0 text-white/70 hover:text-white text-sm font-sans uppercase tracking-widest transition-colors"
        >
          ✕ Close
        </button>

        {/* Image */}
        <div className="relative w-full overflow-hidden" style={{ maxHeight: '75vh' }}>
          <div className={`relative w-full ${item.aspect}`}>
            <Image
              src={item.src}
              alt={item.name}
              fill
              className="object-cover object-top"
              sizes="(max-width: 768px) 100vw, 672px"
            />
          </div>
        </div>

        {/* Caption */}
        <div className="bg-espresso/95 border border-gold/20 px-6 py-4">
          <p className="font-display italic text-gold/80 text-xs tracking-widest mb-1">{item.quote}</p>
          <p className="font-display text-white text-lg leading-tight">{item.name}</p>
          <p className="font-sans text-white/50 text-xs uppercase tracking-widest mt-1">{item.role}</p>
        </div>
      </div>
    </div>
  );
}

// ─── Main component ────────────────────────────────────────────────────────────
export default function GallerySection({ featuredTweet }: { featuredTweet?: React.ReactNode }) {
  const t = useTranslations('Gallery');
  const [active, setActive] = useState<'all' | 'team' | 'moments'>('all');
  const [lightbox, setLightbox] = useState<Item | null>(null);

  const filtered = active === 'all' ? ITEMS : ITEMS.filter(i => i.cat === active);

  return (
    <>
      {lightbox && <Lightbox item={lightbox} onClose={() => setLightbox(null)} />}

      <section className="py-16 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">

          {/* ─── Filter tabs ─────────────────────────────────── */}
          <div className="flex items-center justify-center gap-2 mb-12">
            {(['all', 'team', 'moments'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActive(tab)}
                className={`font-sans text-[0.65rem] uppercase tracking-[0.22em] px-6 py-2.5 border transition-all duration-300 ${
                  active === tab
                    ? 'border-gold bg-gold/10 text-gold'
                    : 'border-gold/20 text-brown-400 hover:border-gold/50 hover:text-espresso'
                }`}
              >
                {t(`tabs.${tab}`)}
              </button>
            ))}
          </div>

          {/* ─── Masonry grid ────────────────────────────────── */}
          <div
            style={{
              columns: '3 280px',
              gap: '12px',
            }}
          >
            {filtered.map((item, i) => (
              <div
                key={item.src + i}
                className="break-inside-avoid mb-3 group relative overflow-hidden cursor-pointer"
                style={{ display: 'inline-block', width: '100%' }}
                onClick={() => setLightbox(item)}
              >
                {/* Image */}
                <div className={`relative w-full overflow-hidden ${item.aspect}`}>
                  <Image
                    src={item.src}
                    alt={item.name}
                    fill
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-espresso/90 via-espresso/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />

                  {/* Category pill */}
                  <div className="absolute top-3 left-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="font-sans text-[0.55rem] uppercase tracking-[0.2em] text-white bg-maroon/80 px-2.5 py-1">
                      {item.cat}
                    </span>
                  </div>

                  {/* Expand icon */}
                  <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="text-white/80 text-xs">⊕</span>
                  </div>

                  {/* Bottom caption */}
                  <div className="absolute bottom-0 left-0 right-0 px-4 py-4 translate-y-3 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-400">
                    <p className="font-display italic text-gold/90 text-[0.65rem] tracking-wider mb-1">{item.quote}</p>
                    <p className="font-display text-white text-base leading-tight">{item.name}</p>
                    <p className="font-sans text-white/60 text-[0.6rem] uppercase tracking-widest mt-0.5">{item.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* ─── Featured Tweet ──────────────────────────────── */}
          <div className="mt-20 mb-4">
            <div className="flex items-center gap-4 mb-10">
              <div className="flex-1 h-px bg-gradient-to-r from-transparent to-gold/20" />
              <span className="font-sans text-[0.62rem] uppercase tracking-[0.28em] text-gold/60">
                {t('social.firstPost')}
              </span>
              <div className="flex-1 h-px bg-gradient-to-l from-transparent to-gold/20" />
            </div>

            <div className="flex flex-col items-center gap-2">
              {/* "Our first post on X" label */}
              <div className="flex items-center gap-2 mb-2">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="text-espresso/70">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
                <span className="font-sans text-[0.65rem] uppercase tracking-[0.22em] text-espresso/50">
                  {t('social.firstPostLabel')}
                </span>
              </div>

              {/* Tweet embed — injected as server-rendered ReactNode */}
              {featuredTweet}
            </div>
          </div>

          {/* ─── Divider ─────────────────────────────────────── */}
          <div className="flex items-center gap-4 my-16">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent to-gold/20" />
            <span className="font-display text-gold/40 text-xl">ॐ</span>
            <div className="flex-1 h-px bg-gradient-to-l from-transparent to-gold/20" />
          </div>

          {/* ─── Social connect cards ─────────────────────────── */}
          <div className="text-center mb-10">
            <p className="font-sans text-[0.65rem] uppercase tracking-[0.3em] text-gold/60 mb-2">
              {t('social.eyebrow')}
            </p>
            <h2
              className="font-display text-espresso leading-tight"
              style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)' }}
            >
              {t('social.heading')}
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {SOCIALS.map(s => (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative overflow-hidden block"
                style={{ textDecoration: 'none' }}
              >
                {/* Gradient bg card */}
                <div
                  className="relative p-8 flex flex-col items-center text-center gap-4 transition-transform duration-300 group-hover:-translate-y-1"
                  style={{ background: s.gradient }}
                >
                  {/* Corner ornament */}
                  <span className="absolute top-0 left-0 w-8 h-8 border-t border-l border-white/20" />
                  <span className="absolute bottom-0 right-0 w-8 h-8 border-b border-r border-white/20" />

                  <div className="text-white opacity-90">{s.icon}</div>
                  <div>
                    <p className="font-sans text-[0.6rem] uppercase tracking-[0.25em] text-white/60 mb-1">{s.name}</p>
                    <p className="font-display text-white text-lg font-semibold leading-tight">{s.handle}</p>
                  </div>
                  <span className="font-sans text-[0.65rem] uppercase tracking-[0.2em] text-white/70 border border-white/30 px-4 py-1.5 group-hover:bg-white/10 transition-colors">
                    {s.cta}
                  </span>
                </div>
              </a>
            ))}
          </div>

        </div>
      </section>
    </>
  );
}
