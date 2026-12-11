import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  Phone,
  Send,
  Sparkles,
} from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/portfolio';
import { MagneticButton } from './MagneticButton';
import { SpotlightCard } from './SpotlightCard';

export function ContactFooter() {
  const [copied, setCopied] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});
  const [submitted, setSubmitted] = useState(false);

  const triggerToast = (msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => {
      setToastMsg((curr) => (curr === msg ? null : curr));
    }, 3200);
  };

  const handleCopyEmail = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      triggerToast(`Copied ${PROFILE.email} to clipboard`);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      triggerToast(`Email: ${PROFILE.email}`);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: typeof errors = {};
    if (formState.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (formState.message.trim().length < 10) {
      nextErrors.message = 'Please share a brief message (at least 10 characters).';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitted(true);
    triggerToast('Message prepared! Opening your mail client or connect directly anytime.');

    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${formState.name.trim()}`
    );
    const body = encodeURIComponent(
      `Hi Sai,\n\n${formState.message.trim()}\n\n— ${formState.name.trim()} (${formState.email.trim()})`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <section id="contact" className="relative py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SpotlightCard
            accent="emerald"
            className="overflow-hidden p-6 sm:p-10 lg:p-12"
          >
            {/* Subtle top accent glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 right-1/4 h-56 w-80 rounded-full bg-emerald-500/15 blur-3xl"
            />

            <div className="grid gap-10 lg:grid-cols-12">
              {/* Left Column: Headline + Direct Redirect Action Cards */}
              <div className="lg:col-span-6">
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs font-medium text-emerald-700 dark:border-emerald-400/25 dark:text-emerald-300">
                  <Sparkles className="h-3.5 w-3.5" />
                  06 // CONTACT &amp; COLLABORATION
                </div>

                <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
                  Let&apos;s Build Something Impactful
                </h2>
                <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                  Looking for an AI/ML Engineer, Data Analyst, or Computer Vision collaborator?
                  Reach out directly via any channel below or send a quick note.
                </p>

                {/* Direct Redirect Action Cards */}
                <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {/* Email Card with Copy Button */}
                  <div className="group relative flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-slate-50/85 p-4 transition-all hover:-translate-y-0.5 hover:border-emerald-500/50 sm:col-span-2 dark:border-slate-800 dark:bg-slate-900/70">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="flex min-w-0 items-center gap-3"
                      >
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                          <Mail className="h-5 w-5" />
                        </span>
                        <div className="min-w-0">
                          <div className="font-mono text-[10px] tracking-wider text-slate-500 uppercase dark:text-slate-400">
                            Direct Email
                          </div>
                          <div className="truncate font-mono text-sm font-semibold text-slate-900 transition-colors group-hover:text-emerald-700 dark:text-white dark:group-hover:text-emerald-300">
                            {PROFILE.email}
                          </div>
                        </div>
                      </a>

                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 font-mono text-xs font-medium text-slate-700 transition-colors hover:border-emerald-500/50 hover:text-emerald-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:text-emerald-300"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-500" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            Copy Email
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* LinkedIn Card */}
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-3 rounded-2xl border border-slate-200/90 bg-slate-50/85 p-4 transition-all hover:-translate-y-0.5 hover:border-cyan-500/50 dark:border-slate-800 dark:bg-slate-900/70"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-600 dark:text-cyan-400">
                        <Linkedin className="h-5 w-5" />
                      </span>
                      <div className="min-w-0">
                        <div className="font-mono text-[10px] tracking-wider text-slate-500 uppercase dark:text-slate-400">
                          LinkedIn
                        </div>
                        <div className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                          in/sai-badgujar-b77a852b7
                        </div>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan-500" />
                  </a>

                  {/* GitHub Card */}
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-3 rounded-2xl border border-slate-200/90 bg-slate-50/85 p-4 transition-all hover:-translate-y-0.5 hover:border-emerald-500/50 dark:border-slate-800 dark:bg-slate-900/70"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-900/10 text-slate-800 dark:bg-white/10 dark:text-slate-100">
                        <Github className="h-5 w-5" />
                      </span>
                      <div className="min-w-0">
                        <div className="font-mono text-[10px] tracking-wider text-slate-500 uppercase dark:text-slate-400">
                          GitHub
                        </div>
                        <div className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                          @saibadgujar69
                        </div>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-emerald-500" />
                  </a>

                  {/* Phone Card */}
                  <a
                    href={PROFILE.phoneHref}
                    className="group flex items-center justify-between gap-3 rounded-2xl border border-slate-200/90 bg-slate-50/85 p-4 transition-all hover:-translate-y-0.5 hover:border-amber-500/50 sm:col-span-2 dark:border-slate-800 dark:bg-slate-900/70"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/15 text-amber-600 dark:text-amber-400">
                        <Phone className="h-5 w-5" />
                      </span>
                      <div>
                        <div className="font-mono text-[10px] tracking-wider text-slate-500 uppercase dark:text-slate-400">
                          Phone
                        </div>
                        <div className="font-mono text-sm font-semibold text-slate-900 dark:text-white">
                          {PROFILE.phone}
                        </div>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-amber-500" />
                  </a>
                </div>
              </div>

              {/* Right Column: Interactive Contact Form */}
              <div className="lg:col-span-6">
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="rounded-2xl border border-slate-200/90 bg-slate-50/80 p-5 sm:p-6 dark:border-slate-800 dark:bg-[#090D16]/85"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                      Send a Quick Message
                    </h3>
                    <span className="font-mono text-[11px] text-emerald-600 dark:text-emerald-400">
                      Response &lt; 24h
                    </span>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block font-mono text-xs font-medium text-slate-700 dark:text-slate-300"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={formState.name}
                        onChange={(e) => {
                          setFormState((s) => ({ ...s, name: e.target.value }));
                          if (errors.name) setErrors((err) => ({ ...err, name: undefined }));
                        }}
                        placeholder="e.g., Ananya Sharma"
                        className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-emerald-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900/90 dark:text-white dark:placeholder:text-slate-500"
                      />
                      {errors.name && (
                        <p className="mt-1 font-mono text-[11px] text-rose-500">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1.5 block font-mono text-xs font-medium text-slate-700 dark:text-slate-300"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={formState.email}
                        onChange={(e) => {
                          setFormState((s) => ({ ...s, email: e.target.value }));
                          if (errors.email) setErrors((err) => ({ ...err, email: undefined }));
                        }}
                        placeholder="you@company.com"
                        className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-emerald-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900/90 dark:text-white dark:placeholder:text-slate-500"
                      />
                      {errors.email && (
                        <p className="mt-1 font-mono text-[11px] text-rose-500">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="mb-1.5 block font-mono text-xs font-medium text-slate-700 dark:text-slate-300"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={formState.message}
                        onChange={(e) => {
                          setFormState((s) => ({ ...s, message: e.target.value }));
                          if (errors.message)
                            setErrors((err) => ({ ...err, message: undefined }));
                        }}
                        placeholder="Tell me about the role, project, or collaboration..."
                        className="w-full resize-none rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-emerald-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900/90 dark:text-white dark:placeholder:text-slate-500"
                      />
                      {errors.message && (
                        <p className="mt-1 font-mono text-[11px] text-rose-500">
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                      <MagneticButton
                        type="submit"
                        className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_28px_-10px_rgba(16,185,129,0.65)] transition-all hover:bg-emerald-500 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400"
                      >
                        <Send className="h-4 w-4" />
                        Send Message
                      </MagneticButton>

                      {submitted && (
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-emerald-600 dark:text-emerald-400">
                          <Check className="h-4 w-4" />
                          Ready to send!
                        </span>
                      )}
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </SpotlightCard>
        </div>
      </section>

      {/* Minimal Footer */}
      <footer className="border-t border-slate-200/80 py-10 dark:border-slate-800/80">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <img
              src={PROFILE.photoUrl}
              alt={PROFILE.name}
              className="h-7 w-7 rounded-full object-cover object-top ring-2 ring-emerald-500/40"
            />
            <span className="font-mono text-xs text-slate-600 dark:text-slate-400">
              © 2026 {PROFILE.name}. Crafted with precision.
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-medium text-slate-600 dark:text-slate-400">
            {NAV_ITEMS.filter((n) => n.id !== 'hero').map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="transition-colors hover:text-emerald-600 dark:hover:text-emerald-300"
              >
                {item.label}
              </a>
            ))}
          </div>

          <motion.button
            type="button"
            onClick={scrollToTop}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 420, damping: 22 }}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 font-mono text-xs font-medium text-slate-700 shadow-sm transition-colors hover:border-emerald-500/50 hover:text-emerald-700 dark:border-slate-800 dark:bg-[#0F141F] dark:text-slate-200 dark:hover:text-emerald-300"
          >
            Back to Top
            <ArrowUp className="h-3.5 w-3.5" />
          </motion.button>
        </div>
      </footer>

      {/* Animated Toast Notification */}
      <AnimatePresence>
        {toastMsg && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            className="fixed right-4 bottom-5 z-50 flex items-center gap-2.5 rounded-xl border border-emerald-500/35 bg-slate-950/92 px-4 py-3 font-mono text-xs text-emerald-200 shadow-2xl backdrop-blur-xl"
          >
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
              <Check className="h-3.5 w-3.5" />
            </span>
            {toastMsg}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
