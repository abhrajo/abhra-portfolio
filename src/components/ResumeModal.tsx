import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Printer, X } from 'lucide-react';
import { CERTIFICATIONS, EXPERIENCE, PROFILE, SKILL_GROUPS } from '../data/portfolio';
import { ProfileAvatar } from './ProfileAvatar';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

/**
 * Clean, formatted visual Resume viewer with Print / Save as PDF support.
 */
export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/60 p-3 backdrop-blur-md sm:p-6 dark:bg-slate-950/85 print:static print:bg-white print:p-0"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 text-slate-900 shadow-2xl sm:p-10 dark:border-slate-700/80 dark:bg-[#0b101b] dark:text-slate-100 print:max-h-none print:border-0 print:bg-white print:p-0 print:text-slate-900 print:shadow-none"
          >
            {/* Actions Bar */}
            <div className="mb-6 flex items-center justify-between border-b border-slate-200 pb-4 dark:border-slate-800 print:hidden">
              <span className="font-mono text-xs text-sky-700 dark:text-sky-300">Formatted Resume View</span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-sky-500/35 bg-sky-500/12 px-3.5 py-1.5 text-xs font-semibold text-sky-700 transition hover:bg-sky-500/20 dark:border-sky-400/35 dark:bg-sky-400/15 dark:text-sky-100 dark:hover:bg-sky-400/25"
                >
                  <Printer className="h-3.5 w-3.5" />
                  Print / Save PDF
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-xl border border-slate-300 text-slate-600 hover:border-sky-500/50 hover:text-slate-900 dark:border-slate-700 dark:text-slate-300 dark:hover:border-sky-400/50 dark:hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Resume Header */}
            <div className="border-b border-slate-200 pb-5 dark:border-slate-800 print:border-slate-300">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <div className="h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-sky-500/35 dark:border-sky-400/35">
                  <ProfileAvatar className="h-full w-full" textClassName="text-lg" />
                </div>
                <div>
                  <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white print:text-slate-900">
                    {PROFILE.fullName.toUpperCase()}
                  </h2>
                  <p className="mt-1.5 font-mono text-xs text-slate-600 dark:text-slate-300 print:text-slate-700">
                    {PROFILE.location} &nbsp;|&nbsp; {PROFILE.email} &nbsp;|&nbsp; {PROFILE.secondaryEmail}{' '}
                    &nbsp;|&nbsp; {PROFILE.phone} &nbsp;|&nbsp; {PROFILE.linkedinLabel} &nbsp;|&nbsp;{' '}
                    {PROFILE.githubLabel}
                  </p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300 print:text-slate-800">
                {PROFILE.summary}
              </p>
            </div>

            {/* Core Competencies */}
            <div className="mt-6 border-b border-slate-200 pb-5 dark:border-slate-800 print:border-slate-300">
              <h3 className="font-display text-sm font-bold tracking-wider text-sky-700 uppercase dark:text-sky-300 print:text-slate-900">
                Core Competencies
              </h3>
              <div className="mt-3 space-y-1.5 text-sm">
                {SKILL_GROUPS.map((group) => (
                  <div key={group.category}>
                    <span className="font-semibold text-slate-900 dark:text-slate-100 print:text-slate-900">
                      {group.category}:{' '}
                    </span>
                    <span className="text-slate-700 dark:text-slate-300 print:text-slate-700">
                      {group.items.join(', ')}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Experience */}
            <div className="mt-6 border-b border-slate-200 pb-5 dark:border-slate-800 print:border-slate-300">
              <h3 className="font-display text-sm font-bold tracking-wider text-sky-700 uppercase dark:text-sky-300 print:text-slate-900">
                Professional Experience
              </h3>
              <div className="mt-4 space-y-5">
                {EXPERIENCE.map((exp) => (
                  <div key={`${exp.company}-${exp.period}`}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="font-display text-base font-bold text-slate-900 dark:text-slate-100 print:text-slate-900">
                        {exp.role}
                      </h4>
                      <span className="font-mono text-xs text-slate-500 dark:text-slate-400 print:text-slate-600">
                        {exp.period}
                      </span>
                    </div>
                    <div className="text-xs font-medium italic text-emerald-700 dark:text-emerald-300 print:text-slate-700">
                      {exp.company} | {exp.location}
                    </div>
                    <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm text-slate-700 dark:text-slate-300 print:text-slate-800">
                      {exp.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <div className="mt-6">
              <h3 className="font-display text-sm font-bold tracking-wider text-sky-700 uppercase dark:text-sky-300 print:text-slate-900">
                Certifications
              </h3>
              <div className="mt-3 space-y-2 text-sm">
                {CERTIFICATIONS.map((cert) => (
                  <div key={cert.title}>
                    <span className="font-semibold text-slate-900 dark:text-slate-100 print:text-slate-900">
                      {cert.title}
                    </span>
                    <span className="text-xs text-slate-600 dark:text-slate-300 print:text-slate-700">
                      {' '}
                      — {cert.badges.join(', ')}
                      {cert.year ? ` (${cert.year})` : ''}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
