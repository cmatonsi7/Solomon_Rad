import { Hero } from '@/components/Hero';
import { Section, SectionHeading } from '@/components/Section';
import { Picture } from '@/components/Picture';
import { LogoGrid } from '@/components/LogoWall';
import { clientsLogos } from '@/data/logos';
import { CaseStudyCard } from '@/components/CaseStudyCard';
import { PartnerGrid } from '@/components/PartnerGrid';
import { CTASection } from '@/components/CTASection';
import { usePageMeta } from '@/hooks/usePageMeta';
import { copy } from '@/utils/content';

export function Clients() {
  const c = copy('clients-projects'); usePageMeta(c.title, c.description, '/clients-projects');
  const [who, env, cta] = c.sections;
  return (
    <>
      <Hero title={c.h1} lead={c.lead} image={c.heroImages![0].id} alt={c.heroImages![0].alt} trail={[{ label: 'Clients & Projects' }]} primary={{ label: 'Speak to an Expert', to: '/contact' }} />
      <Section>
        <SectionHeading eyebrow="Project categories" title={who.h2} lead={who.intro} />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{who.items.map((i) => <article key={i.h} className="reveal rounded-xl border border-line bg-white p-7"><h3 className="text-h3 font-semibold">{i.h}</h3><p className="mt-2 text-steel">{i.p}</p></article>)}</div>
      </Section>
      <Section tone="mist">
        <SectionHeading eyebrow="Clients" title="Organisations we have worked with" />
        <LogoGrid logos={clientsLogos} className="mt-10" />
      </Section>
      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20"><Picture id={env.images![0].id} alt={env.images![0].alt} className="reveal aspect-[4/3] w-full" /><SectionHeading eyebrow="Environments" title={env.h2} lead={env.intro} /></div>
      </Section>
      <Section tone="mist">
        <SectionHeading eyebrow="Case studies" title="Selected projects" />
        <div className="mt-10 grid gap-6 md:grid-cols-2"><CaseStudyCard /><CaseStudyCard /></div>
      </Section>
      <CTASection title={cta.h2} text={cta.intro} />
    </>
  );
}

export function Partners() {
  const c = copy('technology-partners'); usePageMeta(c.title, c.description, '/technology-partners');
  const [cats, spec, plat, cta] = c.sections;
  return (
    <>
      <Hero title={c.h1} lead={c.lead} image={c.heroImages![0].id} alt={c.heroImages![0].alt} trail={[{ label: 'Technology Partners' }]} primary={{ label: 'Discuss Your Requirements', to: '/contact' }} />
      <Section>
        <SectionHeading eyebrow="Technologies" title={cats.h2} lead={cats.intro} />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{cats.items.map((i) => <article key={i.h} className="reveal rounded-xl border border-line bg-white p-7"><h3 className="text-h3 font-semibold">{i.h}</h3><p className="mt-2 text-steel">{i.p}</p></article>)}</div>
      </Section>
      <Section tone="mist">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20"><Picture id={spec.images![0].id} alt={spec.images![0].alt} className="reveal aspect-[4/5] max-h-[30rem] w-full" /><SectionHeading eyebrow="Approach" title={spec.h2} lead={spec.intro} /></div>
      </Section>
      <Section>
        <SectionHeading eyebrow="Platforms" title={plat.h2} lead={plat.intro} />
        <div className="mt-10"><PartnerGrid /></div>
      </Section>
      <CTASection title={cta.h2} text={cta.intro} />
    </>
  );
}
