import { getTranslations } from 'next-intl/server';
import NavBar from '@/components/NavBar';
import Footer from '@/components/Footer';
import GallerySection from '@/components/GallerySection';
import TweetEmbed from '@/components/TweetEmbed';

export default async function GalleryPage() {
  const t = await getTranslations('Gallery');

  return (
    <main className="min-h-screen bg-bg">
      <NavBar />

      {/* ─── Hero banner ──────────────────────────────────────────── */}
      <div
        className="pt-32 pb-14 px-6 text-center relative overflow-hidden"
        style={{
          background: `
            radial-gradient(ellipse 80% 50% at 50% -10%, rgba(197,155,39,0.12) 0%, transparent 60%),
            radial-gradient(ellipse 50% 40% at 80% 90%, rgba(139,26,26,0.06) 0%, transparent 55%),
            #FDFBF7
          `,
        }}
      >
        {/* OM watermark */}
        <div
          aria-hidden
          className="absolute inset-0 flex items-center justify-center pointer-events-none select-none opacity-[0.035]"
        >
          <span className="font-display text-maroon" style={{ fontSize: 'clamp(14rem, 38vw, 28rem)' }}>ॐ</span>
        </div>

        <div className="relative z-10 max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-2 font-sans text-[0.68rem] uppercase tracking-[0.25em] text-maroon/80 border border-maroon/20 px-4 py-2 bg-maroon/[0.04] mb-6">
            {t('badge')}
          </span>

          <h1
            className="font-display text-espresso leading-tight mb-4"
            style={{ fontSize: 'clamp(2.4rem, 6vw, 4.2rem)' }}
          >
            {t('title')}
          </h1>

          <div className="w-20 h-px bg-gradient-to-r from-transparent via-gold to-transparent mx-auto my-5" />

          <p
            className="font-display font-light text-brown-600 leading-relaxed"
            style={{ fontSize: 'clamp(0.95rem, 1.8vw, 1.15rem)' }}
          >
            {t('subtitle')}
          </p>
        </div>
      </div>

      {/* ─── Gallery ─────────────────────────────────────────────── */}
      <GallerySection featuredTweet={<TweetEmbed id="2053856171468165438" />} />

      <Footer />
    </main>
  );
}
