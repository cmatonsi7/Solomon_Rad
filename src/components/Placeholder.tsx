import { SHOW_PLACEHOLDERS } from '@/utils/content';
import { cn } from './ui/cn';
/** Clearly marked content gap. Hidden in production when VITE_SHOW_PLACEHOLDERS=false. Use on light surfaces. */
export function Placeholder({ title, className }: { title: string; className?: string }) {
  if (!SHOW_PLACEHOLDERS) return null;
  return (
    <div role="note" className={cn('border border-dashed border-caution p-5 text-caution', className)}>
      <p className="text-micro">Content placeholder</p>
      <p className="mt-1 text-sm font-medium">{title}</p>
    </div>
  );
}
