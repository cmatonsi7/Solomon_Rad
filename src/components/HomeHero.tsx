import type { Item } from '@/utils/content';
import { Picture } from './Picture';
import { Button } from './ui/Button';
import { CardIndex } from './ui/Card';
import { FrameLines } from './Section';

interface Props { title: string; lead: string; image: string; alt: string; badge: string; regions: string; cards: Item[]; scrollTo: string }

/** Homepage hero: full-bleed control-room photo, left-to-right scrim, copy at 54%, three hairline cards on the right. */
export function HomeHero({ title, lead, image, alt, badge, regions, cards, scrollTo }: Props) {
  return (
    <section className="surface-ink relative isolate flex min-h-[92vh] flex-col overflow-hidden">
      <Picture id={image} alt={alt} priority sizes="100vw" position="70% center" className="absolute inset-0 -z-10 h-full w-full" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-hero-scrim" />
      <FrameLines />

      <div className="container-site below-nav relative flex flex-1 items-center pb-16 md:pb-20">
        <div className="grid w-full items-center gap-12 lg:grid-cols-[54%_1fr] lg:gap-16">
          <div>
            <p className="text-micro inline-flex items-center gap-3 border border-hairline bg-ink px-3 py-2 text-fg">
              <span className="status-dot" aria-hidden="true" />{badge}
            </p>
            <h1 className="text-h1 mt-8">{title}</h1>
            <p className="text-lead mt-6 max-w-xl text-fg">{lead}</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button to="/solutions">Explore Solutions</Button>
              <Button to="/contact" variant="ghost">Speak to an Expert</Button>
            </div>
          </div>
          <ul className="grid gap-3 lg:ml-auto lg:w-full lg:max-w-[26rem]">
            {cards.map((c, i) => (
              <li key={c.h} className="border border-hairline bg-signal-wash p-6">
                <CardIndex n={i + 1} />
                <p className="text-h3 mt-3 text-fg-strong">{c.h}</p>
                <p className="mt-2 text-sm leading-relaxed text-fg">{c.p}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="relative border-t border-hairline">
        <div className="container-site text-micro flex items-center justify-between gap-6 py-5 text-fg-mute">
          <p>{regions}</p>
          <a href={scrollTo} className="link-arrow shrink-0">Scroll <span aria-hidden="true">↓</span></a>
        </div>
      </div>
    </section>
  );
}
