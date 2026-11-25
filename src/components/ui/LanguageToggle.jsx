import React from 'react';
import { Languages } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { useIsland } from '../../hooks/useIsland';

export const LanguageToggle = ({ className = '' }) => {
  const { language, setLanguage, t } = useLanguage();
  const { notifyIsland } = useIsland();

  const handleChange = (nextLang) => {
    if (nextLang === language) return;
    setLanguage(nextLang);
    notifyIsland(nextLang === 'id' ? 'Bahasa Indonesia' : 'English Language');
  };

  return (
    <div
      className={`inline-flex items-center p-1 min-h-[44px] rounded-full bg-white/90 dark:bg-slate-900/90 border border-slate-300 dark:border-slate-700 text-xs font-semibold ${className}`}
      role="group"
      aria-label={t('nav.toggleLang')}
    >
      <Languages className="w-3.5 h-3.5 ml-1.5 mr-1 text-slate-600 dark:text-slate-300 shrink-0 hidden sm:block" aria-hidden="true" />
      <button
        type="button"
        onClick={() => handleChange('id')}
        className={`px-2 sm:px-2.5 min-h-[34px] rounded-full transition-colors select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:focus-visible:ring-blue-400 ${
          language === 'id'
            ? 'bg-blue-600 text-white font-bold'
            : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
        }`}
        aria-pressed={language === 'id'}
      >
        ID
      </button>

      <button
        type="button"
        onClick={() => handleChange('en')}
        className={`px-2 sm:px-2.5 min-h-[34px] rounded-full transition-colors select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:focus-visible:ring-blue-400 ${
          language === 'en'
            ? 'bg-blue-600 text-white font-bold'
            : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
        }`}
        aria-pressed={language === 'en'}
      >
        EN
      </button>
    </div>
  );
};
