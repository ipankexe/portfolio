import React from 'react';
import { GraduationCap, Compass } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { ScrollReveal, SpotlightSurface } from '../ui/MotionPrimitives';

export const About = () => {
  const { t } = useLanguage();

  const principles = [
    {
      index: '01',
      title: t('about.highlights.engineering.title'),
      desc: t('about.highlights.engineering.desc'),
    },
    {
      index: '02',
      title: t('about.highlights.problemSolving.title'),
      desc: t('about.highlights.problemSolving.desc'),
    },
    {
      index: '03',
      title: t('about.highlights.interpersonal.title'),
      desc: t('about.highlights.interpersonal.desc'),
    },
    {
      index: '04',
      title: t('about.highlights.learning.title'),
      desc: t('about.highlights.learning.desc'),
    },
  ];

  return (
    <section id="about" className="py-16 sm:py-22 lg:py-26">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal preset="rise">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 mb-10 border-b border-slate-300/70 dark:border-slate-800">
            <div className="max-w-2xl">
              <p className="text-xs font-mono font-semibold text-blue-700 dark:text-blue-400 mb-2">
                {t('about.badge')}
              </p>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                {t('about.title')}
              </h2>
            </div>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-md">
              {t('about.subtitle')}
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start mb-12">
          <ScrollReveal preset="slideLeft" className="lg:col-span-7 space-y-6">
            <div className="space-y-4 text-slate-700 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
              <p>{t('about.storyP1')}</p>
              <p>{t('about.storyP2')}</p>
              <p>{t('about.storyP3')}</p>
            </div>

            <SpotlightSurface className="p-5 rounded-2xl arch-surface flex items-start gap-3.5">
              <div className="relative z-10 w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 flex items-center justify-center text-blue-700 dark:text-blue-400 shrink-0 mt-0.5">
                <Compass className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="relative z-10">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-1">
                  {t('about.longTermGoalTitle')}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {t('about.longTermGoalDesc')}
                </p>
              </div>
            </SpotlightSurface>

            <SpotlightSurface className="p-6 rounded-2xl arch-surface">
              <div className="relative z-10 flex items-center gap-3 pb-5 mb-5 border-b border-slate-200 dark:border-slate-800">
                <div className="w-11 h-11 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0">
                  <GraduationCap className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-base font-bold text-slate-900 dark:text-white leading-tight">
                    Universitas Dian Nuswantoro
                  </h3>
                  <p className="text-xs font-mono text-blue-700 dark:text-blue-400 mt-0.5">
                    {t('about.facts.graduatedMeta')}
                  </p>
                </div>
              </div>

              <dl className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-x-6 divide-y sm:divide-y-0 text-xs sm:text-sm mb-5">
                <div className="py-2.5 sm:border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
                  <dt className="text-slate-600 dark:text-slate-400 font-medium">{t('about.facts.degreeLabel')}</dt>
                  <dd className="font-bold text-slate-900 dark:text-white font-mono text-right">{t('about.facts.degreeValue')}</dd>
                </div>
                <div className="py-2.5 sm:border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
                  <dt className="text-slate-600 dark:text-slate-400 font-medium">{t('about.facts.gpaLabel')}</dt>
                  <dd className="font-bold text-emerald-700 dark:text-emerald-400 font-mono text-right">3,24 / 4,00</dd>
                </div>
                <div className="py-2.5 flex items-center justify-between gap-3">
                  <dt className="text-slate-600 dark:text-slate-400 font-medium">{t('about.facts.statusLabel')}</dt>
                  <dd className="font-bold text-blue-700 dark:text-blue-400 text-right">{t('about.facts.statusValue')}</dd>
                </div>
                <div className="py-2.5 flex items-center justify-between gap-3">
                  <dt className="text-slate-600 dark:text-slate-400 font-medium">{t('about.facts.locationLabel')}</dt>
                  <dd className="font-semibold text-slate-800 dark:text-slate-200 text-right">{t('about.facts.locationValue')}</dd>
                </div>
              </dl>

              <div className="relative z-10 p-3.5 rounded-xl bg-slate-100/90 dark:bg-[#0B111D] border border-slate-200 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                <span className="font-bold text-slate-900 dark:text-white mr-1">
                  {t('about.facts.careerFocusLabel')}
                </span>
                {t('about.facts.careerFocusDesc')}
              </div>
            </SpotlightSurface>
          </ScrollReveal>

          <ScrollReveal preset="slideRight" delay={0.08} className="lg:col-span-5 lg:sticky lg:top-28 flex justify-center lg:justify-end">
            <figure className="w-full max-w-sm lg:max-w-[420px] rounded-2xl overflow-hidden arch-surface p-2">
              <div className="aspect-[2/3] w-full rounded-xl overflow-hidden bg-slate-900">
                <img
                  src="/fototambahan.jpeg"
                  alt="Muhammad Irfan Setiawan holding UDINUS diploma folder in Kota Lama Semarang"
                  width="854"
                  height="1280"
                  loading="lazy"
                  className="w-full h-full object-cover object-center hover:scale-[1.02] transition-transform duration-500"
                />
              </div>
              <figcaption className="px-3 py-3 space-y-0.5">
                <p className="text-xs font-semibold text-slate-900 dark:text-white leading-snug">
                  {t('about.photoCaptionGraduation')}
                </p>
                <p className="text-[11px] font-mono text-blue-700 dark:text-blue-400">
                  {t('about.photoCaptionClass')}
                </p>
              </figcaption>
            </figure>
          </ScrollReveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-slate-300/70 dark:border-slate-800">
          {principles.map((item, idx) => (
            <ScrollReveal
              key={item.index}
              preset="rise"
              delay={idx * 0.06}
              className="py-6 md:pr-6 border-b lg:border-b-0 lg:border-r last:border-b-0 lg:last:border-r-0 border-slate-300/70 dark:border-slate-800 lg:px-5 lg:first:pl-0 lg:last:pr-0"
            >
              <span className="text-xs font-mono font-bold text-blue-700 dark:text-blue-400 block mb-2">
                {item.index}
              </span>
              <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1.5">
                {item.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {item.desc}
              </p>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
