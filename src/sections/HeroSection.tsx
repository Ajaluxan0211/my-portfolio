import { motion } from 'framer-motion';
import { ArrowRight, AtSign, FileText, MapPin } from 'lucide-react';
import profileImg from '@/assets/profile.jpg';
import { PORTFOLIO_DATA } from '@/data/portfolio';
import { GitHubIcon, LinkedInIcon } from '@/components/ui/BrandIcons';
import { Button } from '@/components/ui/Button';

interface HeroSectionProps {
  onOpenResume: () => void;
}

export function HeroSection({ onOpenResume }: HeroSectionProps) {
  const { profile } = PORTFOLIO_DATA;

  return (
    <section
      id="hero"
      className="relative flex min-h-[calc(100vh-4rem)] items-center overflow-hidden border-b border-zinc-200/70 bg-gradient-to-br from-[#ECEFF4] via-[#E2E6EE] to-[#D5DCE8] dark:border-zinc-800/70 dark:from-[#161923] dark:via-[#11141C] dark:to-[#0C0F16]"
    >
      {/* Subtle ambient sky-indigo glow on the left light/slate surface */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-[420px] w-[420px] rounded-full bg-sky-400/15 blur-[110px] dark:bg-sky-500/10"
      />

      {/* Diagonal dark split panel (desktop & tablet) */}
      <div
        aria-hidden="true"
        className="hero-diagonal-right pointer-events-none absolute inset-0 hidden bg-gradient-to-br from-[#0B0E17] via-[#07090F] to-[#040508] md:block"
      >
        {/* Cool ice-blue & indigo aura echoing shirt & brand palette */}
        <div className="absolute top-1/2 right-[14%] h-[420px] w-[420px] -translate-y-1/2 rounded-full bg-sky-400/18 blur-[120px]" />
        <div className="absolute right-[24%] bottom-0 h-[260px] w-[260px] rounded-full bg-indigo-500/15 blur-[100px]" />
      </div>

      {/* Main container */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-0">
        <div className="grid items-center gap-12 md:grid-cols-12 md:gap-8">
          {/* Left Side: Minimal Typographic Intro + Square Social Cards */}
          <div className="md:col-span-6 lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2 rounded-full border border-sky-600/20 bg-white/75 px-3.5 py-1.5 text-xs font-medium text-slate-700 shadow-xs backdrop-blur-sm dark:border-sky-400/20 dark:bg-zinc-900/75 dark:text-sky-200"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              {profile.availability}
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 font-display text-xl font-semibold tracking-tight text-slate-700 sm:text-2xl dark:text-zinc-300"
            >
              Hi, I am
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.52, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="mt-2 font-display text-5xl font-extrabold tracking-tight text-zinc-950 sm:text-6xl lg:text-[4.25rem] lg:leading-[1.04] dark:text-white"
            >
              {profile.name}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="mt-3 text-base font-semibold tracking-wide text-slate-700 sm:text-lg dark:text-sky-200/90"
            >
              Information Systems &amp; Software Engineering Undergraduate
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 max-w-md text-sm leading-relaxed text-slate-600 sm:text-base dark:text-zinc-400"
            >
              {profile.subheadline}
            </motion.p>

            {/* Square tactile social buttons matching the reference */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex items-center gap-3.5"
            >
              {profile.socials.map((social) => {
                const Icon =
                  social.icon === 'github'
                    ? GitHubIcon
                    : social.icon === 'linkedin'
                      ? LinkedInIcon
                      : AtSign;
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
                    className="flex h-12 w-12 items-center justify-center rounded-xl border border-zinc-300/80 bg-white/90 text-zinc-900 shadow-[0_6px_18px_rgba(15,23,42,0.08)] transition-all duration-200 hover:-translate-y-1 hover:border-sky-500/60 hover:text-sky-600 hover:shadow-[0_10px_24px_rgba(14,165,233,0.18)] dark:border-zinc-700/80 dark:bg-zinc-800/85 dark:text-zinc-100 dark:shadow-[0_8px_20px_rgba(0,0,0,0.4)] dark:hover:border-sky-400/60 dark:hover:text-sky-300"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                );
              })}
            </motion.div>

            {/* Action buttons & Location */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <Button href="#projects" variant="primary" size="md">
                View Projects
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button
                type="button"
                variant="secondary"
                size="md"
                onClick={onOpenResume}
              >
                <FileText className="h-4 w-4" />
                View Resume
              </Button>
              <div className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-600 dark:text-zinc-400">
                <MapPin className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
                <span>{profile.location}</span>
              </div>
            </motion.div>
          </div>

          {/* Right Side: Portrait Photo on Dark Background */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="flex justify-center md:col-span-6 md:justify-end lg:col-span-6"
          >
            <div className="relative w-full max-w-[340px] sm:max-w-[380px] lg:max-w-[410px]">
              {/* Mobile-only dark backdrop behind portrait */}
              <div
                aria-hidden="true"
                className="absolute -inset-4 rounded-3xl bg-gradient-to-b from-slate-900/95 via-slate-950 to-black shadow-2xl md:hidden"
              />

              {/* Subtle indigo/sky rim light harmonized with navy blazer */}
              <div
                aria-hidden="true"
                className="absolute -inset-1 rounded-[2rem] bg-gradient-to-tr from-indigo-500/30 via-sky-400/20 to-slate-300/15 opacity-85 blur-xl"
              />

              {/* Framed Portrait Container */}
              <div className="relative overflow-hidden rounded-[1.75rem] border border-white/15 bg-[#0B0E17] shadow-[0_28px_70px_-15px_rgba(2,6,23,0.75)]">
                <img
                  src={profileImg}
                  alt={`${profile.fullName} — Information Systems and Software Engineering undergraduate`}
                  width={410}
                  height={512}
                  decoding="async"
                  fetchPriority="high"
                  className="aspect-[4/5] w-full object-cover object-[center_20%] transition-transform duration-700 hover:scale-[1.02]"
                />

                {/* Smooth bottom blend into the dark hero panel */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#07090F] via-[#07090F]/55 to-transparent"
                />

                {/* Subtle glass metric overlay at the bottom edge */}
                <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-2 rounded-xl border border-white/12 bg-zinc-950/75 px-4 py-2.5 backdrop-blur-md">
                  <div>
                    <p className="font-display text-xs font-semibold text-white">
                      {profile.fullName}
                    </p>
                    <p className="font-mono text-[11px] text-sky-300/90">
                      Software Eng. · Cyber Security
                    </p>
                  </div>
                  <span className="shrink-0 rounded-lg border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-emerald-300">
                    SUSL
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
