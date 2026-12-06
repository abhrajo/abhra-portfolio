import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  tone: 'sky' | 'emerald' | 'slate';
}

interface AmbientBackdropProps {
  theme: 'dark' | 'light';
}

/**
 * Smooth 60fps theme-aware background animation with undulating light waves,
 * drifting particles, and subtle cursor-reactive constellation links.
 */
export function AmbientBackdrop({ theme }: AmbientBackdropProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const themeRef = useRef<'dark' | 'light'>(theme);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationId = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;
    const pointer = { x: -9999, y: -9999, active: false };
    let particles: Particle[] = [];

    const createParticles = (w: number, h: number): Particle[] => {
      const count = Math.min(58, Math.max(22, Math.floor((w * h) / 28000)));
      const tones: Particle['tone'][] = ['sky', 'emerald', 'slate'];
      return Array.from({ length: count }, (_, idx) => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.34,
        vy: (Math.random() - 0.5) * 0.34 - 0.04,
        radius: Math.random() * 1.6 + 0.7,
        alpha: Math.random() * 0.42 + 0.18,
        tone: tones[idx % tones.length],
      }));
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      particles = createParticles(width, height);
    };

    const onPointerMove = (e: MouseEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const drawWaves = (time: number, isDark: boolean) => {
      const waves = isDark
        ? [
            { yBase: height * 0.22, amp: 44, freq: 0.002, speed: 0.0005, color: 'rgba(56, 189, 248, 0.085)' },
            { yBase: height * 0.3, amp: 56, freq: 0.0015, speed: -0.00038, color: 'rgba(52, 211, 153, 0.065)' },
          ]
        : [
            { yBase: height * 0.22, amp: 44, freq: 0.002, speed: 0.0005, color: 'rgba(14, 165, 233, 0.09)' },
            { yBase: height * 0.3, amp: 56, freq: 0.0015, speed: -0.00038, color: 'rgba(16, 185, 129, 0.07)' },
          ];

      for (const wave of waves) {
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(0, 0);
        for (let x = 0; x <= width; x += 32) {
          const y =
            wave.yBase +
            Math.sin(x * wave.freq + time * wave.speed) * wave.amp +
            Math.cos(x * wave.freq * 0.6 - time * wave.speed * 1.3) * (wave.amp * 0.4);
          ctx.lineTo(x, y);
        }
        ctx.lineTo(width, 0);
        ctx.closePath();

        const edgeFade = isDark ? 'rgba(7, 10, 18, 0)' : 'rgba(248, 250, 252, 0)';
        const grad = ctx.createLinearGradient(0, 0, 0, wave.yBase + wave.amp * 2);
        grad.addColorStop(0, edgeFade);
        grad.addColorStop(0.6, wave.color);
        grad.addColorStop(1, edgeFade);
        ctx.fillStyle = grad;
        ctx.fill();
        ctx.restore();
      }
    };

    const render = (time: number) => {
      const isDark = themeRef.current === 'dark';
      ctx.clearRect(0, 0, width, height);

      drawWaves(time, isDark);

      if (pointer.active) {
        const cursorGlow = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 240);
        cursorGlow.addColorStop(0, isDark ? 'rgba(56, 189, 248, 0.075)' : 'rgba(14, 165, 233, 0.09)');
        cursorGlow.addColorStop(1, isDark ? 'rgba(56, 189, 248, 0)' : 'rgba(14, 165, 233, 0)');
        ctx.fillStyle = cursorGlow;
        ctx.fillRect(pointer.x - 240, pointer.y - 240, 480, 480);
      }

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (!prefersReducedMotion) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;
          if (p.y < -10) p.y = height + 10;
          if (p.y > height + 10) p.y = -10;
        }

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dist = Math.hypot(p.x - q.x, p.y - q.y);
          if (dist < 105) {
            const lineAlpha = (1 - dist / 105) * (isDark ? 0.1 : 0.14);
            ctx.strokeStyle = isDark ? `rgba(148, 163, 184, ${lineAlpha})` : `rgba(100, 116, 139, ${lineAlpha})`;
            ctx.lineWidth = 0.65;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }

        if (pointer.active) {
          const dist = Math.hypot(pointer.x - p.x, pointer.y - p.y);
          if (dist < 150) {
            const hoverAlpha = (1 - dist / 150) * (isDark ? 0.22 : 0.28);
            ctx.strokeStyle = isDark ? `rgba(56, 189, 248, ${hoverAlpha})` : `rgba(2, 132, 199, ${hoverAlpha})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }

        if (isDark) {
          ctx.fillStyle =
            p.tone === 'emerald'
              ? `rgba(52, 211, 153, ${p.alpha})`
              : p.tone === 'sky'
                ? `rgba(56, 189, 248, ${p.alpha})`
                : `rgba(226, 232, 240, ${p.alpha})`;
        } else {
          ctx.fillStyle =
            p.tone === 'emerald'
              ? `rgba(5, 150, 105, ${p.alpha * 0.95})`
              : p.tone === 'sky'
                ? `rgba(2, 132, 199, ${p.alpha * 0.95})`
                : `rgba(71, 85, 105, ${p.alpha * 0.8})`;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        animationId = requestAnimationFrame(render);
      }
    };

    const handleVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(animationId);
      } else if (!prefersReducedMotion) {
        animationId = requestAnimationFrame(render);
      }
    };

    resize();
    animationId = requestAnimationFrame(render);
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onPointerMove, { passive: true });
    window.addEventListener('mouseleave', onPointerLeave);
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('mouseleave', onPointerLeave);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none fixed inset-0 z-0" />;
}
