import { motion } from 'framer-motion';
import {
  Award,
  BadgeCheck,
  BookOpen,
  ExternalLink,
  Plane,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import { CERTIFICATIONS, VERIFIED_CREDENTIALS } from '../data/portfolio';
import { MagneticButton } from './MagneticButton';
import { SectionHeading } from './SectionHeading';
import { SpotlightCard } from './SpotlightCard';

export function AchievementsSection() {
  return (
    <section id="achievements" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="05 // Achievements, Patent & Publications"
          title="Verified Intellectual Property & Research"
          description="Recognized innovation in autonomous agricultural robotics backed by a registered Government of India design patent, peer-reviewed publication, and elite technical certifications."
        />

        {/* Flagship Verified Credential Cards */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {VERIFIED_CREDENTIALS.map((cred, idx) => {
            const isPatent = cred.type === 'patent';
            return (
              <motion.div
                key={cred.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.55, delay: idx * 0.1 }}
              >
                <SpotlightCard
                  accent={isPatent ? 'amber' : 'emerald'}
                  className={`group relative flex h-full flex-col justify-between overflow-hidden p-6 sm:p-8 ${
                    isPatent
                      ? 'border-amber-400/35 dark:border-amber-500/30'
                      : 'border-emerald-500/35 dark:border-emerald-400/30'
                  }`}
                >
                  {/* Subtle Metallic Shimmer Sweep on Hover */}
                  <div
                    aria-hidden="true"
                    className={`credential-shimmer pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 bg-gradient-to-r from-transparent ${
                      isPatent ? 'via-amber-300/20' : 'via-emerald-300/20'
                    } to-transparent`}
                  />

                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] font-bold tracking-wider uppercase ${
                          isPatent
                            ? 'border-amber-500/35 bg-amber-500/12 text-amber-700 dark:border-amber-400/35 dark:text-amber-300'
                            : 'border-emerald-500/35 bg-emerald-500/12 text-emerald-700 dark:border-emerald-400/35 dark:text-emerald-300'
                        }`}
                      >
                        {isPatent ? (
                          <Award className="h-3.5 w-3.5" />
                        ) : (
                          <BookOpen className="h-3.5 w-3.5" />
                        )}
                        {cred.badge}
                      </span>

                      <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                        <BadgeCheck
                          className={`h-4 w-4 ${
                            isPatent ? 'text-amber-500' : 'text-emerald-500'
                          }`}
                        />
                        Verified Record
                      </span>
                    </div>

                    <p className="mt-4 font-mono text-xs font-medium text-slate-500 dark:text-slate-400">
                      {cred.organization}
                    </p>

                    <h3 className="mt-1.5 font-display text-xl font-bold leading-snug tracking-tight text-slate-900 sm:text-2xl dark:text-white">
                      {cred.title}
                    </h3>

                    <div className="mt-5 flex flex-wrap items-center gap-2.5">
                      <div className="rounded-xl border border-slate-200/90 bg-slate-50/90 px-3 py-2 font-mono text-xs dark:border-slate-800 dark:bg-slate-900/80">
                        <span className="text-slate-500 dark:text-slate-400">
                          {cred.identifierLabel}:{' '}
                        </span>
                        <span
                          className={`font-bold ${
                            isPatent
                              ? 'text-amber-700 dark:text-amber-300'
                              : 'text-emerald-700 dark:text-emerald-300'
                          }`}
                        >
                          {cred.identifierValue}
                        </span>
                      </div>
                      <span className="font-mono text-xs text-slate-600 dark:text-slate-400">
                        {cred.meta}
                      </span>
                    </div>
                  </div>

                  <div className="mt-7 border-t border-slate-200/80 pt-5 dark:border-slate-800/90">
                    <MagneticButton
                      href={cred.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all ${
                        isPatent
                          ? 'bg-amber-500 text-slate-950 shadow-[0_10px_28px_-10px_rgba(245,158,11,0.65)] hover:bg-amber-400'
                          : 'bg-emerald-600 text-white shadow-[0_10px_28px_-10px_rgba(16,185,129,0.65)] hover:bg-emerald-500 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400'
                      }`}
                    >
                      {cred.ctaLabel}
                      <ExternalLink className="h-4 w-4" />
                    </MagneticButton>
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>

        {/* Certifications & Bootcamps (3-Column Grid) */}
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {CERTIFICATIONS.map((cert, idx) => {
            const Icon = idx === 0 ? ShieldCheck : idx === 1 ? Plane : Wrench;
            return (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
              >
                <SpotlightCard accent={idx === 0 ? 'emerald' : 'cyan'} className="h-full p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-emerald-600 dark:border-slate-700/80 dark:bg-slate-900/70 dark:text-emerald-400">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="rounded-full border border-slate-200 bg-slate-100 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300">
                      {cert.tag}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-lg font-bold text-slate-900 dark:text-white">
                    {cert.title}
                  </h3>
                  <p className="mt-0.5 font-mono text-xs text-cyan-700 dark:text-cyan-400">
                    {cert.issuer}
                  </p>

                  {'items' in cert && cert.items ? (
                    <ul className="mt-4 space-y-2">
                      {cert.items.map((course) => (
                        <li
                          key={course.label}
                          className="flex items-center justify-between gap-2 rounded-lg border border-slate-200/80 bg-slate-50/80 px-3 py-2 text-xs dark:border-slate-800 dark:bg-slate-900/60"
                        >
                          <span className="font-medium text-slate-700 dark:text-slate-200">
                            {course.label}
                          </span>
                          <span className="shrink-0 rounded bg-emerald-500/15 px-1.5 py-0.5 font-mono text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                            {course.score}
                          </span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {cert.description}
                    </p>
                  )}
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
