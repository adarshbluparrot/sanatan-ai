'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import InstagramEmbed from './InstagramEmbed';

// ─── Video data — add real YouTube IDs here ────────────────────────────────────
const VIDEOS = [
  {
    id: '',            // ← paste YouTube video ID
    title: 'सनातन शिलान्यास · Grand Ceremony',
    subtitle: 'Om Sanatan Trust',
    date: 'May 2025',
    duration: '',
  },
  {
    id: '',
    title: 'Swami Govind Dev Giri Ji · Pravachan',
    subtitle: 'Dharmic Discourse',
    date: 'April 2025',
    duration: '',
  },
  {
    id: '',
    title: 'Sanatan Dharma · The Eternal Path',
    subtitle: 'Documentary',
    date: 'March 2025',
    duration: '',
  },
  {
    id: '',
    title: 'Vedic Wisdom for the Modern Age',
    subtitle: 'Special Session',
    date: 'February 2025',
    duration: '',
  },
  {
    id: '',
    title: 'Om Sanatan Sant Sammelan',
    subtitle: 'Live Event',
    date: 'January 2025',
    duration: '',
  },
  {
    id: '',
    title: 'Ayurveda & Dharmic Living',
    subtitle: 'Wellness Series',
    date: 'December 2024',
    duration: '',
  },
] as const;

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

// ─── Video card ────────────────────────────────────────────────────────────────
function VideoCard({ video, index }: { video: typeof VIDEOS[number]; index: number }) {
  const [playing, setPlaying] = useState(false);

  const canPlay = video.id.trim() !== '';

  return (
    <div className="group flex flex-col">
      {/* Thumbnail / player */}
      <div
        className="relative w-full aspect-video overflow-hidden cursor-pointer"
        onClick={() => canPlay && setPlaying(true)}
        style={{ background: '#0D0303' }}
      >
        {playing && canPlay ? (
          <iframe
            className="absolute inset-0 w-full h-full"
            src={`https://www.youtube.com/embed/${video.id}?autoplay=1&rel=0`}
            title={video.title}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <>
            {/* Thumbnail background */}
            <div
              className="absolute inset-0"
              style={{
                background: `
                  radial-gradient(ellipse 70% 60% at 50% 40%, rgba(197,155,39,0.12) 0%, transparent 65%),
                  radial-gradient(ellipse 50% 50% at 80% 80%, rgba(139,26,26,0.18) 0%, transparent 55%),
                  #0D0303
                `,
              }}
            />

            {/* OM watermark */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none opacity-[0.07]">
              <span className="font-display text-gold" style={{ fontSize: '5rem' }}>ॐ</span>
            </div>

            {/* Index number */}
            <div className="absolute top-3 left-3">
              <span className="font-display text-gold/30 text-xs tracking-widest">
                {String(index + 1).padStart(2, '0')}
              </span>
            </div>

            {/* Duration badge */}
            {video.duration && (
              <div className="absolute bottom-3 right-3 bg-black/70 px-1.5 py-0.5">
                <span className="font-sans text-white text-[0.6rem]">{video.duration}</span>
              </div>
            )}

            {/* Play button */}
            <div className={`absolute inset-0 flex items-center justify-center transition-all duration-300 ${canPlay ? 'group-hover:scale-110' : ''}`}>
              {canPlay ? (
                <div className="w-12 h-12 rounded-full border border-gold/50 bg-maroon/80 flex items-center justify-center backdrop-blur-sm group-hover:bg-maroon transition-colors">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="white" className="ml-1">
                    <polygon points="5,3 19,12 5,21"/>
                  </svg>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-2 opacity-40">
                  <div className="w-10 h-10 rounded-full border border-gold/30 flex items-center justify-center">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(197,155,39,0.7)" strokeWidth="1.5">
                      <rect x="3" y="3" width="18" height="18" rx="2"/>
                      <line x1="12" y1="8" x2="12" y2="16"/>
                      <line x1="8" y1="12" x2="16" y2="12"/>
                    </svg>
                  </div>
                  <span className="font-sans text-[0.55rem] uppercase tracking-widest text-gold/40">Coming soon</span>
                </div>
              )}
            </div>

            {/* Hover shimmer */}
            {canPlay && (
              <div className="absolute inset-0 bg-gradient-to-t from-maroon/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            )}
          </>
        )}
      </div>

      {/* Meta */}
      <div className="pt-3 pb-1 px-0.5">
        <p className="font-display text-espresso text-sm leading-snug line-clamp-2 group-hover:text-maroon transition-colors duration-200">
          {video.title}
        </p>
        <div className="flex items-center gap-2 mt-1.5">
          <span className="font-sans text-[0.6rem] uppercase tracking-widest text-brown-400">{video.subtitle}</span>
          <span className="text-gold/30 text-[0.5rem]">·</span>
          <span className="font-sans text-[0.6rem] text-brown-400/70">{video.date}</span>
        </div>
      </div>
    </div>
  );
}

// ─── Real photos ──────────────────────────────────────────────────────────────
const PHOTOS = [
  { src: '/gallery/WhatsApp Image 2026-05-11 at 21.30.39.jpeg',     aspect: 'aspect-[4/3]' },
  { src: '/gallery/WhatsApp Image 2026-05-11 at 21.30.39 (1).jpeg', aspect: 'aspect-[4/3]' },
  { src: '/gallery/WhatsApp Image 2026-05-11 at 21.30.40.jpeg',     aspect: 'aspect-[3/4]' },
  { src: '/gallery/WhatsApp Image 2026-05-11 at 21.30.39 (2).jpeg', aspect: 'aspect-[4/3]' },
  { src: '/gallery/WhatsApp Image 2026-05-11 at 21.30.40 (1).jpeg', aspect: 'aspect-[4/3]' },
  { src: '/gallery/WhatsApp Image 2026-05-11 at 21.30.41 (1).jpeg', aspect: 'aspect-[3/4]' },
] as const;

// ─── Lightbox ─────────────────────────────────────────────────────────────────
function PhotoLightbox({ src, onClose }: { src: string; onClose: () => void }) {
  useEffect(() => {
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', esc);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', esc); document.body.style.overflow = ''; };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-espresso/95 backdrop-blur-sm p-4" onClick={onClose}>
      <div className="relative max-w-4xl w-full" onClick={e => e.stopPropagation()}>
        <button onClick={onClose} className="absolute -top-10 right-0 font-sans text-[0.65rem] uppercase tracking-widest text-white/60 hover:text-white transition-colors">
          ✕ Close
        </button>
        <div className="relative w-full aspect-[4/3]">
          <Image src={src} alt="" fill className="object-contain" sizes="(max-width: 768px) 100vw, 900px" />
        </div>
      </div>
    </div>
  );
}

function PhotoCard({ photo }: { photo: typeof PHOTOS[number] }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      {open && <PhotoLightbox src={photo.src} onClose={() => setOpen(false)} />}
      <div
        className="break-inside-avoid mb-3 group cursor-pointer"
        style={{ display: 'inline-block', width: '100%' }}
        onClick={() => setOpen(true)}
      >
        <div className={`relative w-full overflow-hidden ${photo.aspect}`}>
          <Image
            src={photo.src}
            alt="Om Sanatan Moment"
            fill
            className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
          {/* Hover overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-espresso/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          {/* Expand hint */}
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
  const [tab, setTab] = useState<'videos' | 'photos' | 'posts'>('videos');

  return (
    <section className="py-12 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">

        {/* ─── Tab bar ─────────────────────────────────────── */}
        <div className="flex items-center gap-0 border-b border-gold/15 mb-10">
          {(['videos', 'photos', 'posts'] as const).map(t2 => (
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

        {/* ─── Videos tab ──────────────────────────────────── */}
        {tab === 'videos' && (
          <div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
              {VIDEOS.map((v, i) => (
                <VideoCard key={i} video={v} index={i} />
              ))}
            </div>

            {/* Channel link */}
            <div className="mt-12 flex justify-center">
              <a
                href="https://youtube.com/@OmSanatanTrust"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 font-sans text-[0.68rem] uppercase tracking-[0.22em] text-maroon/70 border border-maroon/20 px-7 py-3 hover:bg-maroon hover:text-white hover:border-maroon transition-all duration-300"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
                {t('channel.viewAll')}
              </a>
            </div>
          </div>
        )}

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

            {/* Section label */}
            <div className="flex items-center gap-4 mb-10">
              <div className="flex-1 h-px bg-gradient-to-r from-transparent to-gold/15" />
              <span className="font-sans text-[0.6rem] uppercase tracking-[0.28em] text-espresso/30">
                {t('social.firstPostLabel')}
              </span>
              <div className="flex-1 h-px bg-gradient-to-l from-transparent to-gold/15" />
            </div>

            {/* Side-by-side on desktop, stacked on mobile */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">

              {/* Tweet */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" className="text-espresso/30">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                  </svg>
                  <span className="font-sans text-[0.6rem] uppercase tracking-[0.22em] text-espresso/30">X · Twitter</span>
                </div>
                <div className="[&>div]:mx-auto">{featuredTweet}</div>
              </div>

              {/* Instagram */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="text-espresso/30">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                  </svg>
                  <span className="font-sans text-[0.6rem] uppercase tracking-[0.22em] text-espresso/30">Instagram</span>
                </div>
                <InstagramEmbed url="https://www.instagram.com/p/DYM_D69k9XK/" />
              </div>

            </div>
          </div>
        )}

        {/* ─── Minimal social strip ────────────────────────── */}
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
