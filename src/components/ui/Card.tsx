import type { ReactNode } from 'react';
import { cn } from './cn';

export type CardTone = 'light' | 'dark';
/** Class string so Link/anchor cards can share the exact same surface. */
export function cardClass({ tone = 'light', interactive = false, className }: { tone?: CardTone; interactive?: boolean; className?: string } = {}) {
  return cn(
    'rounded-xl border',
    tone === 'light' ? 'border-line bg-white shadow-[0_1px_2px_rgba(3,8,16,.04)]' : 'border-white/10 bg-white/[0.03]',
    interactive && 'transition duration-200 motion-safe:hover:-translate-y-0.5',
    interactive && (tone === 'light' ? 'hover:border-brand/40 hover:shadow-[0_14px_30px_-14px_rgba(11,107,227,.3)]' : 'hover:border-brand-light/50 hover:bg-white/[0.06]'),
    className,
  );
}
export function Card({ tone, interactive, as: Tag = 'div', className, children }: { tone?: CardTone; interactive?: boolean; as?: 'div' | 'article' | 'li'; className?: string; children: ReactNode }) {
  return <Tag className={cardClass({ tone, interactive, className })}>{children}</Tag>;
}
