import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { FileText, Mail, Menu, Moon, Sun, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { ProfileAvatar } from './ProfileAvatar';

interface NavbarProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onOpenResume: () => void;
}

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'highlights', label: 'Work' },
  { id: 'credentials', label: 'Credentials' },
];

/**
 * Clean personal navigation header with scroll-progress bar, Sun/Moon theme toggle, and Resume trigger.
 */
export function Navbar({ theme, onToggleTheme, onOpenResume }: NavbarProps) {
  const [activeId, setActiveId] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null,
    );

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: '-38% 0px -52% 0px' },
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (id: string) => {
    setActiveId(id);
    setMobileOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const isDark = theme === 'dark';

  return (
    <header className="fixed inset-x-0 top-0 z-50 print:hidden">
      <motion.div
        style={{ scaleX }}
        className="h-[2px] origin-left bg-gradient-to-r from-sky-500 via-cyan-400 to-emerald-500 dark:from-sky-400 dark:via-cyan-300 dark:to-emerald-400"
      />

      <div className="mx-auto max-w-7xl px-4 pt-3 sm:px-6">
        <nav className="studio-card flex items-center justify-between rounded-2xl px-4 py-2.5 sm:px-5">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home');
            }}
            className="flex items-center gap-3 text-left"
          >
            <div className="h-9 w-9 overflow-hidden rounded-xl border border-sky-500/40 bg-slate-200 dark:border-sky-400/40 dark:bg-slate-900">
              <ProfileAvatar className="h-full w-full" textClassName="text-xs" />
            </div>
            <div>
              <div className="font-display text-sm font-bold tracking-tight text-slate-900 dark:text-slate-100">
                {PROFILE.fullName}
              </div>
              <div className="font-mono text-[11px] text-slate-500 dark:text-slate-400">{PROFILE.title}</div>
            </div>
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    className={`relative cursor-pointer rounded-xl px-3.5 py-1.5 text-xs font-medium transition-colors ${
                      isActive
                        ? 'text-sky-700 dark:text-sky-100'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-xl border border-sky-500/30 bg-sky-500/12 dark:border-sky-400/30 dark:bg-sky-400/14"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenResume}
              className="hidden cursor-pointer items-center gap-1.5 rounded-xl border border-sky-500/35 bg-sky-500/12 px-3.5 py-1.5 text-xs font-semibold text-sky-700 transition hover:bg-sky-500/20 sm:inline-flex dark:border-sky-400/35 dark:bg-sky-400/15 dark:text-sky-100 dark:hover:bg-sky-400/25"
            >
              <FileText className="h-3.5 w-3.5 text-sky-600 dark:text-sky-300" />
              Resume
            </button>

            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email Abhrajyoti"
              className="hidden h-8 w-8 items-center justify-center rounded-xl border border-slate-300 bg-white/80 text-slate-700 transition hover:border-sky-500/45 hover:text-sky-700 sm:inline-flex dark:border-slate-700/80 dark:bg-slate-900/80 dark:text-slate-200 dark:hover:border-sky-400/40 dark:hover:text-sky-100"
            >
              <Mail className="h-3.5 w-3.5 text-sky-600 dark:text-sky-300" />
            </a>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-xl border border-slate-300 bg-white/80 text-slate-700 transition hover:border-sky-500/45 hover:text-sky-700 dark:border-slate-700/80 dark:bg-slate-900/80 dark:text-slate-200 dark:hover:border-sky-400/40 dark:hover:text-amber-300"
            >
              {isDark ? <Sun className="h-3.5 w-3.5 text-amber-300" /> : <Moon className="h-3.5 w-3.5 text-sky-700" />}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-xl border border-slate-300 bg-white/80 text-slate-700 lg:hidden dark:border-slate-700/80 dark:bg-transparent dark:text-slate-200"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="studio-card mt-2 rounded-2xl p-3 lg:hidden"
            >
              <div className="grid grid-cols-2 gap-1.5">
                {NAV_ITEMS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    className={`cursor-pointer rounded-xl px-3 py-2 text-left text-xs font-medium transition ${
                      activeId === item.id
                        ? 'border border-sky-500/35 bg-sky-500/12 text-sky-700 dark:border-sky-400/30 dark:bg-sky-400/15 dark:text-sky-100'
                        : 'text-slate-700 hover:bg-slate-200/70 dark:text-slate-300 dark:hover:bg-slate-800/60'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenResume();
                }}
                className="mt-2 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-sky-500/35 bg-sky-500/12 px-3 py-2 text-xs font-semibold text-sky-700 dark:border-sky-400/30 dark:bg-sky-400/12 dark:text-sky-100"
              >
                <FileText className="h-3.5 w-3.5" />
                View Formatted Resume
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
