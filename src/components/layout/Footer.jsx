import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowUp, MessageCircle } from 'lucide-react';
import { Github, Linkedin, Instagram } from '../ui/BrandIcons';
import { useLanguage } from '../../hooks/useLanguage';
import { scrollToSection } from '../../utils/helpers';

const CURRENT_YEAR = new Date().getFullYear();

export const Footer = () => {
  const { t } = useLanguage();
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLinkClick = (sectionId) => {
    if (pathname !== '/') {
      navigate(`/#${sectionId}`);
      return;
    }
    scrollToSection(sectionId);
  };

  const navLinks = [
    { id: 'about', label: t('nav.about') },
    { id: 'projects', label: t('nav.projects') },
    { id: 'skills', label: t('nav.skills') },
    { id: 'experience', label: t('nav.experience') },
    { id: 'analytics', label: t('nav.analytics') },
    { id: 'education', label: t('nav.education') },
    { id: 'contact', label: t('nav.contact') },
  ];

  return (
    <footer className="relative z-10 border-t border-slate-300/70 dark:border-slate-800 bg-white/85 dark:bg-[#070B12]/95 pt-12 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-slate-200 dark:border-slate-800">
          <div className="space-y-1.5 max-w-md">
            <div className="flex items-center gap-2.5">
              <img
                src="/closeup.jpeg"
                alt=""
                width="32"
                height="32"
                loading="lazy"
                className="w-8 h-8 rounded-full object-cover object-[center_42%] border border-slate-300 dark:border-slate-700"
              />
              <p className="text-sm font-bold text-slate-900 dark:text-white">
                Muhammad Irfan Setiawan, S.Kom.
              </p>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Software Engineer & Web Developer • Universitas Dian Nuswantoro (UDINUS)
            </p>
          </div>

          <div className="flex items-center gap-2">
            <a
              href="https://github.com/ipankexe"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="w-11 h-11 rounded-xl bg-slate-100 dark:bg-[#0F1624] border border-slate-300 dark:border-slate-700 flex items-center justify-center text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:border-blue-600 dark:hover:border-blue-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <Github className="w-4.5 h-4.5" aria-hidden="true" />
            </a>
            <a
              href="https://www.linkedin.com/in/irfanswettiawan"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="w-11 h-11 rounded-xl bg-slate-100 dark:bg-[#0F1624] border border-slate-300 dark:border-slate-700 flex items-center justify-center text-slate-700 dark:text-slate-300 hover:text-blue-700 dark:hover:text-blue-400 hover:border-blue-600 dark:hover:border-blue-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <Linkedin className="w-4.5 h-4.5" aria-hidden="true" />
            </a>
            <a
              href="https://wa.me/6285799479834"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp Contact"
              className="w-11 h-11 rounded-xl bg-slate-100 dark:bg-[#0F1624] border border-slate-300 dark:border-slate-700 flex items-center justify-center text-slate-700 dark:text-slate-300 hover:text-emerald-700 dark:hover:text-emerald-400 hover:border-emerald-600 dark:hover:border-emerald-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <MessageCircle className="w-4.5 h-4.5" aria-hidden="true" />
            </a>
            <a
              href="https://instagram.com/irfaanstwn"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram Profile"
              className="w-11 h-11 rounded-xl bg-slate-100 dark:bg-[#0F1624] border border-slate-300 dark:border-slate-700 flex items-center justify-center text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:border-blue-600 dark:hover:border-blue-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <Instagram className="w-4.5 h-4.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label={t('footer.backToTop')}
              title={t('footer.backToTop')}
              className="w-11 h-11 ml-1 rounded-xl bg-blue-600 hover:bg-blue-700 text-white border border-blue-700 dark:border-blue-500 flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 no-print"
            >
              <ArrowUp className="w-4.5 h-4.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-600 dark:text-slate-400">
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 no-print">
            {navLinks.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => handleLinkClick(link.id)}
                className="min-h-[36px] px-1 hover:text-slate-950 dark:hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
              >
                {link.label}
              </button>
            ))}
          </div>

          <p className="text-center md:text-right">
            © {CURRENT_YEAR} Muhammad Irfan Setiawan. {t('footer.rights')}
          </p>
        </div>

        <div className="print-only mt-4 pt-3 border-t border-slate-200 text-center text-[10px] text-slate-600">
          Portofolio Muhammad Irfan Setiawan, S.Kom. • Email: irfaanmuh27@gmail.com • WhatsApp: +62 857-9947-9834
        </div>
      </div>
    </footer>
  );
};
