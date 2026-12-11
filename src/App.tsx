'use client';

import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { AboutBento } from './components/AboutBento';
import { AchievementsSection } from './components/AchievementsSection';
import { CommandPalette } from './components/CommandPalette';
import { ContactFooter } from './components/ContactFooter';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProjectsShowcase } from './components/ProjectsShowcase';
import { SkillsMatrix } from './components/SkillsMatrix';
import { ThemeProvider } from './hooks/useTheme';

function PortfolioShell() {
  const [commandOpen, setCommandOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="relative min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
      {/* Subtle architectural background texture across lower sections */}
      <div
        aria-hidden="true"
        className="bg-hairline-grid pointer-events-none fixed inset-0 -z-10 opacity-45 dark:opacity-35"
      />

      <Navbar onOpenCommandPalette={() => setCommandOpen(true)} />
      <CommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} />

      <main>
        <Hero />
        <AboutBento />
        <ExperienceTimeline />
        <ProjectsShowcase />
        <SkillsMatrix />
        <AchievementsSection />
        <ContactFooter />
      </main>
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <PortfolioShell />
      </ThemeProvider>
    </MotionConfig>
  );
}
