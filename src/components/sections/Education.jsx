import React from 'react';
import { GraduationCap, BookOpen, Award, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { ScrollReveal, SpotlightSurface } from '../ui/MotionPrimitives';

export const Education = () => {
  const { t } = useLanguage();

  const courseworkList = [
    'Algorithms & Data Structures',
    'Database Systems & Management',
    'Clean Code & Design Patterns',
    'Object-Oriented Programming (OOP)',
    'Network Fundamentals',
    'Security Essentials (Cisco Cybersecurity)',
    'Web Application Engineering',
    'IT Fundamentals',
  ];

  const activeCoursework = Array.isArray(t('education.coursework'))
    ? t('education.coursework')
    : courseworkList;

  return (
    <section id="education" className="py-16 sm:py-22 lg:py-26 arch-section-band">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal preset="rise">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-mono font-semibold text-blue-700 dark:text-blue-400 mb-2">
              {t('education.badge')}
            </p>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-3">
              {t('education.title')}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
              {t('education.subtitle')}
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <ScrollReveal preset="scaleSettle" className="lg:col-span-7">
            <SpotlightSurface className="p-6 sm:p-7 rounded-2xl arch-surface">
              <div className="relative z-10 flex items-center gap-3.5 mb-5">
                <div className="w-11 h-11 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0">
                  <GraduationCap className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white leading-tight">
                    {t('education.institution')}
                  </h3>
                  <p className="text-xs font-mono text-blue-700 dark:text-blue-400 mt-0.5">
                    {t('education.location')} • {t('education.period')}
                  </p>
                </div>
              </div>

              <div className="relative z-10 p-4 rounded-xl bg-slate-100/80 dark:bg-[#0B111D] border border-slate-200 dark:border-slate-800 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <span className="text-xs text-slate-600 dark:text-slate-400 font-medium">
                    {t('education.programLabel')}:
                  </span>
                  <p className="text-sm font-bold text-slate-900 dark:text-white">
                    {t('education.degree')}
                  </p>
                </div>
                <div className="sm:text-right">
                  <span className="text-xs text-slate-600 dark:text-slate-400 font-medium">
                    {t('education.gpaLabel')}:
                  </span>
                  <p className="text-base font-bold text-emerald-700 dark:text-emerald-400 font-mono">
                    {t('education.gpaValue')}
                  </p>
                </div>
              </div>

              <h4 className="relative z-10 text-xs font-bold font-mono text-slate-600 dark:text-slate-400 mb-3 flex items-center gap-1.5">
                <BookOpen className="w-4 h-4 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                <span>{t('education.courseworkTitle')}</span>
              </h4>

              <ul className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {activeCoursework.map((course, idx) => (
                  <li
                    key={idx}
                    className="p-2.5 rounded-xl bg-slate-100/80 dark:bg-[#0B111D] border border-slate-200 dark:border-slate-800 text-xs font-medium text-slate-800 dark:text-slate-200 flex items-center gap-2"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 shrink-0" aria-hidden="true" />
                    <span>{course}</span>
                  </li>
                ))}
              </ul>
            </SpotlightSurface>
          </ScrollReveal>

          <ScrollReveal preset="scaleSettle" delay={0.08} className="lg:col-span-5">
            <SpotlightSurface className="p-6 sm:p-7 rounded-2xl arch-surface flex flex-col justify-between gap-5">
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-11 h-11 rounded-xl bg-slate-900 dark:bg-blue-600 text-white flex items-center justify-center shrink-0">
                    <Award className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white truncate">
                        {t('education.certTitle')}
                      </h3>
                      <span className="px-2 py-0.5 rounded-md text-xs font-mono font-bold bg-blue-50 dark:bg-blue-950/70 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 shrink-0">
                        {t('education.certYear')}
                      </span>
                    </div>
                    <p className="text-xs font-mono text-slate-600 dark:text-slate-400 truncate mt-0.5">
                      {t('education.certIssuer')}
                    </p>
                  </div>
                </div>

                <div className="p-5 rounded-xl bg-slate-100/80 dark:bg-[#0B111D] border border-slate-200 dark:border-slate-800 space-y-3">
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                    {t('education.certName')}
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {t('education.certDesc')}
                  </p>
                  <div className="pt-2 flex items-center gap-2 text-xs font-mono text-emerald-700 dark:text-emerald-400 font-semibold">
                    <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{t('education.certStatus')}</span>
                  </div>
                </div>
              </div>

              <p className="relative z-10 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {t('education.certFooter')}
              </p>
            </SpotlightSurface>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};
