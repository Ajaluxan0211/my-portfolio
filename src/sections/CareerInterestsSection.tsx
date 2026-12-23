import { motion } from 'framer-motion';
import { Code2, Cpu, Globe, ShieldCheck } from 'lucide-react';
import { PORTFOLIO_DATA } from '@/data/portfolio';
import { StaggerGrid, staggerItemVariants } from '@/components/motion/StaggerGrid';
import { Badge } from '@/components/ui/Badge';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SpotlightCard } from '@/components/ui/SpotlightCard';

const INTEREST_ICONS = {
  code: Code2,
  shield: ShieldCheck,
  globe: Globe,
  cpu: Cpu,
} as const;

export function CareerInterestsSection() {
  const { interests } = PORTFOLIO_DATA;

  return (
    <section id="interests" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={interests.eyebrow}
          title={interests.title}
          subtitle={interests.subtitle}
        />

        <StaggerGrid className="grid gap-6 md:grid-cols-2">
          {interests.items.map((item) => {
            const Icon = INTEREST_ICONS[item.icon];
            return (
              <motion.div key={item.id} variants={staggerItemVariants}>
                <SpotlightCard className="flex h-full flex-col justify-between">
                  <div>
                    <div className="mb-5 flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-indigo-500/20 bg-indigo-500/10 text-indigo-600 dark:border-indigo-400/25 dark:bg-indigo-400/10 dark:text-indigo-300">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-50">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-sm font-medium text-indigo-600 dark:text-indigo-300">
                          {item.subtitle}
                        </p>
                      </div>
                    </div>

                    <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2 border-t border-zinc-200/70 pt-4 dark:border-zinc-800/70">
                    {item.focusAreas.map((area) => (
                      <Badge key={area}>{area}</Badge>
                    ))}
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </StaggerGrid>
      </div>
    </section>
  );
}
