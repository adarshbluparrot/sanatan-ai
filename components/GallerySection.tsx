'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';

const SOCIALS = [
  {
    label: 'Instagram',
    handle: '@omsanatanai',
    href: 'https://instagram.com/omsanatanai',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
      </svg>
    ),
  },
  {
    label: 'X',
    handle: '@OmSanatan285553',
    href: 'https://x.com/OmSanatan285553',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    ),
  },
  {
    label: 'YouTube',
    handle: '@OmSanatanTrust',
    href: 'https://youtube.com/@OmSanatanTrust',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
      </svg>
    ),
  },
];

// ─── Photos ────────────────────────────────────────────────────────────────────
// w / h = actual pixel dimensions of each image so Next.js calculates correct intrinsic ratio
const PHOTOS = [
  { src: '/gallery/WhatsApp Image 2026-05-11 at 21.30.39.jpeg',     w: 1280, h: 960  },
  { src: '/gallery/WhatsApp Image 2026-05-11 at 21.30.39 (1).jpeg', w: 1280, h: 960  },
  { src: '/gallery/WhatsApp Image 2026-05-11 at 21.30.40.jpeg',     w: 960,  h: 1280 },
  { src: '/gallery/WhatsApp Image 2026-05-11 at 21.30.39 (2).jpeg', w: 1280, h: 960  },
  { src: '/gallery/WhatsApp Image 2026-05-11 at 21.30.40 (1).jpeg', w: 1280, h: 960  },
  { src: '/gallery/WhatsApp Image 2026-05-11 at 21.30.41 (1).jpeg', w: 960,  h: 1280 },
];

// ─── Lightbox ──────────────────────────────────────────────────────────────────
function PhotoLightbox({ photo, onClose }: { photo: typeof PHOTOS[number]; onClose: () => void }) {
  useEffect(() => {
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', esc);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', esc); document.body.style.overflow = ''; };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center bg-espresso/95 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div className="relative" onClick={e => e.stopPropagation()}>
        <button
          onClick={onClose}
          className="absolute -top-10 right-0 font-sans text-[0.65rem] uppercase tracking-widest text-white/60 hover:text-white transition-colors"
        >
          ✕ Close
        </button>
        {/* Show at full natural size, constrained to viewport */}
        <Image
          src={photo.src}
          alt="Om Sanatan Moment"
          width={photo.w}
          height={photo.h}
          style={{ maxWidth: '90vw', maxHeight: '90vh', width: 'auto', height: 'auto' }}
          sizes="90vw"
        />
      </div>
    </div>
  );
}

// ─── Photo card — exact natural ratio, no crop ─────────────────────────────────
function PhotoCard({ photo }: { photo: typeof PHOTOS[number] }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      {open && <PhotoLightbox photo={photo} onClose={() => setOpen(false)} />}
      <div
        className="break-inside-avoid mb-3 group cursor-pointer"
        style={{ display: 'inline-block', width: '100%' }}
        onClick={() => setOpen(true)}
      >
        <div style={{ position: 'relative', overflow: 'hidden' }}>
          {/* Image rendered at natural aspect ratio — no fixed height, no cropping */}
          <Image
            src={photo.src}
            alt="Om Sanatan Moment"
            width={photo.w}
            height={photo.h}
            style={{ width: '100%', height: 'auto', display: 'block' }}
            sizes="(max-width: 768px) 100vw, 33vw"
            className="transition-transform duration-700 group-hover:scale-[1.03]"
          />
          {/* Hover overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-espresso/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="w-10 h-10 rounded-full border border-white/40 flex items-center justify-center bg-black/20 backdrop-blur-sm">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8">
                <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

// ─── Main ──────────────────────────────────────────────────────────────────────
export default function GallerySection({ featuredTweet }: { featuredTweet?: React.ReactNode }) {
  const t = useTranslations('Gallery');
  const [tab, setTab] = useState<'photos' | 'posts'>('photos');

  return (
    <section className="py-12 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">

        {/* ─── Tab bar ─────────────────────────────────────── */}
        <div className="flex items-center gap-0 border-b border-gold/15 mb-10">
          {(['photos', 'posts'] as const).map(t2 => (
            <button
              key={t2}
              onClick={() => setTab(t2)}
              className={`font-sans text-[0.65rem] uppercase tracking-[0.22em] px-6 py-3 border-b-2 transition-all duration-200 -mb-px ${
                tab === t2
                  ? 'border-maroon text-maroon'
                  : 'border-transparent text-brown-400 hover:text-espresso'
              }`}
            >
              {t(`tabs.${t2}`)}
            </button>
          ))}
        </div>

        {/* ─── Photos tab ──────────────────────────────────── */}
        {tab === 'photos' && (
          <div style={{ columns: '3 220px', gap: '10px' }}>
            {PHOTOS.map((photo, i) => (
              <PhotoCard key={i} photo={photo} />
            ))}
          </div>
        )}

        {/* ─── Posts tab ───────────────────────────────────── */}
        {tab === 'posts' && (
          <div className="max-w-5xl mx-auto">
            <div className="flex items-center gap-4 mb-10">
              <div className="flex-1 h-px bg-gradient-to-r from-transparent to-gold/15" />
              <span className="font-sans text-[0.6rem] uppercase tracking-[0.28em] text-espresso/30">
                {t('social.firstPostLabel')}
              </span>
              <div className="flex-1 h-px bg-gradient-to-l from-transparent to-gold/15" />
            </div>

            <div className="flex justify-center">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" className="text-espresso/30">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                  </svg>
                  <span className="font-sans text-[0.6rem] uppercase tracking-[0.22em] text-espresso/30">X · Twitter</span>
                </div>
                <div className="[&>div]:mx-auto" style={{ maxWidth: '340px' }}>{featuredTweet}</div>
              </div>
            </div>
          </div>
        )}

        {/* ─── Social strip ────────────────────────────────── */}
        <div className="mt-16 pt-8 border-t border-gold/10 flex items-center justify-center gap-8">
          {SOCIALS.map(s => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-brown-400/60 hover:text-espresso transition-colors duration-200"
            >
              {s.icon}
              <span className="font-sans text-[0.6rem] uppercase tracking-[0.18em] hidden sm:inline">
                {s.handle}
              </span>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
}
