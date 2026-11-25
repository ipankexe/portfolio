import React from 'react';
import { Home } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { Button } from '../components/ui/Button';

export const NotFound = () => {
  const { t } = useLanguage();

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-24 text-center">
      <div className="max-w-md space-y-5">
        <div className="w-16 h-16 mx-auto rounded-xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 flex items-center justify-center text-blue-700 dark:text-blue-400 font-extrabold text-2xl font-mono">
          404
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
          {t('notFound.title')}
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          {t('notFound.desc')}
        </p>
        <div className="pt-2">
          <Button variant="primary" size="md" href="/" icon={Home}>
            {t('notFound.backHome')}
          </Button>
        </div>
      </div>
    </div>
  );
};
