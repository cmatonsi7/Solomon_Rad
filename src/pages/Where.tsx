import { Hero } from '@/components/Hero';
import { Section, SectionHeading } from '@/components/Section';
import { Ruled } from '@/components/Cards';
import { Icon } from '@/components/Icon';
import { Placeholder } from '@/components/Placeholder';
import { CTASection } from '@/components/CTASection';
import { CardIndex } from '@/components/ui';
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
          {bases.items.map((i) => <article key={i.h} className="card reveal"><Icon name="MapPin" size={24} className="icon-signal" /><h3 className="text-h3 mt-6">{i.h}</h3><p className="mt-3 text-fg-mute">{i.p}</p></article>)}
        </Ruled>
        <Placeholder title="office addresses and phone numbers" className="mt-8" />
      </Section>
      <Section surface="ink">
        <SectionHeading eyebrow="Delivery regions" title={reach.h2} lead={reach.intro} />
        <Ruled as="ul" className="mt-16 sm:grid-cols-2 lg:grid-cols-3">{reach.items.map((i, n) => <li key={i.h} className="card reveal"><CardIndex n={n + 1} /><h3 className="text-h3 mt-6">{i.h}</h3><p className="mt-3 text-fg-mute">{i.p}</p></li>)}</Ruled>
      </Section>
      <CTASection title={cta.h2} text={cta.intro} />
    </>
  );
}
