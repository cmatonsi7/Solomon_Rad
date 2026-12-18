import type { ReactNode } from 'react';
import { cn } from './cn';

/** A card is its 1px hairline plus its contents: no fill, no radius, no shadow. Interactive cards brighten the hairline on hover. */
export function cardClass({ interactive = false, className }: { interactive?: boolean; className?: string } = {}) {
  return cn('card', interactive && 'card-link group', className);
}
export function Card({ interactive, index, as: Tag = 'div', className, children }: { interactive?: boolean; index?: number; as?: 'div' | 'article' | 'li'; className?: string; children: ReactNode }) {
  return (
    <Tag className={cardClass({ interactive, className })}>
      {index !== undefined && <CardIndex n={index} className="absolute right-6 top-6" />}
      {children}
    </Tag>
  );
}
/** Mono index, 01–99. */
export function CardIndex({ n, className }: { n: number; className?: string }) {
  return <span aria-hidden="true" className={cn('card-index', className)}>{String(n).padStart(2, '0')}</span>;
}
