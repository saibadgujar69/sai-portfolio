import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Award,
  Check,
  Code2,
  Compass,
  Copy,
  FileText,
  Github,
  Linkedin,
  Mail,
  Moon,
  Search,
  Sun,
  X,
} from 'lucide-react';
import { NAV_ITEMS, PROFILE, PROJECTS, VERIFIED_CREDENTIALS } from '../data/portfolio';
import { useTheme } from '../hooks/useTheme';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

interface CommandItem {
  id: string;
  group: string;
  label: string;
  hint?: string;
  icon: React.ReactNode;
  action: () => void;
}

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const { theme, toggleTheme } = useTheme();
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const items = useMemo<CommandItem[]>(() => {
    const navCommands: CommandItem[] = NAV_ITEMS.map((item) => ({
      id: `nav-${item.id}`,
      group: 'Navigation',
      label: `Jump to ${item.label}`,
      hint: `#${item.id}`,
      icon: <Compass className="h-4 w-4 text-emerald-500" />,
      action: () => {
        document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' });
        onClose();
      },
    }));

    const projectCommands: CommandItem[] = PROJECTS.filter((p) => p.githubUrl).map((p) => ({
      id: `proj-${p.id}`,
      group: 'Projects (GitHub)',
      label: p.title,
      hint: 'GitHub ↗',
      icon: <Code2 className="h-4 w-4 text-cyan-500" />,
      action: () => {
        window.open(p.githubUrl, '_blank', 'noopener,noreferrer');
        onClose();
      },
    }));

    const credentialCommands: CommandItem[] = VERIFIED_CREDENTIALS.map((cred) => ({
      id: `cred-${cred.id}`,
      group: 'Credentials',
      label: `${cred.badge}: ${cred.title}`,
      hint: 'Drive ↗',
      icon:
        cred.type === 'patent' ? (
          <Award className="h-4 w-4 text-amber-500" />
        ) : (
          <FileText className="h-4 w-4 text-emerald-500" />
        ),
      action: () => {
        window.open(cred.url, '_blank', 'noopener,noreferrer');
        onClose();
      },
    }));

    const quickActions: CommandItem[] = [
      {
        id: 'toggle-theme',
        group: 'Actions',
        label: `Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`,
        hint: 'Theme',
        icon:
          theme === 'dark' ? (
            <Sun className="h-4 w-4 text-amber-400" />
          ) : (
            <Moon className="h-4 w-4 text-cyan-500" />
          ),
        action: () => {
          toggleTheme();
          onClose();
        },
      },
      {
        id: 'copy-email',
        group: 'Actions',
        label: copied ? 'Email Copied!' : `Copy Email (${PROFILE.email})`,
        hint: 'Clipboard',
        icon: copied ? (
          <Check className="h-4 w-4 text-emerald-500" />
        ) : (
          <Copy className="h-4 w-4 text-slate-400" />
        ),
        action: () => {
          navigator.clipboard?.writeText(PROFILE.email);
          setCopied(true);
          setTimeout(() => {
            setCopied(false);
            onClose();
          }, 700);
        },
      },
      {
        id: 'open-github',
        group: 'Social',
        label: 'Open GitHub Profile',
        hint: '@saibadgujar69',
        icon: <Github className="h-4 w-4 text-slate-400" />,
        action: () => {
          window.open(PROFILE.github, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'open-linkedin',
        group: 'Social',
        label: 'Open LinkedIn Profile',
        hint: 'sai-badgujar-b77a852b7',
        icon: <Linkedin className="h-4 w-4 text-cyan-500" />,
        action: () => {
          window.open(PROFILE.linkedin, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'send-email',
        group: 'Social',
        label: 'Compose Email to Sai',
        hint: 'mailto',
        icon: <Mail className="h-4 w-4 text-emerald-500" />,
        action: () => {
          window.location.href = `mailto:${PROFILE.email}`;
          onClose();
        },
      },
    ];

    return [...navCommands, ...projectCommands, ...credentialCommands, ...quickActions];
  }, [theme, toggleTheme, onClose, copied]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        (item.hint && item.hint.toLowerCase().includes(q))
    );
  }, [items, query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [open]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[selectedIndex]) {
        e.preventDefault();
        filtered[selectedIndex].action();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, filtered, selectedIndex, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/60 px-4 pt-[12vh] backdrop-blur-md"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Quick navigation command palette"
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ type: 'spring', stiffness: 400, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700/80 dark:bg-[#0D1320]"
          >
            <div className="flex items-center gap-3 border-b border-slate-200 px-4 py-3.5 dark:border-slate-800">
              <Search className="h-4 w-4 text-emerald-500" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search sections, projects, patent, or actions..."
                className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none dark:text-slate-100 dark:placeholder:text-slate-500"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[56vh] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="py-10 text-center font-mono text-xs text-slate-500">
                  No matching commands for &ldquo;{query}&rdquo;
                </div>
              ) : (
                filtered.map((item, index) => {
                  const isSelected = index === selectedIndex;
                  const showGroup = index === 0 || filtered[index - 1].group !== item.group;
                  return (
                    <div key={item.id}>
                      {showGroup && (
                        <div className="px-3 pt-2.5 pb-1 font-mono text-[10px] font-semibold tracking-wider text-slate-400 uppercase dark:text-slate-500">
                          {item.group}
                        </div>
                      )}
                      <button
                        type="button"
                        onMouseEnter={() => setSelectedIndex(index)}
                        onClick={item.action}
                        className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${
                          isSelected
                            ? 'bg-emerald-500/12 text-slate-900 dark:bg-emerald-500/15 dark:text-white'
                            : 'text-slate-700 hover:bg-slate-100/80 dark:text-slate-300 dark:hover:bg-slate-800/50'
                        }`}
                      >
                        <span className="flex min-w-0 items-center gap-3">
                          {item.icon}
                          <span className="truncate font-medium">{item.label}</span>
                        </span>
                        <span className="flex shrink-0 items-center gap-1 font-mono text-[11px] text-slate-400">
                          {item.hint}
                          {item.hint?.includes('↗') ? null : (
                            <ArrowUpRight className="h-3 w-3 opacity-60" />
                          )}
                        </span>
                      </button>
                    </div>
                  );
                })
              )}
            </div>

            <div className="flex items-center justify-between border-t border-slate-200 bg-slate-50/80 px-4 py-2 font-mono text-[11px] text-slate-500 dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-400">
              <span>↑↓ Navigate · ↵ Select</span>
              <span>ESC Close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
