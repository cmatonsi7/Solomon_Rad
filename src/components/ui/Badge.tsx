import type { ReactNode } from 'react';
import { cn } from './cn';
const tones = {
  brand: 'border-brand/20 bg-brand-tint text-brand',
  neutral: 'border-line bg-mist text-steel',
  dark: 'border-white/15 bg-white/10 text-white',
  amber: 'border-amber-400 bg-amber-100 text-amber-900',
};
export function Badge({ tone = 'neutral', children, className }: { tone?: keyof typeof tones; children: ReactNode; className?: string }) {
  return <span className={cn('inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium leading-5', tones[tone], className)}>{children}</span>;
}
