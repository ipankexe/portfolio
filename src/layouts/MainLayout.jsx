import React from 'react';
import { Outlet } from 'react-router-dom';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { useLanguage } from '../hooks/useLanguage';

export const MainLayout = () => {
  const { t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();

  // Gentle scroll-linked drift of architectural light fields derived from Irfan's graduation photos.
  const cobaltY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const amberY = useTransform(scrollYProgress, [0, 1], ['0%', '-18%']);

  return (
    <div className="relative min-h-screen flex flex-col bg-[#EDF2F8] dark:bg-[#070B12] text-slate-900 dark:text-slate-100 transition-colors duration-300 overflow-x-clip">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-0 overflow-hidden no-print"
      >
        <motion.div
          style={prefersReducedMotion ? undefined : { y: cobaltY }}
          className="absolute -top-40 -left-24 w-[42rem] h-[42rem] rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.16)_0%,rgba(56,189,248,0.08)_42%,transparent_72%)] dark:bg-[radial-gradient(circle,rgba(37,99,235,0.20)_0%,rgba(14,165,233,0.08)_44%,transparent_72%)]"
        />
        <motion.div
          style={prefersReducedMotion ? undefined : { y: amberY }}
          className="absolute top-[28%] -right-32 w-[38rem] h-[38rem] rounded-full bg-[radial-gradient(circle,rgba(217,119,6,0.11)_0%,rgba(245,158,11,0.05)_42%,transparent_72%)] dark:bg-[radial-gradient(circle,rgba(217,119,6,0.10)_0%,rgba(59,130,246,0.06)_48%,transparent_74%)]"
        />
        <div
          className="absolute bottom-[-18rem] left-[18%] w-[44rem] h-[34rem] rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.10)_0%,transparent_70%)] dark:bg-[radial-gradient(circle,rgba(59,130,246,0.12)_0%,transparent_70%)]"
        />
      </div>

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2.5 focus:rounded-lg focus:bg-blue-600 focus:text-white focus:text-sm focus:font-semibold focus:outline-none focus:ring-2 focus:ring-blue-400"
      >
        {t('nav.skipToContent')}
      </a>
      <Navbar />
      <main id="main-content" tabIndex={-1} className="relative z-10 flex-grow focus:outline-none">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};
