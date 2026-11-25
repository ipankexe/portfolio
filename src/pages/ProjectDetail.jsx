import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ExternalLink, CheckCircle2, ShieldAlert, Cpu, Target, Layers, Terminal } from 'lucide-react';
import { Github } from '../components/ui/BrandIcons';
import { projects } from '../data/projects';
import { useLanguage } from '../hooks/useLanguage';
import { Button } from '../components/ui/Button';
import { ProjectScreenshotGallery } from '../components/ui/ProjectScreenshotGallery';

export const ProjectDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { language, t } = useLanguage();

  const project = projects.find((p) => p.slug === slug || p.id === slug);

  if (!project) {
    return (
      <div className="pt-36 pb-24 max-w-3xl mx-auto px-4 text-center space-y-4">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">{t('projects.notFoundTitle')}</h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">{t('projects.notFoundDesc')}</p>
        <div className="pt-2">
          <Button variant="primary" onClick={() => navigate('/projects')}>
            {t('projects.backToProjects')}
          </Button>
        </div>
      </div>
    );
  }

  const caseStudy = project.caseStudy;
  const overview = caseStudy.overview[language] || caseStudy.overview.id;
  const background = caseStudy.background[language] || caseStudy.background.id;
  const problem = caseStudy.problemStatement[language] || caseStudy.problemStatement.id;
  const goals = caseStudy.goals[language] || caseStudy.goals.id;
  const role = caseStudy.myRole[language] || caseStudy.myRole.id;
  const architecture = caseStudy.architecture[language] || caseStudy.architecture.id;
  const features = caseStudy.keyFeatures[language] || caseStudy.keyFeatures.id;
  const challenges = caseStudy.challengesAndSolutions[language] || caseStudy.challengesAndSolutions.id;

  return (
    <div className="pt-28 pb-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="mb-6 flex items-center justify-between gap-4">
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 min-h-[44px] text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-blue-700 dark:hover:text-blue-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>{t('projects.backToProjects')}</span>
        </Link>

        <span className="text-xs font-mono text-slate-600 dark:text-slate-400">
          {project.repoStatus}
        </span>
      </div>

      <div className="space-y-6">
        {project.screenshots && project.screenshots.length > 0 && (
          <div className="p-5 sm:p-6 rounded-2xl arch-surface">
            <ProjectScreenshotGallery
              screenshots={project.screenshots}
              projectTitle={project.title}
            />
          </div>
        )}

        <div className="p-6 sm:p-8 rounded-2xl arch-surface">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="px-2.5 py-1 rounded-md text-xs font-mono font-semibold bg-blue-600 text-white">
              {project.tag}
            </span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-3">
            {project.title}
          </h1>
          <p className="text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300 mb-6">
            {overview}
          </p>

          <div className="flex flex-wrap gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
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
            {project.githubUrl && (
              <Button
                variant={project.liveDemoUrl ? 'outline' : 'primary'}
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-xl bg-white dark:bg-[#111827] border border-slate-300 dark:border-slate-700">
            <h2 className="text-xs font-bold font-mono text-blue-700 dark:text-blue-400 mb-2.5 flex items-center gap-2">
              <Layers className="w-4 h-4" aria-hidden="true" />
              {t('projects.modal.background')}
            </h2>
            <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {background}
            </p>
          </div>

          <div className="p-6 rounded-xl bg-white dark:bg-[#111827] border border-slate-300 dark:border-slate-700">
            <h2 className="text-xs font-bold font-mono text-amber-700 dark:text-amber-400 mb-2.5 flex items-center gap-2">
              <ShieldAlert className="w-4 h-4" aria-hidden="true" />
              {t('projects.modal.problem')}
            </h2>
            <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {problem}
            </p>
          </div>
        </div>

        <div className="p-6 sm:p-8 rounded-xl bg-white dark:bg-[#111827] border border-slate-300 dark:border-slate-700">
          <h2 className="text-xs font-bold font-mono text-slate-900 dark:text-white mb-2.5 flex items-center gap-2">
            <Terminal className="w-4 h-4 text-blue-600 dark:text-blue-400" aria-hidden="true" />
            {t('projects.modal.role')}
          </h2>
          <p className="text-sm leading-relaxed mb-6 text-slate-700 dark:text-slate-300">
            {role}
          </p>

          <h3 className="text-xs font-bold font-mono text-slate-600 dark:text-slate-400 mb-3">
            {t('projects.modal.techStack')}
          </h3>
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech, i) => (
              <span
                key={i}
                className="px-2.5 py-1 rounded-md text-xs font-mono font-medium bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {goals && goals.length > 0 && (
          <div className="p-6 sm:p-8 rounded-xl bg-white dark:bg-[#111827] border border-slate-300 dark:border-slate-700">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
              <Target className="w-5 h-5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
              {t('projects.modal.goals')}
            </h2>
            <ul className="space-y-3">
              {goals.map((goal, i) => (
                <li key={i} className="flex items-start gap-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0 mt-1" aria-hidden="true" />
                  <span>{goal}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {architecture && (
          <div className="p-6 sm:p-8 rounded-xl bg-white dark:bg-[#111827] border border-slate-300 dark:border-slate-700">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
              <Cpu className="w-5 h-5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
              {t('projects.modal.architecture')}
            </h2>
            <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {architecture}
            </p>
          </div>
        )}

        {features && features.length > 0 && (
          <div className="p-6 sm:p-8 rounded-xl bg-white dark:bg-[#111827] border border-slate-300 dark:border-slate-700">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
              {t('projects.modal.features')}
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {features.map((feat, i) => (
                <li
                  key={i}
                  className="p-3.5 rounded-lg bg-slate-50 dark:bg-[#0B0F17] border border-slate-200 dark:border-slate-800 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed"
                >
                  {feat}
                </li>
              ))}
            </ul>
          </div>
        )}

        {challenges && challenges.length > 0 && (
          <div className="p-6 sm:p-8 rounded-xl bg-white dark:bg-[#111827] border border-slate-300 dark:border-slate-700">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
              {t('projects.modal.challenges')}
            </h2>
            <div className="space-y-4">
              {challenges.map((c, i) => (
                <div
                  key={i}
                  className="p-4 rounded-lg bg-slate-50 dark:bg-[#0B0F17] border border-slate-200 dark:border-slate-800 space-y-2"
                >
                  <p className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-white">
                    <span className="font-mono text-amber-700 dark:text-amber-400 mr-1.5">
                      {t('projects.modal.challengeLabel')}
                    </span>
                    {c.challenge}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                    <span className="font-mono font-semibold text-emerald-700 dark:text-emerald-400 mr-1.5">
                      {t('projects.modal.solutionLabel')}
                    </span>
                    {c.solution}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
