import React, { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  FileDown,
  LayoutGrid,
  Presentation,
  Printer,
} from 'lucide-react';
import { DeckSlides } from '../components/deck/DeckSlides';
import { DECK_TOTAL_SLIDES, deckCopy } from '../data/deckContent';
import { useLanguage } from '../hooks/useLanguage';
import { downloadPortfolioAsPdf, getPortfolioDeckPdf } from '../utils/helpers';

const SLIDE_WIDTH = 1280;
const SLIDE_HEIGHT = 720;

export const PortfolioDeck = () => {
  const { language, setLanguage } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();
  const paramLang = searchParams.get('lang');
  const isPrintQuery = searchParams.get('print') === '1';

  const activeLang = paramLang === 'en' || paramLang === 'id' ? paramLang : language;
  const copy = deckCopy[activeLang] || deckCopy.id;
  const deckPdf = getPortfolioDeckPdf(activeLang);

  const [viewMode, setViewMode] = useState(isPrintQuery ? 'all' : 'slide');
  const [currentSlide, setCurrentSlide] = useState(1);
  const [scale, setScale] = useState(1);
  const stageRef = useRef(null);

  useEffect(() => {
    document.documentElement.classList.add('deck-mode');
    const previousTitle = document.title;
    document.title = copy.metaTitle;
    document.documentElement.lang = activeLang;

    return () => {
      document.documentElement.classList.remove('deck-mode');
      document.title = previousTitle;
    };
  }, [activeLang, copy.metaTitle]);

  useEffect(() => {
    if (isPrintQuery) return;
    const node = stageRef.current;
    if (!node) return;

    const updateScale = () => {
      const availableWidth = Math.max(300, node.clientWidth - 24);
      const availableHeight =
        viewMode === 'slide' ? Math.max(220, window.innerHeight - 170) : Number.POSITIVE_INFINITY;
      const widthScale = availableWidth / SLIDE_WIDTH;
      const heightScale = availableHeight / SLIDE_HEIGHT;
      setScale(Math.min(1, widthScale, heightScale));
    };

    updateScale();
    if (typeof ResizeObserver !== 'undefined') {
      const observer = new ResizeObserver(updateScale);
      observer.observe(node);
      window.addEventListener('resize', updateScale);
      return () => {
        observer.disconnect();
        window.removeEventListener('resize', updateScale);
      };
    }

    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, [isPrintQuery, viewMode]);

  useEffect(() => {
    if (isPrintQuery || viewMode !== 'slide') return;
    const onKeyDown = (event) => {
      if (event.key === 'ArrowRight' || event.key === 'PageDown') {
        event.preventDefault();
        setCurrentSlide((prev) => Math.min(DECK_TOTAL_SLIDES, prev + 1));
      } else if (event.key === 'ArrowLeft' || event.key === 'PageUp') {
        event.preventDefault();
        setCurrentSlide((prev) => Math.max(1, prev - 1));
      } else if (event.key === 'Home') {
        event.preventDefault();
        setCurrentSlide(1);
      } else if (event.key === 'End') {
        event.preventDefault();
        setCurrentSlide(DECK_TOTAL_SLIDES);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isPrintQuery, viewMode]);

  const handleLangChange = (nextLang) => {
    setLanguage(nextLang);
    const nextParams = new URLSearchParams(searchParams);
    nextParams.set('lang', nextLang);
    setSearchParams(nextParams, { replace: true });
  };

  if (isPrintQuery) {
    return (
      <main className="deck-print-root bg-[#070B12] m-0 p-0">
        <DeckSlides lang={activeLang} />
      </main>
    );
  }

  const scaledWidth = Math.round(SLIDE_WIDTH * scale);
  const scaledHeight = Math.round(SLIDE_HEIGHT * scale);

  return (
    <div className="min-h-screen bg-[#0B1120] text-slate-100 flex flex-col">
      {/* Screen-only Presentation Toolbar */}
      <header className="no-print sticky top-0 z-30 border-b border-slate-800 bg-[#070B12]/95 backdrop-blur-md">
        <div className="max-w-[1340px] mx-auto px-3 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 px-3 min-h-[44px] rounded-xl bg-slate-900 border border-slate-700 hover:border-blue-400 text-xs font-semibold text-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>{copy.toolbar.back}</span>
            </Link>

            <div className="hidden md:flex items-center gap-2 pl-2 border-l border-slate-800">
              <span className="text-xs font-bold text-white">Muhammad Irfan Setiawan</span>
              <span className="text-[11px] font-mono text-blue-400">12 Slides • 16:9</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            {/* Language Switcher */}
            <div
              role="group"
              aria-label={copy.toolbar.langSwitch}
              className="inline-flex items-center p-0.5 rounded-xl bg-slate-900 border border-slate-700"
            >
              {['id', 'en'].map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => handleLangChange(code)}
                  aria-pressed={activeLang === code}
                  className={`px-3 min-h-[44px] rounded-lg text-xs font-mono font-bold uppercase transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                    activeLang === code
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>

            {/* Slide / All View Mode Toggle */}
            <div className="inline-flex items-center p-0.5 rounded-xl bg-slate-900 border border-slate-700">
              <button
                type="button"
                onClick={() => setViewMode('slide')}
                aria-pressed={viewMode === 'slide'}
                className={`inline-flex items-center gap-1.5 px-3 min-h-[44px] rounded-lg text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                  viewMode === 'slide'
                    ? 'bg-slate-700 text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <Presentation className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">{copy.toolbar.slideView}</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('all')}
                aria-pressed={viewMode === 'all'}
                className={`inline-flex items-center gap-1.5 px-3 min-h-[44px] rounded-lg text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                  viewMode === 'all'
                    ? 'bg-slate-700 text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">{copy.toolbar.allSlides}</span>
              </button>
            </div>

            {/* Direct Pre-rendered PDF Download */}
            <a
              href={deckPdf.href}
              download={deckPdf.filename}
              className="inline-flex items-center gap-1.5 px-3.5 min-h-[44px] rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              <FileDown className="w-4 h-4" aria-hidden="true" />
              <span>{copy.toolbar.downloadPdf}</span>
            </a>

            <button
              type="button"
              onClick={() => downloadPortfolioAsPdf(deckPdf.filename)}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 min-h-[44px] rounded-xl bg-slate-900 border border-slate-700 hover:border-slate-500 text-slate-200 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              <Printer className="w-4 h-4" aria-hidden="true" />
              <span>{copy.toolbar.printDeck}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Screen Stage (Responsive scaled slides, hidden during @media print) */}
      <main
        ref={stageRef}
        className="no-print flex-1 w-full flex flex-col items-center justify-center px-3 py-5 sm:py-6 overflow-x-hidden"
      >
        {viewMode === 'slide' ? (
          <div className="flex flex-col items-center gap-4 w-full">
            <div
              style={{ width: `${scaledWidth}px`, height: `${scaledHeight}px` }}
              className="relative rounded-2xl overflow-hidden shadow-[0_24px_70px_-18px_rgba(0,0,0,0.85)] ring-1 ring-slate-700/80 bg-[#070B12]"
            >
              <div
                style={{
                  width: `${SLIDE_WIDTH}px`,
                  height: `${SLIDE_HEIGHT}px`,
                  transform: `scale(${scale})`,
                  transformOrigin: 'top left',
                }}
              >
                <DeckSlides lang={activeLang} activeSlide={currentSlide} />
              </div>
            </div>

            {/* Slide Controls */}
            <nav
              aria-label="Slide navigation"
              className="flex flex-wrap items-center justify-center gap-2 sm:gap-3"
            >
              <button
                type="button"
                onClick={() => setCurrentSlide((prev) => Math.max(1, prev - 1))}
                disabled={currentSlide === 1}
                aria-label={copy.toolbar.prev}
                className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-slate-900 border border-slate-700 hover:border-blue-400 text-white disabled:opacity-40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>

              <div className="flex flex-wrap items-center justify-center gap-1 px-1.5 py-1 rounded-xl bg-slate-900 border border-slate-800">
                {Array.from({ length: DECK_TOTAL_SLIDES }, (_, i) => i + 1).map((num) => {
                  const isActive = num === currentSlide;
                  return (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setCurrentSlide(num)}
                      aria-label={`Slide ${num}`}
                      aria-current={isActive ? 'step' : undefined}
                      className={`min-w-[44px] min-h-[44px] px-1.5 rounded-lg text-[11px] font-mono font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                        isActive
                          ? 'bg-blue-600 text-white'
                          : 'text-slate-400 hover:text-white hover:bg-slate-800'
                      }`}
                    >
                      {String(num).padStart(2, '0')}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => setCurrentSlide((prev) => Math.min(DECK_TOTAL_SLIDES, prev + 1))}
                disabled={currentSlide === DECK_TOTAL_SLIDES}
                aria-label={copy.toolbar.next}
                className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-slate-900 border border-slate-700 hover:border-blue-400 text-white disabled:opacity-40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </nav>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-6 w-full pb-8">
            {Array.from({ length: DECK_TOTAL_SLIDES }, (_, i) => i + 1).map((num) => (
              <div
                key={num}
                style={{ width: `${scaledWidth}px`, height: `${scaledHeight}px` }}
                className="relative rounded-2xl overflow-hidden shadow-[0_24px_60px_-20px_rgba(0,0,0,0.8)] ring-1 ring-slate-700/80 bg-[#070B12]"
              >
                <div
                  style={{
                    width: `${SLIDE_WIDTH}px`,
                    height: `${SLIDE_HEIGHT}px`,
                    transform: `scale(${scale})`,
                    transformOrigin: 'top left',
                  }}
                >
                  <DeckSlides lang={activeLang} activeSlide={num} />
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Dedicated Full-Resolution 1280x720 Print Stack (shown ONLY during @media print) */}
      <div className="deck-print-only" aria-hidden="true">
        <DeckSlides lang={activeLang} />
      </div>
    </div>
  );
};
