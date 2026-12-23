import { motion } from 'framer-motion';
import { ArrowLeft, ExternalLink, Printer } from 'lucide-react';
import { PORTFOLIO_DATA } from '@/data/portfolio';

interface ResumePageProps {
  onBackToPortfolio: () => void;
}

export function ResumePage({ onBackToPortfolio }: ResumePageProps) {
  const { profile, education, projects, resume } = PORTFOLIO_DATA;

  const handlePrint = () => {
    window.print();
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14 print:max-w-none print:px-0 print:py-0"
    >
      {/* Top command / print bar (hidden on print) */}
      <div className="mb-10 flex flex-wrap items-center justify-between gap-4 print:hidden">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={onBackToPortfolio}
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white/80 px-3 py-1.5 text-xs font-medium text-zinc-700 transition hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-300 dark:hover:bg-zinc-800 cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Portfolio
          </button>
          <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
            $ cat resume.md
          </span>
        </div>

        <button
          type="button"
          onClick={handlePrint}
          className="inline-flex items-center gap-2 rounded-lg bg-emerald-400 px-4 py-2 font-mono text-xs font-semibold text-zinc-950 shadow-sm transition hover:bg-emerald-300 active:scale-[0.98] cursor-pointer"
        >
          <Printer className="h-3.5 w-3.5" />
          print / save as PDF
        </button>
      </div>

      {/* Printable Resume Sheet */}
      <article className="resume-print-sheet rounded-2xl border border-zinc-200/80 bg-white/80 p-6 shadow-sm backdrop-blur-sm sm:p-10 print:rounded-none print:border-0 print:bg-white print:p-0 print:shadow-none dark:border-zinc-800/80 dark:bg-zinc-900/40">
        {/* Header Row */}
        <header className="flex flex-col justify-between gap-6 border-b border-zinc-200 pb-8 sm:flex-row sm:items-end print:flex-row print:items-end print:border-zinc-300 print:pb-5 dark:border-zinc-800">
          <div>
            <h1 className="font-display text-3xl font-extrabold tracking-tight text-zinc-950 sm:text-4xl print:text-3xl print:text-black dark:text-white">
              {profile.fullName}
            </h1>
            <p className="mt-1.5 font-mono text-sm font-semibold text-emerald-600 print:text-emerald-700 dark:text-emerald-400">
              {profile.role}
            </p>
            <p className="mt-1 text-xs text-zinc-600 print:text-zinc-600 dark:text-zinc-400">
              Information Systems &amp; Software Engineering Undergraduate · Sabaragamuwa University of Sri Lanka
            </p>
          </div>

          <div className="space-y-1 font-mono text-xs text-zinc-600 sm:text-right print:text-right print:text-[11px] print:text-zinc-700 dark:text-zinc-400">
            <div>
              <a
                href={`mailto:${profile.email}`}
                className="hover:text-zinc-900 dark:hover:text-zinc-200"
              >
                {profile.email}
              </a>
            </div>
            <div>{profile.phone}</div>
            <div>{profile.location}</div>
            <div>
              <a
                href="https://github.com/Ajaluxan0211"
                target="_blank"
                rel="noreferrer"
                className="hover:text-zinc-900 dark:hover:text-zinc-200"
              >
                github.com/Ajaluxan0211
              </a>
            </div>
            <div>
              <a
                href="https://www.linkedin.com/in/ajaluxan-thavendrarajah"
                target="_blank"
                rel="noreferrer"
                className="hover:text-zinc-900 dark:hover:text-zinc-200"
              >
                linkedin.com/in/ajaluxan-thavendrarajah
              </a>
            </div>
          </div>
        </header>

        {/* Two-column editorial sections */}
        <div className="divide-y divide-zinc-200/80 print:divide-zinc-200 dark:divide-zinc-800/80">
          {/* Summary */}
          <section className="grid gap-3 py-7 md:grid-cols-[160px_1fr] md:gap-8 print:grid-cols-[130px_1fr] print:gap-6 print:py-4">
            <h2 className="font-mono text-xs font-medium tracking-wide text-zinc-500 lowercase print:text-zinc-600 dark:text-zinc-400">
              summary
            </h2>
            <div className="space-y-3 text-sm leading-relaxed text-zinc-700 print:text-[12px] print:leading-snug print:text-zinc-800 dark:text-zinc-300">
              {resume.summary.map((para) => (
                <p key={para.slice(0, 20)}>{para}</p>
              ))}
            </div>
          </section>

          {/* Education */}
          <section className="grid gap-3 py-7 md:grid-cols-[160px_1fr] md:gap-8 print:grid-cols-[130px_1fr] print:gap-6 print:py-4">
            <h2 className="font-mono text-xs font-medium tracking-wide text-zinc-500 lowercase print:text-zinc-600 dark:text-zinc-400">
              education
            </h2>
            <div className="space-y-5 print:space-y-3">
              {education.items.map((edu) => (
                <div key={edu.id} className="print:break-inside-avoid">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-sm font-bold text-zinc-900 print:text-[13px] print:text-black dark:text-zinc-100">
                      {edu.institution}
                    </h3>
                    <span className="font-mono text-xs text-zinc-500 print:text-[11px] print:text-zinc-600 dark:text-zinc-400">
                      {edu.location} · {edu.period}
                    </span>
                  </div>
                  <p className="mt-0.5 text-sm text-zinc-700 print:text-[12px] print:text-zinc-800 dark:text-zinc-300">
                    {edu.degree}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Skills */}
          <section className="grid gap-3 py-7 md:grid-cols-[160px_1fr] md:gap-8 print:grid-cols-[130px_1fr] print:gap-6 print:py-4">
            <h2 className="font-mono text-xs font-medium tracking-wide text-zinc-500 lowercase print:text-zinc-600 dark:text-zinc-400">
              skills
            </h2>
            <div className="space-y-2.5 text-sm print:space-y-1.5 print:text-[12px]">
              {resume.skillGroups.map((group) => (
                <div key={group.label} className="leading-relaxed">
                  <span className="font-semibold text-zinc-900 print:text-black dark:text-zinc-100">
                    {group.label}:{' '}
                  </span>
                  <span className="text-zinc-700 print:text-zinc-800 dark:text-zinc-300">
                    {group.items.join(', ')}
                  </span>
                </div>
              ))}
              <div className="leading-relaxed">
                <span className="font-semibold text-zinc-900 print:text-black dark:text-zinc-100">
                  Soft Skills:{' '}
                </span>
                <span className="text-zinc-700 print:text-zinc-800 dark:text-zinc-300">
                  {resume.softSkills.join(', ')}
                </span>
              </div>
            </div>
          </section>

          {/* Projects */}
          <section className="grid gap-3 py-7 md:grid-cols-[160px_1fr] md:gap-8 print:grid-cols-[130px_1fr] print:gap-6 print:py-4">
            <h2 className="font-mono text-xs font-medium tracking-wide text-zinc-500 lowercase print:text-zinc-600 dark:text-zinc-400">
              projects
            </h2>
            <div className="space-y-6 print:space-y-3.5">
              {projects.items.map((project) => (
                <div key={project.id} className="print:break-inside-avoid">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-sm font-bold text-zinc-900 print:text-[13px] print:text-black dark:text-zinc-100">
                      {project.title}
                    </h3>
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-xs text-emerald-600 hover:underline print:text-zinc-700 dark:text-emerald-400"
                      >
                        GitHub
                        <ExternalLink className="h-3 w-3 print:hidden" />
                      </a>
                    )}
                  </div>
                  <p className="mt-0.5 font-mono text-xs text-zinc-500 print:text-[11px] print:text-zinc-600 dark:text-zinc-400">
                    {project.role} | {project.techStack.join(', ')}
                  </p>
                  <ul className="mt-2 list-disc space-y-1 pl-4 text-sm text-zinc-700 print:mt-1 print:text-[12px] print:leading-snug print:text-zinc-800 dark:text-zinc-300">
                    {project.highlights.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Certifications */}
          <section className="grid gap-3 py-7 md:grid-cols-[160px_1fr] md:gap-8 print:grid-cols-[130px_1fr] print:gap-6 print:py-4">
            <h2 className="font-mono text-xs font-medium tracking-wide text-zinc-500 lowercase print:text-zinc-600 dark:text-zinc-400">
              certifications
            </h2>
            <ul className="list-disc space-y-1.5 pl-4 text-sm text-zinc-700 print:text-[12px] print:text-zinc-800 dark:text-zinc-300">
              {education.certifications.map((cert) => (
                <li key={cert.title}>
                  <span className="font-medium text-zinc-900 print:text-black dark:text-zinc-100">
                    {cert.title}
                  </span>{' '}
                  — {cert.issuer}
                </li>
              ))}
            </ul>
          </section>

          {/* Languages */}
          <section className="grid gap-3 pt-7 md:grid-cols-[160px_1fr] md:gap-8 print:grid-cols-[130px_1fr] print:gap-6 print:pt-4">
            <h2 className="font-mono text-xs font-medium tracking-wide text-zinc-500 lowercase print:text-zinc-600 dark:text-zinc-400">
              languages
            </h2>
            <div className="flex flex-wrap gap-x-6 gap-y-1 text-sm text-zinc-700 print:text-[12px] print:text-zinc-800 dark:text-zinc-300">
              {resume.languages.map((lang) => (
                <span key={lang.language}>
                  <strong className="font-semibold text-zinc-900 print:text-black dark:text-zinc-100">
                    {lang.language}:
                  </strong>{' '}
                  {lang.proficiency}
                </span>
              ))}
            </div>
          </section>
        </div>
      </article>
    </motion.section>
  );
}
