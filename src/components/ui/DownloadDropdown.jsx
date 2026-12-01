import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FileDown, ChevronDown, FileText, Presentation, MonitorPlay } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { useIsland } from '../../hooks/useIsland';
import { getPortfolioDeckPdf } from '../../utils/helpers';

export const DownloadDropdown = ({ className = '' }) => {
  const { language, t } = useLanguage();
  const { notifyIsland } = useIsland();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const triggerRef = useRef(null);
  const deckPdf = getPortfolioDeckPdf(language);

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const handleDownloadPortfolio = () => {
    setIsOpen(false);
    notifyIsland(
      language === 'id'
        ? 'Mengunduh Portofolio Presentasi (PDF)'
        : 'Downloading Portfolio Presentation (PDF)'
    );
  };

  return (
    <div className={`relative ${className}`} ref={dropdownRef}>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="inline-flex items-center gap-1.5 px-3.5 min-h-[44px] rounded-full text-xs font-semibold whitespace-nowrap bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white border border-blue-700 dark:border-blue-500 transition-colors select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:focus-visible:ring-blue-400 dark:focus-visible:ring-offset-[#070B12]"
        aria-expanded={isOpen}
        aria-haspopup="menu"
      >
        <FileDown className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>{t('nav.downloadDropdown')}</span>
        <ChevronDown
          className={`w-3.5 h-3.5 transition-transform duration-150 ${isOpen ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            role="menu"
            initial={{ opacity: 0, y: 8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
            className="absolute right-0 mt-2.5 w-64 p-1.5 rounded-2xl liquid-glass-island z-50"
          >
            <a
              role="menuitem"
              href="/Muhammad-Irfan-Setiawan-CV.pdf"
              download="Muhammad-Irfan-Setiawan-CV.pdf"
              onClick={() => setIsOpen(false)}
              className="flex items-start gap-3 p-2.5 min-h-[44px] rounded-xl hover:bg-slate-900/5 dark:hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 flex items-center justify-center text-blue-700 dark:text-blue-400 shrink-0 mt-0.5">
                <FileText className="w-4 h-4" aria-hidden="true" />
              </div>
              <div className="flex-1 min-w-0 text-left">
                <p className="text-xs font-bold text-slate-900 dark:text-white">
                  {t('nav.cvLabel')}
                </p>
                <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-tight mt-0.5">
                  {t('nav.cvSubtext')}
                </p>
              </div>
            </a>

            <div className="my-1 border-t border-slate-300/60 dark:border-slate-700/70" />

            <a
              role="menuitem"
              href={deckPdf.href}
              download={deckPdf.filename}
              onClick={handleDownloadPortfolio}
              className="w-full flex items-start gap-3 p-2.5 min-h-[44px] rounded-xl hover:bg-slate-900/5 dark:hover:bg-white/10 transition-colors text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <div className="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 flex items-center justify-center text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5">
                <Presentation className="w-4 h-4" aria-hidden="true" />
              </div>
              <div className="flex-1 min-w-0 text-left">
                <p className="text-xs font-bold text-slate-900 dark:text-white">
                  {t('nav.portfolioLabel')}
                </p>
                <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-tight mt-0.5">
                  {t('nav.portfolioSubtext')}
                </p>
              </div>
            </a>

            <div className="my-1 border-t border-slate-300/60 dark:border-slate-700/70" />

            <Link
              role="menuitem"
              to={`/deck?lang=${language}`}
              onClick={() => setIsOpen(false)}
              className="w-full flex items-start gap-3 p-2.5 min-h-[44px] rounded-xl hover:bg-slate-900/5 dark:hover:bg-white/10 transition-colors text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 flex items-center justify-center text-slate-800 dark:text-slate-200 shrink-0 mt-0.5">
                <MonitorPlay className="w-4 h-4" aria-hidden="true" />
              </div>
              <div className="flex-1 min-w-0 text-left">
                <p className="text-xs font-bold text-slate-900 dark:text-white">
                  {t('nav.deckPreviewLabel')}
                </p>
                <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-tight mt-0.5">
                  {t('nav.deckPreviewSubtext')}
                </p>
              </div>
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
