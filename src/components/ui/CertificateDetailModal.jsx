import React, { useState } from 'react';
import {
  FileText,
  ExternalLink,
  Download,
  CheckCircle2,
  Calendar,
  Hash,
  Building2,
  UserCheck,
  ShieldCheck,
} from 'lucide-react';
import { Modal } from './Modal';
import { useLanguage } from '../../hooks/useLanguage';
import { useIsland } from '../../hooks/useIsland';

export const CertificateDetailModal = ({ certificate, isOpen, onClose }) => {
  const { language, t } = useLanguage();
  const { notifyIsland } = useIsland();
  const [pageSelection, setPageSelection] = useState({ certId: null, index: 0 });

  if (!certificate) return null;

  const activePage = pageSelection.certId === certificate.id ? pageSelection.index : 0;
  const setActivePage = (index) => setPageSelection({ certId: certificate.id, index });

  const previews = certificate.previews || [];
  const currentPreview = previews[activePage] || null;
  const title = certificate.title[language];
  const issuer = certificate.issuer[language];
  const date = certificate.date[language];
  const validUntil = certificate.validUntil?.[language];
  const supporters = certificate.supporters?.[language];
  const explanation = certificate.explanation[language];
  const highlights = certificate.highlights?.[language];

  const handleDownloadClick = () => {
    notifyIsland(
      language === 'id'
        ? `Mengunduh ${certificate.shortLabel.id} (PDF)`
        : `Downloading ${certificate.shortLabel.en} (PDF)`
    );
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title} maxWidth="max-w-4xl">
      <div className="space-y-6">
        {/* Document Preview Stage (if available) */}
        {currentPreview && (
          <div className="space-y-3">
            {previews.length > 1 && (
              <div
                role="tablist"
                aria-label={t('education.certModal.pageSwitcherLabel')}
                className="flex flex-wrap gap-2"
              >
                {previews.map((page, index) => {
                  const isSelected = activePage === index;
                  return (
                    <button
                      key={page.src}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setActivePage(index)}
                      className={`px-3.5 min-h-[44px] rounded-xl text-xs font-semibold border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:focus-visible:ring-blue-400 ${
                        isSelected
                          ? 'bg-blue-600 text-white border-blue-600'
                          : 'bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-200 border-slate-300 dark:border-slate-700 hover:border-blue-500'
                      }`}
                    >
                      {page.label[language]}
                    </button>
                  );
                })}
              </div>
            )}

            <figure className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-white p-1.5 sm:p-2">
              <img
                src={currentPreview.src}
                alt={currentPreview.alt[language]}
                width={currentPreview.width}
                height={currentPreview.height}
                className="w-full h-auto rounded-lg block"
              />
            </figure>
          </div>
        )}

        {/* Structured Credential Metadata */}
        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
          <div className="p-3.5 rounded-xl bg-slate-100/90 dark:bg-[#0B111D] border border-slate-200 dark:border-slate-800">
            <dt className="flex items-center gap-1.5 text-xs font-mono text-slate-600 dark:text-slate-400 mb-1">
              <Building2 className="w-3.5 h-3.5 text-blue-700 dark:text-blue-400 shrink-0" aria-hidden="true" />
              <span>{t('education.certModal.issuerLabel')}</span>
            </dt>
            <dd className="font-semibold text-slate-900 dark:text-white leading-snug">{issuer}</dd>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-100/90 dark:bg-[#0B111D] border border-slate-200 dark:border-slate-800">
            <dt className="flex items-center gap-1.5 text-xs font-mono text-slate-600 dark:text-slate-400 mb-1">
              <Calendar className="w-3.5 h-3.5 text-blue-700 dark:text-blue-400 shrink-0" aria-hidden="true" />
              <span>{t('education.certModal.dateLabel')}</span>
            </dt>
            <dd className="font-semibold text-slate-900 dark:text-white leading-snug">
              {date}
              {validUntil && (
                <span className="block text-xs font-mono text-emerald-800 dark:text-emerald-300 mt-0.5">
                  {validUntil}
                </span>
              )}
            </dd>
          </div>

          {certificate.certificateNumber && (
            <div className="p-3.5 rounded-xl bg-slate-100/90 dark:bg-[#0B111D] border border-slate-200 dark:border-slate-800">
              <dt className="flex items-center gap-1.5 text-xs font-mono text-slate-600 dark:text-slate-400 mb-1">
                <Hash className="w-3.5 h-3.5 text-blue-700 dark:text-blue-400 shrink-0" aria-hidden="true" />
                <span>{t('education.certModal.numberLabel')}</span>
              </dt>
              <dd className="font-mono font-bold text-slate-900 dark:text-white break-all">
                {certificate.certificateNumber}
              </dd>
            </div>
          )}

          {certificate.signatory && (
            <div className="p-3.5 rounded-xl bg-slate-100/90 dark:bg-[#0B111D] border border-slate-200 dark:border-slate-800">
              <dt className="flex items-center gap-1.5 text-xs font-mono text-slate-600 dark:text-slate-400 mb-1">
                <UserCheck className="w-3.5 h-3.5 text-blue-700 dark:text-blue-400 shrink-0" aria-hidden="true" />
                <span>{t('education.certModal.signatoryLabel')}</span>
              </dt>
              <dd className="font-semibold text-slate-900 dark:text-white leading-snug">
                {certificate.signatory}
              </dd>
            </div>
          )}
        </dl>

        {/* Explanation Copy */}
        <div className="space-y-2.5">
          <h3 className="text-xs font-mono font-bold text-slate-700 dark:text-slate-300">
            {t('education.certModal.explanationTitle')}
          </h3>
          <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{explanation}</p>
          {supporters && (
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              {supporters}
            </p>
          )}
        </div>

        {/* TOEFL Score Breakdown */}
        {certificate.scoreBreakdown && (
          <div className="space-y-3">
            <h3 className="text-xs font-mono font-bold text-slate-700 dark:text-slate-300">
              {t('education.certModal.scoreBreakdownTitle')}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {certificate.scoreBreakdown.map((item) => (
                <div
                  key={item.label}
                  className={`p-3.5 rounded-xl border ${
                    item.isTotal
                      ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-300 dark:border-emerald-700'
                      : 'bg-slate-100/90 dark:bg-[#0B111D] border-slate-200 dark:border-slate-800'
                  }`}
                >
                  <p className="text-xs text-slate-700 dark:text-slate-300 leading-snug mb-1">
                    {item.label}
                  </p>
                  <p
                    className={`text-xl font-extrabold font-mono ${
                      item.isTotal
                        ? 'text-emerald-800 dark:text-emerald-300'
                        : 'text-slate-900 dark:text-white'
                    }`}
                  >
                    {item.score}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* AI Literacy 9-Unit Competency Table */}
        {certificate.competencies && (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-xs font-mono font-bold text-slate-700 dark:text-slate-300">
                {t('education.certModal.competencyTableTitle')}
              </h3>
              <span className="px-2.5 py-1 rounded-md text-xs font-mono font-bold bg-blue-50 dark:bg-blue-950/70 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                Total: {certificate.totalDuration}
              </span>
            </div>

            <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="bg-slate-100 dark:bg-[#0B111D] border-b border-slate-200 dark:border-slate-800">
                    <th className="py-2.5 px-3 font-mono font-bold text-slate-700 dark:text-slate-300 w-12">
                      No
                    </th>
                    <th className="py-2.5 px-3 font-semibold text-slate-900 dark:text-white">
                      {t('education.certModal.competencyCol')}
                    </th>
                    <th className="py-2.5 px-3 font-mono font-bold text-slate-700 dark:text-slate-300 text-right w-20">
                      {t('education.certModal.durationCol')}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {certificate.competencies.map((comp) => (
                    <tr
                      key={comp.no}
                      className="bg-white dark:bg-[#0F1624] hover:bg-slate-50 dark:hover:bg-slate-900/70"
                    >
                      <td className="py-2.5 px-3 font-mono text-slate-600 dark:text-slate-400">
                        {String(comp.no).padStart(2, '0')}
                      </td>
                      <td className="py-2.5 px-3 font-medium text-slate-900 dark:text-slate-100">
                        {comp.title}
                      </td>
                      <td className="py-2.5 px-3 font-mono font-semibold text-blue-700 dark:text-blue-300 text-right whitespace-nowrap">
                        {comp.duration}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Highlights List (Workshop / BNSP) */}
        {Array.isArray(highlights) && highlights.length > 0 && (
          <div className="space-y-2.5">
            <h3 className="text-xs font-mono font-bold text-slate-700 dark:text-slate-300">
              {t('education.certModal.highlightsTitle')}
            </h3>
            <ul className="space-y-2">
              {highlights.map((point, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Footer Actions */}
        <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          {certificate.pdfUrl ? (
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={certificate.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 min-h-[44px] rounded-xl bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white text-xs sm:text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-950"
              >
                <FileText className="w-4 h-4" aria-hidden="true" />
                <span>{t('education.certModal.openPdf')}</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <a
                href={certificate.pdfUrl}
                download={certificate.pdfFileName}
                onClick={handleDownloadClick}
                className="inline-flex items-center justify-center gap-2 px-4 min-h-[44px] rounded-xl bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-900 dark:text-white border border-slate-300 dark:border-slate-700 text-xs sm:text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:focus-visible:ring-blue-400"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>{t('education.certModal.downloadPdf')}</span>
              </a>
            </div>
          ) : (
            <p className="inline-flex items-center gap-2 text-xs font-medium text-emerald-800 dark:text-emerald-300">
              <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{t('education.certModal.onRequestNote')}</span>
            </p>
          )}

          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center justify-center px-4 min-h-[44px] rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-900 dark:text-white text-xs sm:text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:focus-visible:ring-blue-400"
          >
            {t('projects.modal.close')}
          </button>
        </div>
      </div>
    </Modal>
  );
};
