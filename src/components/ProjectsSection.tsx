import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, FolderCheck, X } from 'lucide-react';
import { WORK_HIGHLIGHTS, type WorkFilter, type WorkHighlight } from '../data/portfolio';
import { SpotlightCard } from './SpotlightCard';

const FILTERS: WorkFilter[] = ['All', 'Tricentis Tosca', 'Playwright Python', 'AI & MCP'];

/**
 * Filterable visual showcase of key initiatives & resume achievements.
 */
export function ProjectsSection() {
  const [filter, setFilter] = useState<WorkFilter>('All');
  const [selectedWork, setSelectedWork] = useState<WorkHighlight | null>(null);

  useEffect(() => {
    if (!selectedWork) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedWork(null);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedWork]);

  const visibleItems =
    filter === 'All' ? WORK_HIGHLIGHTS : WORK_HIGHLIGHTS.filter((item) => item.category === filter);

  return (
    <section id="highlights" className="relative z-10 mx-auto max-w-7xl px-4 py-20 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.08 }}
        transition={{ duration: 0.55 }}
        className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
      >
        <div className="max-w-2xl">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-1 font-mono text-xs text-sky-700 dark:border-sky-400/25 dark:bg-sky-400/10 dark:text-sky-300">
            <FolderCheck className="h-3.5 w-3.5" />
            KEY WORK &amp; INITIATIVES
          </div>
          <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-50">
            Selected initiatives &amp; <span className="accent-gradient-text">delivery impact</span>
          </h2>
        </div>

        <div className="flex flex-wrap gap-1.5 rounded-2xl border border-slate-200 bg-white/80 p-1.5 shadow-xs dark:border-slate-800/90 dark:bg-slate-950/75">
          {FILTERS.map((category) => {
            const isActive = filter === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setFilter(category)}
                className={`relative min-h-[36px] cursor-pointer rounded-xl px-3 py-1.5 text-xs font-medium transition-colors sm:px-3.5 sm:py-2 ${
                  isActive
                    ? 'text-sky-700 dark:text-sky-100'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="work-filter-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-xl border border-sky-500/35 bg-sky-500/12 dark:border-sky-400/35 dark:bg-sky-400/15"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>
      </motion.div>

      <motion.div layout className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visibleItems.map((item) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.28 }}
            >
              <SpotlightCard
                onClick={() => setSelectedWork(item)}
                className="flex h-full flex-col justify-between p-6"
              >
                <div className="flex h-full flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full border border-sky-500/30 bg-sky-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-sky-700 dark:border-sky-400/25 dark:bg-sky-400/10 dark:text-sky-300">
                        {item.category}
                      </span>
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition group-hover:border-sky-500/40 group-hover:text-sky-600 dark:border-slate-800 dark:text-slate-400 dark:group-hover:border-sky-400/40 dark:group-hover:text-sky-300">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>

                    <div className="mt-3 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                      {item.company} · {item.period}
                    </div>
                    <h3 className="mt-1 font-display text-lg font-bold leading-snug text-slate-900 group-hover:text-sky-700 dark:text-slate-50 dark:group-hover:text-sky-200">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{item.tagline}</p>

                    <div className="mt-4 rounded-xl border border-emerald-500/25 bg-emerald-500/10 px-3 py-2 font-mono text-xs text-emerald-800 dark:border-emerald-400/20 dark:bg-emerald-400/8 dark:text-emerald-300">
                      {item.outcome}
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-1.5 border-t border-slate-200 pt-4 dark:border-slate-800/80">
                    {item.tools.slice(0, 4).map((tool) => (
                      <span
                        key={tool}
                        className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[10px] text-slate-700 dark:bg-slate-900/90 dark:text-slate-300"
                      >
                        {tool}
                      </span>
                    ))}
                    {item.tools.length > 4 && (
                      <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[10px] text-slate-500 dark:bg-slate-900/90 dark:text-slate-400">
                        +{item.tools.length - 4}
                      </span>
                    )}
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Work Highlight Detail Modal */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {selectedWork && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedWork(null)}
                className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-md dark:bg-slate-950/85"
              >
                <motion.div
                  initial={{ opacity: 0, y: 24, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 16, scale: 0.96 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                  onClick={(e) => e.stopPropagation()}
                  className="studio-card relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6 sm:p-8"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedWork(null)}
                    aria-label="Close highlight details"
                    className="absolute top-5 right-5 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-slate-300 text-slate-600 transition hover:border-sky-500/45 hover:text-slate-900 dark:border-slate-700/80 dark:text-slate-300 dark:hover:border-sky-400/40 dark:hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>

                  <div className="flex flex-wrap items-center gap-2 pr-10">
                    <span className="rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-1 font-mono text-xs font-medium text-sky-700 dark:border-sky-400/25 dark:bg-sky-400/10 dark:text-sky-300">
                      {selectedWork.category}
                    </span>
                    <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                      {selectedWork.company} · {selectedWork.period}
                    </span>
                  </div>
                  <h3 className="mt-4 pr-10 font-display text-2xl font-bold text-slate-900 dark:text-slate-50">
                    {selectedWork.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {selectedWork.description}
                  </p>

                  <div className="mt-5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 font-mono text-xs font-medium text-emerald-800 dark:border-emerald-400/25 dark:bg-emerald-400/10 dark:text-emerald-300">
                    Outcome: {selectedWork.outcome}
                  </div>

                  <div className="mt-6">
                    <div className="mb-2.5 font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Key Responsibilities &amp; Delivery
                    </div>
                    <ul className="space-y-2">
                      {selectedWork.responsibilities.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-200">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-200 pt-5 dark:border-slate-800/80">
                    {selectedWork.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-lg border border-sky-500/25 bg-sky-500/10 px-2.5 py-1 font-mono text-xs text-sky-800 dark:border-sky-400/20 dark:bg-sky-400/8 dark:text-sky-200"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </section>
  );
}
