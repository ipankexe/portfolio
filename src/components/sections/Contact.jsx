import React, { useState } from 'react';
import {
  MessageCircle,
  Mail,
  Copy,
  Check,
  Send,
  FileDown,
  Presentation,
} from 'lucide-react';
import { Linkedin, Github, Instagram } from '../ui/BrandIcons';
import confetti from 'canvas-confetti';
import { useLanguage } from '../../hooks/useLanguage';
import { useIsland } from '../../hooks/useIsland';
import { copyToClipboard, getPortfolioDeckPdf } from '../../utils/helpers';
import { Button } from '../ui/Button';
import { ScrollReveal, SpotlightSurface } from '../ui/MotionPrimitives';

export const Contact = () => {
  const { language, t } = useLanguage();
  const { notifyIsland } = useIsland();
  const deckPdf = getPortfolioDeckPdf(language);
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [senderCompany, setSenderCompany] = useState('');
  const [senderMessage, setSenderMessage] = useState('');

  const emailAddress = 'irfaanmuh27@gmail.com';
  const whatsappNumber = '6285799479834';

  const handleCopyEmail = async () => {
    const success = await copyToClipboard(emailAddress);
    if (success) {
      setCopied(true);
      notifyIsland(language === 'id' ? 'Email tersalin ke clipboard' : 'Email copied to clipboard');
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!prefersReducedMotion) {
        confetti({
          particleCount: 40,
          spread: 55,
          origin: { y: 0.8 },
        });
      }
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleSendWhatsApp = (e) => {
    e.preventDefault();
    let text = 'Halo Irfan, ';
    if (senderName) {
      text += `saya ${senderName}${senderCompany ? ` dari ${senderCompany}` : ''}. `;
    }
    if (senderMessage) {
      text += senderMessage;
    } else {
      text += 'saya tertarik untuk berdiskusi mengenai portofolio dan peluang kerja sama.';
    }

    const encoded = encodeURIComponent(text);
    window.open(`https://wa.me/${whatsappNumber}?text=${encoded}`, '_blank', 'noopener,noreferrer');
    setSubmitted(true);
    notifyIsland(language === 'id' ? 'Membuka WhatsApp...' : 'Opening WhatsApp...');
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section id="contact" className="py-16 sm:py-22 lg:py-26 arch-section-band border-b-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal preset="rise">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-mono font-semibold text-blue-700 dark:text-blue-400 mb-2">
              {t('contact.badge')}
            </p>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-3">
              {t('contact.title')}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
              {t('contact.subtitle')}
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-7 items-start">
          {/* Contact Portrait Card (fotoirfan.jpeg at native 2:3 ratio) */}
          <ScrollReveal preset="scaleSettle" className="md:col-span-5 lg:col-span-4 flex justify-center md:justify-start">
            <figure className="w-full max-w-xs md:max-w-none rounded-2xl overflow-hidden arch-surface p-2">
              <div className="aspect-[2/3] w-full rounded-xl overflow-hidden bg-slate-900">
                <img
                  src="/fotoirfan.jpeg"
                  alt={t('contact.photoAlt')}
                  width="854"
                  height="1280"
                  loading="lazy"
                  className="w-full h-full object-cover object-center hover:scale-[1.02] transition-transform duration-500"
                />
              </div>
              <figcaption className="px-3 py-3 space-y-0.5">
                <p className="text-sm font-bold text-slate-900 dark:text-white leading-tight">
                  {t('contact.photoTitle')}
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-snug">
                  {t('contact.photoSubtitle')}
                </p>
              </figcaption>
            </figure>
          </ScrollReveal>

          {/* Direct Contact Channels & PDF Downloads */}
          <ScrollReveal preset="rise" delay={0.05} className="md:col-span-7 lg:col-span-4 space-y-3">
            <a
              href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent('Halo Irfan, saya tertarik untuk berdiskusi mengenai portofolio dan peluang kerja sama.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-2xl arch-surface hover:border-emerald-600 dark:hover:border-emerald-400 transition-colors flex items-center gap-3.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <div className="w-11 h-11 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 flex items-center justify-center text-emerald-700 dark:text-emerald-400 shrink-0">
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
                  {t('contact.whatsappCard.title')}
                </h3>
                <p className="text-xs font-mono text-slate-600 dark:text-slate-400 truncate">
                  +62 857-9947-9834
                </p>
              </div>
            </a>

            <div className="p-4 rounded-2xl arch-surface flex items-center justify-between gap-3">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-11 h-11 rounded-xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 flex items-center justify-center text-blue-700 dark:text-blue-400 shrink-0">
                  <Mail className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                    {t('contact.emailCard.title')}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 truncate font-mono">
                    {emailAddress}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="px-3 min-h-[44px] rounded-xl bg-white dark:bg-[#0B111D] border border-slate-400 dark:border-slate-600 hover:border-blue-600 dark:hover:border-blue-400 text-xs font-semibold text-slate-800 dark:text-slate-200 transition-colors flex items-center gap-1.5 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
                    <span>{t('contact.emailCard.copied')}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t('contact.emailCard.action')}</span>
                  </>
                )}
              </button>
            </div>

            <a
              href="https://www.linkedin.com/in/irfanswettiawan"
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-2xl arch-surface hover:border-blue-600 dark:hover:border-blue-400 transition-colors flex items-center gap-3.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <div className="w-11 h-11 rounded-xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 flex items-center justify-center text-blue-700 dark:text-blue-400 shrink-0">
                <Linkedin className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors">
                  {t('contact.linkedinCard.title')}
                </h3>
                <p className="text-xs font-mono text-slate-600 dark:text-slate-400 truncate">
                  linkedin.com/in/irfanswettiawan
                </p>
              </div>
            </a>

            <a
              href="https://github.com/ipankexe"
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-2xl arch-surface hover:border-slate-500 dark:hover:border-slate-400 transition-colors flex items-center gap-3.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <div className="w-11 h-11 rounded-xl bg-slate-200/70 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 flex items-center justify-center text-slate-900 dark:text-slate-100 shrink-0">
                <Github className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors">
                  {t('contact.githubCard.title')}
                </h3>
                <p className="text-xs font-mono text-slate-600 dark:text-slate-400 truncate">
                  github.com/ipankexe
                </p>
              </div>
            </a>

            <a
              href="https://instagram.com/irfaanstwn"
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-2xl arch-surface hover:border-slate-500 dark:hover:border-slate-400 transition-colors flex items-center gap-3.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <div className="w-11 h-11 rounded-xl bg-slate-200/70 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 flex items-center justify-center text-slate-900 dark:text-slate-100 shrink-0">
                <Instagram className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors">
                  {t('contact.instagramCard.title')}
                </h3>
                <p className="text-xs font-mono text-slate-600 dark:text-slate-400 truncate">
                  @irfaanstwn
                </p>
              </div>
            </a>

            <div className="pt-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5 no-print">
              <Button
                variant="primary"
                size="md"
                href="/Muhammad-Irfan-Setiawan-CV.pdf"
                download="Muhammad-Irfan-Setiawan-CV.pdf"
                icon={FileDown}
                className="w-full"
              >
                {t('contact.downloadCvButton')}
              </Button>

              <Button
                variant="outline"
                size="md"
                href={deckPdf.href}
                download={deckPdf.filename}
                onClick={() =>
                  notifyIsland(
                    language === 'id'
                      ? 'Mengunduh Portofolio Presentasi (PDF)'
                      : 'Downloading Portfolio Presentation (PDF)'
                  )
                }
                icon={Presentation}
                className="w-full"
              >
                {t('contact.downloadPortfolioButton')}
              </Button>
            </div>
          </ScrollReveal>

          {/* Direct WhatsApp Message Form */}
          <ScrollReveal preset="slideRight" delay={0.1} className="md:col-span-12 lg:col-span-4 no-print">
            <SpotlightSurface className="p-6 sm:p-7 rounded-2xl arch-surface">
              <div className="relative z-10">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1.5">
                  {t('contact.formTitle')}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-5">
                  {t('contact.formDesc')}
                </p>

                <form onSubmit={handleSendWhatsApp} className="space-y-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-slate-800 dark:text-slate-200 mb-1.5"
                    >
                      {t('contact.nameLabel')}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder={t('contact.namePlaceholder')}
                      className="w-full px-3.5 min-h-[44px] rounded-xl bg-white dark:bg-[#0B111D] border border-slate-400 dark:border-slate-600 text-sm text-slate-900 dark:text-white placeholder:text-slate-500 dark:placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 dark:focus:ring-blue-400"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-company"
                      className="block text-xs font-semibold text-slate-800 dark:text-slate-200 mb-1.5"
                    >
                      {t('contact.companyLabel')}
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      value={senderCompany}
                      onChange={(e) => setSenderCompany(e.target.value)}
                      placeholder={t('contact.companyPlaceholder')}
                      className="w-full px-3.5 min-h-[44px] rounded-xl bg-white dark:bg-[#0B111D] border border-slate-400 dark:border-slate-600 text-sm text-slate-900 dark:text-white placeholder:text-slate-500 dark:placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 dark:focus:ring-blue-400"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold text-slate-800 dark:text-slate-200 mb-1.5"
                    >
                      {t('contact.messageLabel')}
                    </label>
                    <textarea
                      id="contact-message"
                      rows="5"
                      required
                      value={senderMessage}
                      onChange={(e) => setSenderMessage(e.target.value)}
                      placeholder={t('contact.messagePlaceholder')}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-[#0B111D] border border-slate-400 dark:border-slate-600 text-sm text-slate-900 dark:text-white placeholder:text-slate-500 dark:placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 dark:focus:ring-blue-400"
                    />
                  </div>

                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    icon={Send}
                    iconPosition="right"
                    className="w-full justify-center"
                  >
                    {t('contact.sendButton')}
                  </Button>

                  {submitted && (
                    <div
                      role="status"
                      aria-live="polite"
                      className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-800 text-xs font-medium text-emerald-900 dark:text-emerald-200 flex items-center gap-2"
                    >
                      <Check className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0" aria-hidden="true" />
                      <span>{t('contact.sentFeedback')}</span>
                    </div>
                  )}
                </form>
              </div>
            </SpotlightSurface>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};
