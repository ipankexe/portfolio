import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../../hooks/useLanguage';

export const ProjectFilter = ({ activeCategory, onSelectCategory, counts = {} }) => {
  const { t } = useLanguage();

  const categories = [
    { id: 'all', label: t('projects.filters.all'), count: counts.all || 0 },
    { id: 'web', label: t('projects.filters.web'), count: counts.web || 0 },
    { id: 'backend', label: t('projects.filters.backend'), count: counts.backend || 0 },
    { id: 'data', label: t('projects.filters.data'), count: counts.data || 0 },
    { id: 'ml', label: t('projects.filters.ml'), count: counts.ml || 0 },
  ].filter((cat) => cat.id === 'all' || cat.count > 0);

  return (
    <div
      className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl arch-surface no-print"
      role="tablist"
      aria-label="Project filter tabs"
    >
      {categories.map((cat) => {
        const isActive = activeCategory === cat.id;
        return (
          <button
            key={cat.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onSelectCategory(cat.id)}
            className={`relative px-3.5 min-h-[44px] rounded-xl text-xs sm:text-sm font-semibold transition-colors select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:focus-visible:ring-blue-400 ${
              isActive
                ? 'text-white'
                : 'text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId="project-filter-pill"
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                className="absolute inset-0 rounded-xl bg-blue-600 dark:bg-blue-500 shadow-sm"
              />
            )}
            <span className="relative z-10 flex items-center gap-2">
              <span>{cat.label}</span>
              <span
                className={`text-[11px] px-1.5 py-0.5 rounded-md font-mono ${
                  isActive
                    ? 'bg-blue-700/80 dark:bg-blue-700 text-white'
                    : 'bg-slate-200/80 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                }`}
              >
                {cat.count}
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
};
