import React from 'react';
import { Binary, ScanFace, ExternalLink, AlertCircle, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { Button } from '../ui/Button';
import { ScrollReveal, SpotlightSurface } from '../ui/MotionPrimitives';

export const DataAnalytics = () => {
  const { t } = useLanguage();

  const faceTrackerPoints = Array.isArray(t('analytics.faceTrackerPoints'))
    ? t('analytics.faceTrackerPoints')
    : [];
  const dataMiningPoints = Array.isArray(t('analytics.dataMiningPoints'))
    ? t('analytics.dataMiningPoints')
    : [];

  return (
    <section id="analytics" className="py-16 sm:py-22 lg:py-26">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal preset="rise">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div className="max-w-2xl">
              <p className="text-xs font-mono font-semibold text-blue-700 dark:text-blue-400 mb-2">
                {t('analytics.badge')}
              </p>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-3">
                {t('analytics.title')}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                {t('analytics.subtitle')}
              </p>
            </div>

            <div className="max-w-md p-3.5 rounded-2xl arch-surface flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 text-blue-700 dark:text-blue-400 shrink-0 mt-0.5" aria-hidden="true" />
              <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                {t('analytics.disclaimer')}
              </p>
            </div>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ScrollReveal preset="slideLeft">
            <SpotlightSurface
              as="article"
              className="h-full p-6 sm:p-7 rounded-2xl arch-surface flex flex-col justify-between gap-6"
            >
              <div className="relative z-10">
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-[#0B111D] border border-slate-200 dark:border-slate-700 flex items-center justify-center text-blue-700 dark:text-blue-400">
                    <ScanFace className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <span className="text-xs font-mono text-slate-600 dark:text-slate-400 font-semibold">
                    Jupyter Notebook + Django
                  </span>
                </div>

                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                  {t('analytics.faceTrackerTitle')}
                </h3>

                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed mb-5">
                  {t('analytics.faceTrackerDesc')}
                </p>

                <ul className="space-y-2 mb-5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                  {faceTrackerPoints.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5">
                  {['Python', 'OpenCV', 'ImageDataGenerator', 'Django', 'Jupyter'].map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-lg text-xs font-mono bg-slate-100 dark:bg-slate-800/90 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="relative z-10">
                <Button
                  variant="outline"
                  size="md"
                  href="https://github.com/ipankexe/ML-A11202214681-UAS"
                  target="_blank"
                  icon={ExternalLink}
                  iconPosition="right"
                  className="w-full justify-between"
                >
                  <span>{t('analytics.viewNotebookRepo')}</span>
                </Button>
              </div>
            </SpotlightSurface>
          </ScrollReveal>

          <ScrollReveal preset="slideRight" delay={0.08}>
            <SpotlightSurface
              as="article"
              className="h-full p-6 sm:p-7 rounded-2xl arch-surface flex flex-col justify-between gap-6"
            >
              <div className="relative z-10">
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-[#0B111D] border border-slate-200 dark:border-slate-700 flex items-center justify-center text-blue-700 dark:text-blue-400">
                    <Binary className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <span className="text-xs font-mono text-slate-600 dark:text-slate-400 font-semibold">
                    Pandas & EDA
                  </span>
                </div>

                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                  {t('analytics.dataMiningTitle')}
                </h3>

                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed mb-5">
                  {t('analytics.dataMiningDesc')}
                </p>

                <ul className="space-y-2 mb-5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                  {dataMiningPoints.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5">
                  {['Python', 'Pandas', 'NumPy', 'Matplotlib', 'EDA', 'Data Mining'].map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-lg text-xs font-mono bg-slate-100 dark:bg-slate-800/90 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="relative z-10">
                <Button
                  variant="outline"
                  size="md"
                  href="https://github.com/ipankexe/DataMining24"
                  target="_blank"
                  icon={ExternalLink}
                  iconPosition="right"
                  className="w-full justify-between"
                >
                  <span>{t('analytics.viewNotebookRepo')}</span>
                </Button>
              </div>
            </SpotlightSurface>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};
