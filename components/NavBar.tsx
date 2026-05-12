'use client';

import { useTranslations, useLocale } from 'next-intl';
import { useRouter, usePathname } from '@/i18n/navigation';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

const GATHBANDHAN_URL = 'https://gathbandhan.omsanatan.org';

export default function NavBar() {
  const t = useTranslations('Nav');
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const toggleLang = () => {
    const nextLocale = locale === 'en' ? 'hi' : 'en';
    router.replace(pathname, { locale: nextLocale });
  };

  const scrollTo = (id: string) => {
    if (pathname === '/') {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    } else {
      router.push(`/?section=${id}`);
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b ${
        scrolled ? 'bg-bg/80 backdrop-blur-xl border-gold/20 shadow-glass' : 'bg-transparent border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-1 flex items-center justify-between">
        <button
          onClick={() => router.push('/')}
          className="flex items-center cursor-pointer border-none p-0 bg-transparent hover:scale-105 transition-transform duration-200"
        >
          <Image
            src="/logo-new.png"
            alt="Sanatan AI Logo"
            width={120}
            height={120}
            className="drop-shadow-md"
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
            className="relative text-sm text-text-primary/70 hover:text-gold transition-colors font-sans uppercase tracking-widest text-xs group"
          >
            {t('links.gallery')}
            <span className="absolute -bottom-2 left-1/2 w-0 h-px bg-gold transition-all group-hover:w-full group-hover:left-0 duration-300"></span>
          </button>

          {/* Spiritual Guide link */}
          <Link
            href="/spiritual-guide"
            className="relative font-sans uppercase tracking-widest text-xs text-text-primary/70 hover:text-gold transition-colors group"
          >
            {t('links.spiritualGuide')}
            <span className="absolute -bottom-2 left-1/2 w-0 h-px bg-gold transition-all group-hover:w-full group-hover:left-0 duration-300"></span>
          </Link>

          {/* Gathbandhan dropdown */}
          <div ref={dropdownRef} className="relative">
            <button
              onClick={() => setDropdownOpen(v => !v)}
              className="relative text-sm text-text-primary/70 hover:text-gold transition-colors font-sans uppercase tracking-widest text-xs flex items-center gap-1.5 group"
            >
              {t('links.gathbandhan')}
              <svg
                width="8" height="8" viewBox="0 0 8 8" fill="currentColor"
                className={`transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`}
              >
                <path d="M0 2l4 4 4-4z"/>
              </svg>
              <span className="absolute -bottom-2 left-1/2 w-0 h-px bg-gold transition-all group-hover:w-full group-hover:left-0 duration-300"></span>
            </button>

            {dropdownOpen && (
              <div className="absolute right-0 top-full mt-2 w-52 bg-bg/95 backdrop-blur-xl border border-gold/20 shadow-glass z-50 overflow-hidden">
                {/* Introduction */}
                <button
                  onClick={() => {
                    setDropdownOpen(false);
                    // Navigate home first if not there, then scroll
                    if (pathname !== '/') {
                      router.push('/');
                      setTimeout(() => document.getElementById('gathbandhan')?.scrollIntoView({ behavior: 'smooth' }), 300);
                    } else {
                      document.getElementById('gathbandhan')?.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  className="w-full flex items-center gap-3 px-4 py-3 font-sans text-[0.65rem] uppercase tracking-[0.18em] text-espresso/70 hover:text-maroon hover:bg-maroon/5 transition-all duration-200 text-left border-b border-gold/10"
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
                  </svg>
                  Introduction
                </button>

                {/* Visit Platform */}
                <a
                  href={GATHBANDHAN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setDropdownOpen(false)}
                  className="w-full flex items-center gap-3 px-4 py-3 font-sans text-[0.65rem] uppercase tracking-[0.18em] text-maroon/80 hover:text-white hover:bg-maroon transition-all duration-200"
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                    <polyline points="15 3 21 3 21 9"/>
                    <line x1="10" y1="14" x2="21" y2="3"/>
                  </svg>
                  Visit Platform
                </a>
              </div>
            )}
          </div>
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
