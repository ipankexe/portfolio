import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Code2,
  Layers,
  Server,
  Database,
  Wrench,
  Binary,
  ExternalLink,
  Info,
} from 'lucide-react';
import { skillsData } from '../../data/skills';
import { projects } from '../../data/projects';
import { useLanguage } from '../../hooks/useLanguage';
import { Button } from '../ui/Button';
import { ScrollReveal, SpotlightSurface } from '../ui/MotionPrimitives';

export const Skills = () => {
  const { language, t } = useLanguage();
  const [activeTab, setActiveTab] = useState('technical');
  const [selectedSkill, setSelectedSkill] = useState(null);

  const getCategoryIcon = (id) => {
    switch (id) {
      case 'languages':
        return Code2;
      case 'frontend':
        return Layers;
      case 'backend':
        return Server;
      case 'database':
        return Database;
      case 'tools':
        return Wrench;
      case 'data-ai':
        return Binary;
      default:
        return Code2;
    }
  };

  const relatedProjects = selectedSkill
    ? projects.filter((p) => selectedSkill.projects.includes(p.slug) || selectedSkill.projects.includes(p.id))
    : [];

  return (
    <section id="skills" className="py-16 sm:py-22 lg:py-26">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal preset="rise">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-mono font-semibold text-blue-700 dark:text-blue-400 mb-2">
                {t('skills.badge')}
              </p>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-3">
                {t('skills.title')}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                {t('skills.subtitle')}
              </p>
            </div>

            <div
              className="inline-flex p-1.5 rounded-2xl arch-surface self-start no-print"
              role="tablist"
              aria-label="Skill category tabs"
            >
              {[
                { id: 'technical', label: t('skills.tabTechnical') },
                { id: 'soft', label: t('skills.tabSoft') },
              ].map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setActiveTab(tab.id);
                      setSelectedSkill(null);
                    }}
                    className={`relative px-4 min-h-[44px] rounded-xl text-xs sm:text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                      isActive
                        ? 'text-white'
                        : 'text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="skills-tab-pill"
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

        {activeTab === 'technical' && (
          <div className="space-y-6">
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 no-print">
              {t('skills.clickPrompt')}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {skillsData.technicalCategories.map((category, cIdx) => {
                const IconComponent = getCategoryIcon(category.id);
                return (
                  <ScrollReveal key={category.id} preset="scaleSettle" delay={cIdx * 0.04}>
                    <SpotlightSurface className="h-full p-5 rounded-2xl arch-surface">
                      <div className="relative z-10 flex items-center gap-2.5 mb-4 pb-3 border-b border-slate-200 dark:border-slate-800">
                        <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-[#0B111D] border border-slate-200 dark:border-slate-700 flex items-center justify-center text-blue-700 dark:text-blue-400">
                          <IconComponent className="w-4 h-4" aria-hidden="true" />
                        </div>
                        <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                          {category.title[language] || category.title.id}
                        </h3>
                      </div>

                      <div className="relative z-10 flex flex-wrap gap-2">
                        {category.items.map((skill, idx) => {
                          const isSelected = selectedSkill?.name === skill.name;
                          return (
                            <motion.button
                              key={idx}
                              type="button"
                              whileTap={{ scale: 0.97 }}
                              aria-pressed={isSelected}
                              onClick={() => setSelectedSkill(isSelected ? null : skill)}
                              className={`text-left px-3 py-2 min-h-[44px] rounded-xl text-xs transition-colors select-none border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:focus-visible:ring-blue-400 ${
                                isSelected
                                  ? 'bg-blue-600 text-white border-blue-700 dark:border-blue-500 shadow-sm'
                                  : 'bg-slate-100/80 dark:bg-[#0B111D] text-slate-800 dark:text-slate-200 border-slate-300/90 dark:border-slate-700 hover:border-blue-600 dark:hover:border-blue-400'
                              }`}
                            >
                              <div className="font-semibold flex items-center gap-1.5">
                                <span>{skill.name}</span>
                                {skill.projects.length > 0 && (
                                  <span
                                    className={`text-[11px] px-1.5 rounded font-mono ${
                                      isSelected
                                        ? 'bg-blue-700 text-white'
                                        : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                                    }`}
                                  >
                                    {skill.projects.length}
                                  </span>
                                )}
                              </div>
                              <div
                                className={`text-[11px] font-mono mt-0.5 ${
                                  isSelected ? 'text-blue-100' : 'text-slate-600 dark:text-slate-400'
                                }`}
                              >
                                {skill.level}
                              </div>
                            </motion.button>
                          );
                        })}
                      </div>
                    </SpotlightSurface>
                  </ScrollReveal>
                );
              })}
            </div>

            <AnimatePresence>
              {selectedSkill && (
                <motion.div
                  initial={{ opacity: 0, y: 12, scale: 0.99 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.99 }}
                  transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                  className="p-6 rounded-2xl arch-surface border-2 !border-blue-600 dark:!border-blue-500 mt-4"
                >
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
                    <div>
                      <p className="text-xs font-mono font-semibold text-blue-700 dark:text-blue-400">
                        {t('skills.inspectorLabel')}
                      </p>
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-0.5">
                        {selectedSkill.name}
                      </h3>
                      <p className="text-xs font-mono text-slate-600 dark:text-slate-400 mt-0.5">
                        {t('skills.proficiencyLabel')} {selectedSkill.level}
                      </p>
                    </div>

                    <Button variant="outline" size="sm" onClick={() => setSelectedSkill(null)}>
                      {t('skills.closeInspector')}
                    </Button>
                  </div>

                  <div className="mt-4">
                    <h4 className="text-xs font-bold font-mono text-slate-700 dark:text-slate-300 mb-3">
                      {t('skills.relatedProjects')}
                    </h4>

                    {relatedProjects.length > 0 ? (
                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                        {relatedProjects.map((p) => (
                          <div
                            key={p.id}
                            className="p-4 rounded-xl bg-slate-100/80 dark:bg-[#0B111D] border border-slate-200 dark:border-slate-800 text-xs flex flex-col justify-between gap-3"
                          >
                            <div>
                              <p className="font-bold text-slate-900 dark:text-white line-clamp-1">
                                {p.title}
                              </p>
                              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 line-clamp-2">
                                {p.summary[language] || p.summary.id}
                              </p>
                            </div>
                            <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex items-center justify-end gap-3">
                              {p.liveDemoUrl && (
                                <a
                                  href={p.liveDemoUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-blue-700 dark:text-blue-400 hover:underline flex items-center gap-1 font-semibold text-xs"
                                >
                                  <span>{t('projects.liveDemo')}</span>
                                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                                </a>
                              )}
                              <a
                                href={p.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-slate-800 dark:text-slate-200 hover:underline flex items-center gap-1 font-semibold text-xs"
                              >
                                <span>{t('skills.viewRepo')}</span>
                                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                              </a>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-xs text-slate-600 dark:text-slate-400">
                        {t('skills.noDirectProject')}
                      </p>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}

        {activeTab === 'soft' && (
          <div className="space-y-6">
            <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-300 dark:border-amber-800 text-xs sm:text-sm text-amber-950 dark:text-amber-200 leading-relaxed flex items-start gap-3">
              <Info className="w-5 h-5 shrink-0 mt-0.5 text-amber-700 dark:text-amber-400" aria-hidden="true" />
              <span>{t('skills.softNotice')}</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {skillsData.softSkills.map((soft) => (
                <SpotlightSurface
                  key={soft.id}
                  className="p-5 rounded-2xl arch-surface flex flex-col justify-between gap-4"
                >
                  <div className="relative z-10">
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <h3 className="text-base font-bold text-slate-900 dark:text-white">
                        {soft.title[language] || soft.title.id}
                      </h3>
                      <span className="text-[11px] font-mono font-semibold text-emerald-700 dark:text-emerald-400 shrink-0">
                        {t('skills.verifiedBadge')}
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {soft.desc[language] || soft.desc.id}
                    </p>
                  </div>

                  <div className="relative z-10 pt-3 border-t border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400">
                    <span className="font-semibold text-slate-800 dark:text-slate-200">
                      {t('skills.sourceLabel')}
                    </span>{' '}
                    {soft.source[language] || soft.source.id}
                  </div>
                </SpotlightSurface>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
