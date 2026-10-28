import type { CSSProperties } from 'react';
import type { Logo } from '@/data/logos';
import { cn } from './ui/cn';

/** Optical sizing: wide wordmarks and square badges get similar visual weight instead of the same height. */
function fit(l: Logo, area: number, maxW: number, maxH: number): CSSProperties {
  const ar = l.w / l.h;
  let w = Math.sqrt(area * ar), h = w / ar;
  if (h > maxH) { h = maxH; w = h * ar; }
  if (w > maxW) { w = maxW; h = w / ar; }
  return { width: Math.round(w), height: Math.round(h) };
}

/** Static logo grid in even tiles. */
export function LogoGrid({ logos, className }: { logos: Logo[]; className?: string }) {
  return (
    <ul className={cn('grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5', className)}>
      {logos.map((l) => (
        <li key={l.name} className="flex h-28 items-center justify-center rounded-xl border border-line bg-white p-5 transition duration-200 hover:border-brand/40 hover:shadow-[0_10px_24px_-14px_rgba(11,107,227,.35)]">
          <img src={l.src} alt={l.name} width={l.w} height={l.h} loading="lazy" decoding="async" style={fit(l, 9000, 150, 64)} className="max-w-full object-contain" />
        </li>
      ))}
    </ul>
  );
}

/** Slow scrolling logo row, muted. Pauses on hover; with reduced motion it becomes a static wrapped list. */
export function LogoMarquee({ logos, label, className }: { logos: Logo[]; label: string; className?: string }) {
  const item = (l: Logo, dup = false) => (
    <li key={(dup ? 'd-' : '') + l.name} {...(dup ? { 'aria-hidden': true, className: 'marquee-dup px-8' } : { className: 'px-8' })}>
      <img src={l.src} alt={dup ? '' : l.name} width={l.w} height={l.h} loading="lazy" decoding="async" style={fit(l, 5500, 130, 44)} className="object-contain opacity-60 grayscale" />
    </li>
  );
  return (
    <div role="group" aria-label={label} className={cn('marquee relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]', className)}>
      <ul className="marquee-track flex w-max items-center">{logos.map((l) => item(l))}{logos.map((l) => item(l, true))}</ul>
    </div>
  );
}
