import type { ReactNode } from 'react';
import { cn } from './ui/cn';

export type Surface = 'ink' | 'ink-raised' | 'ink-deep' | 'paper' | 'paper-tint' | 'signal';

/** The schematic frame: 1px hairlines down both edges of the content column (hidden below 768px). */
export function FrameLines() {
  return <div aria-hidden="true" className="frame-lines" />;
}

/**
 * A full-width band on one surface. The surface class re-scopes text, hairline and label colours,
 * so everything inside adapts without light/dark props. Pass `bare` to lay out full-bleed content yourself.
 */
export function Section({ surface = 'paper', children, className, innerClassName, id, label, bare }: {
  surface?: Surface; children: ReactNode; className?: string; innerClassName?: string; id?: string; label?: string; bare?: boolean;
}) {
  return (
    <section id={id} aria-label={label} className={cn(`surface-${surface} relative`, className)}>
      <FrameLines />
      {bare ? children : <div className={cn('container-site section-y relative', innerClassName)}>{children}</div>}
    </section>
  );
}

export function SectionHeading({ eyebrow, title, lead, className, as: Tag = 'h2', align = 'left' }: {
  eyebrow?: string; title: string; lead?: string; className?: string; as?: 'h1' | 'h2'; align?: 'left' | 'center';
}) {
  return (
    <div className={cn('reveal max-w-3xl', align === 'center' && 'mx-auto text-center', className)}>
      {eyebrow && <p className="eyebrow mb-6">{eyebrow}</p>}
      <Tag className="text-h2">{title}</Tag>
      {lead && <p className="text-lead mt-6 text-fg-mute">{lead}</p>}
    </div>
  );
}
