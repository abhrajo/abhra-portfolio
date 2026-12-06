import { useEffect, useRef, useState } from 'react';
import { animate, useInView } from 'framer-motion';

interface AnimatedCounterProps {
  value: number;
  suffix?: string;
  decimals?: number;
  formatCommas?: boolean;
}

/**
 * Smoothly animates a metric readout when scrolled into view.
 */
export function AnimatedCounter({
  value,
  suffix = '',
  decimals,
  formatCommas = true,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const inferredDecimals = decimals ?? (Number.isInteger(value) ? 0 : 1);
  const [display, setDisplay] = useState(value.toFixed(inferredDecimals));

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 1.4,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => {
        if (inferredDecimals > 0) {
          setDisplay(latest.toFixed(inferredDecimals));
        } else {
          const rounded = Math.round(latest);
          setDisplay(formatCommas ? rounded.toLocaleString() : String(rounded));
        }
      },
    });
    return () => controls.stop();
  }, [inView, value, inferredDecimals, formatCommas]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
      {suffix}
    </span>
  );
}
