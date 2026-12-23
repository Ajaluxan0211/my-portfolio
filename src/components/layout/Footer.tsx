import { ArrowUp, Mail, MapPin, Phone, Terminal } from 'lucide-react';
import { NAV_ITEMS, PORTFOLIO_DATA } from '@/data/portfolio';
import { GitHubIcon, LinkedInIcon } from '@/components/ui/BrandIcons';
import type { NavSectionId } from '@/types/portfolio';

interface FooterProps {
  onNavigate: (target: NavSectionId | 'resume') => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const { profile } = PORTFOLIO_DATA;
  const currentYear = new Date().getFullYear();

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    target: NavSectionId | 'resume'
  ) => {
    e.preventDefault();
    onNavigate(target);
  };

  return (
    <footer className="relative border-t border-zinc-200/80 bg-zinc-100/70 print:hidden dark:border-zinc-800/80 dark:bg-[#07080C]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Brand, bio & social links */}
          <div className="lg:col-span-5">
            <a
              href="#hero"
              onClick={(e) => handleLinkClick(e, 'hero')}
              className="group inline-flex items-center gap-2.5 text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-50"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-cyan-500 text-white shadow-sm transition-transform duration-200 group-hover:scale-105">
                <Terminal className="h-4 w-4" />
              </span>
              <span className="font-display text-base">{profile.firstName}</span>
            </a>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              Information Systems &amp; Software Engineering undergraduate at
              Sabaragamuwa University of Sri Lanka, focused on Software
              Engineering and Cyber Security.
            </p>

            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-700 dark:border-emerald-400/25 dark:bg-emerald-400/10 dark:text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Open for Software Engineering Internship
            </div>

            <div className="mt-6 flex items-center gap-2.5">
              {profile.socials.map((social) => {
                const Icon =
                  social.icon === 'github'
                    ? GitHubIcon
                    : social.icon === 'linkedin'
                      ? LinkedInIcon
                      : Mail;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target={social.href.startsWith('http') ? '_blank' : undefined}
                    rel={
                      social.href.startsWith('http') ? 'noreferrer' : undefined
                    }
                    aria-label={social.label}
                    title={social.label}
                    className="flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-200 bg-white text-zinc-600 transition hover:-translate-y-0.5 hover:border-indigo-500/40 hover:text-indigo-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-indigo-400/40 dark:hover:text-indigo-300"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Column 2: Quick Navigation */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-xs font-semibold tracking-wider text-zinc-900 uppercase dark:text-zinc-200">
              Navigation
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 sm:grid-cols-1">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.id === 'resume' ? '#resume' : `#${item.id}`}
                    onClick={(e) => handleLinkClick(e, item.id)}
                    className="text-sm text-zinc-600 transition hover:text-indigo-600 dark:text-zinc-400 dark:hover:text-indigo-300"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Direct Contact Info */}
          <div className="lg:col-span-4">
            <h3 className="font-mono text-xs font-semibold tracking-wider text-zinc-900 uppercase dark:text-zinc-200">
              Contact Info
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-zinc-600 dark:text-zinc-400">
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2.5 transition hover:text-indigo-600 dark:hover:text-indigo-300"
                >
                  <Mail className="h-4 w-4 shrink-0 text-indigo-500 dark:text-indigo-400" />
                  <span className="font-mono text-xs sm:text-sm">
                    {profile.email}
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${profile.phone}`}
                  className="inline-flex items-center gap-2.5 transition hover:text-indigo-600 dark:hover:text-indigo-300"
                >
                  <Phone className="h-4 w-4 shrink-0 text-indigo-500 dark:text-indigo-400" />
                  <span className="font-mono text-xs sm:text-sm">
                    {profile.phone}
                  </span>
                </a>
              </li>
              <li className="inline-flex items-center gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-indigo-500 dark:text-indigo-400" />
                <span>{profile.location} · Belihuloya</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Back to Top Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-zinc-200/80 pt-7 sm:flex-row dark:border-zinc-800/80">
          <p className="text-center text-xs text-zinc-500 sm:text-left dark:text-zinc-400">
            © {currentYear} {profile.fullName}. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <span className="text-xs text-zinc-600 dark:text-zinc-400">
              Built with React, TypeScript &amp; Tailwind CSS
            </span>
            <a
              href="#hero"
              onClick={(e) => handleLinkClick(e, 'hero')}
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 text-xs font-medium text-zinc-700 transition hover:border-indigo-500/40 hover:text-indigo-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-indigo-400/40 dark:hover:text-indigo-300"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              Back to top
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
