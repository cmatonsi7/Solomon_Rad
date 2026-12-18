import { useEffect } from 'react';
/**
 * Adds .in to .reveal elements once 15% of them is visible (fires once). The animation itself,
 * including the 80ms sibling stagger, lives in index.css. Also picks up elements added later
 * (lazy pages mount after the layout).
 */
export function useReveal() {
  useEffect(() => {
    document.documentElement.classList.add('js');
    const scan = (io: IntersectionObserver | null) => {
      document.querySelectorAll<HTMLElement>('.reveal:not(.in)').forEach((e) => {
        if (!io) { e.classList.add('in'); return; }
        io.observe(e);
      });
    };
    if (!('IntersectionObserver' in window)) { scan(null); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.15 });
    scan(io);
    const mo = new MutationObserver(() => scan(io));
    mo.observe(document.getElementById('root') ?? document.body, { childList: true, subtree: true });
    return () => { mo.disconnect(); io.disconnect(); };
  }, []);
}
