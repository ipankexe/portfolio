import React from 'react';
import { ExternalLink, CheckCircle2, ShieldAlert, Cpu, Target, Layers, Terminal } from 'lucide-react';
import { Github } from './BrandIcons';
import { Modal } from './Modal';
import { Button } from './Button';
import { ProjectScreenshotGallery } from './ProjectScreenshotGallery';
import { useLanguage } from '../../hooks/useLanguage';

export const ProjectCaseStudyModal = ({ project, isOpen, onClose }) => {
  const { language, t } = useLanguage();

  if (!project) return null;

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
    <Modal isOpen={isOpen} onClose={onClose} title={project.title} maxWidth="max-w-4xl">
      <div className="space-y-6 text-slate-700 dark:text-slate-300">
        {project.screenshots && project.screenshots.length > 0 && (
          <ProjectScreenshotGallery
            screenshots={project.screenshots}
            projectTitle={project.title}
          />
        )}

        <div className="p-5 rounded-xl bg-slate-50 dark:bg-[#0B0F17] border border-slate-200 dark:border-slate-800">
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <span className="px-2.5 py-1 rounded-md text-xs font-mono font-semibold bg-blue-600 text-white">
              {project.tag}
            </span>
            <span className="text-xs font-mono text-slate-600 dark:text-slate-400">
              {project.repoStatus}
            </span>
          </div>
          <p className="text-sm sm:text-base leading-relaxed text-slate-800 dark:text-slate-200">
            {overview}
          </p>

          <div className="flex flex-wrap gap-3 mt-4 pt-4 border-t border-slate-200 dark:border-slate-800">
            {project.liveDemoUrl && (
              <Button
                variant="primary"
                size="sm"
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
                size="sm"
                href={project.githubUrl}
                target="_blank"
                icon={Github}
              >
                {t('projects.githubRepo')}
              </Button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#0B0F17] border border-slate-200 dark:border-slate-800">
            <h3 className="text-xs font-bold font-mono text-blue-700 dark:text-blue-400 mb-2 flex items-center gap-1.5">
              <Layers className="w-4 h-4" aria-hidden="true" />
              {t('projects.modal.background')}
            </h3>
            <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {background}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#0B0F17] border border-slate-200 dark:border-slate-800">
            <h3 className="text-xs font-bold font-mono text-amber-700 dark:text-amber-400 mb-2 flex items-center gap-1.5">
              <ShieldAlert className="w-4 h-4" aria-hidden="true" />
              {t('projects.modal.problem')}
            </h3>
            <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {problem}
            </p>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#0B0F17] border border-slate-200 dark:border-slate-800">
          <h3 className="text-xs font-bold font-mono text-slate-900 dark:text-white mb-2 flex items-center gap-1.5">
            <Terminal className="w-4 h-4 text-blue-600 dark:text-blue-400" aria-hidden="true" />
            {t('projects.modal.role')}
          </h3>
          <p className="text-sm leading-relaxed mb-4 text-slate-700 dark:text-slate-300">
            {role}
          </p>

          <h4 className="text-xs font-bold font-mono text-slate-600 dark:text-slate-400 mb-2">
            {t('projects.modal.techStack')}
          </h4>
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech, i) => (
              <span
                key={i}
                className="px-2.5 py-1 rounded-md text-xs font-mono font-medium bg-white dark:bg-[#111827] text-slate-800 dark:text-slate-200 border border-slate-300 dark:border-slate-700"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {goals && goals.length > 0 && (
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
              <Target className="w-4 h-4 text-blue-600 dark:text-blue-400" aria-hidden="true" />
              {t('projects.modal.goals')}
            </h3>
            <ul className="space-y-2">
              {goals.map((goal, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm leading-relaxed">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{goal}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {architecture && (
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#0B0F17] border border-slate-200 dark:border-slate-800">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-2 flex items-center gap-2">
              <Cpu className="w-4 h-4 text-blue-600 dark:text-blue-400" aria-hidden="true" />
              {t('projects.modal.architecture')}
            </h3>
            <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {architecture}
            </p>
          </div>
        )}

        {features && features.length > 0 && (
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white mb-3">
              {t('projects.modal.features')}
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {features.map((feat, i) => (
                <li
                  key={i}
                  className="p-3 rounded-lg bg-slate-50 dark:bg-[#0B0F17] border border-slate-200 dark:border-slate-800 text-xs sm:text-sm leading-relaxed"
                >
                  {feat}
                </li>
              ))}
            </ul>
          </div>
        )}

        {challenges && challenges.length > 0 && (
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white mb-3">
              {t('projects.modal.challenges')}
            </h3>
            <div className="space-y-3">
              {challenges.map((c, i) => (
                <div
                  key={i}
                  className="p-4 rounded-xl bg-slate-50 dark:bg-[#0B0F17] border border-slate-200 dark:border-slate-800 space-y-2"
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

        <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-end">
          <Button variant="secondary" size="md" onClick={onClose}>
            {t('projects.modal.close')}
          </Button>
        </div>
      </div>
    </Modal>
  );
};
