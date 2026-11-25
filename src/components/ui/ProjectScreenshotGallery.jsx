import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';

export const ProjectScreenshotGallery = ({ screenshots = [], projectTitle }) => {
  const { language, t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);

  if (!screenshots || screenshots.length === 0) return null;

  const safeIndex = activeIndex < screenshots.length ? activeIndex : 0;
  const current = screenshots[safeIndex];
  const caption = current.label?.[language] || current.label?.id || projectTitle;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? screenshots.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === screenshots.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-xs font-bold font-mono text-slate-700 dark:text-slate-300">
          {t('projects.modal.galleryTitle')}
        </h3>
        <span className="text-xs font-mono text-slate-600 dark:text-slate-400">
          {String(safeIndex + 1).padStart(2, '0')} / {String(screenshots.length).padStart(2, '0')}
        </span>
      </div>

      <div className="relative rounded-xl overflow-hidden bg-slate-950 border border-slate-300 dark:border-slate-700">
        <div className="aspect-[16/10] w-full flex items-center justify-center bg-[#090E18] overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.img
              key={current.src}
              src={current.src}
              alt={`${projectTitle} - ${caption}`}
              width="960"
              height="600"
              loading="lazy"
              initial={{ opacity: 0, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.985 }}
              transition={{ duration: 0.2 }}
              className={
                current.isPortrait
                  ? 'h-full w-auto max-w-full object-contain py-2'
                  : 'w-full h-full object-contain sm:object-cover object-top'
              }
            />
          </AnimatePresence>
        </div>

        {screenshots.length > 1 && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              aria-label={t('projects.modal.prevImage')}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-slate-900/80 hover:bg-slate-900 text-white border border-white/20 flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label={t('projects.modal.nextImage')}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-slate-900/80 hover:bg-slate-900 text-white border border-white/20 flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </>
        )}

        <div className="px-4 py-2.5 bg-slate-900/90 border-t border-white/10 flex items-center justify-between gap-3">
          <p className="text-xs font-medium text-slate-100 truncate">{caption}</p>
          <span className="text-[11px] font-mono text-slate-300 shrink-0">
            {safeIndex + 1}/{screenshots.length}
          </span>
        </div>
      </div>

      {screenshots.length > 1 && (
        <div
          className="flex items-center gap-2 overflow-x-auto pb-1"
          role="tablist"
          aria-label={t('projects.modal.galleryTitle')}
        >
          {screenshots.map((shot, idx) => {
            const shotLabel = shot.label?.[language] || shot.label?.id || `Screen ${idx + 1}`;
            const isSelected = idx === safeIndex;
            return (
              <button
                key={shot.src}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveIndex(idx)}
                className={`shrink-0 px-3 min-h-[40px] rounded-lg text-xs font-semibold transition-colors border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:focus-visible:ring-blue-400 ${
                  isSelected
                    ? 'bg-blue-600 text-white border-blue-700 dark:border-blue-500'
                    : 'bg-white dark:bg-[#111827] text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700 hover:border-blue-600 dark:hover:border-blue-400'
                }`}
              >
                {shotLabel}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
