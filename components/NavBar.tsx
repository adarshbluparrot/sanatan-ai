'use client';

import { useTranslations, useLocale } from 'next-intl';
import { useRouter, usePathname } from '@/i18n/navigation';
import { useEffect, useState } from 'react';
import Image from 'next/image';

export default function NavBar() {
  const t = useTranslations('Nav');
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const toggleLang = () => {
    const nextLocale = locale === 'en' ? 'hi' : 'en';
    router.replace(pathname, { locale: nextLocale });
  };

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b ${
        scrolled ? 'bg-bg/80 backdrop-blur-xl border-gold/20 shadow-glass' : 'bg-transparent border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-1 flex items-center justify-between">
        <button onClick={() => router.push('/')} className="flex items-center cursor-pointer bg-transparent border-none p-0">
          <Image
            src="/logo.png"
            alt="Sanatan AI Logo"
            width={130}
            height={130}
            className="drop-shadow-md hover:scale-105 transition-transform duration-200"
            priority
          />
        </button>

        <div className="hidden md:flex items-center gap-8">
          {(['dharma', 'avatars', 'mission', 'trust', 'news', 'about'] as const).map((link) => (
            <button
              key={link}
              onClick={() => scrollTo(link)}
              className="relative text-sm text-text-primary/70 hover:text-gold transition-colors font-sans uppercase tracking-widest text-xs group"
            >
              {t(`links.${link}`)}
              <span className="absolute -bottom-2 left-1/2 w-0 h-px bg-gold transition-all group-hover:w-full group-hover:left-0 duration-300"></span>
            </button>
          ))}
          <button
            onClick={() => router.push('/gallery')}
            className="relative font-sans uppercase tracking-widest text-xs border border-gold/30 text-gold/80 px-4 py-1.5 hover:bg-gold hover:text-espresso transition-all duration-300 group"
          >
            {t('links.gallery')}
          </button>
          <button
            onClick={() => router.push('/gathbandhan')}
            className="relative font-sans uppercase tracking-widest text-xs border border-maroon/30 text-maroon/80 px-4 py-1.5 hover:bg-maroon hover:text-white transition-all duration-300 group"
          >
            {t('links.gathbandhan')}
          </button>
        </div>

        <button
          onClick={toggleLang}
          className="relative overflow-hidden border border-gold/50 text-gold px-5 py-2 text-xs font-sans uppercase tracking-widest hover:border-gold hover:text-white transition-all duration-300 group rounded-full"
        >
          <span className="absolute inset-0 bg-gold translate-y-[100%] group-hover:translate-y-0 transition-transform duration-300 ease-in-out z-0"></span>
          <span className="relative z-10">{t('langToggle')}</span>
        </button>
      </div>
    </nav>
  );
}
