import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, ArrowRight, Images } from 'lucide-react';
import { Github } from './BrandIcons';
import { useLanguage } from '../../hooks/useLanguage';
import { Button } from './Button';
import { SpotlightSurface } from './MotionPrimitives';

export const ProjectCard = ({ project, onOpenCaseStudy, isSpotlight = false }) => {
  const { language, t } = useLanguage();
  const [spotlightShotIndex, setSpotlightShotIndex] = useState(0);
  const summary = project.summary[language] || project.summary.id;
  const screenshots = project.screenshots || [];

  if (isSpotlight) {
    const activeShot = screenshots[spotlightShotIndex] || screenshots[0];
    const activeShotLabel = activeShot?.label?.[language] || activeShot?.label?.id || project.title;

    return (
      <motion.article
        layout
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        <SpotlightSurface className="group rounded-2xl arch-surface overflow-hidden">
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <span className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-mono font-semibold bg-blue-600 text-white">
                    {t('projects.featuredSpotlight')}
                  </span>
                  <span className="text-xs font-mono text-slate-600 dark:text-slate-400">
                    {project.tag}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-3">
                  {project.title}
                </h3>

                <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed mb-5">
                  {summary}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.techStack.map((tech, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-1 rounded-lg text-xs font-mono font-medium bg-slate-100 dark:bg-slate-800/90 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                {project.stats && project.stats.length > 0 && (
                  <dl className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3.5 mb-5 rounded-xl bg-slate-100/80 dark:bg-[#0B111D] border border-slate-200 dark:border-slate-800 text-xs">
                    {project.stats.map((st, i) => (
                      <div key={i} className="min-w-0">
                        <dt className="font-medium text-slate-600 dark:text-slate-400">
                          {st.label}
                        </dt>
                        <dd className="font-mono font-semibold text-slate-900 dark:text-slate-100 truncate mt-0.5">
                          {st.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                )}

                <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
                  {project.liveDemoUrl && (
                    <Button
                      variant="primary"
                      size="md"
                      href={project.liveDemoUrl}
                      target="_blank"
                      icon={ExternalLink}
                      iconPosition="right"
                    >
                      {t('projects.liveDemo')}
                    </Button>
                  )}

                  <Button
                    variant="outline"
                    size="md"
                    onClick={() => onOpenCaseStudy(project)}
                    icon={ArrowRight}
                    iconPosition="right"
                  >
                    {t('projects.viewCaseStudy')}
                  </Button>

                  {project.githubUrl && (
                    <Button
                      variant="ghost"
                      size="md"
                      href={project.githubUrl}
                      target="_blank"
                      icon={Github}
                    >
                      {t('projects.githubRepo')}
                    </Button>
                  )}
                </div>
              </div>
            </div>

            {/* Interactive Multi-Screen Preview */}
            <div className="lg:col-span-6 p-5 sm:p-7 bg-slate-100/75 dark:bg-[#0B111D]/90 border-t lg:border-t-0 lg:border-l border-slate-200 dark:border-slate-800 flex flex-col justify-between gap-4">
              {activeShot ? (
                <>
                  <div className="rounded-xl overflow-hidden bg-[#090E18] border border-slate-300 dark:border-slate-700 shadow-sm">
                    <div className="aspect-[16/10] w-full flex items-center justify-center overflow-hidden">
                      <AnimatePresence mode="wait">
                        <motion.img
                          key={activeShot.src}
                          src={activeShot.src}
                          alt={`${project.title} - ${activeShotLabel}`}
                          width="768"
                          height="480"
                          loading="lazy"
                          initial={{ opacity: 0.25, scale: 0.99 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0.25, scale: 0.99 }}
                          transition={{ duration: 0.2 }}
                          className={
                            activeShot.isPortrait
                              ? 'h-full w-auto max-w-full object-contain py-2'
                              : 'w-full h-full object-cover object-top'
                          }
                        />
                      </AnimatePresence>
                    </div>
                    <div className="px-3.5 py-2 bg-slate-900 border-t border-white/10 flex items-center justify-between gap-2 text-xs">
                      <span className="font-medium text-slate-100 truncate">{activeShotLabel}</span>
                      <span className="font-mono text-[11px] text-slate-300 shrink-0">
                        {spotlightShotIndex + 1}/{screenshots.length}
                      </span>
                    </div>
                  </div>

                  <div
                    className="flex flex-wrap gap-1.5 no-print"
                    role="tablist"
                    aria-label={`${project.title} screens`}
                  >
                    {screenshots.map((shot, idx) => {
                      const label = shot.label?.[language] || shot.label?.id;
                      const isActive = idx === spotlightShotIndex;
                      return (
                        <button
                          key={shot.src}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          onClick={() => setSpotlightShotIndex(idx)}
                          className={`px-2.5 min-h-[38px] rounded-lg text-[11px] font-semibold transition-colors border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:focus-visible:ring-blue-400 ${
                            isActive
                              ? 'bg-blue-600 text-white border-blue-700 dark:border-blue-500'
                              : 'bg-white dark:bg-[#111827] text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700 hover:border-blue-600 dark:hover:border-blue-400'
                          }`}
                        >
                          {label}
                        </button>
                      );
                    })}
                  </div>
                </>
              ) : (
                <div>
                  <p className="text-xs font-mono font-semibold text-slate-600 dark:text-slate-400 mb-3">
                    {t('projects.modal.architecture')}
                  </p>
                  <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {project.caseStudy.architecture[language] || project.caseStudy.architecture.id}
                  </p>
                </div>
              )}
            </div>
          </div>
        </SpotlightSurface>
      </motion.article>
    );
  }

  const coverShot = screenshots[0];
  const coverLabel = coverShot?.label?.[language] || coverShot?.label?.id || project.title;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
    >
      <SpotlightSurface className="group flex flex-col justify-between rounded-2xl arch-surface hover:border-blue-600/80 dark:hover:border-blue-400/80 transition-colors overflow-hidden">
        <div className="relative z-10">
          {coverShot && (
            <button
              type="button"
              onClick={() => onOpenCaseStudy(project)}
              aria-label={`${project.title} - ${t('projects.viewCaseStudy')}`}
              className="block w-full text-left overflow-hidden bg-slate-950 border-b border-slate-200 dark:border-slate-800 relative focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-600"
            >
              <div className="aspect-[16/10] w-full overflow-hidden">
                <img
                  src={coverShot.src}
                  alt={`${project.title} - ${coverLabel}`}
                  width="640"
                  height="400"
                  loading="lazy"
                  className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                />
              </div>
              {screenshots.length > 1 && (
                <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-900/85 text-white border border-white/15 text-[11px] font-mono font-semibold">
                  <Images className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>
                    {screenshots.length} {t('projects.modal.screensCount')}
                  </span>
                </span>
              )}
            </button>
          )}

          <div className="p-6">
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="text-xs font-mono font-semibold text-blue-700 dark:text-blue-400">
                {project.tag}
              </span>
              <span className="text-[11px] font-mono text-slate-600 dark:text-slate-400">
                {project.repoStatus}
              </span>
            </div>

            <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-2.5 leading-snug">
              {project.title}
            </h3>

            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed mb-5">
              {summary}
            </p>

            {project.stats && project.stats.length > 0 && (
              <dl className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 py-3 px-3.5 mb-5 rounded-xl bg-slate-100/80 dark:bg-[#0B111D] border border-slate-200 dark:border-slate-800">
                {project.stats.map((st, i) => (
                  <div key={i} className="min-w-0">
                    <dt className="text-[11px] text-slate-600 dark:text-slate-400 font-medium">
                      {st.label}
                    </dt>
                    <dd className="text-xs font-semibold text-slate-900 dark:text-slate-100 truncate font-mono mt-0.5">
                      {st.value}
                    </dd>
                  </div>
                ))}
              </dl>
            )}

            <div className="flex flex-wrap gap-1.5">
              {project.techStack.map((tech, i) => (
                <span
                  key={i}
                  className="px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800/90 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 font-mono"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="relative z-10 px-6 py-3.5 border-t border-slate-200 dark:border-slate-800 bg-slate-100/65 dark:bg-[#0B111D]/85 flex items-center justify-between gap-3">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onOpenCaseStudy(project)}
            icon={ArrowRight}
            iconPosition="right"
            className="flex-1 sm:flex-initial"
          >
            {t('projects.viewCaseStudy')}
          </Button>

          <div className="flex items-center gap-1.5">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} GitHub Repository`}
                className="inline-flex items-center justify-center w-11 h-11 rounded-xl text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-slate-200/80 dark:hover:bg-slate-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:focus-visible:ring-blue-400"
                title="GitHub Repository"
              >
                <Github className="w-4.5 h-4.5" aria-hidden="true" />
              </a>
            )}

            {project.liveDemoUrl && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} Live Demo`}
                className="inline-flex items-center justify-center w-11 h-11 rounded-xl text-blue-700 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:focus-visible:ring-blue-400"
                title="Live Demo"
              >
                <ExternalLink className="w-4.5 h-4.5" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </SpotlightSurface>
    </motion.article>
  );
};
