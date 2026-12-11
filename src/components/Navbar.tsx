import React, { useEffect, useState } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import { Command, Menu, Moon, Sun, X } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/portfolio';
import { useTheme } from '../hooks/useTheme';

interface NavbarProps {
  onOpenCommandPalette: () => void;
}

export function Navbar({ onOpenCommandPalette }: NavbarProps) {
  const { theme, toggleTheme } = useTheme();
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-32% 0px -52% 0px',
        threshold: [0.05, 0.2, 0.45],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleThemeClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    toggleTheme({
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    });
  };

  const scrollTo = (id: string) => {
    setMobileOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {/* Top Scroll Progress Line */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="fixed top-0 right-0 left-0 z-50 h-[2.5px] origin-left bg-gradient-to-r from-emerald-500 via-cyan-400 to-amber-400"
      />

      <header className="fixed top-3 right-0 left-0 z-40 px-3 sm:top-4 sm:px-6">
        <nav
          aria-label="Primary Navigation"
          className={`mx-auto flex max-w-5xl items-center justify-between gap-2 rounded-2xl border px-3 py-2 transition-all duration-300 sm:px-4 ${
            scrolled
              ? 'border-slate-200/90 bg-white/80 shadow-[0_14px_38px_-16px_rgba(15,23,42,0.18)] backdrop-blur-xl dark:border-slate-800/90 dark:bg-[#0B101A]/82 dark:shadow-[0_18px_46px_-18px_rgba(0,0,0,0.85)]'
              : 'border-slate-200/70 bg-white/65 backdrop-blur-lg dark:border-slate-800/60 dark:bg-[#0B101A]/60'
          }`}
        >
          {/* Brand with 28x28 avatar */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('hero');
            }}
            className="group flex items-center gap-2.5 rounded-xl pr-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
          >
            <div className="relative h-7 w-7 overflow-hidden rounded-full ring-2 ring-emerald-500/50 transition-transform duration-300 group-hover:scale-105">
              <img
                src={PROFILE.photoUrl}
                alt={PROFILE.name}
                className="h-full w-full object-cover object-top dark:brightness-95 dark:contrast-105"
              />
            </div>
            <span className="font-display text-sm font-bold tracking-tight text-slate-900 sm:text-[15px] dark:text-slate-100">
              {PROFILE.name}
            </span>
          </a>

          {/* Desktop Section Pills */}
          <div className="hidden items-center gap-0.5 lg:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollTo(item.id)}
                  className={`relative isolate rounded-xl px-3 py-1.5 text-xs font-medium transition-colors duration-200 ${
                    isActive
                      ? 'text-emerald-700 dark:text-emerald-300'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 z-0 rounded-xl border border-emerald-500/25 bg-emerald-500/12 dark:border-emerald-400/25 dark:bg-emerald-400/12"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* Right Controls: Cmd+K, Theme Pill, Mobile Toggle */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={onOpenCommandPalette}
              aria-label="Open quick navigation command palette"
              className="hidden items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-100/80 px-2.5 py-1.5 font-mono text-[11px] font-medium text-slate-600 transition-colors hover:border-emerald-500/40 hover:text-slate-900 sm:inline-flex dark:border-slate-700/80 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:border-emerald-400/40 dark:hover:text-white"
            >
              <Command className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
              <span>K</span>
            </button>

            {/* Tactile Animated Sun/Moon Pill Toggle */}
            <button
              type="button"
              onClick={handleThemeClick}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              className="relative flex h-8 w-[62px] items-center rounded-full border border-slate-300/90 bg-slate-100 p-1 transition-colors hover:border-emerald-500/50 dark:border-slate-700 dark:bg-slate-900"
            >
              <span className="sr-only">Toggle color theme</span>
              <span className="flex w-full items-center justify-between px-1">
                <Sun className="h-3.5 w-3.5 text-amber-500" />
                <Moon className="h-3.5 w-3.5 text-cyan-400" />
              </span>
              <motion.span
                layout
                transition={{ type: 'spring', stiffness: 460, damping: 28 }}
                className={`absolute top-1 flex h-6 w-6 items-center justify-center rounded-full shadow-sm ${
                  theme === 'dark'
                    ? 'right-1 bg-gradient-to-br from-emerald-500 to-cyan-500 text-slate-950'
                    : 'left-1 bg-gradient-to-br from-amber-400 to-orange-400 text-white'
                }`}
              >
                {theme === 'dark' ? (
                  <Moon className="h-3.5 w-3.5" />
                ) : (
                  <Sun className="h-3.5 w-3.5" />
                )}
              </motion.span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 bg-slate-100/80 text-slate-700 lg:hidden dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="mx-auto mt-2 max-w-5xl rounded-2xl border border-slate-200 bg-white/95 p-3 shadow-2xl backdrop-blur-xl lg:hidden dark:border-slate-800 dark:bg-[#0D131F]/95"
            >
              <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => scrollTo(item.id)}
                      className={`rounded-xl px-3 py-2 text-left text-sm font-medium transition-colors ${
                        isActive
                          ? 'border border-emerald-500/30 bg-emerald-500/12 text-emerald-700 dark:text-emerald-300'
                          : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/70'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenCommandPalette();
                  }}
                  className="flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-left font-mono text-xs font-medium text-slate-600 dark:border-slate-700 dark:text-slate-300"
                >
                  <Command className="h-3.5 w-3.5 text-emerald-500" />
                  Quick Jump
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
