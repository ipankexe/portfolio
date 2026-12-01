import React, { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Menu, X, FileDown, Presentation, Check } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { useIsland } from '../../hooks/useIsland';
import { ThemeToggle } from '../ui/ThemeToggle';
import { LanguageToggle } from '../ui/LanguageToggle';
import { Button } from '../ui/Button';
import { DownloadDropdown } from '../ui/DownloadDropdown';
import { scrollToSection, getPortfolioDeckPdf } from '../../utils/helpers';

export const Navbar = () => {
  const { language, t } = useLanguage();
  const { activity } = useIsland();
  const deckPdf = getPortfolioDeckPdf(language);
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const headerRef = useRef(null);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 30,
    restDelta: 0.001,
  });

  const navLinks = [
    { id: 'about', label: t('nav.about') },
    { id: 'projects', label: t('nav.projects') },
    { id: 'skills', label: t('nav.skills') },
    { id: 'experience', label: t('nav.experience') },
    { id: 'analytics', label: t('nav.analytics') },
    { id: 'education', label: t('nav.education') },
    { id: 'contact', label: t('nav.contact') },
  ];

  const activeSectionLabel =
    pathname !== '/'
      ? t('nav.projects')
      : activeSection === 'hero'
        ? language === 'id'
          ? 'Beranda'
          : 'Home'
        : navLinks.find((item) => item.id === activeSection)?.label || 'Home';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 28);

      if (pathname !== '/') return;
      const sections = ['hero', 'about', 'projects', 'skills', 'experience', 'analytics', 'education', 'contact'];
      const scrollPos = window.scrollY + 140;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    const onPointerDown = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onPointerDown);
    };
  }, [mobileMenuOpen]);

  const handleNavClick = (sectionId) => {
    setMobileMenuOpen(false);
    if (pathname !== '/') {
      navigate(sectionId === 'hero' ? '/' : `/#${sectionId}`);
      return;
    }
    if (sectionId === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      scrollToSection(sectionId);
    }
  };

  return (
    <header
      ref={headerRef}
      className="fixed top-3 sm:top-4 left-0 right-0 z-40 pointer-events-none px-3 sm:px-4 no-print"
    >
      <div
        className={`pointer-events-auto mx-auto transition-[max-width] duration-300 ease-out ${
          isScrolled ? 'max-w-[1120px]' : 'max-w-7xl'
        }`}
      >
        <div
          className={`liquid-glass-island relative rounded-[26px] transition-[padding] duration-300 ${
            isScrolled ? 'px-2 sm:px-3 py-1.5' : 'px-2.5 sm:px-4 py-2'
          }`}
        >
          <div className="flex items-center justify-between gap-1.5 sm:gap-2 min-w-0">
            {/* Brand Avatar + Circular Scroll Progress Ring */}
            <button
              type="button"
              onClick={() => handleNavClick('hero')}
              className="flex items-center gap-2 sm:gap-2.5 min-h-[44px] pl-0.5 pr-1 sm:pr-2.5 rounded-full group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:focus-visible:ring-blue-400 min-w-0 shrink"
              aria-label="Muhammad Irfan Setiawan Home"
            >
              <span className="relative w-9 h-9 rounded-full shrink-0 flex items-center justify-center">
                <svg
                  className="absolute inset-0 w-9 h-9 -rotate-90 pointer-events-none"
                  viewBox="0 0 36 36"
                  aria-hidden="true"
                >
                  <circle
                    cx="18"
                    cy="18"
                    r="16.2"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    className="text-slate-300/80 dark:text-slate-700/80"
                  />
                  <motion.circle
                    cx="18"
                    cy="18"
                    r="16.2"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    style={{ pathLength: smoothProgress }}
                    className="text-blue-600 dark:text-blue-400"
                  />
                </svg>
                <img
                  src="/closeup.jpeg"
                  alt=""
                  width="30"
                  height="30"
                  className="w-[30px] h-[30px] rounded-full object-cover object-[center_42%]"
                />
              </span>

              <div className="flex flex-col text-left min-w-0">
                <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white leading-tight group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors truncate">
                  M. Irfan Setiawan
                </span>
                <span className="text-[11px] font-mono text-slate-600 dark:text-slate-300 leading-tight truncate">
                  {isScrolled ? activeSectionLabel : 'Software Engineer'}
                </span>
              </div>
            </button>

            {/* Center Dynamic Island: Desktop Nav Pills */}
            <nav
              aria-label="Primary navigation"
              className="hidden xl:flex items-center gap-0.5 px-1 py-1 rounded-full bg-slate-900/[0.04] dark:bg-white/[0.05] border border-slate-900/[0.07] dark:border-white/[0.08] shrink-0"
            >
              {navLinks.map((link) => {
                const isActive = pathname === '/' && activeSection === link.id;
                return (
                  <button
                    key={link.id}
                    type="button"
                    onClick={() => handleNavClick(link.id)}
                    aria-current={isActive ? 'location' : undefined}
                    className={`relative px-2.5 min-h-[36px] rounded-full text-xs font-semibold whitespace-nowrap transition-colors select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:focus-visible:ring-blue-400 ${
                      isActive
                        ? 'text-white'
                        : 'text-slate-700 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="island-nav-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-blue-600 dark:bg-blue-500 shadow-sm -z-0"
                      />
                    )}
                    <span className="relative z-10">{link.label}</span>
                  </button>
                );
              })}
            </nav>

            {/* Right Controls */}
            <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
              <LanguageToggle />
              <ThemeToggle />
              <DownloadDropdown className="hidden md:block" />

              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                className="xl:hidden inline-flex items-center justify-center gap-1.5 w-11 sm:w-auto sm:px-3 min-h-[44px] rounded-full bg-white/90 dark:bg-slate-900/90 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-700 hover:border-blue-600 dark:hover:border-blue-400 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:focus-visible:ring-blue-400 shrink-0"
                aria-label={mobileMenuOpen ? t('nav.closeMenu') : t('nav.openMenu')}
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? (
                  <>
                    <X className="w-4 h-4" aria-hidden="true" />
                    <span className="hidden sm:inline">{t('nav.closeLabel')}</span>
                  </>
                ) : (
                  <>
                    <Menu className="w-4 h-4" aria-hidden="true" />
                    <span className="hidden sm:inline">{t('nav.menuLabel')}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Dynamic Island Live Activity Toast Pill */}
          <div aria-live="polite" className="flex justify-center">
            <AnimatePresence>
              {activity && (
                <motion.div
                  key={activity.id}
                  initial={{ opacity: 0, height: 0, y: -6 }}
                  animate={{ opacity: 1, height: 'auto', y: 0 }}
                  exit={{ opacity: 0, height: 0, y: -6 }}
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="overflow-hidden"
                >
                  <div className="mt-1.5 mb-0.5 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-950 text-xs font-semibold shadow-sm">
                    <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-emerald-500 text-white shrink-0">
                      <Check className="w-3 h-3" aria-hidden="true" />
                    </span>
                    <span>{activity.message}</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Dynamic Island Expanded Mobile/Tablet Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 380, damping: 30 }}
              className="xl:hidden mt-2.5 liquid-glass-island rounded-3xl px-4 pt-3.5 pb-5 overflow-hidden"
            >
              <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
                {navLinks.map((link) => {
                  const isActive = pathname === '/' && activeSection === link.id;
                  return (
                    <button
                      key={link.id}
                      type="button"
                      onClick={() => handleNavClick(link.id)}
                      className={`flex items-center justify-between px-4 min-h-[44px] rounded-xl text-sm font-semibold transition-colors text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                        isActive
                          ? 'bg-blue-600 text-white'
                          : 'text-slate-800 dark:text-slate-100 hover:bg-slate-900/5 dark:hover:bg-white/10'
                      }`}
                    >
                      <span>{link.label}</span>
                      {isActive && (
                        <span className="text-[11px] font-mono opacity-90">
                          {language === 'id' ? 'Aktif' : 'Active'}
                        </span>
                      )}
                    </button>
                  );
                })}

                <div className="pt-3 mt-2 border-t border-slate-300/70 dark:border-slate-700/80 grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <Button
                    variant="primary"
                    size="md"
                    href="/Muhammad-Irfan-Setiawan-CV.pdf"
                    download="Muhammad-Irfan-Setiawan-CV.pdf"
                    icon={FileDown}
                    className="w-full"
                  >
                    {t('nav.downloadCv')}
                  </Button>
                  <Button
                    variant="outline"
                    size="md"
                    href={deckPdf.href}
                    download={deckPdf.filename}
                    onClick={() => setMobileMenuOpen(false)}
                    icon={Presentation}
                    className="w-full justify-center"
                  >
                    {t('nav.downloadPortfolio')}
                  </Button>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};
