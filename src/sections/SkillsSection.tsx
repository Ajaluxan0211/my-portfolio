import { motion } from 'framer-motion';
import { Code2, Database, Server, Wrench } from 'lucide-react';
import { PORTFOLIO_DATA } from '@/data/portfolio';
import { Reveal } from '@/components/motion/Reveal';
import { StaggerGrid, staggerItemVariants } from '@/components/motion/StaggerGrid';
import { Badge } from '@/components/ui/Badge';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SpotlightCard } from '@/components/ui/SpotlightCard';

const CATEGORY_ICONS = {
  code: Code2,
  server: Server,
  database: Database,
  wrench: Wrench,
} as const;

export function SkillsSection() {
  const { skills } = PORTFOLIO_DATA;

  return (
    <section id="skills" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={skills.eyebrow}
          title={skills.title}
          subtitle={skills.subtitle}
        />

        <StaggerGrid className="grid gap-6 md:grid-cols-2">
          {skills.categories.map((category) => {
            const Icon = CATEGORY_ICONS[category.icon];
            return (
              <motion.div key={category.id} variants={staggerItemVariants}>
                <SpotlightCard className="h-full">
                  <div className="mb-6 flex items-start gap-3.5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-500/20 bg-cyan-500/10 text-cyan-600 dark:border-cyan-400/25 dark:bg-cyan-400/10 dark:text-cyan-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                        {category.title}
                      </h3>
                      <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                        {category.description}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {category.skills.map((skill, idx) => (
                      <div key={skill.name}>
                        <div className="mb-1.5 flex items-baseline justify-between gap-2">
                          <div>
                            <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                              {skill.name}
                            </span>
                            <span className="ml-2 hidden text-xs text-zinc-500 sm:inline dark:text-zinc-400">
                              · {skill.tagline}
                            </span>
                          </div>
                          <span className="font-mono text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                            {skill.level}%
                          </span>
                        </div>
                        <div className="h-2 overflow-hidden rounded-full bg-zinc-200/80 dark:bg-zinc-800/90">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true, amount: 0.4 }}
                            transition={{
                              duration: 0.85,
                              delay: 0.1 + idx * 0.06,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                            className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-cyan-400 to-emerald-400"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </StaggerGrid>

        {/* Core Technologies Tag Strip */}
        <Reveal delay={0.15} className="mt-10">
          <div className="rounded-2xl border border-zinc-200/80 bg-white/70 p-5 backdrop-blur-sm dark:border-zinc-800/80 dark:bg-zinc-900/50">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <span className="font-mono text-xs font-semibold tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
                Core Ecosystem
              </span>
              <div className="flex flex-wrap gap-2">
                {skills.toolsStrip.map((tool) => (
                  <Badge key={tool}>{tool}</Badge>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
