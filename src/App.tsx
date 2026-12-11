import { useEffect, useRef, useState } from 'react';
import { motion, MotionConfig, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, Briefcase, FileText, Mail, MapPin, Phone } from 'lucide-react';
import { AmbientBackdrop } from './components/AmbientBackdrop';
import { AnimatedCounter } from './components/AnimatedCounter';
import { CredentialsSection } from './components/CredentialsSection';
import { MagneticButton } from './components/MagneticButton';
import { Navbar } from './components/Navbar';
import { ProfileAvatar } from './components/ProfileAvatar';
import { ProjectsSection } from './components/ProjectsSection';
import { ResumeModal } from './components/ResumeModal';
import { SkillsSection } from './components/SkillsSection';
import { TimelineSection } from './components/TimelineSection';
import { PROFILE, SNAPSHOT_METRICS } from './data/portfolio';

const HERO_REVEAL = {
  hidden: { opacity: 0, y: 18 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] as const },
  }),
};

type ThemeMode = 'dark' | 'light';

export function App() {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      return window.localStorage.getItem('portfolio-theme') === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });
  const [resumeOpen, setResumeOpen] = useState(false);

  const heroRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.15]);
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 36]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
      window.localStorage.setItem('portfolio-theme', theme);
    } catch {
      // ignore storage failure
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip bg-slate-50 text-slate-900 transition-colors duration-300 dark:bg-[#070a12] dark:text-slate-100">
        <AmbientBackdrop theme={theme} />
        <div aria-hidden="true" className="dot-grid-bg pointer-events-none fixed inset-0 z-0 opacity-45 dark:opacity-35 print:hidden" />

        <Navbar theme={theme} onToggleTheme={toggleTheme} onOpenResume={() => setResumeOpen(true)} />

        <main className="relative z-10 print:hidden">
          {/* MINIMAL FIRST LANDING VIEWPORT */}
          <section
            id="home"
            ref={heroRef}
            className="mx-auto flex min-h-[100svh] max-w-4xl flex-col items-center justify-center px-4 pt-24 pb-12 text-center sm:px-6"
          >
            <motion.div style={{ opacity: heroOpacity, y: heroY }} className="flex flex-col items-center">
              {/* Calm portrait with soft breathing halo */}
              <motion.div
                custom={0.05}
                initial="hidden"
                animate="visible"
                variants={HERO_REVEAL}
                className="relative mb-6"
              >
                <motion.div
                  aria-hidden="true"
                  animate={{ scale: [1, 1.07, 1], opacity: [0.38, 0.68, 0.38] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute -inset-2 rounded-full bg-gradient-to-tr from-sky-400/35 via-cyan-300/25 to-emerald-400/35 blur-md"
                />
                <div className="relative h-28 w-28 overflow-hidden rounded-full border-2 border-sky-500/45 shadow-xl sm:h-32 sm:w-32 dark:border-sky-300/45">
                  <ProfileAvatar className="h-full w-full" textClassName="text-3xl" />
                </div>
              </motion.div>

              <motion.div
                custom={0.12}
                initial="hidden"
                animate="visible"
                variants={HERO_REVEAL}
                className="mb-4 inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-slate-300/90 bg-white/80 px-3.5 py-1 font-mono text-[11px] text-slate-700 shadow-xs sm:text-xs dark:border-slate-700/80 dark:bg-slate-900/70 dark:text-slate-300"
              >
                <MapPin className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>{PROFILE.location}</span>
                <span className="hidden text-slate-400 sm:inline dark:text-slate-600">·</span>
                <span className="text-emerald-700 dark:text-emerald-300">{PROFILE.workPreference}</span>
              </motion.div>

              <motion.h1
                custom={0.2}
                initial="hidden"
                animate="visible"
                variants={HERO_REVEAL}
                className="font-display text-4xl font-bold tracking-tight text-slate-900 sm:text-6xl dark:text-slate-50"
              >
                {PROFILE.fullName}
              </motion.h1>

              <motion.p
                custom={0.26}
                initial="hidden"
                animate="visible"
                variants={HERO_REVEAL}
                className="mt-2 font-display text-xl font-semibold sm:text-2xl"
              >
                <span className="accent-gradient-text">{PROFILE.title}</span>
              </motion.p>

              <motion.p
                custom={0.32}
                initial="hidden"
                animate="visible"
                variants={HERO_REVEAL}
                className="mt-4 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300/90"
              >
                7 years building resilient{' '}
                <span className="font-medium text-sky-700 dark:text-sky-200">Tricentis TOSCA</span> &amp;{' '}
                <span className="font-medium text-sky-700 dark:text-sky-200">Playwright-Python</span>{' '}
                automation—accelerated with{' '}
                <span className="font-medium text-emerald-700 dark:text-emerald-300">AI &amp; MCP</span>.
              </motion.p>

              <motion.div
                custom={0.38}
                initial="hidden"
                animate="visible"
                variants={HERO_REVEAL}
                className="mt-8 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row sm:gap-4"
              >
                <MagneticButton onClick={() => setResumeOpen(true)} variant="primary" className="w-full sm:w-auto">
                  <FileText className="h-4 w-4" />
                  View Resume
                </MagneticButton>
                <MagneticButton href="#about" variant="secondary" className="w-full sm:w-auto">
                  Explore Profile
                  <ArrowDown className="h-4 w-4" />
                </MagneticButton>
              </motion.div>
            </motion.div>

            {/* Subtle scroll cue */}
            <motion.a
              href="#about"
              aria-label="Scroll to About section"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, y: [0, 6, 0] }}
              transition={{
                opacity: { delay: 0.7, duration: 0.5 },
                y: { delay: 0.7, duration: 2, repeat: Infinity, ease: 'easeInOut' },
              }}
              className="mt-12 inline-flex flex-col items-center gap-1.5 font-mono text-[11px] text-slate-500 transition hover:text-sky-600 sm:mt-16 dark:hover:text-sky-300"
            >
              <span>Scroll to explore</span>
              <ArrowDown className="h-3.5 w-3.5" />
            </motion.a>
          </section>

          {/* SCROLL REVEAL 1: ABOUT & CAREER SNAPSHOT */}
          <section id="about" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="studio-card rounded-3xl p-6 sm:p-10"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-5 dark:border-slate-800/80">
                <div className="inline-flex items-center gap-2 font-mono text-xs text-sky-700 dark:text-sky-300">
                  <Briefcase className="h-3.5 w-3.5" />
                  ABOUT ME
                </div>
                <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] font-medium text-emerald-700 dark:border-emerald-400/25 dark:bg-emerald-400/10 dark:text-emerald-300">
                  Automation Engineer · Tata Consultancy Services
                </span>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-slate-700 sm:text-lg sm:leading-relaxed dark:text-slate-300">
                {PROFILE.summary}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-slate-200 pt-5 font-mono text-xs text-slate-600 dark:border-slate-800/80 dark:text-slate-400">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-1.5 text-slate-800 transition hover:text-sky-600 dark:text-slate-200 dark:hover:text-sky-300"
                >
                  <Mail className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
                  {PROFILE.email}
                </a>
                <a
                  href={`mailto:${PROFILE.secondaryEmail}`}
                  className="inline-flex items-center gap-1.5 text-slate-800 transition hover:text-sky-600 dark:text-slate-200 dark:hover:text-sky-300"
                >
                  <Mail className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                  {PROFILE.secondaryEmail}
                </a>
                <span className="inline-flex items-center gap-1.5 text-slate-700 dark:text-slate-300">
                  <Phone className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
                  {PROFILE.phone}
                </span>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-slate-700 transition hover:text-sky-600 dark:text-slate-300 dark:hover:text-sky-300"
                >
                  {PROFILE.linkedinLabel}
                </a>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-slate-700 transition hover:text-sky-600 dark:text-slate-300 dark:hover:text-sky-300"
                >
                  {PROFILE.githubLabel}
                </a>
              </div>
            </motion.div>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
              {SNAPSHOT_METRICS.map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="studio-card rounded-2xl p-4 transition hover:border-sky-500/35 sm:p-5 dark:hover:border-sky-300/30"
                >
                  <div className="font-display text-2xl font-bold text-slate-900 sm:text-3xl dark:text-slate-50">
                    <AnimatedCounter
                      value={stat.value}
                      suffix={stat.suffix}
                      formatCommas={stat.formatCommas}
                    />
                  </div>
                  <div className="mt-1 text-xs font-medium text-sky-700 sm:text-sm dark:text-sky-200">{stat.label}</div>
                  <div className="mt-0.5 font-mono text-[10px] text-slate-500 sm:text-[11px] dark:text-slate-400">
                    {stat.detail}
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          {/* SCROLL REVEAL 2: SKILLS & CORE COMPETENCIES */}
          <SkillsSection />

          {/* SCROLL REVEAL 3: PROFESSIONAL EXPERIENCE TIMELINE */}
          <TimelineSection />

          {/* SCROLL REVEAL 4: KEY WORK HIGHLIGHTS */}
          <ProjectsSection />

          {/* SCROLL REVEAL 5: CERTIFICATIONS */}
          <CredentialsSection />
        </main>

        {/* PERSONAL FOOTER */}
        <footer className="relative z-10 border-t border-slate-200/80 bg-white/75 py-10 backdrop-blur-md dark:border-slate-800/80 dark:bg-[#05070e]/90 print:hidden">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-center text-xs text-slate-600 md:flex-row md:px-6 md:text-left dark:text-slate-400">
            <div className="font-mono">
              <span className="font-semibold text-slate-900 dark:text-slate-200">{PROFILE.fullName}</span>
              <span className="mx-2 text-slate-400 dark:text-slate-600">·</span>
              <span>{PROFILE.location}</span>
              <span className="mx-2 text-slate-400 dark:text-slate-600">·</span>
              <span>{PROFILE.phone}</span>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 font-mono text-[11px] text-slate-600 dark:text-slate-400">
              <a href={`mailto:${PROFILE.email}`} className="transition hover:text-sky-600 dark:hover:text-sky-300">
                {PROFILE.email}
              </a>
              <span className="hidden text-slate-300 sm:inline dark:text-slate-700">·</span>
              <a
                href={`mailto:${PROFILE.secondaryEmail}`}
                className="transition hover:text-sky-600 dark:hover:text-sky-300"
              >
                {PROFILE.secondaryEmail}
              </a>
              <span className="hidden text-slate-300 sm:inline dark:text-slate-700">·</span>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-sky-600 dark:hover:text-sky-300"
              >
                LinkedIn
              </a>
              <span className="hidden text-slate-300 sm:inline dark:text-slate-700">·</span>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-sky-600 dark:hover:text-sky-300"
              >
                GitHub
              </a>
            </div>
          </div>
        </footer>

        <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
      </div>
    </MotionConfig>
  );
}

export default App;
