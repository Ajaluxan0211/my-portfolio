import { useCallback, useEffect, useRef, useState } from 'react';
import type { AppView, NavSectionId } from '@/types/portfolio';

const SECTION_IDS: NavSectionId[] = [
  'hero',
  'about',
  'skills',
  'projects',
  'education',
  'interests',
  'contact',
];

const HEADER_OFFSET_PX = 136;

/**
 * Deterministically tracks the active section based on scroll position
 * and immediately locks onto clicked navigation targets during smooth scroll.
 */
export function useActiveSection(activeView: AppView) {
  const [activeSection, setActiveSection] = useState<NavSectionId>('hero');
  const lockUntilRef = useRef<number>(0);

  const lockActiveSection = useCallback((sectionId: NavSectionId) => {
    setActiveSection(sectionId);
    lockUntilRef.current = Date.now() + 1000;
  }, []);

  useEffect(() => {
    if (activeView !== 'portfolio') return;

    let rafId: number | null = null;

    const updateFromScroll = () => {
      rafId = null;
      if (Date.now() < lockUntilRef.current) return;

      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 24;

      if (atBottom) {
        setActiveSection('contact');
        return;
      }

      let current: NavSectionId = 'hero';
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= HEADER_OFFSET_PX) {
          current = id;
        }
      }

      setActiveSection(current);
    };

    const handleScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateFromScroll);
    };

    // Sync immediately when switching back to portfolio view
    updateFromScroll();

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [activeView]);

  return { activeSection, lockActiveSection };
}
