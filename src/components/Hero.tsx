import type { ReactNode } from 'react';
import { Button } from './ui/Button';
import { Picture } from './Picture';
import { Breadcrumbs } from './Breadcrumbs';
import { FrameLines } from './Section';
import { cn } from './ui/cn';

interface Props {
  title: string; lead: string; eyebrow?: string;
  /** Photo for the right column. Omit it (and `aside`) for a single-column hero. */
  image?: string; alt?: string;
  /** Non-photo content for the right column, used in place of `image`. */
  aside?: ReactNode;
  trail?: { label: string; href?: string }[];
  primary?: { label: string; to: string }; secondary?: { label: string; to: string };
  position?: string;
}
/**
 * Interior page hero: copy on --ink beside a photograph or an `aside`. No scrim or gradient;
 * the right column sits in its own hairline frame. With neither, the copy stands alone.
 */
export function Hero({ title, lead, image, alt = '', aside, eyebrow, trail, primary, secondary, position }: Props) {
  const split = Boolean(image || aside);
  return (
    <section className="surface-ink relative overflow-hidden">
      <FrameLines />
      <div className={cn('container-site below-nav relative grid items-stretch gap-12 pb-16 md:pb-24 lg:gap-16', split && 'lg:grid-cols-[1.1fr_1fr]')}>
        <div className="flex flex-col justify-center">
          {trail && <Breadcrumbs trail={trail} />}
          {eyebrow && <p className="eyebrow mb-6">{eyebrow}</p>}
          <h1 className="text-h1">{title}</h1>
          <p className="text-lead mt-6 max-w-xl text-fg-mute">{lead}</p>
          {(primary || secondary) && (
            <div className="mt-10 flex flex-wrap gap-3">
              {primary && <Button to={primary.to}>{primary.label}</Button>}
              {secondary && <Button to={secondary.to} variant="ghost">{secondary.label}</Button>}
            </div>
          )}
        </div>
        {image && (
          <div className="relative min-h-[16rem] border border-hairline lg:min-h-[28rem]">
            <Picture id={image} alt={alt} priority position={position} sizes="(min-width:1024px) 45vw, 100vw" className="absolute inset-0 h-full w-full" />
          </div>
        )}
        {!image && aside && <div className="flex flex-col justify-center">{aside}</div>}
      </div>
    </section>
  );
}
