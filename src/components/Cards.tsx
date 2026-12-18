import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Check as CheckGlyph } from 'lucide-react';
import { Icon } from './Icon';
import type { Solution } from '@/data/site';
import { cardClass, CardIndex } from './ui/Card';
import { CardArrow } from './ui/ArrowLink';
import { Accordion } from './ui/Accordion';
import { cn } from './ui/cn';

/** One cell of a ruled solutions grid: index, 24px line icon, title, description, hairline, EXPLORE →. */
export function SolutionCard({ s, index }: { s: Solution; index: number }) {
  return (
    <Link to={`/solutions/${s.slug}`} className={cardClass({ interactive: true, className: 'reveal flex h-full flex-col' })}>
      <CardIndex n={index + 1} />
      <Icon name={s.icon} size={24} className="icon-signal mt-8" />
      <h3 className="text-h3 mt-6">{s.name}</h3>
      <p className="mt-3 flex-1 text-[15px] leading-relaxed text-fg-mute">{s.blurb}</p>
      <span className="mt-8 border-t border-hairline pt-5"><CardArrow>Explore</CardArrow></span>
    </Link>
  );
}

/** Ruled grid wrapper: cells share collapsed hairlines. */
export function Ruled({ children, className, as: Tag = 'div' }: { children: ReactNode; className?: string; as?: 'div' | 'ul' | 'ol' }) {
  return <Tag className={cn('ruled', className)}>{children}</Tag>;
}

export function FAQ({ items }: { items: { h: string; p: string }[] }) {
  return <Accordion items={items.map((q) => ({ title: q.h, body: <p>{q.p}</p> }))} indexed={false} />;
}

export function Steps({ steps }: { steps: { h: string; p: string }[] }) {
  return (
    <Ruled as="ol" className="sm:grid-cols-2 lg:grid-cols-3">
      {steps.map((s, i) => (
        <li key={s.h} className="card reveal">
          <CardIndex n={i + 1} />
          <h3 className="text-h3 mt-6">{s.h}</h3>
          <p className="mt-3 text-[15px] leading-relaxed text-fg-mute">{s.p}</p>
        </li>
      ))}
    </Ruled>
  );
}

/** List of checks: hairline-divided rows, each with a --signal hairline check-square. Wrap in <CheckList>. */
export function Check({ children }: { children: ReactNode }) {
  return (
    <li className="flex gap-4 py-4">
      <span aria-hidden="true" className="mt-1 flex h-[18px] w-[18px] shrink-0 items-center justify-center border border-signal text-accent"><CheckGlyph size={12} strokeWidth={1.5} /></span>
      <span>{children}</span>
    </li>
  );
}
export function CheckList({ children, className }: { children: ReactNode; className?: string }) {
  return <ul className={cn('rows reveal', className)}>{children}</ul>;
}
