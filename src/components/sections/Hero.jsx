import React, { useRef, useState } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useReducedMotion,
} from 'framer-motion';
import { MessageCircle, FileDown, Presentation } from 'lucide-react';
import { Github, Linkedin, Instagram } from '../ui/BrandIcons';
import { useLanguage } from '../../hooks/useLanguage';
import { Button } from '../ui/Button';
import { TiltGlassFrame } from '../ui/MotionPrimitives';
import { scrollToSection, getPortfolioDeckPdf } from '../../utils/helpers';

export const Hero = () => {
  const { language, t } = useLanguage();
  const deckPdf = getPortfolioDeckPdf(language);
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef(null);
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const photoParallaxY = useTransform(scrollYProgress, [0, 1], [0, 44]);
  const textParallaxY = useTransform(scrollYProgress, [0, 1], [0, -18]);

  const photos = [
    {
      id: 'editorial',
      src: '/irfan-hero.jpg',
      label: t('hero.photoModes.editorial'),
      alt: 'Muhammad Irfan Setiawan editorial graduation portrait',
      objectClass: 'object-cover object-center',
    },
    {
      id: 'campus',
      src: '/fotoirfan.jpeg',
      label: t('hero.photoModes.campus'),
      alt: 'Muhammad Irfan Setiawan graduation portrait in Kota Lama Semarang',
      objectClass: 'object-cover object-[center_20%]',
    },
    {
      id: 'casual',
      src: '/closeup.jpeg',
      label: t('hero.photoModes.casual'),
      alt: 'Muhammad Irfan Setiawan outdoor casual portrait',
      objectClass: 'object-cover object-[center_42%]',
    },
  ];

  const activePhoto = photos[activePhotoIndex] || photos[0];

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="pt-28 pb-14 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24 border-b border-slate-300/60 dark:border-slate-800/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="print-only w-full mb-8 pb-6 border-b-2 border-slate-300">
          <div className="flex items-start justify-between gap-6">
            <div>
              <p className="text-2xl font-extrabold text-slate-900 tracking-tight">
                Muhammad Irfan Setiawan, S.Kom.
              </p>
              <p className="text-sm font-semibold text-blue-700 mt-1">
                Software Engineer & Web Developer
              </p>
              <p className="text-xs text-slate-600 mt-1">
                S1 Teknik Informatika • Universitas Dian Nuswantoro (UDINUS) • IPK 3,24
              </p>
            </div>
            <div className="text-right text-xs text-slate-700 space-y-1 font-mono shrink-0">
              <p>irfaanmuh27@gmail.com</p>
              <p>+62 857-9947-9834</p>
              <p>linkedin.com/in/irfanswettiawan</p>
              <p>github.com/ipankexe</p>
              <p>Semarang, Jawa Tengah</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <motion.div
            style={prefersReducedMotion ? undefined : { y: textParallaxY }}
            className="lg:col-span-7 flex flex-col items-start text-left"
          >
            <p className="text-xs sm:text-sm font-mono font-semibold text-blue-700 dark:text-blue-400 mb-3">
              {t('hero.name')} • {t('hero.statusBadge')}
            </p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="text-3xl sm:text-5xl lg:text-[3.5rem] font-extrabold text-slate-900 dark:text-white tracking-tight leading-[1.08] mb-5"
            >
              Building <span className="text-blue-600 dark:text-blue-400">Digital Solutions</span> Through Code.
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-3 mb-7 max-w-2xl"
            >
              <p className="text-base sm:text-lg font-medium text-slate-800 dark:text-slate-200 leading-snug">
                {t('hero.subheadline')}
              </p>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                {t('hero.description')}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-3 mb-7 w-full sm:w-auto no-print"
            >
              <Button
                variant="primary"
                size="lg"
                onClick={() => scrollToSection('projects')}
                className="w-full sm:w-auto"
              >
                {t('hero.viewProjects')}
              </Button>

              <Button
                variant="outline"
                size="lg"
                onClick={() => scrollToSection('contact')}
                className="w-full sm:w-auto"
              >
                {t('hero.contactMe')}
              </Button>

              <Button
                variant="glass"
                size="lg"
                href="/Muhammad-Irfan-Setiawan-CV.pdf"
                download="Muhammad-Irfan-Setiawan-CV.pdf"
                icon={FileDown}
                className="w-full sm:w-auto"
              >
                {t('hero.downloadCv')}
              </Button>

              <Button
                variant="ghost"
                size="lg"
                href={deckPdf.href}
                download={deckPdf.filename}
                icon={Presentation}
                className="w-full sm:w-auto"
              >
                {t('hero.downloadPortfolio')}
              </Button>
            </motion.div>

            <div className="w-full pt-5 border-t border-slate-300/80 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <dl className="flex flex-wrap gap-x-6 gap-y-2 text-xs">
                <div>
                  <dt className="text-slate-600 dark:text-slate-400">{t('hero.quickStats.gpaLabel')}</dt>
                  <dd className="font-mono font-bold text-slate-900 dark:text-white">{t('hero.quickStats.gpa')}</dd>
                </div>
                <div>
                  <dt className="text-slate-600 dark:text-slate-400">{t('hero.quickStats.experienceLabel')}</dt>
                  <dd className="font-mono font-bold text-slate-900 dark:text-white">{t('hero.quickStats.experience')}</dd>
                </div>
                <div>
                  <dt className="text-slate-600 dark:text-slate-400">{t('hero.quickStats.stack')}</dt>
                  <dd className="font-mono font-bold text-slate-900 dark:text-white">{t('hero.quickStats.stackLabel')}</dd>
                </div>
              </dl>

              <div className="flex items-center gap-1.5 no-print">
                <span className="text-xs font-mono text-slate-600 dark:text-slate-400 mr-1">
                  {t('hero.connect')}:
                </span>
                <a
                  href="https://github.com/ipankexe"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-xl text-slate-700 dark:text-slate-300 hover:bg-white/80 dark:hover:bg-slate-800 hover:text-slate-950 dark:hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                  aria-label="GitHub Profile"
                >
                  <Github className="w-5 h-5" aria-hidden="true" />
                </a>
                <a
                  href="https://www.linkedin.com/in/irfanswettiawan"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-xl text-slate-700 dark:text-slate-300 hover:bg-white/80 dark:hover:bg-slate-800 hover:text-blue-700 dark:hover:text-blue-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin className="w-5 h-5" aria-hidden="true" />
                </a>
                <a
                  href="https://wa.me/6285799479834"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-xl text-slate-700 dark:text-slate-300 hover:bg-white/80 dark:hover:bg-slate-800 hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                  aria-label="WhatsApp Contact"
                >
                  <MessageCircle className="w-5 h-5" aria-hidden="true" />
                </a>
                <a
                  href="https://instagram.com/irfaanstwn"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-xl text-slate-700 dark:text-slate-300 hover:bg-white/80 dark:hover:bg-slate-800 hover:text-slate-950 dark:hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                  aria-label="Instagram Profile"
                >
                  <Instagram className="w-5 h-5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div
            style={prefersReducedMotion ? undefined : { y: photoParallaxY }}
            className="lg:col-span-5 flex flex-col items-center lg:items-end gap-3.5"
          >
            <TiltGlassFrame className="w-full max-w-sm rounded-[26px]">
              <figure className="relative w-full rounded-[26px] overflow-hidden arch-surface p-2">
                <div className="relative aspect-[3/4] w-full rounded-[20px] bg-slate-950 overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={activePhoto.id}
                      src={activePhoto.src}
                      alt={activePhoto.alt}
                      width="384"
                      height="512"
                      loading={activePhotoIndex === 0 ? 'eager' : 'lazy'}
                      fetchPriority={activePhotoIndex === 0 ? 'high' : undefined}
                      initial={{ opacity: 0.25, scale: 1.03 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0.25, scale: 0.99 }}
                      transition={{ duration: 0.28, ease: 'easeOut' }}
                      className={`w-full h-full ${activePhoto.objectClass}`}
                    />
                  </AnimatePresence>

                  {/* Specular Liquid Glass Floating Caption (R-10 Layer 2) */}
                  <figcaption className="absolute inset-x-3 bottom-3 px-4 py-3 rounded-2xl liquid-glass-overlay space-y-0.5">
                    <p className="text-sm font-bold text-slate-900 dark:text-white leading-tight">
                      {t('hero.name')}
                    </p>
                    <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5 text-[11px] font-mono">
                      <span className="text-slate-700 dark:text-slate-300">
                        {t('hero.photoCaption')}
                      </span>
                      <span className="font-bold text-blue-700 dark:text-blue-400">
                        {t('hero.photoLocation')}
                      </span>
                    </div>
                  </figcaption>
                </div>
              </figure>
            </TiltGlassFrame>

            {/* Interactive Portrait Switcher */}
            <div
              className="w-full max-w-sm flex items-center justify-center p-1 rounded-2xl arch-surface no-print"
              role="tablist"
              aria-label={t('hero.photoSwitchLabel')}
            >
              {photos.map((photo, idx) => {
                const isSelected = idx === activePhotoIndex;
                return (
                  <button
                    key={photo.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActivePhotoIndex(idx)}
                    className={`relative flex-1 min-h-[44px] px-3 rounded-xl text-xs font-semibold transition-colors select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:focus-visible:ring-blue-400 ${
                      isSelected
                        ? 'text-white'
                        : 'text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="hero-photo-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-xl bg-blue-600 dark:bg-blue-500"
                      />
                    )}
                    <span className="relative z-10 flex items-center justify-center gap-1.5">
                      <span className="font-mono text-[11px] opacity-80">0{idx + 1}</span>
                      <span>{photo.label}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
