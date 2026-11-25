import React, { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { projects } from '../../data/projects';
import { useLanguage } from '../../hooks/useLanguage';
import { ProjectFilter } from '../ui/ProjectFilter';
import { ProjectCard } from '../ui/ProjectCard';
import { ProjectCaseStudyModal } from '../ui/ProjectCaseStudyModal';
import { Button } from '../ui/Button';
import { ScrollReveal } from '../ui/MotionPrimitives';

export const FeaturedProjects = () => {
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);

  // Show all projects when printing so filtered tabs do not omit work from PDFs.
  useEffect(() => {
    let savedCategory = activeCategory;
    const handleBeforePrint = () => {
      savedCategory = activeCategory;
      setActiveCategory('all');
    };
    const handleAfterPrint = () => {
      setActiveCategory(savedCategory);
    };

    window.addEventListener('beforeprint', handleBeforePrint);
    window.addEventListener('afterprint', handleAfterPrint);
    return () => {
      window.removeEventListener('beforeprint', handleBeforePrint);
      window.removeEventListener('afterprint', handleAfterPrint);
    };
  }, [activeCategory]);

  const counts = useMemo(() => {
    const res = { all: projects.length, web: 0, backend: 0, data: 0, ml: 0 };
    projects.forEach((p) => {
      p.categories.forEach((cat) => {
        if (res[cat] !== undefined) {
          res[cat] += 1;
        }
      });
    });
    return res;
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'all') return projects;
    return projects.filter((p) => p.categories.includes(activeCategory));
  }, [activeCategory]);

  const showSpotlight = activeCategory === 'all' && filteredProjects.length > 0 && filteredProjects[0].liveDemoUrl;
  const spotlightProject = showSpotlight ? filteredProjects[0] : null;
  const gridProjects = showSpotlight ? filteredProjects.slice(1) : filteredProjects;

  return (
    <section id="projects" className="py-16 sm:py-22 lg:py-26 arch-section-band">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal preset="rise">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-mono font-semibold text-blue-700 dark:text-blue-400 mb-2">
                {t('projects.badge')}
              </p>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-3">
                {t('projects.title')}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                {t('projects.subtitle')}
              </p>
            </div>

            <ProjectFilter
              activeCategory={activeCategory}
              onSelectCategory={setActiveCategory}
              counts={counts}
            />
          </div>
        </ScrollReveal>

        {filteredProjects.length === 0 ? (
          <div className="p-10 rounded-2xl arch-surface text-center space-y-4">
            <p className="text-sm text-slate-700 dark:text-slate-300">
              {t('projects.emptyFiltered')}
            </p>
            <Button variant="outline" size="sm" onClick={() => setActiveCategory('all')}>
              {t('projects.resetFilter')}
            </Button>
          </div>
        ) : (
          <div className="space-y-7">
            {spotlightProject && (
              <ProjectCard
                project={spotlightProject}
                onOpenCaseStudy={setSelectedProject}
                isSpotlight
              />
            )}

            <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
              <AnimatePresence mode="popLayout">
                {gridProjects.map((project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    onOpenCaseStudy={setSelectedProject}
                  />
                ))}
              </AnimatePresence>
            </motion.div>
          </div>
        )}

        <div className="mt-10 flex justify-start no-print">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-xl text-sm font-semibold text-blue-700 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            <span>{t('projects.allProjectsLink')}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <ProjectCaseStudyModal
          project={selectedProject}
          isOpen={!!selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </div>
    </section>
  );
};
