import type { ReactNode } from 'react';
import { cn } from './cn';
/** Mono micro-label inside a hairline rectangle. No pill, no fill. */
export function Badge({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cn('text-micro inline-flex items-center gap-1.5 border border-hairline px-2.5 py-1 text-fg-mute', className)}>{children}</span>;
}
