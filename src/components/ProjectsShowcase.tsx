import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Cpu,
  ExternalLink,
  Github,
  Layers,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolio';
import { MagneticButton } from './MagneticButton';
import { SectionHeading } from './SectionHeading';
import { SpotlightCard } from './SpotlightCard';
import { ProjectVisual } from './visuals/ProjectVisuals';

export function ProjectsShowcase() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [modalProject, setModalProject] = useState<ProjectItem | null>(null);

  const filteredProjects =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedCategory);

  const handleCardAction = (project: ProjectItem) => {
    if (project.githubUrl) {
      window.open(project.githubUrl, '_blank', 'noopener,noreferrer');
    } else if (project.architectureDetails) {
      setModalProject(project);
    }
  };

  return (
    <section id="projects" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="03 // Featured Projects"
            title="Production AI, Robotics & Analytics Builds"
            description="Interactive systems spanning autonomous computer-vision hardware, workflow automation, multi-city NGO analytics, and assistive embedded devices."
          />

          {/* Category Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="mb-10 flex flex-wrap gap-2 lg:mb-12"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`relative isolate rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
                    active
                      ? 'text-white dark:text-slate-950'
                      : 'border border-slate-200 bg-white/80 text-slate-600 hover:border-emerald-500/40 hover:text-slate-900 dark:border-slate-800 dark:bg-[#0F141F]/80 dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="activeProjectFilter"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 z-0 rounded-xl bg-emerald-600 shadow-sm dark:bg-emerald-400"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Bento Showcase Grid */}
        <motion.div layout className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => {
              const isFlagship = Boolean(project.featured && selectedCategory === 'All');
              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className={isFlagship ? 'lg:col-span-2' : ''}
                >
                  <SpotlightCard
                    accent={project.featured ? 'emerald' : index % 2 === 0 ? 'cyan' : 'emerald'}
                    onClick={() => handleCardAction(project)}
                    className={`h-full cursor-pointer overflow-hidden p-5 transition-transform duration-300 hover:-translate-y-1 sm:p-6 ${
                      isFlagship ? 'grid gap-6 lg:grid-cols-12 lg:items-stretch' : 'flex flex-col'
                    }`}
                  >
                    {/* Animated Custom Preview Window */}
                    <div className={isFlagship ? 'lg:col-span-6' : 'mb-5'}>
                      <ProjectVisual type={project.visualType} />
                    </div>

                    {/* Details Column */}
                    <div
                      className={`flex flex-col justify-between ${
                        isFlagship ? 'lg:col-span-6' : 'flex-1'
                      }`}
                    >
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-700 dark:border-emerald-400/25 dark:text-emerald-300">
                            {project.badge ?? project.category}
                          </span>

                          {project.githubUrl ? (
                            <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-500 transition-colors group-hover:text-emerald-600 dark:text-slate-400 dark:group-hover:text-emerald-300">
                              <Github className="h-3.5 w-3.5" />
                              Source Repo
                              <ArrowUpRight className="h-3 w-3" />
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 font-mono text-[11px] text-cyan-600 dark:text-cyan-400">
                              <Cpu className="h-3.5 w-3.5" />
                              Embedded System
                            </span>
                          )}
                        </div>

                        <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-slate-900 transition-colors group-hover:text-emerald-700 sm:text-2xl dark:text-white dark:group-hover:text-emerald-300">
                          {project.title}
                        </h3>
                        <p className="mt-0.5 font-mono text-xs text-slate-500 dark:text-slate-400">
                          {project.subtitle}
                        </p>

                        <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                          {project.description}
                        </p>

                        {/* Compact Metric Badges */}
                        <div className="mt-4 flex flex-wrap gap-2">
                          {project.metrics.map((metric) => (
                            <div
                              key={metric.label}
                              className="rounded-lg border border-slate-200/90 bg-slate-50/90 px-2.5 py-1.5 dark:border-slate-800 dark:bg-slate-900/75"
                            >
                              <span className="font-mono text-[10px] text-slate-500 uppercase dark:text-slate-400">
                                {metric.label}:{' '}
                              </span>
                              <span className="font-mono text-xs font-bold text-slate-900 dark:text-emerald-300">
                                {metric.value}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="mt-5 border-t border-slate-200/80 pt-4 dark:border-slate-800/90">
                        <div className="flex flex-wrap gap-1.5">
                          {project.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-md border border-slate-200/80 bg-slate-100/70 px-2 py-0.5 font-mono text-[11px] text-slate-700 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        <div
                          className="mt-4 flex items-center justify-between gap-3"
                          onClick={(e) => e.stopPropagation()}
                        >
                          {project.githubUrl ? (
                            <MagneticButton
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white transition-all hover:bg-emerald-600 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400"
                            >
                              <Github className="h-4 w-4" />
                              View on GitHub
                              <ExternalLink className="h-3.5 w-3.5" />
                            </MagneticButton>
                          ) : (
                            <MagneticButton
                              onClick={() => setModalProject(project)}
                              className="inline-flex items-center gap-2 rounded-xl border border-cyan-500/40 bg-cyan-500/12 px-4 py-2.5 text-xs font-semibold text-cyan-800 transition-colors hover:bg-cyan-500/20 dark:text-cyan-200"
                            >
                              <Layers className="h-4 w-4" />
                              View Architecture
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </MagneticButton>
                          )}
                        </div>
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Hardware Architecture Modal for Sign Language Glove */}
      <AnimatePresence>
        {modalProject && modalProject.architectureDetails && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-md"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="arch-modal-title"
              initial={{ opacity: 0, scale: 0.94, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 14 }}
              transition={{ type: 'spring', stiffness: 360, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-7 dark:border-slate-700/90 dark:bg-[#0D1320]"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-cyan-700 dark:text-cyan-300">
                    <Cpu className="h-3.5 w-3.5" />
                    {modalProject.badge}
                  </span>
                  <h3
                    id="arch-modal-title"
                    className="mt-2 font-display text-2xl font-bold text-slate-900 dark:text-white"
                  >
                    {modalProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setModalProject(null)}
                  aria-label="Close architecture modal"
                  className="rounded-xl border border-slate-200 p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:border-slate-700 dark:hover:bg-slate-800 dark:hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {modalProject.architectureDetails.overview}
              </p>

              <div className="mt-5">
                <h4 className="font-mono text-xs font-semibold tracking-wider text-emerald-700 uppercase dark:text-emerald-400">
                  Embedded Signal-to-Speech Pipeline
                </h4>
                <div className="mt-3 space-y-2.5">
                  {modalProject.architectureDetails.pipeline.map((step) => (
                    <div
                      key={step.stage}
                      className="rounded-xl border border-slate-200 bg-slate-50/85 p-3.5 dark:border-slate-800 dark:bg-slate-900/70"
                    >
                      <div className="font-mono text-xs font-semibold text-slate-900 dark:text-emerald-300">
                        {step.stage}
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                        {step.spec}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-200 bg-slate-50/85 p-4 dark:border-slate-800 dark:bg-slate-900/65">
                  <div className="font-mono text-xs font-semibold text-cyan-700 uppercase dark:text-cyan-400">
                    Hardware Bill of Materials
                  </div>
                  <ul className="mt-2.5 space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                    {modalProject.architectureDetails.hardwareComponents.map((comp) => (
                      <li key={comp} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-500" />
                        <span>{comp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/10 p-4">
                  <div className="flex items-center gap-1.5 font-mono text-xs font-semibold text-emerald-700 uppercase dark:text-emerald-300">
                    <ShieldCheck className="h-4 w-4" />
                    Social Accessibility Impact
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                    {modalProject.architectureDetails.impact}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
