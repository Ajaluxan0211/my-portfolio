import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Moon, Sun, Terminal, X } from 'lucide-react';
import { NAV_ITEMS, PORTFOLIO_DATA } from '@/data/portfolio';
import type { Theme } from '@/hooks/useTheme';
import type { AppView, NavSectionId } from '@/types/portfolio';
import { cn } from '@/lib/utils';

interface NavbarProps {
  theme: Theme;
  onToggleTheme: () => void;
  activeView: AppView;
  activeSection: NavSectionId;
  onNavigate: (target: NavSectionId | 'resume') => void;
}

export function Navbar({
  theme,
  onToggleTheme,
  activeView,
  activeSection,
  onNavigate,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    target: NavSectionId | 'resume'
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(target);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-zinc-200/70 bg-zinc-50/80 backdrop-blur-xl print:hidden dark:border-zinc-800/70 dark:bg-[#09090B]/80">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#hero"
          onClick={(e) => handleLinkClick(e, 'hero')}
          className="group flex items-center gap-2.5 text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-50"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-cyan-500 text-white shadow-sm transition-transform duration-200 group-hover:scale-105">
            <Terminal className="h-4 w-4" />
          </span>
          <span className="font-display text-base">
            {PORTFOLIO_DATA.profile.firstName}
          </span>
        </a>

        {/* Desktop navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-0.5 md:flex lg:gap-1"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              activeView === 'resume'
                ? item.id === 'resume'
                : activeSection === item.id;

            return (
              <a
                key={item.id}
                href={item.id === 'resume' ? '#resume' : `#${item.id}`}
                onClick={(e) => handleLinkClick(e, item.id)}
                className={cn(
                  'relative whitespace-nowrap rounded-lg px-2.5 py-2 text-xs font-medium transition-colors lg:px-3.5 lg:text-sm',
                  isActive
                    ? 'text-zinc-900 dark:text-zinc-50'
                    : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-lg bg-zinc-200/70 dark:bg-zinc-800/80"
                  />
                )}
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
            }
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-200 bg-white/80 text-zinc-700 transition hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-300 dark:hover:bg-zinc-800 cursor-pointer"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4 text-amber-400" />
            ) : (
              <Moon className="h-4 w-4 text-indigo-600" />
            )}
          </button>

          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, 'contact')}
            className="hidden h-9 items-center rounded-xl bg-zinc-900 px-4 text-xs font-semibold text-white transition hover:bg-zinc-800 sm:inline-flex dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
          >
            Hire Me
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle mobile menu"
            aria-expanded={mobileOpen}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-200 bg-white/80 text-zinc-700 md:hidden dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-300 cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            aria-label="Mobile navigation"
            className="overflow-hidden border-t border-zinc-200/70 bg-zinc-50/95 px-4 py-3 md:hidden dark:border-zinc-800/70 dark:bg-[#09090B]/95"
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive =
                  activeView === 'resume'
                    ? item.id === 'resume'
                    : activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.id === 'resume' ? '#resume' : `#${item.id}`}
                    onClick={(e) => handleLinkClick(e, item.id)}
                    className={cn(
                      'rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors',
                      isActive
                        ? 'bg-zinc-200/80 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-50'
                        : 'text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-900'
                    )}
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
