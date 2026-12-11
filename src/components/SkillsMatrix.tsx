import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BarChart3,
  BrainCircuit,
  Code2,
  Cpu,
  Eye,
  Layers,
  TerminalSquare,
} from 'lucide-react';
import {
  MARQUEE_ROW_ONE,
  MARQUEE_ROW_TWO,
  SKILL_CATEGORIES,
} from '../data/portfolio';
import { SectionHeading } from './SectionHeading';
import { SpotlightCard } from './SpotlightCard';

const CATEGORY_ICONS: Record<string, typeof Code2> = {
  languages: Code2,
  libraries: Layers,
  'ml-ai': BrainCircuit,
  analytics: BarChart3,
  'cv-dl': Eye,
  platforms: TerminalSquare,
};

export function SkillsMatrix() {
  const [activeTab, setActiveTab] = useState<string>('all');

  const visibleCategories =
    activeTab === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.id === activeTab);

  return (
    <section id="skills" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="04 // Skills & Tech Ecosystem"
          title="Full-spectrum AI, Analytics & Engineering Stack"
          description="From statistical preprocessing and classical Scikit-learn models to custom YOLOv8 vision pipelines, RAG architectures, and BI dashboards."
        />

        {/* Dual-Row Infinite Core Tools Marquee */}
        <div className="marquee-wrapper relative mb-10 overflow-hidden rounded-2xl border border-slate-200/90 bg-white/70 py-4 backdrop-blur-md dark:border-slate-800/90 dark:bg-[#0F141F]/65">
          {/* Edge fade masks */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-14 bg-gradient-to-r from-white to-transparent sm:w-24 dark:from-[#0F141F]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-14 bg-gradient-to-l from-white to-transparent sm:w-24 dark:from-[#0F141F]"
          />

          <div className="flex w-max animate-marquee-left gap-3">
            {[...MARQUEE_ROW_ONE, ...MARQUEE_ROW_ONE].map((item, idx) => (
              <span
                key={`r1-${idx}-${item}`}
                className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/[0.07] px-3.5 py-1.5 font-mono text-xs font-medium text-slate-800 dark:border-emerald-400/20 dark:bg-emerald-400/[0.08] dark:text-emerald-200"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400" />
                {item}
              </span>
            ))}
          </div>

          <div className="mt-3 flex w-max animate-marquee-right gap-3">
            {[...MARQUEE_ROW_TWO, ...MARQUEE_ROW_TWO].map((item, idx) => (
              <span
                key={`r2-${idx}-${item}`}
                className="inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/[0.07] px-3.5 py-1.5 font-mono text-xs font-medium text-slate-700 dark:border-cyan-400/20 dark:bg-cyan-400/[0.08] dark:text-cyan-200"
              >
                <Cpu className="h-3 w-3 text-cyan-600 dark:text-cyan-400" />
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter skill categories"
          className="mb-7 flex flex-wrap items-center gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'all'}
            onClick={() => setActiveTab('all')}
            className={`relative isolate rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
              activeTab === 'all'
                ? 'text-white dark:text-slate-950'
                : 'border border-slate-200 bg-white/80 text-slate-600 hover:border-emerald-500/40 hover:text-slate-900 dark:border-slate-800 dark:bg-[#0F141F]/80 dark:text-slate-300 dark:hover:text-white'
            }`}
          >
            {activeTab === 'all' && (
              <motion.span
                layoutId="activeSkillTab"
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                className="absolute inset-0 z-0 rounded-xl bg-emerald-600 shadow-sm dark:bg-emerald-400"
              />
            )}
            <span className="relative z-10">All Categories</span>
          </button>

          {SKILL_CATEGORIES.map((category) => {
            const isSelected = activeTab === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveTab(category.id)}
                className={`relative isolate rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  isSelected
                    ? 'text-white dark:text-slate-950'
                    : 'border border-slate-200 bg-white/80 text-slate-600 hover:border-emerald-500/40 hover:text-slate-900 dark:border-slate-800 dark:bg-[#0F141F]/80 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="activeSkillTab"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    className="absolute inset-0 z-0 rounded-xl bg-emerald-600 shadow-sm dark:bg-emerald-400"
                  />
                )}
                <span className="relative z-10">{category.shortLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Interactive Categorized Tech Matrix */}
        <motion.div
          layout
          className={`grid gap-5 ${
            activeTab === 'all' ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'
          }`}
        >
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category, idx) => {
              const Icon = CATEGORY_ICONS[category.id] ?? Code2;
              return (
                <motion.div
                  key={category.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3, delay: idx * 0.04 }}
                >
                  <SpotlightCard
                    accent={idx % 2 === 0 ? 'emerald' : 'cyan'}
                    className="h-full p-6"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-500/25 bg-emerald-500/10 text-emerald-600 dark:border-emerald-400/25 dark:text-emerald-400">
                          <Icon className="h-5 w-5" />
                        </span>
                        <div>
                          <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                            {category.name}
                          </h3>
                          <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                            {category.skills.length} capabilities
                          </p>
                        </div>
                      </div>
                    </div>

                    <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {category.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {category.skills.map((skill) => (
                        <motion.span
                          key={skill}
                          whileHover={{ y: -2, scale: 1.03 }}
                          transition={{ type: 'spring', stiffness: 420, damping: 20 }}
                          className="cursor-default rounded-lg border border-slate-200/90 bg-slate-50/90 px-2.5 py-1.5 font-mono text-xs font-medium text-slate-700 transition-colors hover:border-emerald-500/50 hover:bg-emerald-500/10 hover:text-emerald-800 dark:border-slate-700/80 dark:bg-slate-900/75 dark:text-slate-200 dark:hover:border-emerald-400/50 dark:hover:bg-emerald-400/15 dark:hover:text-emerald-200"
                        >
                          {skill}
                        </motion.span>
                      ))}
                    </div>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
