import { useId, useState, type ReactNode } from 'react';
import { CardIndex } from './Card';
import { cn } from './cn';

export interface AccordionItem { id?: string; title: string; body: ReactNode }

/** Full-width hairline rows. `+` rotates to `×`; the panel expands over 320ms. Each row toggles independently. */
export function Accordion({ items, defaultOpen = [], indexed = true, headingLevel = 3, className }: { items: AccordionItem[]; defaultOpen?: number[]; indexed?: boolean; headingLevel?: 2 | 3; className?: string }) {
  const base = useId();
  const [open, setOpen] = useState<Set<number>>(() => new Set(defaultOpen));
  const toggle = (i: number) => setOpen((s) => { const n = new Set(s); if (n.has(i)) n.delete(i); else n.add(i); return n; });
  const H = headingLevel === 2 ? 'h2' : 'h3';
  return (
    <div className={cn('rows', className)}>
      {items.map((it, i) => {
        const isOpen = open.has(i);
        const btn = `${base}-b${i}`, panel = `${base}-p${i}`;
        return (
          <div key={it.id ?? it.title} id={it.id} className="reveal">
            <H className="m-0">
              <button id={btn} type="button" aria-expanded={isOpen} aria-controls={panel} onClick={() => toggle(i)}
                className="group flex w-full items-center gap-6 py-6 text-left md:gap-10 md:py-7">
                {indexed && <CardIndex n={i + 1} className="w-6 shrink-0" />}
                <span className="text-row flex-1 text-fg-strong">{it.title}</span>
                <span aria-hidden="true" className="acc-icon shrink-0 text-[28px] font-normal leading-none text-accent">+</span>
              </button>
            </H>
            <div id={panel} role="region" aria-labelledby={btn} aria-hidden={!isOpen} className="acc-panel" data-open={isOpen}>
              <div><div className={cn('max-w-3xl pb-7 leading-relaxed text-fg-mute', indexed && 'md:pl-16')}>{it.body}</div></div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
