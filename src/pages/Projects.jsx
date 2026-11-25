import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Search } from 'lucide-react';
import { projects } from '../data/projects';
import { useLanguage } from '../hooks/useLanguage';
import { ProjectFilter } from '../components/ui/ProjectFilter';
import { ProjectCard } from '../components/ui/ProjectCard';
import { ProjectCaseStudyModal } from '../components/ui/ProjectCaseStudyModal';
import { Button } from '../components/ui/Button';

export const Projects = () => {
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState(null);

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
    return projects.filter((p) => {
      const matchesCat = activeCategory === 'all' || p.categories.includes(activeCategory);
      const matchesSearch =
        searchQuery === '' ||
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.techStack.some((tech) => tech.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCat && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const handleReset = () => {
    setActiveCategory('all');
    setSearchQuery('');
  };

  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="mb-6">
        <Link
          to="/"
          className="inline-flex items-center gap-2 min-h-[44px] text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-blue-700 dark:hover:text-blue-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>{t('notFound.backHome')}</span>
        </Link>
      </div>

      <div className="max-w-3xl mb-10">
        <p className="text-xs font-mono font-semibold text-blue-700 dark:text-blue-400 mb-2">
          {t('projects.badge')}
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-3">
          {t('projects.title')}
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
          {t('projects.subtitle')}
        </p>
      </div>

      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
        <div className="w-full sm:w-80">
          <label
            htmlFor="project-search"
            className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
          >
            {t('projects.searchPlaceholder')}
          </label>
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 dark:text-slate-400" aria-hidden="true" />
            <input
              id="project-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('projects.searchPlaceholder')}
              className="w-full pl-10 pr-4 min-h-[44px] text-sm rounded-lg bg-white dark:bg-[#111827] border border-slate-400 dark:border-slate-600 text-slate-900 dark:text-white placeholder:text-slate-500 dark:placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 dark:focus:ring-blue-400"
            />
          </div>
        </div>

        <ProjectFilter
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          counts={counts}
        />
      </div>

      {filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onOpenCaseStudy={setSelectedProject}
            />
          ))}
        </div>
      ) : (
        <div className="p-12 rounded-xl bg-white dark:bg-[#111827] border border-slate-300 dark:border-slate-700 text-center space-y-4">
          <p className="text-sm text-slate-700 dark:text-slate-300">
            {t('projects.emptyFiltered')}
          </p>
          <Button variant="outline" size="sm" onClick={handleReset}>
            {t('projects.resetFilter')}
          </Button>
        </div>
      )}

      <ProjectCaseStudyModal
        project={selectedProject}
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
};
