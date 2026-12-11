import { useRef, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2, ChevronDown } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';
import { SpotlightCard } from './SpotlightCard';

export function ExperienceTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    paarsh: true,
    sumago: true,
  });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 78%', 'end 65%'],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="experience" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="02 // Experience"
          title="Hands-on industry experience"
          description="Delivering analytical clarity, predictive ML models, and stakeholder-ready business intelligence across real operational environments."
        />

        <div ref={containerRef} className="relative pl-7 sm:pl-11">
          {/* Background vertical rail */}
          <div
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-2.5 w-[2px] rounded-full bg-slate-200 sm:left-4 dark:bg-slate-800"
          />
          {/* Scroll-linked glowing progress rail */}
          <motion.div
            aria-hidden="true"
            style={{ height: lineHeight }}
            className="absolute top-3 left-2.5 w-[2px] origin-top rounded-full bg-gradient-to-b from-emerald-500 via-cyan-400 to-emerald-400 shadow-[0_0_16px_rgba(16,185,129,0.7)] sm:left-4"
          />

          <div className="space-y-7">
            {EXPERIENCES.map((exp, idx) => {
              const isExpanded = expandedIds[exp.id] ?? true;
              return (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.55, delay: idx * 0.1 }}
                  className="relative"
                >
                  {/* Glowing Timeline Beacon */}
                  <span
                    aria-hidden="true"
                    className="absolute top-7 -left-[25px] flex h-4 w-4 items-center justify-center rounded-full border-2 border-emerald-500 bg-white shadow-[0_0_14px_rgba(16,185,129,0.6)] sm:-left-[35px] dark:border-emerald-400 dark:bg-[#07090E]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400" />
                  </span>

                  <SpotlightCard
                    accent={idx === 0 ? 'emerald' : 'cyan'}
                    className="p-6 transition-transform duration-300 hover:-translate-y-0.5 sm:p-7"
                  >
                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-700 dark:border-emerald-400/25 dark:text-emerald-300">
                            <Briefcase className="h-3 w-3" />
                            {exp.badge}
                          </span>
                          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-500 dark:text-slate-400">
                            <Calendar className="h-3.5 w-3.5 text-cyan-500" />
                            {exp.period}
                          </span>
                        </div>

                        <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-slate-900 sm:text-2xl dark:text-white">
                          {exp.role}
                        </h3>
                        <p className="mt-0.5 text-sm font-medium text-emerald-700 dark:text-emerald-300">
                          {exp.company}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleExpand(exp.id)}
                        aria-expanded={isExpanded}
                        className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 font-mono text-xs font-medium text-slate-600 transition-colors hover:border-emerald-500/40 hover:text-emerald-700 dark:border-slate-700/80 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:text-emerald-300"
                      >
                        {isExpanded ? 'Hide Details' : 'View Impact'}
                        <ChevronDown
                          className={`h-3.5 w-3.5 transition-transform duration-200 ${
                            isExpanded ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {exp.summary}
                    </p>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <ul className="mt-5 space-y-2.5 border-t border-slate-200/80 pt-5 dark:border-slate-800">
                            {exp.highlights.map((bullet) => (
                              <li
                                key={bullet}
                                className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300"
                              >
                                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500 dark:text-emerald-400" />
                                <span>{bullet}</span>
                              </li>
                            ))}
                          </ul>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {exp.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-slate-200/90 bg-slate-100/75 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
