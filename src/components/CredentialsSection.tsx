import { motion } from 'framer-motion';
import { Award, ShieldCheck } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolio';
import { SpotlightCard } from './SpotlightCard';

/**
 * Verified Certifications (Tricentis 6X, GenAI, Harvard HMM, Google, Jira).
 */
export function CredentialsSection() {
  return (
    <section id="credentials" className="relative z-10 mx-auto max-w-7xl px-4 py-20 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.55 }}
        className="mb-10 max-w-2xl"
      >
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs text-emerald-700 dark:border-emerald-400/25 dark:bg-emerald-400/10 dark:text-emerald-300">
          <Award className="h-3.5 w-3.5" />
          CERTIFICATIONS
        </div>
        <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-50">
          Verified <span className="accent-gradient-text">credentials</span>
        </h2>
      </motion.div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {CERTIFICATIONS.map((cert, idx) => (
          <motion.div
            key={cert.title}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.45, delay: idx * 0.06 }}
            className={idx === 0 ? 'sm:col-span-2 lg:col-span-2' : ''}
          >
            <SpotlightCard glowColor="rgba(16, 185, 129, 0.14)" className="h-full p-5">
              <div className="flex h-full flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:border-emerald-400/30 dark:bg-emerald-400/12 dark:text-emerald-300">
                      <ShieldCheck className="h-4 w-4" />
                    </span>
                    {cert.year && (
                      <span className="rounded-full border border-slate-200 bg-slate-100 px-2.5 py-0.5 font-mono text-[11px] text-slate-700 dark:border-slate-700/80 dark:bg-slate-900/80 dark:text-slate-300">
                        {cert.year}
                      </span>
                    )}
                  </div>

                  <div className="mt-4 font-mono text-[11px] text-sky-700 dark:text-sky-300">{cert.issuer}</div>
                  <h3 className="mt-1 font-display text-base font-bold text-slate-900 dark:text-slate-50">
                    {cert.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">{cert.detail}</p>
                  {cert.credentialId && (
                    <p className="mt-2 font-mono text-[10px] text-slate-500">ID: {cert.credentialId}</p>
                  )}
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {cert.badges.map((badge) => (
                    <span
                      key={badge}
                      className="rounded-lg border border-sky-500/25 bg-sky-500/10 px-2 py-1 font-mono text-[11px] font-medium text-sky-800 dark:border-sky-400/20 dark:bg-sky-400/8 dark:text-sky-200"
                    >
                      {badge}
                    </span>
                  ))}
                </div>
              </div>
            </SpotlightCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
