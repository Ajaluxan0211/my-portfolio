import { motion } from 'framer-motion';
import { Award, Calendar, GraduationCap, MapPin } from 'lucide-react';
import { PORTFOLIO_DATA } from '@/data/portfolio';
import { Reveal } from '@/components/motion/Reveal';
import { StaggerGrid, staggerItemVariants } from '@/components/motion/StaggerGrid';
import { Badge } from '@/components/ui/Badge';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SpotlightCard } from '@/components/ui/SpotlightCard';

export function EducationSection() {
  const { education } = PORTFOLIO_DATA;

  return (
    <section id="education" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={education.eyebrow}
          title={education.title}
          subtitle={education.subtitle}
        />

        <div className="grid gap-10 lg:grid-cols-12">
          {/* Timeline column */}
          <div className="relative space-y-6 lg:col-span-8">
            <div
              aria-hidden="true"
              className="absolute top-6 bottom-6 left-5 hidden w-px bg-gradient-to-b from-indigo-500/60 via-cyan-500/40 to-transparent sm:block"
            />

            {education.items.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.1}>
                <div className="relative sm:pl-14">
                  <div
                    aria-hidden="true"
                    className="absolute top-6 left-2.5 hidden h-5 w-5 items-center justify-center rounded-full border-2 border-indigo-500 bg-zinc-50 sm:flex dark:bg-zinc-950"
                  >
                    <span className="h-2 w-2 rounded-full bg-indigo-500" />
                  </div>

                  <SpotlightCard>
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-indigo-500/20 bg-indigo-500/10 text-indigo-600 sm:hidden dark:text-indigo-300">
                          <GraduationCap className="h-5 w-5" />
                        </div>
                        <div>
                          <h3 className="text-lg font-bold text-zinc-900 sm:text-xl dark:text-zinc-50">
                            {item.degree}
                          </h3>
                          <p className="mt-1 text-sm font-semibold text-indigo-600 dark:text-indigo-400">
                            {item.institution}
                          </p>
                        </div>
                      </div>

                      <Badge variant="accent">
                        <Calendar className="h-3 w-3" />
                        {item.period}
                      </Badge>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-zinc-500 dark:text-zinc-400">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5" />
                        {item.location}
                      </span>
                      {item.gpaOrGrade && (
                        <>
                          <span>·</span>
                          <span className="font-mono font-medium text-emerald-600 dark:text-emerald-400">
                            {item.gpaOrGrade}
                          </span>
                        </>
                      )}
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {item.description}
                    </p>

                    <div className="mt-4 space-y-2">
                      {item.achievements.map((achievement) => (
                        <div
                          key={achievement}
                          className="flex items-start gap-2 text-xs text-zinc-700 sm:text-sm dark:text-zinc-300"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-500" />
                          <span>{achievement}</span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-5 flex flex-wrap gap-1.5 border-t border-zinc-200/70 pt-4 dark:border-zinc-800/70">
                      {item.coursework.map((course) => (
                        <Badge key={course}>{course}</Badge>
                      ))}
                    </div>
                  </SpotlightCard>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Certifications sidebar */}
          <div className="lg:col-span-4">
            <Reveal delay={0.12}>
              <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
                <Award className="h-4 w-4 text-indigo-500 dark:text-indigo-400" />
                Certifications & Credentials
              </h3>
            </Reveal>

            <StaggerGrid className="space-y-4">
              {education.certifications.map((cert) => (
                <motion.div key={cert.title} variants={staggerItemVariants}>
                  <SpotlightCard className="p-5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                        {cert.issuer}
                      </span>
                      <Badge variant="outline">{cert.year}</Badge>
                    </div>
                    <h4 className="mt-2 font-display text-base font-semibold text-zinc-900 dark:text-zinc-100">
                      {cert.title}
                    </h4>
                    {cert.credentialId && (
                      <p className="mt-1.5 text-xs text-zinc-500 dark:text-zinc-400">
                        Focus: {cert.credentialId}
                      </p>
                    )}
                  </SpotlightCard>
                </motion.div>
              ))}
            </StaggerGrid>
          </div>
        </div>
      </div>
    </section>
  );
}
