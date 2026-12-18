import { useEffect, useRef, useState } from 'react';

/**
 * Counts the leading integer of `value` (e.g. "50+") up from 0 the first time the element is 15% visible.
 * 1400ms ease-out. With reduced motion, or without IntersectionObserver, the final value renders immediately.
 */
export function useCountUp<T extends HTMLElement>(value: string) {
  const ref = useRef<T>(null);
  const match = /^(\d+)(.*)$/.exec(value);
  const [shown, setShown] = useState(match ? `0${match[2]}` : value);

  useEffect(() => {
    const m = /^(\d+)(.*)$/.exec(value);
    const el = ref.current;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!m || !el || reduce || !('IntersectionObserver' in window)) { setShown(value); return; }
    const target = Number(m[1]);
    const suffix = m[2];
    let raf = 0;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const p = Math.min(1, (now - start) / 1400);
        const eased = 1 - Math.pow(1 - p, 3);
        setShown(`${Math.round(target * eased)}${suffix}`);
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.15 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [value]);

  return [ref, shown] as const;
}
