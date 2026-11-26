import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  GraduationCap,
  BookOpen,
  Award,
  CheckCircle2,
  ShieldCheck,
  FileText,
  Download,
  Eye,
  Languages,
  Cpu,
  Code2,
} from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { useIsland } from '../../hooks/useIsland';
import { academicRecord, certificates } from '../../data/certificates';
import { ScrollReveal, SpotlightSurface } from '../ui/MotionPrimitives';
import { CertificateDetailModal } from '../ui/CertificateDetailModal';

const CATEGORY_ICON = {
  ai: Cpu,
  language: Languages,
  engineering: Code2,
};

const ACCENT_STYLES = {
  blue: {
    badge:
      'bg-blue-50 dark:bg-blue-950/70 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800',
    iconBox: 'bg-blue-600 text-white',
    metric:
      'bg-blue-50 dark:bg-blue-950/70 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800',
  },
  emerald: {
    badge:
      'bg-emerald-50 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800',
    iconBox: 'bg-emerald-700 text-white',
    metric:
      'bg-emerald-50 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800',
  },
  amber: {
    badge:
      'bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border-amber-300 dark:border-amber-800',
    iconBox: 'bg-amber-700 text-white',
    metric:
      'bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border-amber-300 dark:border-amber-800',
  },
};

export const Education = () => {
  const { language, t } = useLanguage();
  const { notifyIsland } = useIsland();
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedCertificate, setSelectedCertificate] = useState(null);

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

  const filterTabs = [
    { id: 'all', label: t('education.certFilters.all'), count: certificates.length },
    {
      id: 'ai',
      label: t('education.certFilters.ai'),
      count: certificates.filter((c) => c.category === 'ai').length,
    },
    {
      id: 'language',
      label: t('education.certFilters.language'),
      count: certificates.filter((c) => c.category === 'language').length,
    },
    {
      id: 'engineering',
      label: t('education.certFilters.engineering'),
      count: certificates.filter((c) => c.category === 'engineering').length,
    },
  ];

  const visibleCertificates =
    activeFilter === 'all'
      ? certificates
      : certificates.filter((item) => item.category === activeFilter);

  const featuredCert = visibleCertificates.find((c) => c.featured);
  const visualPairCerts = visibleCertificates.filter(
    (c) => !c.featured && Array.isArray(c.previews) && c.previews.length > 0
  );
  const textOnlyCerts = visibleCertificates.filter(
    (c) => !c.featured && (!c.previews || c.previews.length === 0)
  );

  const handleDownloadNotify = (cert) => {
    notifyIsland(
      language === 'id'
        ? `Mengunduh ${cert.shortLabel.id} (PDF)`
        : `Downloading ${cert.shortLabel.en} (PDF)`
    );
  };

  return (
    <section id="education" className="py-16 sm:py-22 lg:py-26 arch-section-band">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal preset="rise">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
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
            <p className="text-xs font-mono text-slate-600 dark:text-slate-400 lg:text-right">
              {t('education.credentialsCount')}
            </p>
          </div>
        </ScrollReveal>

        {/* Block A: Academic Degree + Official Accreditation (from Ijazah S1 without exposing private NIK) */}
        <ScrollReveal preset="scaleSettle" className="mb-10">
          <SpotlightSurface className="p-6 sm:p-8 rounded-2xl arch-surface">
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
              <div className="lg:col-span-7 space-y-5">
                <div className="flex items-start gap-3.5">
                  <div className="w-12 h-12 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0">
                    <GraduationCap className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white leading-tight">
                      {academicRecord.institution[language]}
                    </h3>
                    <p className="text-xs font-mono text-blue-700 dark:text-blue-400 mt-1">
                      {academicRecord.location[language]} • {academicRecord.graduationDate[language]}
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-slate-100/85 dark:bg-[#0B111D] border border-slate-200 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="sm:col-span-2">
                    <span className="text-xs text-slate-600 dark:text-slate-400 font-medium block">
                      {t('education.programLabel')}
                    </span>
                    <p className="text-sm font-bold text-slate-900 dark:text-white mt-0.5">
                      {academicRecord.degree[language]}
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                      {academicRecord.faculty[language]} • {academicRecord.program[language]}
                    </p>
                  </div>
                  <div className="sm:text-right sm:border-l border-slate-200 dark:border-slate-800 sm:pl-4">
                    <span className="text-xs text-slate-600 dark:text-slate-400 font-medium block">
                      {t('education.gpaLabel')}
                    </span>
                    <p className="text-lg font-extrabold text-emerald-800 dark:text-emerald-300 font-mono mt-0.5">
                      {academicRecord.gpa[language]}
                    </p>
                  </div>
                </div>

                {/* Official Accreditation & Blockchain Diploma Record */}
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <h4 className="text-xs font-bold font-mono text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                      <ShieldCheck
                        className="w-4 h-4 text-emerald-700 dark:text-emerald-400"
                        aria-hidden="true"
                      />
                      <span>{t('education.accreditationTitle')}</span>
                    </h4>
                    <span className="text-[11px] font-mono text-slate-600 dark:text-slate-400">
                      {t('education.diplomaPrivacyNote')}
                    </span>
                  </div>

                  <dl className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {academicRecord.accreditations.map((item) => {
                      const decreeText =
                        typeof item.decree === 'string' ? item.decree : item.decree[language];
                      return (
                        <div
                          key={item.id}
                          className="p-3 rounded-xl bg-slate-100/80 dark:bg-[#0B111D] border border-slate-200 dark:border-slate-800"
                        >
                          <dt className="text-[11px] font-mono text-slate-600 dark:text-slate-400">
                            {item.label[language]}
                          </dt>
                          <dd className="text-xs font-bold text-slate-900 dark:text-white mt-0.5 leading-snug">
                            {item.value[language]}
                          </dd>
                          <dd className="text-[11px] font-mono text-slate-600 dark:text-slate-400 mt-1 break-words">
                            {decreeText}
                          </dd>
                        </div>
                      );
                    })}
                  </dl>
                </div>
              </div>

              <div className="lg:col-span-5 lg:border-l border-slate-200 dark:border-slate-800 lg:pl-7">
                <h4 className="text-xs font-bold font-mono text-slate-700 dark:text-slate-300 mb-3 flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                  <span>{t('education.courseworkTitle')}</span>
                </h4>

                <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
                  {activeCoursework.map((course, idx) => (
                    <li
                      key={idx}
                      className="px-3 py-2 rounded-xl bg-slate-100/80 dark:bg-[#0B111D] border border-slate-200 dark:border-slate-800 text-xs font-medium text-slate-800 dark:text-slate-200 flex items-center gap-2"
                    >
                      <CheckCircle2
                        className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{course}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </SpotlightSurface>
        </ScrollReveal>

        {/* Block B: Verified Certificates & Workshops */}
        <div className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                {t('education.certsSectionTitle')}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                {t('education.certsSectionSubtitle')}
              </p>
            </div>

            <div
              role="tablist"
              aria-label={t('education.certFilterLabel')}
              className="flex flex-wrap gap-1.5 p-1 rounded-xl bg-white/80 dark:bg-[#0B111D] border border-slate-300/80 dark:border-slate-800"
            >
              {filterTabs.map((tab) => {
                const isActive = activeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(tab.id)}
                    className={`relative px-3.5 min-h-[44px] rounded-lg text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:focus-visible:ring-blue-400 ${
                      isActive
                        ? 'text-white'
                        : 'text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="cert-filter-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-lg bg-blue-600 dark:bg-blue-500 z-0"
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-1.5 whitespace-nowrap">
                      <span>{tab.label}</span>
                      <span
                        className={`text-[11px] font-mono ${
                          isActive ? 'text-blue-100' : 'text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        ({tab.count})
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {visibleCertificates.length === 0 ? (
            <div className="p-8 rounded-2xl arch-surface text-center space-y-3">
              <p className="text-sm text-slate-700 dark:text-slate-300">
                {t('education.certEmpty')}
              </p>
              <button
                type="button"
                onClick={() => setActiveFilter('all')}
                className="px-4 min-h-[44px] rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                {t('education.certResetFilter')}
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Featured Horizontal Card: AI Literacy (2-page certificate + 9 competencies) */}
              {featuredCert && (() => {
                const Icon = CATEGORY_ICON[featuredCert.category] || Award;
                const styles = ACCENT_STYLES[featuredCert.accent] || ACCENT_STYLES.blue;
                const cover = featuredCert.previews[0];
                return (
                  <ScrollReveal preset="rise">
                    <SpotlightSurface
                      as="article"
                      className="p-5 sm:p-7 rounded-2xl arch-surface"
                    >
                      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                        <div className="lg:col-span-5">
                          <button
                            type="button"
                            onClick={() => setSelectedCertificate(featuredCert)}
                            aria-label={`${t('education.viewCertificate')}: ${featuredCert.title[language]}`}
                            className="group block w-full text-left rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-white p-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:focus-visible:ring-blue-400"
                          >
                            <div className="relative aspect-[1400/990] w-full overflow-hidden rounded-lg bg-slate-100">
                              <img
                                src={cover.src}
                                alt={cover.alt[language]}
                                width={cover.width}
                                height={cover.height}
                                loading="lazy"
                                className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                              />
                            </div>
                          </button>
                          <p className="text-[11px] font-mono text-slate-600 dark:text-slate-400 mt-2 flex items-center justify-between gap-2">
                            <span>No: {featuredCert.certificateNumber}</span>
                            <span>{t('education.twoPageHint')}</span>
                          </p>
                        </div>

                        <div className="lg:col-span-7 space-y-4">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono font-bold border ${styles.badge}`}
                            >
                              <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>{featuredCert.shortLabel[language]}</span>
                            </span>
                            <span className="px-2.5 py-1 rounded-md text-xs font-mono font-bold bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700">
                              {featuredCert.highlightMetric[language]}
                            </span>
                            <span className="text-xs font-mono text-slate-600 dark:text-slate-400">
                              {featuredCert.date[language]}
                            </span>
                          </div>

                          <div>
                            <h4 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white leading-snug">
                              {featuredCert.title[language]}
                            </h4>
                            <p className="text-xs font-mono text-blue-700 dark:text-blue-400 mt-1">
                              {featuredCert.issuer[language]}
                            </p>
                          </div>

                          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                            {featuredCert.explanation[language]}
                          </p>

                          <div className="flex flex-wrap gap-1.5">
                            {featuredCert.topics.map((topic) => (
                              <span
                                key={topic}
                                className="px-2.5 py-1 rounded-md text-[11px] font-mono font-medium bg-slate-100 dark:bg-[#0B111D] text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-800"
                              >
                                {topic}
                              </span>
                            ))}
                          </div>

                          <div className="pt-1 flex flex-wrap items-center gap-2.5">
                            <button
                              type="button"
                              onClick={() => setSelectedCertificate(featuredCert)}
                              className="inline-flex items-center justify-center gap-2 px-4 min-h-[44px] rounded-xl bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white text-xs sm:text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-950"
                            >
                              <Eye className="w-4 h-4" aria-hidden="true" />
                              <span>{t('education.viewCertAndSyllabus')}</span>
                            </button>
                            <a
                              href={featuredCert.pdfUrl}
                              download={featuredCert.pdfFileName}
                              onClick={() => handleDownloadNotify(featuredCert)}
                              className="inline-flex items-center justify-center gap-2 px-4 min-h-[44px] rounded-xl bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-900 dark:text-white border border-slate-300 dark:border-slate-700 text-xs sm:text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:focus-visible:ring-blue-400"
                            >
                              <Download className="w-4 h-4" aria-hidden="true" />
                              <span>{t('education.downloadPdf')}</span>
                            </a>
                          </div>
                        </div>
                      </div>
                    </SpotlightSurface>
                  </ScrollReveal>
                );
              })()}

              {/* Paired Credential Cards: TOEFL CFLT & Workshop Bengkel Koding */}
              {visualPairCerts.length > 0 && (
                <div
                  className={`grid grid-cols-1 ${
                    visualPairCerts.length > 1 ? 'md:grid-cols-2' : 'max-w-2xl'
                  } gap-6`}
                >
                  {visualPairCerts.map((cert, index) => {
                    const Icon = CATEGORY_ICON[cert.category] || Award;
                    const styles = ACCENT_STYLES[cert.accent] || ACCENT_STYLES.blue;
                    const cover = cert.previews[0];
                    return (
                      <ScrollReveal
                        key={cert.id}
                        preset="scaleSettle"
                        delay={index * 0.06}
                        className="h-full"
                      >
                        <SpotlightSurface
                          as="article"
                          className="p-5 sm:p-6 rounded-2xl arch-surface h-full flex flex-col justify-between gap-5"
                        >
                          <div className="relative z-10 space-y-4">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span
                                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono font-bold border ${styles.badge}`}
                              >
                                <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>{cert.shortLabel[language]}</span>
                              </span>
                              <span
                                className={`px-2.5 py-1 rounded-md text-xs font-mono font-bold border ${styles.metric}`}
                              >
                                {cert.highlightMetric[language]}
                              </span>
                            </div>

                            <button
                              type="button"
                              onClick={() => setSelectedCertificate(cert)}
                              aria-label={`${t('education.viewCertificate')}: ${cert.title[language]}`}
                              className="group block w-full text-left rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-white p-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:focus-visible:ring-blue-400"
                            >
                              <div className="aspect-[16/11] w-full overflow-hidden rounded-lg bg-slate-50 flex items-center justify-center">
                                <img
                                  src={cover.src}
                                  alt={cover.alt[language]}
                                  width={cover.width}
                                  height={cover.height}
                                  loading="lazy"
                                  className="w-full h-full object-contain group-hover:scale-[1.02] transition-transform duration-300"
                                />
                              </div>
                            </button>

                            <div>
                              <h4 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-snug">
                                {cert.title[language]}
                              </h4>
                              <p className="text-xs font-mono text-slate-600 dark:text-slate-400 mt-1">
                                {cert.issuer[language]}
                              </p>
                              <p className="text-[11px] font-mono text-blue-700 dark:text-blue-400 mt-1">
                                {cert.date[language]}
                                {cert.certificateNumber ? ` • No: ${cert.certificateNumber}` : ''}
                              </p>
                            </div>

                            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                              {cert.explanation[language]}
                            </p>

                            {/* Inline TOEFL Score Breakdown */}
                            {cert.scoreBreakdown && (
                              <div className="grid grid-cols-3 gap-2 pt-1">
                                {cert.scoreBreakdown
                                  .filter((s) => !s.isTotal)
                                  .map((item) => (
                                    <div
                                      key={item.label}
                                      className="p-2.5 rounded-xl bg-slate-100/90 dark:bg-[#0B111D] border border-slate-200 dark:border-slate-800"
                                    >
                                      <p className="text-[11px] text-slate-600 dark:text-slate-400 truncate">
                                        {item.label.split(' ')[0]}
                                      </p>
                                      <p className="text-sm font-extrabold font-mono text-slate-900 dark:text-white mt-0.5">
                                        {item.score}
                                      </p>
                                    </div>
                                  ))}
                              </div>
                            )}

                            {cert.validUntil && (
                              <p className="text-xs font-mono font-semibold text-emerald-800 dark:text-emerald-300 flex items-center gap-1.5">
                                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                                <span>{cert.validUntil[language]}</span>
                              </p>
                            )}
                          </div>

                          <div className="relative z-10 pt-3 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center gap-2">
                            <button
                              type="button"
                              onClick={() => setSelectedCertificate(cert)}
                              className="inline-flex items-center justify-center gap-1.5 px-3.5 min-h-[44px] rounded-xl bg-slate-900 dark:bg-blue-600 hover:bg-blue-700 dark:hover:bg-blue-500 text-white text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:focus-visible:ring-blue-400"
                            >
                              <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>{t('education.viewCertificate')}</span>
                            </button>
                            {cert.pdfUrl && (
                              <a
                                href={cert.pdfUrl}
                                download={cert.pdfFileName}
                                onClick={() => handleDownloadNotify(cert)}
                                className="inline-flex items-center justify-center gap-1.5 px-3.5 min-h-[44px] rounded-xl bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-900 dark:text-white border border-slate-300 dark:border-slate-700 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:focus-visible:ring-blue-400"
                              >
                                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>PDF</span>
                              </a>
                            )}
                          </div>
                        </SpotlightSurface>
                      </ScrollReveal>
                    );
                  })}
                </div>
              )}

              {/* Compact Horizontal Strip for Text-Only National Competency Credential (BNSP) */}
              {textOnlyCerts.map((cert) => (
                <ScrollReveal key={cert.id} preset="rise">
                  <SpotlightSurface
                    as="article"
                    className="p-5 sm:p-6 rounded-2xl arch-surface"
                  >
                    <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                      <div className="flex items-start gap-3.5 max-w-3xl">
                        <div className="w-11 h-11 rounded-xl bg-slate-900 dark:bg-blue-600 text-white flex items-center justify-center shrink-0">
                          <Award className="w-5 h-5" aria-hidden="true" />
                        </div>
                        <div className="space-y-1.5">
                          <div className="flex flex-wrap items-center gap-2">
                            <h4 className="text-base font-bold text-slate-900 dark:text-white">
                              {cert.title[language]}
                            </h4>
                            <span className="px-2 py-0.5 rounded-md text-xs font-mono font-bold bg-blue-50 dark:bg-blue-950/70 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                              {cert.date[language]}
                            </span>
                          </div>
                          <p className="text-xs font-mono text-slate-600 dark:text-slate-400">
                            {cert.issuer[language]} • {cert.highlightMetric[language]}
                          </p>
                          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                            {cert.summary[language]}
                          </p>
                        </div>
                      </div>

                      <div className="shrink-0">
                        <button
                          type="button"
                          onClick={() => setSelectedCertificate(cert)}
                          className="inline-flex items-center justify-center gap-2 px-4 min-h-[44px] rounded-xl bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-900 dark:text-white border border-slate-300 dark:border-slate-700 text-xs sm:text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:focus-visible:ring-blue-400 w-full sm:w-auto"
                        >
                          <FileText className="w-4 h-4" aria-hidden="true" />
                          <span>{t('education.viewDetails')}</span>
                        </button>
                      </div>
                    </div>
                  </SpotlightSurface>
                </ScrollReveal>
              ))}
            </div>
          )}
        </div>
      </div>

      <CertificateDetailModal
        certificate={selectedCertificate}
        isOpen={Boolean(selectedCertificate)}
        onClose={() => setSelectedCertificate(null)}
      />
    </section>
  );
};
