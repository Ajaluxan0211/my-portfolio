import { motion } from 'framer-motion';
import { Layers, ShieldCheck, Sparkles, Zap } from 'lucide-react';
import { PORTFOLIO_DATA } from '@/data/portfolio';
import { Reveal } from '@/components/motion/Reveal';
import { StaggerGrid, staggerItemVariants } from '@/components/motion/StaggerGrid';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SpotlightCard } from '@/components/ui/SpotlightCard';

const PILLAR_ICONS = {
  layers: Layers,
  zap: Zap,
  sparkles: Sparkles,
  shield: ShieldCheck,
} as const;

export function AboutSection() {
  const { about } = PORTFOLIO_DATA;

  return (
    <section id="about" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={about.eyebrow} title={about.title} />

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Narrative + Quick facts */}
          <Reveal className="space-y-6 lg:col-span-5">
            <div className="space-y-4 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2 lg:grid-cols-1">
              {about.quickFacts.map((fact) => (
                <div
                  key={fact.label}
                  className="flex items-center justify-between rounded-xl border border-zinc-200/80 bg-white/70 px-4 py-3 backdrop-blur-sm dark:border-zinc-800/80 dark:bg-zinc-900/50"
                >
                  <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                    {fact.label}
                  </span>
                  <span className="font-mono text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                    {fact.value}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Engineering Pillars Bento Grid */}
          <StaggerGrid className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {about.pillars.map((pillar) => {
              const Icon = PILLAR_ICONS[pillar.icon];
              return (
                <motion.div key={pillar.title} variants={staggerItemVariants}>
                  <SpotlightCard className="h-full">
                    <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-indigo-500/20 bg-indigo-500/10 text-indigo-600 dark:border-indigo-400/25 dark:bg-indigo-400/10 dark:text-indigo-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {pillar.description}
                    </p>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </StaggerGrid>
        </div>
      </div>
    </section>
  );
}
