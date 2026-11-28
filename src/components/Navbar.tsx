import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, Menu, X, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { useLanguage } from '../context/LanguageContext';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const navItems = [
  { labelBn: 'Home', labelEn: 'Home', path: '/' },
  { labelBn: 'Doctors', labelEn: 'Doctors', path: '/doctors' },
  { labelBn: 'Services', labelEn: 'Services', path: '/services' },
  { labelBn: 'Gallery', labelEn: 'Gallery', path: '/gallery' },
  { labelBn: 'About', labelEn: 'About', path: '/about' },
  { labelBn: 'Contact', labelEn: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const location = useLocation();
  const { lang, setLang, t } = useLanguage();

  React.useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  React.useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full transition-[background-color,box-shadow,border-color] duration-200',
        scrolled
          ? 'glass shadow-sm shadow-slate-900/5'
          : 'bg-white/95 backdrop-blur-sm border-b border-slate-100'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-2 sm:gap-4 md:gap-5 lg:gap-7 h-16 md:h-[72px]">
          {/* Zone 1: Brand Logo & Two-Line Wordmark */}
          <Link
            to="/"
            className="flex items-center gap-2 sm:gap-2.5 shrink-0 whitespace-nowrap group focus-visible:rounded-lg min-w-0"
            aria-label="Janasheba Hospital & Diagnostic Center Home"
          >
            <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-full overflow-hidden flex items-center justify-center bg-white border border-slate-200/80 shadow-xs transition-transform duration-200 group-hover:scale-105 shrink-0">
              <img
                src="https://lh3.googleusercontent.com/d/1GpYSTYzLQYSzGE9Uf01iMYmkJPsTr5B7"
                alt="Janasheba Hospital Logo"
                className="w-full h-full object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
            <span className="flex flex-col leading-tight shrink-0 whitespace-nowrap">
              <span className="text-primary font-extrabold text-[14px] sm:text-lg leading-tight tracking-tight">
                {t('জনসেবা হাসপাতাল', 'Janasheba Hospital')}
              </span>
              <span className="text-secondary font-semibold text-[10px] sm:text-xs leading-tight">
                {t('এন্ড ডায়াগনস্টিক সেন্টার', '& Diagnostic Center')}
              </span>
            </span>
          </Link>

          {/* Zone 2: Clean Single-Line Nav Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex md:ml-auto items-center gap-5 lg:gap-7"
          >
            {navItems.map((item) => {
              const isActive =
                item.path === '/'
                  ? location.pathname === '/'
                  : location.pathname.startsWith(item.path);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={cn(
                    'relative py-2 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150',
                    isActive
                      ? 'text-primary'
                      : 'text-slate-600 hover:text-slate-950'
                  )}
                >
                  {lang === 'en' ? item.labelEn : item.labelBn}
                  {isActive && (
                    <motion.span
                      layoutId="desktop-nav-underline"
                      transition={{ type: 'spring', stiffness: 450, damping: 36 }}
                      className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-primary rounded-full"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: Language Switch (desktop & mobile left of menu) + Mobile Menu Trigger */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <div
              id="navbar-lang-switch"
              role="group"
              aria-label={t('ভাষা পরিবর্তন করুন', 'Switch language')}
              className="inline-flex items-center p-0.5 sm:p-1 rounded-xl bg-slate-100 border border-slate-200/80 shrink-0"
            >
              <Globe size={13} className="text-slate-500 ml-1.5 mr-1 hidden sm:block shrink-0" />
              <button
                type="button"
                onClick={() => setLang('bn')}
                aria-pressed={lang === 'bn'}
                className={cn(
                  'relative px-2 sm:px-2.5 py-1 sm:py-1.5 rounded-lg text-[11px] sm:text-xs font-bold transition-colors duration-150 whitespace-nowrap shrink-0',
                  lang === 'bn'
                    ? 'text-white'
                    : 'text-slate-600 hover:text-slate-900'
                )}
              >
                {lang === 'bn' && (
                  <motion.span
                    layoutId="lang-switch-pill"
                    transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                    className="absolute inset-0 bg-primary rounded-lg shadow-xs"
                  />
                )}
                <span className="relative z-10">বাংলা</span>
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                aria-pressed={lang === 'en'}
                className={cn(
                  'relative px-2 sm:px-2.5 py-1 sm:py-1.5 rounded-lg text-[11px] sm:text-xs font-bold transition-colors duration-150 whitespace-nowrap shrink-0',
                  lang === 'en'
                    ? 'text-white'
                    : 'text-slate-600 hover:text-slate-900'
                )}
              >
                {lang === 'en' && (
                  <motion.span
                    layoutId="lang-switch-pill"
                    transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                    className="absolute inset-0 bg-primary rounded-lg shadow-xs"
                  />
                )}
                <span className="relative z-10">EN</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-expanded={isOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={isOpen ? t('মেনু বন্ধ করুন', 'Close menu') : t('মেনু খুলুন', 'Open menu')}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl text-slate-700 hover:text-primary hover:bg-slate-100 active:scale-95 transition-all"
            >
              {isOpen ? <X size={23} /> : <Menu size={23} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden absolute inset-x-0 top-full bg-white border-b border-slate-200 shadow-xl"
          >
            <nav aria-label="Mobile Navigation" className="px-4 py-4 space-y-1 max-h-[calc(100dvh-4rem)] overflow-y-auto">
              {navItems.map((item) => {
                const isActive =
                  item.path === '/'
                    ? location.pathname === '/'
                    : location.pathname.startsWith(item.path);
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setIsOpen(false)}
                    className={cn(
                      'flex items-center justify-between px-4 min-h-[46px] text-base font-semibold rounded-xl transition-colors active:scale-[0.99]',
                      isActive
                        ? 'text-primary bg-primary/8'
                        : 'text-slate-700 hover:text-primary hover:bg-slate-50'
                    )}
                  >
                    <span>{lang === 'en' ? item.labelEn : item.labelBn}</span>
                    {isActive && <span className="w-1.5 h-1.5 rounded-full bg-primary" />}
                  </Link>
                );
              })}

              <div className="pt-3 mt-2 border-t border-slate-100">
                <a
                  id="mobile-nav-call-btn"
                  href="tel:01307225587"
                  className="btn-primary w-full py-3.5 px-5 text-base"
                >
                  <Phone size={18} />
                  <span>{t('জরুরি কল: 01307-225587', 'Emergency Call: 01307-225587')}</span>
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
