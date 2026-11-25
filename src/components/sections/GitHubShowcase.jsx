import React from 'react';
import { ExternalLink, AlertCircle, RefreshCw } from 'lucide-react';
import { Github } from '../ui/BrandIcons';
import { useGitHubRepos } from '../../hooks/useGitHubRepos';
import { useLanguage } from '../../hooks/useLanguage';
import { formatISODate } from '../../utils/helpers';
import { Button } from '../ui/Button';
import { ScrollReveal, SpotlightSurface } from '../ui/MotionPrimitives';

export const GitHubShowcase = () => {
  const { language, t } = useLanguage();
  const { repos, loading, isFallback, retry } = useGitHubRepos();

  return (
    <section className="py-16 sm:py-22 lg:py-26">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal preset="rise">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-mono font-semibold text-blue-700 dark:text-blue-400 mb-2">
                {t('github.badge')}
              </p>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-2">
                {t('github.title')}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                {t('github.subtitle')}
              </p>
            </div>

            <Button
              variant="outline"
              size="md"
              href="https://github.com/ipankexe"
              target="_blank"
              icon={Github}
              className="self-start sm:self-auto no-print"
            >
              {t('github.viewAllOnGithub')}
            </Button>
          </div>
        </ScrollReveal>

        {isFallback && !loading && (
          <div
            role="status"
            className="mb-8 p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-300 dark:border-amber-800 text-xs sm:text-sm text-amber-950 dark:text-amber-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
          >
            <div className="flex items-center gap-2.5">
              <AlertCircle className="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0" aria-hidden="true" />
              <span>{t('github.errorFallback')}</span>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={retry}
              icon={RefreshCw}
              className="self-start sm:self-auto shrink-0 no-print"
            >
              {t('github.retry')}
            </Button>
          </div>
        )}

        {loading ? (
          <div role="status" aria-live="polite" className="space-y-4">
            <p className="text-xs font-mono text-slate-600 dark:text-slate-400">
              {t('github.loading')}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {[...Array(6)].map((_, i) => (
                <div
                  key={i}
                  className="p-5 rounded-2xl arch-surface space-y-3"
                >
                  <div className="h-5 bg-slate-200 dark:bg-slate-800 rounded w-2/3" />
                  <div className="h-4 bg-slate-100 dark:bg-slate-800/70 rounded w-full" />
                  <div className="h-4 bg-slate-100 dark:bg-slate-800/70 rounded w-4/5" />
                </div>
              ))}
            </div>
          </div>
        ) : repos.length === 0 ? (
          <div className="p-8 rounded-2xl arch-surface text-center space-y-4">
            <p className="text-sm text-slate-700 dark:text-slate-300">{t('github.empty')}</p>
            <Button variant="outline" size="sm" onClick={retry} icon={RefreshCw}>
              {t('github.retry')}
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {repos.slice(0, 6).map((repo, idx) => (
              <ScrollReveal key={repo.name} preset="rise" delay={idx * 0.04}>
                <SpotlightSurface
                  as="article"
                  className="h-full p-5 rounded-2xl arch-surface hover:border-blue-600/80 dark:hover:border-blue-400/80 transition-colors flex flex-col justify-between gap-4"
                >
                  <div className="relative z-10">
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <a
                        href={repo.html_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-base font-bold text-slate-900 dark:text-white hover:text-blue-700 dark:hover:text-blue-400 transition-colors truncate font-mono focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
                      >
                        {repo.name}
                      </a>
                      <div className="flex items-center gap-1.5 shrink-0">
                        {repo.homepage && (
                          <a
                            href={repo.homepage}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-2 py-0.5 rounded-md text-[11px] font-mono font-semibold bg-blue-50 dark:bg-blue-950/70 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 hover:bg-blue-100 dark:hover:bg-blue-900/70 transition-colors"
                            aria-label={`${repo.name} live demo`}
                          >
                            {t('github.liveDemo')}
                          </a>
                        )}
                        <a
                          href={repo.html_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open ${repo.name} on GitHub`}
                          className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-slate-600 dark:text-slate-400 hover:text-blue-700 dark:hover:text-blue-400 transition-colors"
                        >
                          <ExternalLink className="w-4 h-4" aria-hidden="true" />
                        </a>
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-2">
                      {repo.description || 'Public repository by ipankexe'}
                    </p>
                  </div>

                  <div className="relative z-10 pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs text-slate-600 dark:text-slate-400">
                    <span className="font-mono font-medium text-slate-800 dark:text-slate-200">
                      {repo.language || 'Code'}
                    </span>
                    <span className="font-mono text-[11px]">
                      {formatISODate(repo.updated_at, language)}
                    </span>
                  </div>
                </SpotlightSurface>
              </ScrollReveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
