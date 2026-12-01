import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext';
import { LanguageProvider } from './context/LanguageContext';
import { IslandProvider } from './context/IslandContext';
import { MainLayout } from './layouts/MainLayout';
import { Home } from './pages/Home';
import { Projects } from './pages/Projects';
import { ProjectDetail } from './pages/ProjectDetail';
import { PortfolioDeck } from './pages/PortfolioDeck';
import { NotFound } from './pages/NotFound';
import { ScrollToTop } from './components/layout/ScrollToTop';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <LanguageProvider>
          <IslandProvider>
            <BrowserRouter>
              <ScrollToTop />
              <Routes>
                <Route path="/deck" element={<PortfolioDeck />} />
                <Route path="/" element={<MainLayout />}>
                  <Route index element={<Home />} />
                  <Route path="projects" element={<Projects />} />
                  <Route path="projects/:slug" element={<ProjectDetail />} />
                  <Route path="*" element={<NotFound />} />
                </Route>
              </Routes>
            </BrowserRouter>
          </IslandProvider>
        </LanguageProvider>
      </ThemeProvider>
    </MotionConfig>
  );
}
