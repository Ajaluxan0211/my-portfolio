import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { AmbientBackground } from '@/components/layout/AmbientBackground';
import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';
import { ScrollProgress } from '@/components/motion/ScrollProgress';
import { useActiveSection } from '@/hooks/useActiveSection';
import { useTheme } from '@/hooks/useTheme';
import { ResumePage } from '@/pages/ResumePage';
import { AboutSection } from '@/sections/AboutSection';
import { CareerInterestsSection } from '@/sections/CareerInterestsSection';
import { ContactSection } from '@/sections/ContactSection';
import { EducationSection } from '@/sections/EducationSection';
import { HeroSection } from '@/sections/HeroSection';
import { ProjectsSection } from '@/sections/ProjectsSection';
import { SkillsSection } from '@/sections/SkillsSection';
import type { AppView, NavSectionId } from '@/types/portfolio';

function getInitialView(): AppView {
  if (typeof window === 'undefined') return 'portfolio';
  if (
    window.location.pathname === '/resume' ||
    window.location.hash === '#resume'
  ) {
    return 'resume';
  }
  return 'portfolio';
}

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const [activeView, setActiveView] = useState<AppView>(getInitialView);
  const { activeSection, lockActiveSection } = useActiveSection(activeView);

  useEffect(() => {
    const handlePopState = () => {
      setActiveView(getInitialView());
    };
    window.addEventListener('popstate', handlePopState);
    window.addEventListener('hashchange', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('hashchange', handlePopState);
    };
  }, []);

  const handleNavigate = useCallback(
    (target: NavSectionId | 'resume') => {
      if (target === 'resume') {
        setActiveView('resume');
        if (window.location.pathname !== '/resume') {
          window.history.pushState(null, '', '/resume');
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      const wasResume = activeView === 'resume';
      setActiveView('portfolio');
      lockActiveSection(target);
      const targetHash = target === 'hero' ? '/' : `/#${target}`;
      if (window.location.pathname === '/resume') {
        window.history.pushState(null, '', targetHash);
      } else if (target !== 'hero') {
        window.history.replaceState(null, '', `#${target}`);
      }

      const scrollToTarget = () => {
        if (target === 'hero') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }
        const el = document.getElementById(target);
        el?.scrollIntoView({ behavior: 'smooth' });
      };

      if (wasResume) {
        window.setTimeout(scrollToTarget, 60);
      } else {
        window.requestAnimationFrame(scrollToTarget);
      }
    },
    [activeView, lockActiveSection]
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip bg-zinc-50 text-zinc-900 transition-colors duration-300 print:min-h-0 print:bg-white print:text-black dark:bg-[#09090B] dark:text-zinc-100">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-indigo-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
        >
          Skip to main content
        </a>

        <ScrollProgress />
        <AmbientBackground />
        <Navbar
          theme={theme}
          onToggleTheme={toggleTheme}
          activeView={activeView}
          activeSection={activeSection}
          onNavigate={handleNavigate}
        />

        <main id="main-content">
          {activeView === 'resume' ? (
            <ResumePage onBackToPortfolio={() => handleNavigate('hero')} />
          ) : (
            <>
              <HeroSection onOpenResume={() => handleNavigate('resume')} />
              <AboutSection />
              <SkillsSection />
              <ProjectsSection />
              <EducationSection />
              <CareerInterestsSection />
              <ContactSection />
            </>
          )}
        </main>

        <Footer onNavigate={handleNavigate} />
      </div>
    </MotionConfig>
  );
}
