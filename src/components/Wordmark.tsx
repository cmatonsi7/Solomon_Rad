import { cn } from './ui/cn';
/**
 * Reversed wordmark set in type. The supplied logo (components/Logo.tsx) is a light-theme WebP;
 * swap this for a reversed mark once the client provides one.
 */
export function Wordmark({ className }: { className?: string }) {
  return <span className={cn('block whitespace-nowrap font-medium leading-none tracking-[-0.03em] text-fg-strong', className)}>Solomon Radclyffe</span>;
}
