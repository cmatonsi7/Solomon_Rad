import { useCountUp } from '@/hooks/useCountUp';
import { cn } from './cn';

/** Mono label, oversized numeral that counts up on first reveal, 1px top hairline, caption. */
export function StatBlock({ label, value, caption, className }: { label: string; value: string; caption: string; className?: string }) {
  const [ref, shown] = useCountUp<HTMLDivElement>(value);
  return (
    <div ref={ref} className={cn('border-t border-hairline pt-5', className)}>
      <p className="text-micro text-label">{label}</p>
      <p className="mt-4 text-stat text-fg-strong">
        <span className="sr-only">{value}</span>
        {/* The hidden final value reserves the width so the counter never shifts the layout. */}
        <span aria-hidden="true" className="grid">
          <span className="invisible col-start-1 row-start-1">{value}</span>
          <span className="col-start-1 row-start-1">{shown}</span>
        </span>
      </p>
      <p className="mt-4 max-w-[16rem] text-sm leading-relaxed text-fg-mute">{caption}</p>
    </div>
  );
}
