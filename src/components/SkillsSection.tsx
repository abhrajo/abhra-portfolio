import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, Bot, Code2, Cpu, Layers, ShieldCheck, Wrench } from 'lucide-react';
import { CORE_PILLARS, LINKEDIN_ASSESSMENTS, SKILL_GROUPS, type SkillCategory } from '../data/portfolio';
import { SpotlightCard } from './SpotlightCard';

const CATEGORIES: SkillCategory[] = [
  'All',
  'Automation & Tools',
  'Languages',
  'Testing Methodologies',
  'Platforms & Domains',
  'Test Management & AI',
];

const ICON_BY_CATEGORY: Record<Exclude<SkillCategory, 'All'>, typeof Wrench> = {
  'Automation & Tools': Wrench,
  Languages: Code2,
  'Testing Methodologies': ShieldCheck,
  'Platforms & Domains': Layers,
  'Test Management & AI': Bot,
};

const ACCENT_CLASSES = {
  sky: 'border-sky-500/30 bg-sky-500/10 text-sky-800 dark:border-sky-400/25 dark:bg-sky-400/10 dark:text-sky-200',
  cyan: 'border-cyan-500/30 bg-cyan-500/10 text-cyan-800 dark:border-cyan-400/25 dark:bg-cyan-400/10 dark:text-cyan-200',
  emerald:
    'border-emerald-500/30 bg-emerald-500/10 text-emerald-800 dark:border-emerald-400/25 dark:bg-emerald-400/10 dark:text-emerald-200',
  indigo:
    'border-indigo-500/30 bg-indigo-500/10 text-indigo-800 dark:border-indigo-400/25 dark:bg-indigo-400/10 dark:text-indigo-200',
  amber:
    'border-amber-500/35 bg-amber-500/10 text-amber-800 dark:border-amber-400/25 dark:bg-amber-400/10 dark:text-amber-200',
};

/**
 * Interactive Visual Skills & Core Competency Explorer from Abhrajyoti's resume & LinkedIn profile.
 */
export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<SkillCategory>('All');

  const visibleGroups =
    selectedCategory === 'All'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((group) => group.category === selectedCategory);

  return (
    <section id="skills" className="relative z-10 mx-auto max-w-7xl px-4 py-20 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.55 }}
        className="mb-10 max-w-2xl"
      >
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-1 font-mono text-xs text-sky-700 dark:border-sky-400/25 dark:bg-sky-400/10 dark:text-sky-300">
          <Cpu className="h-3.5 w-3.5" />
          CORE COMPETENCIES
        </div>
        <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-50">
          What I specialize in &amp; <span className="accent-gradient-text">technical stack</span>
        </h2>
        <p className="mt-3 text-base text-slate-600 dark:text-slate-400">
          6X Tricentis TOSCA Certified with deep experience in Playwright-Python, Salesforce CPQ, martech
          integrations, Prompt Engineering, and Model Context Protocol (MCP).
        </p>
      </motion.div>

      <div className="mb-12 grid gap-5 lg:grid-cols-3">
        {CORE_PILLARS.map((pillar, idx) => (
          <motion.div
            key={pillar.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.45, delay: idx * 0.08 }}
          >
            <SpotlightCard className="h-full p-6">
              <div className="flex h-full flex-col justify-between">
                <div>
                  <div className="font-mono text-xs text-sky-700 dark:text-sky-300">{pillar.subtitle}</div>
                  <h3 className="mt-2 font-display text-xl font-bold text-slate-900 dark:text-slate-50">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {pillar.description}
                  </p>
                </div>
                <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-200 pt-4 dark:border-slate-800/80">
                  {pillar.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-slate-200 bg-slate-100/90 px-2.5 py-1 font-mono text-[11px] text-slate-700 dark:border-slate-800 dark:bg-slate-950/80 dark:text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </SpotlightCard>
          </motion.div>
        ))}
      </div>

      {/* Filterable Skills Matrix */}
      <div className="mb-6 flex flex-wrap gap-1.5 rounded-2xl border border-slate-200 bg-white/80 p-1.5 shadow-xs dark:border-slate-800/90 dark:bg-slate-950/75">
        {CATEGORIES.map((category) => {
          const isActive = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`relative min-h-[36px] cursor-pointer rounded-xl px-3 py-1.5 text-xs font-medium transition-colors sm:px-3.5 sm:py-2 ${
                isActive
                  ? 'text-sky-700 dark:text-sky-100'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="skill-filter-pill"
                  transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                  className="absolute inset-0 rounded-xl border border-sky-500/35 bg-sky-500/12 dark:border-sky-400/35 dark:bg-sky-400/15"
                />
              )}
              <span className="relative z-10">{category}</span>
            </button>
          );
        })}
      </div>

      <motion.div layout className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visibleGroups.map((group) => {
            const Icon = ICON_BY_CATEGORY[group.category];
            const pillStyle = ACCENT_CLASSES[group.accent];

            return (
              <motion.div
                key={group.category}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
                className={
                  group.category === 'Platforms & Domains' && selectedCategory === 'All'
                    ? 'md:col-span-2 lg:col-span-2'
                    : ''
                }
              >
                <SpotlightCard className="h-full p-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-500/25 bg-sky-500/10 text-sky-700 dark:border-sky-400/25 dark:bg-sky-400/10 dark:text-sky-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold text-slate-900 dark:text-slate-50">
                        {group.category}
                      </h3>
                      <p className="text-xs text-slate-600 dark:text-slate-400">{group.description}</p>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <motion.span
                        key={item}
                        whileHover={{ y: -2, scale: 1.03 }}
                        transition={{ type: 'spring', stiffness: 400, damping: 24 }}
                        className={`rounded-xl border px-3 py-1.5 font-mono text-xs font-medium ${pillStyle}`}
                      >
                        {item}
                      </motion.span>
                    ))}
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {/* LinkedIn Skill Assessments */}
      <div className="studio-card mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl px-5 py-3.5">
        <div className="flex items-center gap-2 font-mono text-xs text-slate-700 dark:text-slate-300">
          <Award className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
          <span>Verified LinkedIn Skill Assessments Passed:</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {LINKEDIN_ASSESSMENTS.map((badge) => (
            <span
              key={badge}
              className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-xs font-medium text-emerald-700 dark:border-emerald-400/25 dark:bg-emerald-400/10 dark:text-emerald-300"
            >
              ✓ {badge}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
