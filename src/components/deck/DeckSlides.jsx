import React from 'react';
import {
  ExternalLink,
  CheckCircle2,
  ShieldCheck,
  Database,
  Mail,
  MessageCircle,
  Globe,
  Code2,
  Award,
  GraduationCap,
} from 'lucide-react';
import {
  DECK_CONTACT,
  DECK_TOTAL_SLIDES,
  deckCopy,
  deckSourceData,
} from '../../data/deckContent';

const padSlide = (n) => String(n).padStart(2, '0');

const SlideFooter = ({ slideNumber, dark = false, footerLabel }) => (
  <footer
    className={`mt-auto pt-2.5 border-t flex items-center justify-between text-[10.5px] font-mono tracking-wide shrink-0 ${
      dark
        ? 'border-slate-800 text-slate-400'
        : 'border-slate-300/80 text-slate-600'
    }`}
  >
    <span>{footerLabel}</span>
    <a
      href={DECK_CONTACT.portfolioUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={
        dark
          ? 'text-blue-400 hover:text-blue-300 underline decoration-blue-400/40 underline-offset-2'
          : 'text-blue-700 hover:text-blue-800 underline decoration-blue-700/40 underline-offset-2'
      }
    >
      {DECK_CONTACT.portfolioDisplay}
    </a>
    <span className={dark ? 'font-bold text-slate-200' : 'font-bold text-slate-900'}>
      {padSlide(slideNumber)} / {padSlide(DECK_TOTAL_SLIDES)}
    </span>
  </footer>
);

const SlideFrame = ({ slideNumber, dark = false, footerLabel, children, className = '' }) => (
  <section
    aria-label={`Slide ${slideNumber}`}
    data-slide-number={slideNumber}
    className={`deck-slide relative w-[1280px] h-[720px] overflow-hidden box-border flex flex-col px-[50px] pt-[36px] pb-[24px] select-text ${
      dark
        ? 'bg-[#070B12] text-slate-100'
        : 'bg-[#EDF2F8] text-slate-900'
    } ${className}`}
  >
    {/* Subtle structural top hairline in Cobalt to anchor the architectural identity motif */}
    <div
      aria-hidden="true"
      className={`absolute top-0 left-0 right-0 h-[4px] ${
        dark ? 'bg-blue-500' : 'bg-blue-600'
      }`}
    />
    <div className="flex-1 flex flex-col min-h-0">{children}</div>
    <SlideFooter slideNumber={slideNumber} dark={dark} footerLabel={footerLabel} />
  </section>
);

const SlideHeader = ({ section, title, subtitle, dark = false }) => (
  <header className="mb-4 shrink-0">
    <div className="flex items-center gap-2.5 mb-1">
      <span
        aria-hidden="true"
        className={`w-6 h-[2px] ${dark ? 'bg-blue-400' : 'bg-blue-600'}`}
      />
      <p
        className={`text-[11px] font-mono font-bold tracking-wider uppercase ${
          dark ? 'text-blue-400' : 'text-blue-700'
        }`}
      >
        {section}
      </p>
    </div>
    <div className="flex items-end justify-between gap-8">
      <h2
        className={`text-[27px] font-extrabold tracking-tight leading-[1.14] max-w-[780px] ${
          dark ? 'text-white' : 'text-slate-950'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`text-[12px] leading-[1.45] max-w-[360px] text-right ${
            dark ? 'text-slate-300' : 'text-slate-600'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  </header>
);

/* -------------------------------------------------------------------------- */
/* SLIDE 01: COVER (DARK OBSIDIAN EDITORIAL HERO)                             */
/* -------------------------------------------------------------------------- */
const Slide01Cover = ({ copy }) => {
  const s = copy.slide01;
  return (
    <SlideFrame slideNumber={1} dark footerLabel={copy.footerLabel}>
      <div className="grid grid-cols-12 gap-8 flex-1 min-h-0 items-stretch pb-2">
        {/* Left Editorial Narrative (7.5 cols -> col-span-7) */}
        <div className="col-span-7 flex flex-col justify-between py-2">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <span aria-hidden="true" className="w-10 h-[3px] bg-blue-500" />
              <p className="text-[11.5px] font-mono font-semibold text-blue-400 tracking-wider uppercase">
                {s.kicker}
              </p>
            </div>

            <h1 className="text-[46px] font-extrabold tracking-tight leading-[1.07] text-white mb-5">
              {s.headlineLine1}
              <br />
              <span className="text-blue-400">{s.headlineAccent}</span>
              <br />
              {s.headlineLine2}
            </h1>

            <p className="text-[14.5px] text-slate-300 leading-[1.6] max-w-[630px] mb-6">
              {s.subheadline}
            </p>

            <div className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-lg bg-[#0F172A] border border-slate-700/80 text-[11.5px] font-mono text-slate-200">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
              <span>{s.ctaHint}</span>
            </div>
          </div>

          {/* Bottom 3-Column Verified Proof Anchors */}
          <div className="grid grid-cols-3 gap-4 pt-5 border-t border-slate-800">
            {s.proofs.map((item) => (
              <div key={item.label} className="pr-2">
                <p className="text-[10px] font-mono font-bold text-slate-400 tracking-wider mb-1">
                  {item.label}
                </p>
                <p className="text-[14px] font-bold text-white leading-snug">{item.value}</p>
                <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">{item.sub}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Full-Height Editorial Escalator Portrait (col-span-5) */}
        <div className="col-span-5 flex flex-col justify-center">
          <div className="relative h-[590px] w-full rounded-2xl overflow-hidden border border-slate-700/80 bg-[#0B1120]">
            <img
              src="/irfan-hero.jpg"
              alt="Muhammad Irfan Setiawan editorial graduation portrait"
              width="680"
              height="1020"
              fetchPriority="high"
              className="w-full h-full object-cover object-[center_36%]"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#070B12] via-[#070B12]/90 to-transparent pt-16 pb-4 px-5">
              <p className="text-[16px] font-extrabold text-white leading-tight">
                {s.photoCaption}
              </p>
              <p className="text-[11.5px] font-mono text-blue-300 mt-1">{s.photoSub}</p>
              <div className="flex items-center gap-4 mt-2.5 pt-2.5 border-t border-slate-700/70 text-[10.5px] font-mono text-slate-300">
                <a
                  href={DECK_CONTACT.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  {DECK_CONTACT.githubDisplay}
                </a>
                <span>•</span>
                <a
                  href={DECK_CONTACT.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  {DECK_CONTACT.linkedinDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
};

/* -------------------------------------------------------------------------- */
/* SLIDE 02: EXECUTIVE VALUE PROPOSITION & CANDIDATE DOSSIER (LIGHT)          */
/* -------------------------------------------------------------------------- */
const Slide02ValueProp = ({ copy }) => {
  const s = copy.slide02;
  return (
    <SlideFrame slideNumber={2} footerLabel={copy.footerLabel}>
      <SlideHeader section={s.section} title={s.title} subtitle={s.subtitle} />

      <div className="grid grid-cols-12 gap-5 flex-1 min-h-0 pb-2">
        {/* Left 8 cols: Asymmetric 2-tier 4 value pillars */}
        <div className="col-span-8 grid grid-cols-2 gap-4 content-stretch">
          {s.pillars.map((pillar, idx) => {
            const isPrimary = idx < 2;
            return (
              <div
                key={pillar.no}
                className={`rounded-2xl p-5 border flex flex-col justify-between ${
                  isPrimary
                    ? 'bg-white border-slate-300/90 shadow-sm'
                    : 'bg-[#F5F8FD] border-slate-300/70'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2.5">
                    <span
                      className={`text-[10.5px] font-mono font-bold tracking-wider ${
                        isPrimary ? 'text-blue-700' : 'text-amber-700'
                      }`}
                    >
                      {pillar.tag}
                    </span>
                    <span className="text-[12px] font-mono font-bold text-slate-400">
                      {pillar.no}
                    </span>
                  </div>
                  <h3 className="text-[16.5px] font-extrabold text-slate-950 leading-snug mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-[12.5px] text-slate-700 leading-[1.55]">{pillar.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right 4 cols: Dark Obsidian Candidate Dossier for strong focal contrast */}
        <aside className="col-span-4 rounded-2xl bg-[#0B1120] text-slate-100 border border-slate-800 p-4 flex flex-col justify-between">
          <div className="flex flex-col flex-1 min-h-0">
            <div className="h-[278px] w-full rounded-xl overflow-hidden border border-slate-700/80 mb-3 bg-[#070B12] shrink-0">
              <img
                src="/irfan-kandidat.jpg"
                alt="Muhammad Irfan Setiawan graduation suit portrait"
                width="683"
                height="1024"
                className="w-full h-full object-cover object-[center_45%]"
              />
            </div>

            <div className="flex items-center justify-between mb-2 pb-1.5 border-b border-slate-800 shrink-0">
              <p className="text-[11px] font-mono font-bold text-blue-400 tracking-wider uppercase">
                {s.dossierTitle}
              </p>
              <span className="text-[10.5px] font-mono font-semibold text-emerald-400">
                UDINUS &apos;26
              </span>
            </div>

            <dl className="space-y-1.5 text-[11px]">
              {s.dossierFacts.map((fact) => (
                <div
                  key={fact.label}
                  className="flex items-baseline justify-between gap-3 border-b border-slate-800/80 pb-1 last:border-b-0 last:pb-0"
                >
                  <dt className="text-slate-400 font-medium shrink-0">{fact.label}</dt>
                  <dd className="text-white font-semibold text-right leading-snug">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </aside>
      </div>
    </SlideFrame>
  );
};

/* -------------------------------------------------------------------------- */
/* SLIDE 03: PORTFOLIO OVERVIEW MAP (6 REAL PROJECTS)                         */
/* -------------------------------------------------------------------------- */
const Slide03PortfolioMap = ({ copy }) => {
  const s = copy.slide03;

  const badgeColors = {
    cobalt: 'bg-blue-600 text-white',
    emerald: 'bg-emerald-700 text-white',
    amber: 'bg-amber-700 text-white',
  };

  return (
    <SlideFrame slideNumber={3} footerLabel={copy.footerLabel}>
      <SlideHeader section={s.section} title={s.title} subtitle={s.subtitle} />

      <div className="flex-1 flex flex-col justify-between min-h-0 pb-2 gap-3.5">
        {/* Top Row: 3 Flagship Production Apps */}
        <div>
          <p className="text-[10.5px] font-mono font-bold text-slate-600 tracking-wider mb-2">
            {s.flagshipHeading}
          </p>
          <div className="grid grid-cols-3 gap-4">
            {s.flagships.map((proj) => (
              <article
                key={proj.id}
                className="rounded-2xl bg-white border border-slate-300/90 overflow-hidden flex flex-col shadow-sm"
              >
                {proj.image ? (
                  <div className="relative h-[142px] bg-slate-950 overflow-hidden border-b border-slate-200">
                    <img
                      src={proj.image}
                      alt={proj.title}
                      width="400"
                      height="240"
                      className="w-full h-full object-cover object-top"
                    />
                    <span
                      className={`absolute bottom-2 right-2 px-2 py-0.5 rounded shadow-sm text-[9.5px] font-mono font-bold tracking-wide ${
                        badgeColors[proj.badgeTone]
                      }`}
                    >
                      {proj.badge}
                    </span>
                  </div>
                ) : (
                  <div className="relative h-[142px] bg-[#0B1120] p-3.5 flex flex-col justify-between border-b border-slate-800">
                    <div className="flex items-center justify-between">
                      <span
                        className={`px-2 py-0.5 rounded text-[9.5px] font-mono font-bold tracking-wide ${
                          badgeColors[proj.badgeTone]
                        }`}
                      >
                        {proj.badge}
                      </span>
                      <span className="text-[11px] font-mono text-slate-400">#{proj.no}</span>
                    </div>
                    <div className="grid grid-cols-1 gap-1.5">
                      {proj.metrics.map((m) => (
                        <div
                          key={m.k}
                          className="flex items-center justify-between text-[11px] border-b border-slate-800 pb-1 last:border-b-0 last:pb-0"
                        >
                          <span className="text-slate-400">{m.k}</span>
                          <span className="font-mono font-bold text-emerald-400">{m.v}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="p-3.5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-[14.5px] font-extrabold text-slate-950 leading-snug mb-1">
                      {proj.title}
                    </h3>
                    <p className="text-[10.5px] font-mono font-semibold text-blue-700 mb-1.5">
                      {proj.stack}
                    </p>
                    <p className="text-[11.5px] text-slate-700 leading-[1.45]">{proj.outcome}</p>
                  </div>
                  <a
                    href={proj.linkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 pt-2 border-t border-slate-200 inline-flex items-center justify-between text-[10.5px] font-mono font-semibold text-blue-700 hover:text-blue-900"
                  >
                    <span className="truncate">{proj.linkLabel}</span>
                    <ExternalLink className="w-3 h-3 shrink-0 ml-1" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Bottom Row: 3 Agency / Capstone / Academic Systems */}
        <div>
          <p className="text-[10.5px] font-mono font-bold text-slate-600 tracking-wider mb-2">
            {s.secondaryHeading}
          </p>
          <div className="grid grid-cols-3 gap-4">
            {s.secondaries.map((item) => (
              <a
                key={item.no}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl bg-[#F6F9FE] border border-slate-300/80 hover:border-blue-600 p-3.5 flex flex-col justify-between transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[9.5px] font-mono font-bold text-slate-600 tracking-wider">
                      {item.tag}
                    </span>
                    <span className="text-[10.5px] font-mono font-bold text-blue-700">
                      {item.no}
                    </span>
                  </div>
                  <h3 className="text-[13.5px] font-bold text-slate-950 leading-snug mb-1">
                    {item.title}
                  </h3>
                  <p className="text-[10.5px] font-mono text-blue-700 mb-1">{item.stack}</p>
                  <p className="text-[11px] text-slate-700 leading-[1.4]">{item.desc}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </SlideFrame>
  );
};

/* -------------------------------------------------------------------------- */
/* SLIDE 04: FLAGSHIP CASE STUDY 01 — ALIR SHOWCASE (DARK PATTERN BREAK)      */
/* -------------------------------------------------------------------------- */
const Slide04AlirShowcase = ({ copy }) => {
  const s = copy.slide04;
  const alir = deckSourceData.projects.find((p) => p.id === 'alir-money-tracker');

  return (
    <SlideFrame slideNumber={4} dark footerLabel={copy.footerLabel}>
      <div className="grid grid-cols-12 gap-7 flex-1 min-h-0 items-center pb-2">
        {/* Left 5 cols: Persuasive Case Study Brief */}
        <div className="col-span-5 flex flex-col justify-between h-full py-1">
          <div>
            <div className="flex items-center gap-2.5 mb-2">
              <span aria-hidden="true" className="w-6 h-[2px] bg-blue-400" />
              <p className="text-[11px] font-mono font-bold text-blue-400 tracking-wider">
                {s.section}
              </p>
            </div>
            <p className="text-[10.5px] font-mono font-semibold text-emerald-400 mb-2">
              {s.badge}
            </p>
            <h2 className="text-[28px] font-extrabold text-white tracking-tight leading-[1.12] mb-4">
              {s.title}
            </h2>

            <div className="space-y-3 mb-4">
              <div className="rounded-xl bg-[#0F172A] border border-slate-800 p-3.5">
                <p className="text-[10px] font-mono font-bold text-amber-400 tracking-wider mb-1">
                  {s.problemLabel}
                </p>
                <p className="text-[12px] text-slate-300 leading-[1.5]">{s.problem}</p>
              </div>

              <div className="rounded-xl bg-[#0F172A] border border-blue-900/70 p-3.5">
                <p className="text-[10px] font-mono font-bold text-blue-400 tracking-wider mb-1">
                  {s.solutionLabel}
                </p>
                <p className="text-[12px] text-slate-200 leading-[1.5]">{s.solution}</p>
              </div>
            </div>

            <dl className="space-y-2 border-t border-slate-800 pt-3 mb-4">
              {s.highlights.map((h) => (
                <div key={h.label} className="flex items-baseline justify-between gap-3 text-[11.5px]">
                  <dt className="font-mono text-slate-400 shrink-0">{h.label}</dt>
                  <dd className="text-white font-semibold text-right">{h.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="space-y-2.5">
            <div className="flex flex-wrap gap-1.5">
              {alir.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-700/90 text-[10.5px] font-mono text-slate-200"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-3 pt-1 text-[11px] font-mono">
              <a
                href={alir.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-500"
              >
                <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{DECK_CONTACT.alirLiveDisplay}</span>
              </a>
              <a
                href={alir.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-slate-200 hover:text-white"
              >
                <Code2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>ipankexe/alir-money-tracker</span>
              </a>
            </div>
          </div>
        </div>

        {/* Right 7 cols: Real Desktop + Mobile Product Screenshots */}
        <div className="col-span-7 relative h-[575px] flex items-center">
          {/* Desktop Main Bezel */}
          <figure className="w-[90%] rounded-2xl bg-[#0F172A] border border-slate-700/90 p-2.5 shadow-2xl">
            <div className="flex items-center justify-between px-2 pb-2 mb-1.5 border-b border-slate-800">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-slate-600" />
                <span className="w-2.5 h-2.5 rounded-full bg-slate-600" />
                <span className="w-2.5 h-2.5 rounded-full bg-slate-600" />
              </div>
              <span className="text-[10px] font-mono text-slate-400">
                alirmoneytracker.vercel.app
              </span>
            </div>
            <div className="rounded-lg overflow-hidden bg-slate-950 h-[435px]">
              <img
                src="/projects/alirmoneytracker/dashboard-desktop.png"
                alt="Alir desktop cashflow dashboard screenshot"
                width="960"
                height="720"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <figcaption className="pt-2 px-1 text-[10.5px] font-mono text-slate-400">
              {s.desktopCaption}
            </figcaption>
          </figure>

          {/* Overlapping Mobile View Frame (Bottom Right) */}
          <figure className="absolute right-0 bottom-3 w-[178px] rounded-[20px] bg-[#0B1120] border-2 border-slate-600 p-1.5 shadow-2xl">
            <div className="rounded-[14px] overflow-hidden bg-slate-950 h-[328px]">
              <img
                src="/projects/alirmoneytracker/dashboard-mobile.png"
                alt="Alir mobile responsive dashboard screenshot"
                width="260"
                height="520"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <figcaption className="pt-1.5 text-center text-[9.5px] font-mono text-blue-300">
              {s.mobileCaption}
            </figcaption>
          </figure>
        </div>
      </div>
    </SlideFrame>
  );
};

/* -------------------------------------------------------------------------- */
/* SLIDE 05: ALIR DEEP DIVE — ANALYTICS & ENGINEERING DECISIONS (LIGHT)       */
/* -------------------------------------------------------------------------- */
const Slide05AlirDeepDive = ({ copy }) => {
  const s = copy.slide05;
  return (
    <SlideFrame slideNumber={5} footerLabel={copy.footerLabel}>
      <SlideHeader section={s.section} title={s.title} subtitle={s.subtitle} />

      <div className="grid grid-cols-12 gap-5 flex-1 min-h-0 pb-2">
        {/* Left 7 cols: Real Analytics + Budgets Screenshots */}
        <div className="col-span-7 flex flex-col gap-3 min-h-0">
          <figure className="flex-1 rounded-2xl bg-[#0B1120] border border-slate-800 p-2.5 flex flex-col min-h-0">
            <div className="flex-1 rounded-xl overflow-hidden bg-slate-950 min-h-0">
              <img
                src="/projects/alirmoneytracker/analytics.png"
                alt="Alir 6-month Recharts analytics screen"
                width="900"
                height="620"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <figcaption className="pt-2 px-1 text-[10.5px] font-mono text-slate-300 shrink-0">
              {s.analyticsCaption}
            </figcaption>
          </figure>

          <figure className="h-[146px] rounded-xl bg-white border border-slate-300/90 p-2 flex items-center gap-3 shrink-0">
            <div className="w-[240px] h-full rounded-lg overflow-hidden bg-slate-950 shrink-0">
              <img
                src="/projects/alirmoneytracker/budgets.png"
                alt="Alir monthly budget guardrails view"
                width="480"
                height="260"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="pr-2">
              <p className="text-[10px] font-mono font-bold text-blue-700 tracking-wider mb-1">
                BUDGET GUARDRAIL ENGINE
              </p>
              <p className="text-[12px] font-bold text-slate-950 leading-snug mb-1">
                {s.budgetsCaption}
              </p>
              <p className="text-[11px] text-slate-600 leading-snug">
                {s.budgetsNote}
              </p>
            </div>
          </figure>
        </div>

        {/* Right 5 cols: 4 Concrete Engineering Decisions */}
        <div className="col-span-5 flex flex-col justify-between gap-2.5">
          {s.decisions.map((item) => (
            <div
              key={item.index}
              className="flex-1 rounded-xl bg-white border border-slate-300/90 px-4 py-3 flex items-start gap-3.5 shadow-sm"
            >
              <span className="w-7 h-7 rounded-lg bg-blue-600 text-white font-mono text-[12px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                {item.index}
              </span>
              <div>
                <h3 className="text-[13.5px] font-extrabold text-slate-950 leading-snug mb-1">
                  {item.title}
                </h3>
                <p className="text-[11.5px] text-slate-700 leading-[1.48]">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SlideFrame>
  );
};

/* -------------------------------------------------------------------------- */
/* SLIDE 06: FLAGSHIP CASE STUDY 02 — POS KULU ASRI DUAL-CHANNEL (LIGHT)      */
/* -------------------------------------------------------------------------- */
const Slide06PosKuluAsri = ({ copy }) => {
  const s = copy.slide06;
  const kulu = deckSourceData.projects.find((p) => p.id === 'pos-kulu-asri');

  return (
    <SlideFrame slideNumber={6} footerLabel={copy.footerLabel}>
      <div className="grid grid-cols-12 gap-6 flex-1 min-h-0 pb-2">
        {/* Left 5 cols: Narrative + Technical Pillars */}
        <div className="col-span-5 flex flex-col justify-between min-h-0">
          <div>
            <div className="flex items-center gap-2.5 mb-1.5">
              <span aria-hidden="true" className="w-6 h-[2px] bg-emerald-700" />
              <p className="text-[11px] font-mono font-bold text-emerald-700 tracking-wider">
                {s.section}
              </p>
            </div>
            <p className="text-[10px] font-mono font-semibold text-slate-600 mb-1.5">
              {s.badge}
            </p>
            <h2 className="text-[26px] font-extrabold text-slate-950 tracking-tight leading-[1.13] mb-3.5">
              {s.title}
            </h2>

            <div className="grid grid-cols-1 gap-2.5 mb-3.5">
              <div className="rounded-xl bg-white border border-slate-300/90 p-3">
                <p className="text-[10px] font-mono font-bold text-amber-700 tracking-wider mb-0.5">
                  {s.problemLabel}
                </p>
                <p className="text-[11.5px] text-slate-700 leading-[1.45]">{s.problem}</p>
              </div>
              <div className="rounded-xl bg-[#0B1120] text-slate-100 border border-slate-800 p-3">
                <p className="text-[10px] font-mono font-bold text-emerald-400 tracking-wider mb-0.5">
                  {s.solutionLabel}
                </p>
                <p className="text-[11.5px] text-slate-200 leading-[1.45]">{s.solution}</p>
              </div>
            </div>

            <div className="space-y-2.5">
              {s.pillars.map((p, idx) => (
                <div key={p.title} className="flex items-start gap-2.5">
                  <span className="text-[11px] font-mono font-bold text-blue-700 mt-0.5 shrink-0">
                    0{idx + 1}
                  </span>
                  <div>
                    <h3 className="text-[12.5px] font-bold text-slate-950 leading-snug">
                      {p.title}
                    </h3>
                    <p className="text-[11px] text-slate-700 leading-[1.42]">{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-2 border-t border-slate-300/80 flex items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1">
              {kulu.techStack.slice(0, 5).map((t) => (
                <span
                  key={t}
                  className="px-2 py-0.5 rounded bg-white border border-slate-300 text-[10px] font-mono font-semibold text-slate-800"
                >
                  {t}
                </span>
              ))}
            </div>
            <a
              href={kulu.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[10.5px] font-mono font-bold text-blue-700 hover:underline shrink-0"
            >
              github/pos-kulu-asri
            </a>
          </div>
        </div>

        {/* Right 7 cols: Dual-Channel Visual Composition (Cashier Desktop + Mobile QR Self-Order) */}
        <div className="col-span-7 flex flex-col justify-between gap-3 min-h-0">
          <div className="relative flex-1 min-h-0 flex items-start pt-1">
            {/* Cashier Terminal Desktop Screenshot (full uncropped view showing Menu + Keranjang Cart) */}
            <figure className="w-[89%] rounded-2xl bg-white border border-slate-300 p-2.5 shadow-sm flex flex-col">
              <div className="rounded-xl overflow-hidden border border-slate-200 bg-white h-[368px] flex items-center justify-center">
                <img
                  src="/projects/poskuluasri/06-pos-kasir-terminal.png"
                  alt="POS Kulu Asri cashier terminal interface"
                  width="960"
                  height="600"
                  className="w-full h-full object-contain bg-white"
                />
              </div>
              <figcaption className="pt-2 px-1 flex items-center justify-between text-[10.5px] font-mono">
                <span className="font-bold text-slate-800">{s.desktopCaption}</span>
                <span className="text-emerald-700 font-bold shrink-0">CHANNEL 1</span>
              </figcaption>
            </figure>

            {/* Customer QR Self-Order Mobile Frame (unclipped bottom-right overlay) */}
            <figure className="absolute right-0 bottom-1 w-[178px] rounded-[20px] bg-[#0B1120] border-2 border-slate-700 p-1.5 shadow-2xl flex flex-col">
              <div className="rounded-[13px] overflow-hidden bg-white h-[358px] flex items-center justify-center">
                <img
                  src="/projects/poskuluasri/08-customer-qr-self-order-mobile.png"
                  alt="POS Kulu Asri customer QR table self-order mobile screen"
                  width="360"
                  height="720"
                  className="w-full h-full object-contain bg-white"
                />
              </div>
              <figcaption className="pt-1.5 px-1 flex items-center justify-between text-[9.5px] font-mono">
                <span className="text-slate-200 font-semibold truncate">{s.mobileCaption}</span>
                <span className="text-emerald-400 font-bold shrink-0">CH 2</span>
              </figcaption>
            </figure>
          </div>

          <div className="rounded-xl bg-white border border-slate-300/90 px-4 py-2.5 flex items-center justify-between text-[11px] shrink-0">
            <span className="font-semibold text-slate-900">
              {s.bottomBar}
            </span>
            <span className="font-mono font-bold text-emerald-700 shrink-0 ml-3">
              RBAC + VOID LOGS
            </span>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
};

/* -------------------------------------------------------------------------- */
/* SLIDE 07: POS ANALYTICS + BERGEGAS SERIES POS (LIGHT + OBSIDIAN SPLIT)     */
/* -------------------------------------------------------------------------- */
const Slide07PosReliability = ({ copy }) => {
  const s = copy.slide07;
  const bergegas = deckSourceData.projects.find((p) => p.id === 'pos-bergegaz');

  return (
    <SlideFrame slideNumber={7} footerLabel={copy.footerLabel}>
      <SlideHeader section={s.section} title={s.title} subtitle={s.subtitle} />

      <div className="grid grid-cols-12 gap-5 flex-1 min-h-0 pb-2">
        {/* Left 6 cols: POS Kulu Asri Owner Analytics */}
        <article className="col-span-6 rounded-2xl bg-white border border-slate-300/90 p-4 flex flex-col justify-between shadow-sm">
          <div>
            <p className="text-[10px] font-mono font-bold text-emerald-700 tracking-wider mb-1">
              {s.leftBadge}
            </p>
            <h3 className="text-[17px] font-extrabold text-slate-950 leading-snug mb-2.5">
              {s.leftTitle}
            </h3>

            <figure className="rounded-xl overflow-hidden border border-slate-200 bg-slate-50 mb-3">
              <div className="h-[268px] overflow-hidden">
                <img
                  src="/projects/poskuluasri/02-admin-dashboard-top.png"
                  alt="POS Kulu Asri owner operational and sales analytics dashboard"
                  width="760"
                  height="460"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <figcaption className="px-3 py-1.5 bg-slate-100 border-t border-slate-200 text-[10px] font-mono text-slate-600">
                {s.leftCaption}
              </figcaption>
            </figure>

            <ul className="space-y-1.5">
              {s.leftPoints.map((pt) => (
                <li key={pt} className="flex items-start gap-2 text-[11.5px] text-slate-700 leading-[1.42]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        </article>

        {/* Right 6 cols: Bergegas Series POS (High-Contrast Obsidian Backend Spec) */}
        <article className="col-span-6 rounded-2xl bg-[#0B1120] text-slate-100 border border-slate-800 p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between gap-3 mb-3">
              <div>
                <p className="text-[10px] font-mono font-bold text-blue-400 tracking-wider mb-1">
                  {s.rightBadge}
                </p>
                <h3 className="text-[18px] font-extrabold text-white leading-snug">
                  {s.rightTitle}
                </h3>
              </div>
              <a
                href={bergegas.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[10.5px] font-mono text-blue-400 hover:text-blue-300 shrink-0 mt-1"
              >
                github/pos-bergegaz
              </a>
            </div>

            {/* Verified Automated Testing Focal Metric */}
            <div className="rounded-xl bg-[#111C33] border border-emerald-500/35 px-4 py-3 mb-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-emerald-500/15 border border-emerald-400/40 flex items-center justify-center text-emerald-400 shrink-0">
                  <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-[22px] font-extrabold font-mono text-white leading-none">
                    {s.rightHeroStat}
                  </p>
                  <p className="text-[11px] font-mono text-emerald-300 mt-1">{s.rightHeroSub}</p>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded bg-emerald-500/15 border border-emerald-400/30 text-[10px] font-mono font-bold text-emerald-300">
                ACID + LOCKS
              </span>
            </div>

            <div className="space-y-3">
              {s.rightPoints.map((pt, idx) => (
                <div key={pt.label} className="flex items-start gap-3">
                  <span className="text-[11px] font-mono font-bold text-blue-400 mt-0.5 shrink-0">
                    0{idx + 1}
                  </span>
                  <div>
                    <h4 className="text-[13px] font-bold text-white leading-snug mb-0.5">
                      {pt.label}
                    </h4>
                    <p className="text-[11.5px] text-slate-300 leading-[1.45]">{pt.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-800">
            {s.rightStack.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-700 text-[10.5px] font-mono text-slate-200"
              >
                {tech}
              </span>
            ))}
          </div>
        </article>
      </div>
    </SlideFrame>
  );
};

/* -------------------------------------------------------------------------- */
/* SLIDE 08: FIELD EXPERIENCE — DISKOMINFO & DIKALA KOPI (DARK PATTERN BREAK) */
/* -------------------------------------------------------------------------- */
const Slide08Experience = ({ copy }) => {
  const s = copy.slide08;
  return (
    <SlideFrame slideNumber={8} dark footerLabel={copy.footerLabel}>
      <SlideHeader section={s.section} title={s.title} subtitle={s.subtitle} dark />

      <div className="grid grid-cols-12 gap-6 flex-1 min-h-0 pb-2">
        {/* Left 6.5 -> col-span-7: Diskominfo Internship + Real Fieldwork Photo */}
        <article className="col-span-7 rounded-2xl bg-[#0F172A] border border-slate-800 p-4 flex flex-col justify-between min-h-0">
          <div className="grid grid-cols-12 gap-4 items-center mb-3">
            <figure className="col-span-5 rounded-xl overflow-hidden border border-slate-700 bg-slate-950 h-[212px]">
              <img
                src="/fotokegiatanmagang.jpeg"
                alt="UDINUS internship team reviewing code with supervisor at Diskominfo Kota Semarang"
                width="480"
                height="640"
                className="w-full h-full object-cover object-center"
              />
            </figure>
            <div className="col-span-7">
              <p className="text-[10px] font-mono font-bold text-blue-400 tracking-wider mb-1">
                {s.internBadge}
              </p>
              <h3 className="text-[19px] font-extrabold text-white leading-snug mb-1">
                {s.internTitle}
              </h3>
              <p className="text-[12.5px] font-semibold text-slate-200 mb-2">{s.internOrg}</p>
              <div className="rounded-lg bg-slate-900/90 border border-slate-700/80 px-3 py-2 text-[11px] font-mono text-emerald-300">
                {s.internProject}
              </div>
              <p className="text-[10px] text-slate-400 mt-2 leading-snug">{s.photoCaption}</p>
            </div>
          </div>

          <ul className="space-y-1.5 mb-3">
            {s.internPoints.map((pt) => (
              <li key={pt} className="flex items-start gap-2 text-[12px] text-slate-200 leading-[1.45]">
                <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{pt}</span>
              </li>
            ))}
          </ul>

          <div className="flex items-center justify-between pt-2.5 border-t border-slate-800">
            <div className="flex flex-wrap gap-1.5">
              {['React 19', 'Express 5', 'MongoDB', 'Mongoose', 'Multer', 'Git'].map((t) => (
                <span
                  key={t}
                  className="px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-[10px] font-mono text-slate-200"
                >
                  {t}
                </span>
              ))}
            </div>
            <a
              href="https://github.com/ipankexe/webdamkar"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[10.5px] font-mono text-blue-400 hover:underline shrink-0 ml-2"
            >
              github/webdamkar
            </a>
          </div>
        </article>

        {/* Right col-span-5: Capstone + Dikala Kopi Operational Soft Skills */}
        <div className="col-span-5 flex flex-col gap-4 min-h-0">
          <div className="rounded-2xl bg-[#0F172A] border border-slate-800 p-4 shrink-0">
            <p className="text-[10px] font-mono font-bold text-emerald-400 tracking-wider mb-1">
              {s.capstoneBadge}
            </p>
            <h3 className="text-[15.5px] font-extrabold text-white leading-snug mb-1">
              {s.capstoneTitle}
            </h3>
            <p className="text-[11.5px] text-slate-300 leading-[1.48]">{s.capstoneDesc}</p>
          </div>

          <div className="flex-1 rounded-2xl bg-[#111827] border border-amber-500/35 p-4 flex flex-col justify-between min-h-0">
            <div>
              <p className="text-[10px] font-mono font-bold text-amber-400 tracking-wider mb-1">
                {s.fnbBadge}
              </p>
              <h3 className="text-[15.5px] font-extrabold text-white leading-snug mb-3">
                {s.fnbTitle}
              </h3>

              <div className="grid grid-cols-1 gap-2.5">
                {s.fnbPillars.map((pillar) => (
                  <div
                    key={pillar.title}
                    className="rounded-lg bg-[#0B1120] border border-slate-800 px-3 py-2"
                  >
                    <p className="text-[12px] font-bold text-amber-300 leading-snug">
                      {pillar.title}
                    </p>
                    <p className="text-[11px] text-slate-300 leading-[1.4] mt-0.5">
                      {pillar.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
};

/* -------------------------------------------------------------------------- */
/* SLIDE 09: TECHNICAL CAPABILITY MATRIX (LIGHT)                              */
/* -------------------------------------------------------------------------- */
const Slide09TechMatrix = ({ copy, lang }) => {
  const s = copy.slide09;
  const categories = deckSourceData.skillsData.technicalCategories;

  return (
    <SlideFrame slideNumber={9} footerLabel={copy.footerLabel}>
      <SlideHeader section={s.section} title={s.title} subtitle={s.subtitle} />

      <div className="flex-1 flex flex-col justify-between gap-3.5 min-h-0 pb-2">
        <div className="grid grid-cols-3 gap-4 flex-1">
          {categories.map((cat, idx) => (
            <div
              key={cat.id}
              className="rounded-2xl bg-white border border-slate-300/90 p-4 flex flex-col shadow-sm"
            >
              <div className="flex items-center justify-between pb-2 mb-2.5 border-b border-slate-200">
                <h3 className="text-[14px] font-extrabold text-slate-950">
                  {cat.title[lang] || cat.title.id}
                </h3>
                <span className="text-[10.5px] font-mono font-bold text-blue-700">
                  0{idx + 1}
                </span>
              </div>

              <ul className="space-y-1.5 flex-1">
                {cat.items.map((skill) => {
                  const compactLevel = skill.level.replace(
                    'Proficient (21 Tests / 76 Assertions)',
                    '21 Tests / 76 Assertions'
                  );
                  return (
                    <li
                      key={skill.name}
                      className="flex items-baseline justify-between gap-2 text-[11px]"
                    >
                      <span className="font-semibold text-slate-900 leading-snug">
                        {skill.name}
                      </span>
                      <span className="text-[9.5px] font-mono text-slate-600 text-right shrink-0">
                        {compactLevel}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Honest Verification Strip */}
        <div className="rounded-xl bg-[#0B1120] text-slate-100 px-5 py-3 flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-3">
            <Database className="w-4 h-4 text-blue-400 shrink-0" aria-hidden="true" />
            <span className="text-[10.5px] font-mono font-bold text-blue-400 tracking-wider shrink-0">
              {s.evidenceBannerLabel}:
            </span>
            <p className="text-[12px] text-slate-200">{s.evidenceBannerText}</p>
          </div>
          <a
            href={DECK_CONTACT.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[11px] font-mono font-bold text-emerald-400 hover:underline shrink-0"
          >
            {DECK_CONTACT.githubDisplay}
          </a>
        </div>
      </div>
    </SlideFrame>
  );
};

/* -------------------------------------------------------------------------- */
/* SLIDE 10: ADDITIONAL PROJECTS & DATA/ML EXPLORATION (LIGHT)                */
/* -------------------------------------------------------------------------- */
const Slide10AdditionalAndML = ({ copy }) => {
  const s = copy.slide10;
  const badgeStyles = [
    'bg-blue-50 text-blue-800 border-blue-200',
    'bg-emerald-50 text-emerald-800 border-emerald-200',
    'bg-amber-50 text-amber-800 border-amber-200',
  ];

  return (
    <SlideFrame slideNumber={10} footerLabel={copy.footerLabel}>
      <SlideHeader section={s.section} title={s.title} subtitle={s.subtitle} />

      <div className="flex-1 flex flex-col justify-between gap-4 min-h-0 pb-2">
        <div className="grid grid-cols-3 gap-5 flex-1">
          {s.cards.map((card, idx) => (
            <article
              key={card.title}
              className="rounded-2xl bg-white border border-slate-300/90 p-5 flex flex-col justify-between shadow-sm"
            >
              <div>
                <span
                  className={`inline-block px-2.5 py-0.5 rounded border text-[10px] font-mono font-bold tracking-wider mb-3 ${
                    badgeStyles[idx]
                  }`}
                >
                  {card.badge}
                </span>

                <h3 className="text-[18px] font-extrabold text-slate-950 leading-snug mb-2">
                  {card.title}
                </h3>

                <p className="text-[12px] text-slate-700 leading-[1.52] mb-3.5">{card.summary}</p>

                <ul className="space-y-2 mb-4">
                  {card.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-2 text-[11.5px] text-slate-800 leading-[1.45]"
                    >
                      <span
                        aria-hidden="true"
                        className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0"
                      />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-3 border-t border-slate-200 space-y-2">
                <div className="flex flex-wrap gap-1.5">
                  {card.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded bg-slate-100 border border-slate-200 text-[10px] font-mono font-semibold text-slate-800"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <a
                  href={card.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[10.5px] font-mono font-bold text-blue-700 hover:underline"
                >
                  <span>{card.repo}</span>
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="rounded-xl bg-[#F5F8FD] border border-slate-300/90 px-4 py-2.5 text-[11.5px] text-slate-700 shrink-0">
          {s.honestNote}
        </div>
      </div>
    </SlideFrame>
  );
};

/* -------------------------------------------------------------------------- */
/* SLIDE 11: EDUCATION & 4 VERIFIED CERTIFICATES (LIGHT + REAL PREVIEWS)      */
/* -------------------------------------------------------------------------- */
const Slide11Credentials = ({ copy }) => {
  const s = copy.slide11;
  return (
    <SlideFrame slideNumber={11} footerLabel={copy.footerLabel}>
      <SlideHeader section={s.section} title={s.title} subtitle={s.subtitle} />

      <div className="flex-1 flex flex-col justify-between gap-4 min-h-0 pb-2">
        {/* Top Academic Record Banner */}
        <div className="rounded-2xl bg-[#0B1120] text-white border border-slate-800 px-5 py-3.5 flex items-center justify-between gap-6 shrink-0">
          <div className="flex items-center gap-4 min-w-0">
            <div className="w-11 h-11 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0">
              <GraduationCap className="w-6 h-6" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <h3 className="text-[17px] font-extrabold text-white leading-tight">
                {s.degreeTitle}
              </h3>
              <p className="text-[11.5px] text-slate-300 mt-0.5">{s.degreeMeta}</p>
              <div className="flex flex-wrap gap-2 mt-2">
                {s.accreditations.map((acc) => (
                  <span
                    key={acc}
                    className="px-2 py-0.5 rounded bg-slate-800/90 border border-slate-700 text-[10px] font-mono text-emerald-300"
                  >
                    {acc}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="text-right pl-5 border-l border-slate-700 shrink-0">
            <p className="text-[10px] font-mono font-bold text-slate-400 tracking-wider">
              {s.gpaLabel}
            </p>
            <p className="text-[28px] font-extrabold font-mono text-emerald-400 leading-tight">
              {s.gpaValue}
            </p>
          </div>
        </div>

        {/* Bottom 4 Verified Credentials Cards with Real Certificate Previews */}
        <div className="grid grid-cols-4 gap-4 flex-1 min-h-0">
          {s.certs.map((cert) => (
            <article
              key={cert.id}
              className="rounded-2xl bg-white border border-slate-300/90 overflow-hidden flex flex-col justify-between shadow-sm"
            >
              <div>
                {cert.preview ? (
                  <div className="h-[158px] bg-slate-100 border-b border-slate-200 overflow-hidden p-1.5 flex items-center justify-center">
                    <img
                      src={cert.preview}
                      alt={cert.title}
                      width="360"
                      height="255"
                      className={`w-full h-full object-contain rounded ${
                        cert.id === 'toefl-cflt' ? 'scale-[1.18]' : ''
                      }`}
                    />
                  </div>
                ) : (
                  <div className="h-[158px] bg-[#0F172A] border-b border-slate-800 p-4 flex flex-col justify-between text-white">
                    <div className="flex items-center justify-between">
                      <Award className="w-7 h-7 text-blue-400" aria-hidden="true" />
                      <span className="px-2 py-0.5 rounded bg-blue-600 text-[9.5px] font-mono font-bold">
                        SKKNI 2026
                      </span>
                    </div>
                    <div>
                      <p className="text-[11px] font-mono text-blue-300">{s.bnspBanner.kicker}</p>
                      <p className="text-[15px] font-extrabold leading-tight mt-0.5">
                        {s.bnspBanner.title}
                      </p>
                      <p className="text-[10.5px] text-slate-300 mt-1">
                        {s.bnspBanner.sub}
                      </p>
                    </div>
                  </div>
                )}

                <div className="p-3.5">
                  <p className="text-[9.5px] font-mono font-bold text-blue-700 tracking-wider mb-1">
                    {cert.tag}
                  </p>
                  <h4 className="text-[13.5px] font-extrabold text-slate-950 leading-snug mb-1">
                    {cert.title}
                  </h4>
                  <p className="text-[10.5px] font-semibold text-slate-600 mb-1.5">{cert.issuer}</p>
                  <p className="text-[11px] font-mono font-bold text-emerald-700 mb-1.5">
                    {cert.metric}
                  </p>
                  <p className="text-[11px] text-slate-700 leading-[1.42]">{cert.detail}</p>
                </div>
              </div>

              <div className="px-3.5 py-2 bg-slate-50 border-t border-slate-200 text-[9.5px] font-mono text-slate-600 truncate">
                {cert.code}
              </div>
            </article>
          ))}
        </div>
      </div>
    </SlideFrame>
  );
};

/* -------------------------------------------------------------------------- */
/* SLIDE 12: CLOSING & DIRECT CALL TO ACTION (DARK OBSIDIAN)                  */
/* -------------------------------------------------------------------------- */
const Slide12Closing = ({ copy }) => {
  const s = copy.slide12;
  const toneBorder = {
    emerald: 'border-emerald-500/40 hover:border-emerald-400',
    cobalt: 'border-blue-500/40 hover:border-blue-400',
    slate: 'border-slate-700 hover:border-slate-500',
  };
  const toneText = {
    emerald: 'text-emerald-400',
    cobalt: 'text-blue-400',
    slate: 'text-slate-300',
  };

  return (
    <SlideFrame slideNumber={12} dark footerLabel={copy.footerLabel}>
      <div className="grid grid-cols-12 gap-8 flex-1 min-h-0 items-stretch pb-2">
        {/* Left 7.5 -> col-span-8: Closing Statement + Clickable Contact Grid */}
        <div className="col-span-8 flex flex-col justify-between py-1">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span aria-hidden="true" className="w-8 h-[3px] bg-blue-500" />
              <p className="text-[11px] font-mono font-bold text-blue-400 tracking-wider uppercase">
                {s.kicker}
              </p>
            </div>

            <h2 className="text-[40px] font-extrabold text-white tracking-tight leading-[1.09] mb-3.5">
              {s.headlineLine1}
              <br />
              <span className="text-blue-400">{s.headlineAccent}</span>
            </h2>

            <p className="text-[13.5px] text-slate-300 leading-[1.58] max-w-[680px] mb-5">
              {s.subheadline}
            </p>

            <p className="text-[10.5px] font-mono font-bold text-slate-400 tracking-wider uppercase mb-2.5">
              {s.channelsHeading}
            </p>

            <div className="grid grid-cols-2 gap-3">
              {s.channels.map((ch) => (
                <a
                  key={ch.label}
                  href={ch.href}
                  target={ch.href.startsWith('mailto:') ? undefined : '_blank'}
                  rel={ch.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                  className={`rounded-xl bg-[#0F172A] border p-3.5 flex items-center justify-between gap-3 transition-colors ${
                    toneBorder[ch.tone]
                  }`}
                >
                  <div className="min-w-0">
                    <p className="text-[10.5px] font-mono text-slate-400 mb-0.5">{ch.label}</p>
                    <p className={`text-[13px] font-mono font-bold truncate ${toneText[ch.tone]}`}>
                      {ch.value}
                    </p>
                  </div>
                  <ExternalLink className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <div className="pt-4 mt-4 border-t border-slate-800 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2.5 text-[12px] text-slate-200">
              <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
              <span>{s.availability}</span>
            </div>
            <div className="flex items-center gap-2 text-[11px] font-mono text-slate-400 shrink-0">
              <Mail className="w-3.5 h-3.5 text-blue-400" aria-hidden="true" />
              <span>{DECK_CONTACT.email}</span>
            </div>
          </div>
        </div>

        {/* Right col-span-4: Framed Graduation Call-Me Portrait */}
        <div className="col-span-4 flex flex-col justify-center">
          <figure className="relative h-[585px] w-full rounded-2xl overflow-hidden border border-slate-700/80 bg-[#0B1120]">
            <img
              src="/fotoirfan.jpeg"
              alt="Muhammad Irfan Setiawan ready to discuss collaboration"
              width="640"
              height="960"
              className="w-full h-full object-cover object-[center_20%]"
            />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#070B12] via-[#070B12]/90 to-transparent pt-14 pb-4 px-5">
              <p className="text-[18px] font-extrabold text-white leading-tight">
                {s.photoCaption}
              </p>
              <p className="text-[11px] font-mono text-emerald-300 mt-1">{s.photoSub}</p>
            </figcaption>
          </figure>
        </div>
      </div>
    </SlideFrame>
  );
};

export const DeckSlides = ({ lang = 'id', activeSlide = null }) => {
  const normalizedLang = lang === 'en' ? 'en' : 'id';
  const copy = deckCopy[normalizedLang];

  const allSlides = [
    <Slide01Cover key="s1" copy={copy} />,
    <Slide02ValueProp key="s2" copy={copy} />,
    <Slide03PortfolioMap key="s3" copy={copy} />,
    <Slide04AlirShowcase key="s4" copy={copy} />,
    <Slide05AlirDeepDive key="s5" copy={copy} />,
    <Slide06PosKuluAsri key="s6" copy={copy} />,
    <Slide07PosReliability key="s7" copy={copy} />,
    <Slide08Experience key="s8" copy={copy} />,
    <Slide09TechMatrix key="s9" copy={copy} lang={normalizedLang} />,
    <Slide10AdditionalAndML key="s10" copy={copy} />,
    <Slide11Credentials key="s11" copy={copy} />,
    <Slide12Closing key="s12" copy={copy} />,
  ];

  if (typeof activeSlide === 'number' && activeSlide >= 1 && activeSlide <= allSlides.length) {
    return allSlides[activeSlide - 1];
  }

  return <>{allSlides}</>;
};
