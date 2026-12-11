import { motion } from 'framer-motion';
import {
  Bot,
  GraduationCap,
  LineChart,
  MapPin,
  Sparkles,
  Sprout,
  Target,
} from 'lucide-react';
import { EDUCATION, PROFILE } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';
import { SpotlightCard } from './SpotlightCard';

export function AboutBento() {
  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="01 // About & Education"
          title="Engineering intelligence that works in the real world"
          description="Combining deep learning research, clean data pipelines, and embedded hardware to build practical systems with measurable social impact."
        />

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Bio Bento Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7"
          >
            <SpotlightCard accent="emerald" className="h-full p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
                  <Sparkles className="h-3.5 w-3.5" />
                  ENGINEER PROFILE
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-500 dark:text-slate-400">
                  <MapPin className="h-3.5 w-3.5 text-cyan-500" />
                  {PROFILE.location}
                </span>
              </div>

              <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-[1.7rem] dark:text-white">
                Where Computer Vision meets Data Science &amp; Field Robotics
              </h3>

              <p className="mt-3.5 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                {PROFILE.bio}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {[
                  {
                    icon: Sprout,
                    title: 'Precision Agri-AI',
                    desc: 'Autonomous weed detection rovers reducing herbicide dependency.',
                    color: 'text-emerald-600 dark:text-emerald-400',
                  },
                  {
                    icon: LineChart,
                    title: 'Decision Analytics',
                    desc: 'Executive Power BI & Python EDA turning messy logs into clarity.',
                    color: 'text-cyan-600 dark:text-cyan-400',
                  },
                  {
                    icon: Bot,
                    title: 'Applied Automation',
                    desc: 'Agentic & API-driven pipelines eliminating repetitive friction.',
                    color: 'text-amber-600 dark:text-amber-400',
                  },
                ].map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <div
                      key={pillar.title}
                      className="rounded-xl border border-slate-200/80 bg-slate-50/80 p-3.5 transition-colors hover:border-emerald-500/35 dark:border-slate-800 dark:bg-slate-900/55"
                    >
                      <Icon className={`h-4 w-4 ${pillar.color}`} />
                      <div className="mt-2 font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
                        {pillar.title}
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        {pillar.desc}
                      </p>
                    </div>
                  );
                })}
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Education Bento Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <SpotlightCard accent="cyan" className="flex h-full flex-col justify-between p-6 sm:p-8">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-500/30 bg-cyan-500/12 text-cyan-600 dark:text-cyan-400">
                    <GraduationCap className="h-5 w-5" />
                  </span>
                  <span className="rounded-full border border-slate-200 bg-slate-100 px-3 py-1 font-mono text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300">
                    {EDUCATION.period}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                  {EDUCATION.degree}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {EDUCATION.institution}
                </p>

                {/* Highlighted Animated SGPA Badge */}
                <div className="mt-5 rounded-xl border border-emerald-500/30 bg-gradient-to-r from-emerald-500/12 via-cyan-500/10 to-transparent p-4 dark:border-emerald-400/25">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs tracking-wider text-slate-600 uppercase dark:text-slate-300">
                      Academic Standing
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-2.5 py-0.5 font-mono text-xs font-bold text-emerald-700 dark:text-emerald-300">
                      <Target className="h-3 w-3" />
                      SGPA: {EDUCATION.sgpa}
                    </span>
                  </div>
                  <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: '88.3%' }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                      className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-cyan-400"
                    />
                  </div>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {EDUCATION.focusAreas.map((area) => (
                  <span
                    key={area}
                    className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[11px] text-slate-600 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
