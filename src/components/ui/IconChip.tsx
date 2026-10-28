import { Icon } from '../Icon';
import { cn } from './cn';
/** Icon in a soft rounded tile. `name` must be registered in components/Icon.tsx. */
export function IconChip({ name, tone = 'light', size = 'md', className }: { name: string; tone?: 'light' | 'dark' | 'solid'; size?: 'sm' | 'md' | 'lg'; className?: string }) {
  const box = { sm: 'h-9 w-9 rounded-lg', md: 'h-11 w-11 rounded-xl', lg: 'h-14 w-14 rounded-2xl' }[size];
  const px = { sm: 18, md: 22, lg: 28 }[size];
  const look = { light: 'bg-brand-tint text-brand ring-brand/15', dark: 'bg-white/10 text-brand-light ring-white/15', solid: 'bg-brand text-white ring-white/20 shadow-[0_6px_14px_-6px_rgba(11,107,227,.7)]' }[tone];
  return <span className={cn('inline-flex shrink-0 items-center justify-center ring-1 ring-inset', box, look, className)}><Icon name={name} size={px} /></span>;
}
