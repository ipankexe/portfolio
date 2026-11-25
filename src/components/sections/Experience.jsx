import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useSpring, useReducedMotion } from 'framer-motion';
import { Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import { experiences } from '../../data/experience';
import { useLanguage } from '../../hooks/useLanguage';
import { ScrollReveal, SpotlightSurface } from '../ui/MotionPrimitives';

export const Experience = () => {
  const { language, t } = useLanguage();
  const [filterType, setFilterType] = useState('all');
  const timelineRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 55%'],
  });

  const timelineScaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  // Show all experiences when printing so filtered tabs stay complete in PDF exports.
  useEffect(() => {
    let savedFilter = filterType;
    const handleBeforePrint = () => {
      savedFilter = filterType;
      setFilterType('all');
    };
    const handleAfterPrint = () => {
      setFilterType(savedFilter);
    };

    window.addEventListener('beforeprint', handleBeforePrint);
    window.addEventListener('afterprint', handleAfterPrint);
    return () => {
      window.removeEventListener('beforeprint', handleBeforePrint);
      window.removeEventListener('afterprint', handleAfterPrint);
    };
  }, [filterType]);

  const filteredExperiences = experiences.filter((exp) => {
    if (filterType === 'all') return true;
    return exp.type === filterType;
  });

  const tabs = [
    { id: 'all', label: t('experience.tabAll') },
    { id: 'tech', label: t('experience.tabTech') },
    { id: 'transferable', label: t('experience.tabTransferable') },
  ];

  return (
    <section id="experience" className="py-16 sm:py-22 lg:py-26 arch-section-band">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal preset="rise">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-mono font-semibold text-blue-700 dark:text-blue-400 mb-2">
                {t('experience.badge')}
              </p>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-3">
                {t('experience.title')}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                {t('experience.subtitle')}
              </p>
            </div>

            <div
              className="inline-flex flex-wrap p-1.5 rounded-2xl arch-surface self-start no-print"
              role="tablist"
              aria-label="Experience filter tabs"
            >
              {tabs.map((tab) => {
                const isActive = filterType === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setFilterType(tab.id)}
                    className={`relative px-3.5 min-h-[44px] rounded-xl text-xs sm:text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                      isActive
                        ? 'text-white'
                        : 'text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="experience-tab-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-xl bg-blue-600 dark:bg-blue-500 shadow-sm"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </ScrollReveal>

        <div ref={timelineRef} className="relative pl-6 sm:pl-10">
          {/* Scroll-linked Timeline Rail */}
          <div
            aria-hidden="true"
            className="absolute left-2 sm:left-3 top-3 bottom-3 w-0.5 bg-slate-300 dark:bg-slate-800 rounded-full no-print"
          >
            <motion.div
              style={
                prefersReducedMotion
                  ? { scaleY: 1, originY: 0 }
                  : { scaleY: timelineScaleY, originY: 0 }
              }
              className="w-full h-full bg-blue-600 dark:bg-blue-400 rounded-full"
            />
          </div>

          <div className="space-y-8">
            {filteredExperiences.map((exp, index) => {
              const role = exp.role[language] || exp.role.id;
              const org = exp.organization[language] || exp.organization.id;
              const period = exp.period[language] || exp.period.id;
              const summary = exp.summary[language] || exp.summary.id;
              const badge = exp.badge[language] || exp.badge.id;
              const isTech = exp.type === 'tech';

              return (
                <motion.article
                  key={exp.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.14 }}
                  transition={{ duration: 0.45, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  className="relative"
                >
                  {/* Milestone Node */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-6 sm:-left-10 top-7 translate-x-[3px] sm:translate-x-[7px] w-3 h-3 rounded-full border-2 no-print ${
                      isTech
                        ? 'bg-blue-600 dark:bg-blue-400 border-white dark:border-[#0B111D]'
                        : 'bg-amber-600 dark:bg-amber-400 border-white dark:border-[#0B111D]'
                    }`}
                  />

                  <SpotlightSurface className="p-6 sm:p-8 rounded-2xl arch-surface">
                    <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10">
                      <div className="lg:col-span-4 space-y-3">
                        <span
                          className={`inline-block px-2.5 py-1 rounded-lg text-xs font-mono font-semibold border ${
                            isTech
                              ? 'bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-800'
                              : 'bg-amber-50 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300 border-amber-300 dark:border-amber-800'
                          }`}
                        >
                          {badge}
                        </span>

                        <div className="space-y-1 text-xs font-mono text-slate-600 dark:text-slate-400 pt-1">
                          <p className="flex items-center gap-2">
                            <Calendar className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>{period}</span>
                          </p>
                          <p className="flex items-center gap-2">
                            <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>{exp.location}</span>
                          </p>
                        </div>

                        {exp.photo && (
                          <figure className="pt-2">
                            <div className="aspect-[4/3] w-full rounded-xl overflow-hidden bg-slate-900 border border-slate-300 dark:border-slate-700">
                              <img
                                src={exp.photo.src}
                                alt={exp.photo.alt[language] || exp.photo.alt.id}
                                width="480"
                                height="360"
                                loading="lazy"
                                className="w-full h-full object-cover object-center hover:scale-[1.03] transition-transform duration-500"
                              />
                            </div>
                            <figcaption className="mt-2 text-[11px] text-slate-600 dark:text-slate-400 leading-snug">
                              {exp.photo.caption[language] || exp.photo.caption.id}
                            </figcaption>
                          </figure>
                        )}
                      </div>

                      <div className="lg:col-span-8">
                        <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white leading-snug">
                          {role}
                        </h3>
                        <p className="text-sm sm:text-base font-semibold text-slate-700 dark:text-slate-300 mt-1 mb-4">
                          {org}
                        </p>

                        <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed mb-5">
                          {summary}
                        </p>

                        {exp.points && (
                          <div className="space-y-3 mb-5">
                            <h4 className="text-xs font-bold font-mono text-slate-600 dark:text-slate-400">
                              {t('experience.keyContributions')}
                            </h4>
                            <ul className="space-y-2.5">
                              {(exp.points[language] || exp.points.id).map((point, pIdx) => (
                                <li key={pIdx} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                                  <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0 mt-1" aria-hidden="true" />
                                  <span>{point}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {exp.transferablePillars && (
                          <div className="space-y-3 mb-5">
                            <h4 className="text-xs font-bold font-mono text-amber-800 dark:text-amber-400">
                              {t('experience.transferableHeading')}
                            </h4>
                            <dl className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              {exp.transferablePillars.map((pillar, pilIdx) => (
                                <div
                                  key={pilIdx}
                                  className="p-4 rounded-xl bg-slate-100/80 dark:bg-[#0B111D] border border-slate-200 dark:border-slate-800"
                                >
                                  <dt className="text-sm font-bold text-slate-900 dark:text-white mb-1">
                                    {pillar.title[language] || pillar.title.id}
                                  </dt>
                                  <dd className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                                    {pillar.desc[language] || pillar.desc.id}
                                  </dd>
                                </div>
                              ))}
                            </dl>
                          </div>
                        )}

                        <div className="flex flex-wrap gap-1.5 pt-4 border-t border-slate-200 dark:border-slate-800">
                          {exp.techStack.map((tech, tIdx) => (
                            <span
                              key={tIdx}
                              className="px-2.5 py-1 rounded-lg text-xs font-mono font-medium bg-slate-100 dark:bg-slate-800/90 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </SpotlightSurface>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
