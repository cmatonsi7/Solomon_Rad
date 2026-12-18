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

type Treatment = 'mono' | 'vendor';
const treat: Record<Treatment, string> = { mono: 'logo-mono', vendor: 'logo-vendor' };

/** Static logo grid in a ruled table of hairline cells. `dense` packs a long list into a hero column. */
export function LogoGrid({ logos, className, treatment = 'vendor', dense, label }: {
  logos: Logo[]; className?: string; treatment?: Treatment; dense?: boolean; label?: string;
}) {
  return (
    <ul aria-label={label} className={cn('ruled', dense ? 'grid-cols-5 sm:grid-cols-7 lg:grid-cols-5' : 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-5', className)}>
      {logos.map((l) => (
        <li key={l.name} className={cn('card flex items-center justify-center', dense ? 'h-16 !p-2.5' : 'h-28 !p-5')}>
          <img src={l.src} alt={l.name} width={l.w} height={l.h} loading="lazy" decoding="async" style={dense ? fit(l, 1500, 64, 30) : fit(l, 9000, 150, 64)} className={cn('max-w-full object-contain', treat[treatment])} />
        </li>
      ))}
    </ul>
  );
}

/**
 * Infinite marquee: the track is rendered twice and translates -50% for a seamless loop.
 * The duplicate is aria-hidden so screen readers hear each logo once. Pauses on hover;
 * with reduced motion it becomes a static wrapped grid.
 */
export function LogoMarquee({ logos, label, className, treatment = 'vendor', reverse, slow, height = 44 }: {
  logos: Logo[]; label: string; className?: string; treatment?: Treatment; reverse?: boolean; slow?: boolean; height?: number;
}) {
  const item = (l: Logo, dup = false) => (
    <li key={(dup ? 'd-' : '') + l.name} {...(dup ? { 'aria-hidden': true, className: 'marquee-dup px-8 md:px-10' } : { className: 'px-8 md:px-10' })}>
      <img src={l.src} alt={dup ? '' : l.name} width={l.w} height={l.h} loading="lazy" decoding="async" style={fit(l, height * height * 3.2, height * 4.5, height)} className={cn('object-contain', treat[treatment])} />
    </li>
  );
  return (
    <div role="group" aria-label={label} className={cn('marquee relative', reverse && 'marquee-reverse', slow && 'marquee-slow', className)}>
      <ul className="marquee-track">{logos.map((l) => item(l))}{logos.map((l) => item(l, true))}</ul>
    </div>
  );
}
