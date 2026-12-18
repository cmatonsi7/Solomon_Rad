import { Hero } from '@/components/Hero';
import { Section, SectionHeading } from '@/components/Section';
import { FAQ, Check, CheckList, Ruled } from '@/components/Cards';
import { Picture } from '@/components/Picture';
import { CTASection } from '@/components/CTASection';
import { Button, CardIndex } from '@/components/ui';
import { usePageMeta } from '@/hooks/usePageMeta';
import { copy } from '@/utils/content';

const c = copy('services');
const [lines, stages, life, faq, cta] = c.sections;
/** Delivery process assembled only from capabilities the existing site already describes. */
const process = [
  ['Consult', 'Risk advice, threat and vulnerability assessment, security master planning.'],
  ['Survey', 'Existing systems, coverage gaps, power and network routes recorded on site.'],
  ['Design', 'Drawings, device schedules and specifications, with interfaces worked out on paper.'],
  ['Supply', 'Equipment options costed side by side, ready for procurement or board approval.'],
  ['Install & integrate', 'Our own engineers install and configure, including civils, containment and cabling.'],
  ['Test & commission', 'Commissioning with as little disruption to operations as possible.'],
  ['Train & hand over', 'Operators trained, as-built records, drawings and licences handed over.'],
  ['Support & lifecycle', 'Preventive and corrective maintenance under SLAs, with replacement planning.'],
];
export default function Services() {
  usePageMeta(c.title, c.description, '/services');
  return (
    <>
      <Hero title={c.h1} lead={c.lead} image={c.heroImages![0].id} alt={c.heroImages![0].alt} trail={[{ label: 'Services' }]} primary={{ label: 'Request a Consultation', to: '/contact' }} />
      <Section surface="paper">
        <SectionHeading eyebrow="Service lines" title={lines.h2} lead={lines.intro} />
        <div className="rows mt-14">
          {lines.items.map((i, n) => (
            <article key={i.h} className="reveal grid gap-3 py-8 md:grid-cols-[4rem_1fr_1.5fr] md:gap-10">
              <CardIndex n={n + 1} className="pt-1" /><h3 className="text-h3">{i.h}</h3><p className="leading-relaxed text-fg-mute">{i.p}</p>
            </article>
          ))}
        </div>
      </Section>
      <Section surface="ink">
        <SectionHeading eyebrow="End-to-end delivery" title="From first survey to end of life" lead="Eight stages, one accountable team." />
        <Ruled as="ol" className="mt-16 sm:grid-cols-2 lg:grid-cols-4">
          {process.map(([h, p], i) => (
            <li key={h} className="card reveal"><CardIndex n={i + 1} /><h3 className="text-h3 mt-6">{h}</h3><p className="mt-3 text-sm leading-relaxed text-fg-mute">{p}</p></li>
          ))}
        </Ruled>
      </Section>
      <Section surface="paper">
        <div className="grid items-start gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
          <div><SectionHeading eyebrow="Your project" title={stages.h2} lead={stages.intro} />
            <ol className="rows mt-12">{stages.items.map((i, n) => <li key={i.h} className="reveal grid grid-cols-[3rem_1fr] gap-2 py-6"><CardIndex n={n + 1} className="pt-1" /><div><h3 className="text-h3">{i.h}</h3><p className="mt-2 text-fg-mute">{i.p}</p></div></li>)}</ol></div>
          <Picture id={stages.images![0].id} alt={stages.images![0].alt} className="reveal aspect-[4/5] w-full" />
        </div>
      </Section>
      <Section surface="paper-tint">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20"><div><SectionHeading eyebrow="Maintenance & support" title={life.h2} lead={c.sections[2].intro || undefined} />
          <CheckList className="mt-10 text-lg">{life.bullets.map((b) => <Check key={b}>{b}</Check>)}</CheckList></div>
          <div className="card reveal"><p className="text-micro text-label">Maintenance options</p><p className="text-h3 mt-4 text-fg-strong">Preventive, corrective and comprehensive maintenance, remote and on-site, under contract.</p><Button to="/contact" variant="ghost" className="mt-8">Discuss Your Requirements</Button></div></div>
      </Section>
      <Section surface="paper">
        <SectionHeading eyebrow="FAQ" title={faq.h2} lead={faq.intro} />
        <div className="mt-12 max-w-4xl"><FAQ items={faq.items} /></div>
      </Section>
      <CTASection title={cta.h2} text={cta.intro} />
    </>
  );
}
