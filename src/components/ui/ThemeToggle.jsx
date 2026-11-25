import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';
import { useLanguage } from '../../hooks/useLanguage';
import { useIsland } from '../../hooks/useIsland';

export const ThemeToggle = ({ className = '' }) => {
  const { isDark, toggleTheme } = useTheme();
  const { language, t } = useLanguage();
  const { notifyIsland } = useIsland();

  const handleToggle = () => {
    const nextIsDark = !isDark;
    toggleTheme();
    notifyIsland(
      nextIsDark
        ? language === 'id'
          ? 'Tema Gelap Aktif'
          : 'Dark Mode Active'
        : language === 'id'
          ? 'Tema Terang Liquid Glass'
          : 'Light Liquid Glass Active'
    );
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      className={`inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/90 dark:bg-slate-900/90 text-slate-800 dark:text-slate-200 border border-slate-300 dark:border-slate-700 hover:border-blue-600 dark:hover:border-blue-400 hover:text-blue-700 dark:hover:text-blue-400 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:focus-visible:ring-blue-400 dark:focus-visible:ring-offset-[#070B12] transition-[colors,transform] select-none ${className}`}
      aria-label={t('nav.toggleTheme')}
      aria-pressed={isDark}
      title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
    >
      {isDark ? (
        <Moon className="w-4 h-4 text-blue-400" aria-hidden="true" />
      ) : (
        <Sun className="w-4 h-4 text-amber-700" aria-hidden="true" />
      )}
    </button>
  );
};
