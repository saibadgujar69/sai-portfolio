import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from 'framer-motion';
import {
  ArrowDownRight,
  Github,
  Linkedin,
  Mail,
  Send,
  Sparkles,
} from 'lucide-react';
import { HERO_METRICS, PROFILE } from '../data/portfolio';
import { AnimatedCounter } from './AnimatedCounter';
import { MagneticButton } from './MagneticButton';
import { NeuralCanvas } from './NeuralCanvas';

function RoleTypewriter() {
  const prefersReduced = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);
  const [charCount, setCharCount] = useState(PROFILE.roles[0].length);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (prefersReduced) return;
    const currentRole = PROFILE.roles[roleIndex];

    let timeout: number;
    if (!deleting && charCount < currentRole.length) {
      timeout = window.setTimeout(() => setCharCount((c) => c + 1), 46);
    } else if (!deleting && charCount === currentRole.length) {
      timeout = window.setTimeout(() => setDeleting(true), 2100);
    } else if (deleting && charCount > 0) {
      timeout = window.setTimeout(() => setCharCount((c) => c - 1), 24);
    } else {
      setDeleting(false);
      setRoleIndex((prev) => (prev + 1) % PROFILE.roles.length);
    }

    return () => window.clearTimeout(timeout);
  }, [roleIndex, charCount, deleting, prefersReduced]);

  const visibleText = prefersReduced
    ? PROFILE.roles[0]
    : PROFILE.roles[roleIndex].slice(0, charCount);

  return (
    <div className="flex min-h-[2.1rem] items-center gap-2 font-mono text-sm font-medium text-emerald-700 sm:text-base dark:text-emerald-300">
      <span className="text-cyan-600 dark:text-cyan-400">&gt;_</span>
      <span>{visibleText}</span>
      {!prefersReduced && (
        <motion.span
          animate={{ opacity: [1, 0, 1] }}
          transition={{ duration: 0.9, repeat: Infinity }}
          className="inline-block h-4 w-[2px] bg-emerald-500 dark:bg-emerald-400"
        />
      )}
    </div>
  );
}

function PortraitCenterpiece() {
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), {
    stiffness: 240,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), {
    stiffness: 240,
    damping: 22,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced) return;
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto flex w-full max-w-[340px] items-center justify-center sm:max-w-[390px] lg:max-w-[410px]"
      style={{ perspective: 1100 }}
    >
      {/* Ambient Emerald-Cyan Aura behind Portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 rounded-[2.6rem] bg-gradient-to-tr from-emerald-500/20 via-cyan-500/15 to-amber-500/10 opacity-75 blur-3xl dark:opacity-90"
      />

      {/* Interactive 3D Tilt Wrapper */}
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={prefersReduced ? undefined : { rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="relative w-full"
      >
        {/* Slowly Rotating Conic-Gradient Ring */}
        <div className="relative overflow-hidden rounded-[2rem] p-[2.5px] shadow-[0_24px_60px_-24px_rgba(15,23,42,0.28)] dark:shadow-[0_28px_72px_-20px_rgba(16,185,129,0.28)]">
          <div
            aria-hidden="true"
            className="animate-conic-spin pointer-events-none absolute -inset-[55%] bg-[conic-gradient(from_0deg,#10B981_0deg,#06B6D4_120deg,transparent_210deg,#34D399_300deg,#10B981_360deg)]"
          />

          {/* Inner Portrait Frame */}
          <div className="relative overflow-hidden rounded-[calc(2rem-2.5px)] bg-white ring-4 ring-white dark:bg-[#0F141F] dark:ring-slate-900/80">
            <div className="relative aspect-[4/4.35] w-full overflow-hidden">
              <img
                src={PROFILE.photoUrl}
                alt="Sai Badgujar — AI & Data Science Engineer"
                className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-[1.03] dark:brightness-95 dark:contrast-105"
              />

              {/* Subtle Dark Mode studio vignette & bottom telemetry fade */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-[calc(2rem-2.5px)] shadow-[inset_0_0_26px_rgba(15,23,42,0.12)] dark:shadow-[inset_0_0_42px_rgba(7,9,14,0.68)]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-slate-950/65 via-slate-950/15 to-transparent dark:from-[#07090E]/85 dark:via-[#07090E]/30"
              />

              {/* Minimal Corner Reticle Accents */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-3 left-3 h-4 w-4 border-t-2 border-l-2 border-emerald-500/70"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-3 bottom-3 h-4 w-4 border-r-2 border-b-2 border-cyan-400/70"
              />
            </div>
          </div>
        </div>

        {/* Bottom-Right Pulsing Dot Badge: Available for Work */}
        <motion.a
          href="#contact"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.42 }}
          className="absolute right-3 bottom-3 z-20 inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-slate-950/82 px-3 py-1.5 font-mono text-[11px] font-medium text-emerald-300 shadow-lg backdrop-blur-md transition-transform hover:scale-105"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          Available for Work
        </motion.a>
      </motion.div>
    </motion.div>
  );
}

export function Hero() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden pt-28 pb-14 sm:pt-32 sm:pb-20"
    >
      {/* Background Neural Canvas + Mesh */}
      <div className="bg-neural-mesh pointer-events-none absolute inset-0" />
      <div className="bg-architectural-grid pointer-events-none absolute inset-0 opacity-75" />
      <NeuralCanvas />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Portrait renders top-center on mobile, right column on desktop */}
          <div className="order-1 lg:order-2 lg:col-span-5">
            <PortraitCenterpiece />
          </div>

          {/* Copy & Actions */}
          <div className="order-2 flex flex-col items-start lg:order-1 lg:col-span-7">
            {/* Live Status Pill */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 backdrop-blur-md dark:border-emerald-400/25 dark:bg-emerald-400/10"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500 dark:bg-emerald-400" />
              </span>
              <span className="font-mono text-xs font-medium text-emerald-800 dark:text-emerald-200">
                {PROFILE.status}
              </span>
            </motion.div>

            {/* Kinetic Display Headline */}
            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-4xl font-bold tracking-tight text-slate-950 sm:text-6xl lg:text-[4.25rem] lg:leading-[1.03] dark:text-white"
              >
                {PROFILE.name}
                <span className="bg-gradient-to-r from-emerald-500 to-cyan-400 bg-clip-text text-transparent">
                  .
                </span>
              </motion.h1>
            </div>

            {/* Animated Role Ticker */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14 }}
              className="mt-4"
            >
              <RoleTypewriter />
            </motion.div>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.22 }}
              className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300/90"
            >
              {PROFILE.tagline}
            </motion.p>

            {/* Primary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <MagneticButton
                onClick={() => scrollTo('projects')}
                className="group inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_30px_-10px_rgba(16,185,129,0.65)] transition-all hover:bg-emerald-500 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400"
              >
                <Sparkles className="h-4 w-4" />
                Explore Projects
                <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </MagneticButton>

              <MagneticButton
                onClick={() => scrollTo('contact')}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white/80 px-6 py-3.5 text-sm font-semibold text-slate-800 backdrop-blur-md transition-all hover:border-emerald-500/60 hover:text-emerald-700 dark:border-slate-700 dark:bg-[#0F141F]/80 dark:text-slate-100 dark:hover:border-emerald-400/60 dark:hover:text-emerald-300"
              >
                <Send className="h-4 w-4" />
                Get in Touch
              </MagneticButton>
            </motion.div>

            {/* Quick Social Icon Strip */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.38 }}
              className="mt-7 flex items-center gap-3"
            >
              <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                Connect
              </span>
              <span className="h-px w-6 bg-slate-300 dark:bg-slate-700" />
              <div className="flex items-center gap-2">
                <MagneticButton
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  ariaLabel="GitHub Profile"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white/85 text-slate-700 transition-colors hover:border-emerald-500/50 hover:text-emerald-600 dark:border-slate-800 dark:bg-[#0F141F]/85 dark:text-slate-300 dark:hover:border-emerald-400/50 dark:hover:text-emerald-300"
                >
                  <Github className="h-4 w-4" />
                </MagneticButton>
                <MagneticButton
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  ariaLabel="LinkedIn Profile"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white/85 text-slate-700 transition-colors hover:border-cyan-500/50 hover:text-cyan-600 dark:border-slate-800 dark:bg-[#0F141F]/85 dark:text-slate-300 dark:hover:border-cyan-400/50 dark:hover:text-cyan-300"
                >
                  <Linkedin className="h-4 w-4" />
                </MagneticButton>
                <MagneticButton
                  href={`mailto:${PROFILE.email}`}
                  ariaLabel="Send Email"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white/85 text-slate-700 transition-colors hover:border-amber-500/50 hover:text-amber-600 dark:border-slate-800 dark:bg-[#0F141F]/85 dark:text-slate-300 dark:hover:border-amber-400/50 dark:hover:text-amber-300"
                >
                  <Mail className="h-4 w-4" />
                </MagneticButton>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Kinetic Metrics Telemetry Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.48 }}
          className="mt-14 grid grid-cols-1 gap-3 rounded-2xl border border-slate-200/90 bg-white/75 p-4 backdrop-blur-xl sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-slate-200/80 dark:border-slate-800/90 dark:bg-[#0F141F]/70 dark:sm:divide-slate-800/80"
        >
          {HERO_METRICS.map((metric) => (
            <div
              key={metric.label}
              className="flex flex-col items-center justify-center px-3 py-2 text-center"
            >
              <div className="font-mono text-2xl font-bold tracking-tight text-slate-900 sm:text-[1.65rem] dark:text-white">
                <AnimatedCounter
                  value={metric.value}
                  suffix={metric.suffix}
                  decimals={metric.decimals}
                />
              </div>
              <div className="mt-0.5 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                {metric.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
