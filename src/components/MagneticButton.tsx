import type { ReactNode } from 'react';
import { useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

interface MagneticButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'ghost';
  className?: string;
  type?: 'button' | 'submit';
  ariaLabel?: string;
}

/**
 * Cursor-reactive magnetic CTA button with glacial shimmer sweep.
 */
export function MagneticButton({
  children,
  href,
  onClick,
  variant = 'primary',
  className = '',
  type = 'button',
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 260, damping: 18, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 260, damping: 18, mass: 0.4 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const offsetX = e.clientX - (rect.left + rect.width / 2);
    const offsetY = e.clientY - (rect.top + rect.height / 2);
    x.set(offsetX * 0.24);
    y.set(offsetY * 0.24);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const baseStyles =
    'group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full px-6 py-3 text-sm font-semibold tracking-tight transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400';

  const variantStyles = {
    primary:
      'bg-gradient-to-r from-sky-600 via-cyan-600 to-emerald-600 text-white shadow-[0_10px_28px_-8px_rgba(2,132,199,0.5)] hover:shadow-[0_14px_34px_-6px_rgba(2,132,199,0.7)] dark:from-sky-400 dark:via-cyan-300 dark:to-emerald-300 dark:text-slate-950 dark:shadow-[0_0_30px_-6px_rgba(56,189,248,0.65)] dark:hover:shadow-[0_0_40px_-4px_rgba(56,189,248,0.85)]',
    secondary:
      'studio-card text-slate-800 hover:border-sky-500/45 hover:bg-sky-500/10 dark:text-sky-100 dark:hover:border-sky-400/45 dark:hover:bg-sky-400/10',
    ghost:
      'border border-slate-300 text-slate-700 hover:border-sky-500/45 hover:text-sky-700 dark:border-slate-700/70 dark:text-slate-300 dark:hover:border-sky-400/40 dark:hover:text-sky-200',
  }[variant];

  const innerContent = (
    <>
      <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </>
  );

  return (
    <motion.div
      ref={ref}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileTap={{ scale: 0.97 }}
      className={className.includes('w-full') ? 'block w-full sm:inline-block sm:w-auto' : 'inline-block'}
    >
      {href ? (
        <a href={href} aria-label={ariaLabel} className={`${baseStyles} ${variantStyles} ${className}`}>
          {innerContent}
        </a>
      ) : (
        <button
          type={type}
          onClick={onClick}
          aria-label={ariaLabel}
          className={`${baseStyles} ${variantStyles} cursor-pointer ${className}`}
        >
          {innerContent}
        </button>
      )}
    </motion.div>
  );
}
