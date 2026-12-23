import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Clock, FolderGit2, Sparkles, Users } from 'lucide-react';
import { PORTFOLIO_DATA } from '@/data/portfolio';
import type { ProjectCategory, ProjectItem } from '@/types/portfolio';
import { Badge } from '@/components/ui/Badge';
import { GitHubIcon } from '@/components/ui/BrandIcons';
import { ProjectModal } from '@/components/ui/ProjectModal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import { cn } from '@/lib/utils';

const CATEGORIES: ProjectCategory[] = [
  'All',
  'Full-Stack',
  'Frontend',
  'Mobile',
  'In Progress',
];

export function ProjectsSection() {
  const { projects } = PORTFOLIO_DATA;
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectCategory>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const filteredProjects =
    selectedCategory === 'All'
      ? projects.items
      : projects.items.filter((item) => item.category === selectedCategory);

  return (
    <section id="projects" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={projects.eyebrow}
          title={projects.title}
          subtitle={projects.subtitle}
          rightSlot={
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="inline-flex flex-wrap gap-1 rounded-xl border border-zinc-200/80 bg-white/80 p-1 backdrop-blur-sm dark:border-zinc-800/80 dark:bg-zinc-900/70"
            >
              {CATEGORIES.map((category) => {
                const isSelected = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedCategory(category)}
                    className={cn(
                      'relative rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer',
                      isSelected
                        ? 'text-zinc-900 dark:text-zinc-50'
                        : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
                    )}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="projects-filter-pill"
                        transition={{
                          type: 'spring',
                          stiffness: 380,
                          damping: 32,
                        }}
                        className="absolute inset-0 -z-10 rounded-lg bg-zinc-200/80 dark:bg-zinc-800"
                      />
                    )}
                    {category}
                  </button>
                );
              })}
            </div>
          }
        />

        <motion.div layout className="grid gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.96, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 10 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              >
                <SpotlightCard className="flex h-full flex-col justify-between p-0">
                  {/* Top visual banner */}
                  <div
                    className={cn(
                      'relative overflow-hidden border-b border-zinc-200/70 bg-gradient-to-br p-6 dark:border-zinc-800/70',
                      project.accentGradient
                    )}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-200/80 bg-white/80 text-zinc-800 dark:border-zinc-700/80 dark:bg-zinc-900/80 dark:text-zinc-200">
                          <FolderGit2 className="h-4 w-4" />
                        </span>
                        <Badge variant="accent">{project.category}</Badge>
                      </div>
                      <div className="flex items-center gap-2">
                        {project.status === 'In Progress' && (
                          <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 text-[11px] font-medium text-amber-700 dark:text-amber-300">
                            <Clock className="h-3 w-3" />
                            In Progress
                          </span>
                        )}
                        {project.status === 'Group Project' && (
                          <span className="inline-flex items-center gap-1 rounded-full border border-sky-500/30 bg-sky-500/10 px-2.5 py-0.5 text-[11px] font-medium text-sky-700 dark:text-sky-300">
                            <Users className="h-3 w-3" />
                            Team Project
                          </span>
                        )}
                        {project.featured && project.status === 'Completed' && (
                          <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
                            <Sparkles className="h-3 w-3" />
                            Featured
                          </span>
                        )}
                        <span className="font-mono text-xs text-zinc-600 dark:text-zinc-400">
                          {project.year}
                        </span>
                      </div>
                    </div>

                    <h3 className="mt-5 text-xl font-bold text-zinc-900 transition-colors group-hover:text-indigo-600 dark:text-zinc-50 dark:group-hover:text-indigo-300">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-zinc-600 dark:text-zinc-400">
                      {project.subtitle}
                    </p>
                  </div>

                  {/* Body */}
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                        {project.description}
                      </p>

                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {project.techStack.map((tech) => (
                          <Badge key={tech}>{tech}</Badge>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 flex items-center justify-between gap-3 border-t border-zinc-200/70 pt-4 dark:border-zinc-800/70">
                      <span className="font-mono text-xs font-medium text-zinc-600 dark:text-zinc-400">
                        {project.role}
                      </span>

                      <div className="flex items-center gap-2">
                        {project.repoUrl && (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`${project.title} GitHub repository`}
                            title="View on GitHub"
                            className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 text-zinc-600 transition hover:bg-zinc-100 hover:text-zinc-900 dark:border-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
                          >
                            <GitHubIcon className="h-4 w-4" />
                          </a>
                        )}
                        <button
                          type="button"
                          onClick={() => setActiveProject(project)}
                          className="inline-flex h-8 items-center gap-1 rounded-lg bg-zinc-900 px-3 text-xs font-semibold text-white transition hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200 cursor-pointer"
                        >
                          Details
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}
