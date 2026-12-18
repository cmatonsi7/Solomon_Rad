import { Button } from './ui/Button';
import { Picture } from './Picture';
import { Breadcrumbs } from './Breadcrumbs';
import { FrameLines } from './Section';

interface Props {
  title: string; lead: string; image: string; alt: string; eyebrow?: string;
  trail?: { label: string; href?: string }[];
  primary?: { label: string; to: string }; secondary?: { label: string; to: string };
  position?: string;
}
/** Interior page hero: copy on --ink beside a photograph. No scrim or gradient; the photo sits in its own column. */
export function Hero({ title, lead, image, alt, eyebrow, trail, primary, secondary, position }: Props) {
  return (
    <section className="surface-ink relative overflow-hidden">
      <FrameLines />
      <div className="container-site below-nav relative grid items-stretch gap-12 pb-16 md:pb-24 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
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
        <div className="relative min-h-[16rem] border border-hairline lg:min-h-[28rem]">
          <Picture id={image} alt={alt} priority position={position} sizes="(min-width:1024px) 45vw, 100vw" className="absolute inset-0 h-full w-full" />
        </div>
      </div>
    </section>
  );
}
