import { cn } from './cn';
/** Section intro: optional pill badge, title and lead. Inherits light/dark from a parent `.on-dark`. */
export function SectionHeader({ badge, title, lead, align = 'left', as: Tag = 'h2', className }: { badge?: string; title: string; lead?: string; align?: 'left' | 'center'; as?: 'h1' | 'h2'; className?: string }) {
  return (
    <div className={cn('reveal max-w-3xl', align === 'center' && 'mx-auto text-center', className)}>
      {badge && <p className="eyebrow mb-3">{badge}</p>}
      <Tag className="text-h2 font-semibold">{title}</Tag>
      {lead && <p className="mt-4 text-lg leading-relaxed text-steel [.on-dark_&]:text-white/70">{lead}</p>}
    </div>
  );
}
