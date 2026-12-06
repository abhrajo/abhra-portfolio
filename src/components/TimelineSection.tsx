import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Briefcase, CheckCircle2, MapPin } from 'lucide-react';
import { EXPERIENCE } from '../data/portfolio';

/**
 * Scroll-driven vertical timeline showcasing Abhrajyoti's full-time enterprise QA & Automation career.
 */
export function TimelineSection() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 65%'],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="experience" className="relative z-10 mx-auto max-w-5xl px-4 py-20 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.55 }}
        className="mb-14 text-center"
      >
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-1 font-mono text-xs text-sky-700 dark:border-sky-400/25 dark:bg-sky-400/10 dark:text-sky-300">
          <Briefcase className="h-3.5 w-3.5" />
          PROFESSIONAL EXPERIENCE
        </div>
        <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-50">
          Career timeline across <span className="accent-gradient-text">enterprise QA</span>
        </h2>
      </motion.div>

      <div ref={containerRef} className="relative pl-6 sm:pl-12">
        <div
          aria-hidden="true"
          className="absolute top-2 bottom-2 left-2.5 w-[2px] bg-slate-300 sm:left-5 dark:bg-slate-800"
        />
        <motion.div
          aria-hidden="true"
          style={{ scaleY: lineScaleY }}
          className="absolute top-2 bottom-2 left-2.5 w-[2px] origin-top bg-gradient-to-b from-sky-500 via-cyan-400 to-emerald-500 shadow-[0_0_14px_rgba(14,165,233,0.45)] sm:left-5 dark:from-sky-400 dark:via-cyan-300 dark:to-emerald-400 dark:shadow-[0_0_14px_rgba(56,189,248,0.75)]"
        />

        <div className="space-y-6 sm:space-y-8">
          {EXPERIENCE.map((entry, idx) => (
            <motion.div
              key={`${entry.company}-${entry.period}`}
              initial={{ opacity: 0, x: -14 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="relative"
            >
              <span className="absolute top-5 -left-[21px] flex h-4 w-4 items-center justify-center rounded-full border border-sky-500 bg-slate-50 shadow-[0_0_12px_rgba(14,165,233,0.45)] sm:top-6 sm:-left-[33px] dark:border-sky-300 dark:bg-[#070a12] dark:shadow-[0_0_16px_rgba(56,189,248,0.8)]">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400" />
              </span>

              <div className="studio-card rounded-2xl p-4 transition hover:border-sky-500/35 sm:p-6 dark:hover:border-sky-300/30">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-0.5 font-mono text-xs font-semibold text-sky-700 dark:border-sky-400/25 dark:bg-sky-400/10 dark:text-sky-300">
                    {entry.period}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-600 dark:text-slate-400">
                    <MapPin className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
                    {entry.location}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-xl font-bold text-slate-900 dark:text-slate-50">
                  {entry.role}
                </h3>
                <div className="mt-1 text-sm font-semibold text-emerald-700 dark:text-emerald-300">
                  {entry.company}
                </div>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{entry.summary}</p>

                <ul className="mt-4 space-y-2.5">
                  {entry.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300"
                    >
                      <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-sky-600 dark:text-sky-400" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-200 pt-4 dark:border-slate-800/80">
                  {entry.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-lg border border-slate-200 bg-slate-100/90 px-2.5 py-1 font-mono text-[11px] text-slate-700 dark:border-slate-800 dark:bg-slate-950/75 dark:text-slate-300"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
