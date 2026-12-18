import { Hero } from '@/components/Hero';
import { Section, SectionHeading } from '@/components/Section';
import { Ruled } from '@/components/Cards';
import { Icon } from '@/components/Icon';
import { CTASection } from '@/components/CTASection';
import { ArrowLink, CardIndex } from '@/components/ui';
import { offices, telHref } from '@/data/site';
import { usePageMeta } from '@/hooks/usePageMeta';
import { copy } from '@/utils/content';

export default function Where() {
  const c = copy('where-we-operate'); usePageMeta(c.title, c.description, '/where-we-operate');
  const [bases, reach, cta] = c.sections;
  return (
    <>
      <Hero title={c.h1} lead={c.lead} image={c.heroImages![0].id} alt={c.heroImages![0].alt} trail={[{ label: 'Where We Operate' }]} primary={{ label: 'Speak to an Expert', to: '/contact' }} />
      <Section surface="paper">
        <SectionHeading eyebrow="Our offices" title={bases.h2} lead={bases.intro} />
        <Ruled className="mt-14 md:grid-cols-2">
          {bases.items.map((i) => <article key={i.h} className="card reveal"><Icon name="MapPin" size={24} className="icon-signal" /><h3 className="text-h3 mt-6">{i.h}</h3><p className="mt-3 text-fg-mute">{i.p}</p>
            {offices.filter((o) => o.country === i.h).map((o) => <div key={o.country}><address className="mt-6 not-italic text-fg-strong">{o.address.map((l) => <span key={l} className="block">{l}</span>)}</address>
            <ul className="mt-6 space-y-2">{o.phones.map((n) => <li key={n}><ArrowLink href={telHref(n)}>{n}</ArrowLink></li>)}</ul></div>)}</article>)}
        </Ruled>
      </Section>
      <Section surface="ink">
        <SectionHeading eyebrow="Delivery regions" title={reach.h2} lead={reach.intro} />
        <Ruled as="ul" className="mt-16 sm:grid-cols-2 lg:grid-cols-3">{reach.items.map((i, n) => <li key={i.h} className="card reveal"><CardIndex n={n + 1} /><h3 className="text-h3 mt-6">{i.h}</h3><p className="mt-3 text-fg-mute">{i.p}</p></li>)}</Ruled>
      </Section>
      <CTASection title={cta.h2} text={cta.intro} />
    </>
  );
}
