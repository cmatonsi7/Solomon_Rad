import { Link, Navigate, useParams } from 'react-router-dom';
import { Hero } from '@/components/Hero';
import { Section, SectionHeading } from '@/components/Section';
import { SolutionCard, Check, CheckList, Steps, Ruled } from '@/components/Cards';
import { Picture } from '@/components/Picture';
import { Icon } from '@/components/Icon';
import { CTASection } from '@/components/CTASection';
import { ArrowLink, CardIndex } from '@/components/ui';
import { usePageMeta } from '@/hooks/usePageMeta';
import { copy } from '@/utils/content';
import { solutions, solutionBySlug, industries } from '@/data/site';
import { IMG } from '@/data/images';
import { solutionScope } from '@/data/drafts';

export function SolutionsIndex() {
  const c = copy('solutions');
  usePageMeta(c.title, c.description, '/solutions');
  const [pick, talk, flow, cta] = c.sections;
  return (
    <>
      <Hero title={c.h1} lead={c.lead} image={c.heroImages![0].id} alt={c.heroImages![0].alt} trail={[{ label: 'Solutions' }]} primary={{ label: 'Speak to an Expert', to: '/contact' }} />
      <Section surface="ink-raised">
        <SectionHeading title={pick.h2} lead={pick.intro} />
        <Ruled className="mt-16 sm:grid-cols-2 lg:grid-cols-4">{solutions.map((s, i) => <SolutionCard key={s.slug} s={s} index={i} />)}</Ruled>
      </Section>
      <Section surface="paper">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div><SectionHeading eyebrow="Integration" title={talk.h2} lead={talk.intro} />
            <CheckList className="mt-10 text-lg">{talk.bullets.map((b) => <Check key={b}>{b}</Check>)}</CheckList></div>
          <Picture id={IMG.controlRoom} alt={talk.images?.[0]?.alt ?? ''} className="reveal aspect-[4/3] w-full" />
        </div>
      </Section>
      <Section surface="paper-tint">
        <SectionHeading eyebrow="Delivery" title={flow.h2} lead={flow.intro} />
        <div className="mt-14"><Steps steps={flow.items} /></div>
      </Section>
      <CTASection title={cta.h2} text={cta.intro} />
    </>
  );
}

export function SolutionPage() {
  const { slug = '' } = useParams();
  const s = solutionBySlug(slug);
  if (!s) return <Navigate to="/404" replace />;
  const c = copy(`solutions/${slug}`);
  const [main, cta] = c.sections;
  const talk = copy('solutions').sections[1];
  const lines = copy('services').sections[0].items;
  const sectors = industries.filter((i) => s.sectors.includes(i.id));
  usePageMeta(c.title, c.description, `/solutions/${slug}`);
  return (
    <>
      <Hero title={c.h1} lead={c.lead} image={s.image} alt={c.heroImages![0].alt} eyebrow={s.name}
        trail={[{ label: 'Solutions', href: '/solutions' }, { label: s.name }]} primary={{ label: 'Request a Consultation', to: '/contact' }} secondary={{ label: 'All solutions', to: '/solutions' }} />
      <Section surface="paper">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="eyebrow mb-6">Overview</p>
            <h2 className="text-h2">{main.h2}</h2>
            <p className="text-lead mt-6 text-fg-mute">{main.intro}</p>
            <div className="card mt-10 flex items-start gap-5 !p-6"><Icon name={s.icon} size={24} className="icon-signal mt-0.5 shrink-0" /><p className="text-[15px] leading-relaxed"><strong className="font-medium text-fg-strong">Scope.</strong> {s.blurb}</p></div>
          </div>
          <div>
            <p className="eyebrow mb-6">What we design for</p>
            <Ruled as="ul">
              {main.items.map((i, n) => (
                <li key={i.h} className="card reveal grid grid-cols-[3rem_1fr] gap-2">
                  <CardIndex n={n + 1} className="pt-1.5" />
                  <div><h3 className="text-h3">{i.h}</h3><p className="mt-2 leading-relaxed text-fg-mute">{i.p}</p></div>
                </li>
              ))}
            </Ruled>
          </div>
        </div>
      </Section>
      <Section surface="paper-tint">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading eyebrow="Technical detail" title="What we specify and install" />
            <CheckList className="mt-10">{(solutionScope[slug] ?? []).map((b) => <Check key={b}>{b}</Check>)}</CheckList>
          </div>
          <div>
            <SectionHeading eyebrow="Sectors" title="Where this applies" />
            <ul className="rows reveal mt-10">
              {sectors.map((x) => (
                <li key={x.id}><Link to="/industries" className="group flex items-center gap-5 py-5">
                  <Icon name={x.icon} size={24} className="icon-signal shrink-0" /><span className="font-medium text-fg-strong">{x.name}</span>
                  <span aria-hidden="true" className="arrow-slide ml-auto text-accent">→</span>
                </Link></li>
              ))}
            </ul>
          </div>
        </div>
      </Section>
      <Section surface="ink">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div><SectionHeading eyebrow="Integration" title={talk.h2} lead={talk.intro} />
            <CheckList className="mt-10">{talk.bullets.map((b) => <Check key={b}>{b}</Check>)}</CheckList></div>
          <div><SectionHeading eyebrow="Delivery and support" title="One team from survey to lifecycle" />
            <ul className="rows reveal mt-10">{lines.map((l) => <li key={l.h} className="py-5"><h3 className="text-h3">{l.h}</h3><p className="mt-2 text-fg-mute">{l.p}</p></li>)}</ul>
            <ArrowLink to="/services" className="mt-8">Our services</ArrowLink></div>
        </div>
      </Section>
      <Section surface="ink-raised">
        <SectionHeading eyebrow="Related" title="Related solutions" />
        <Ruled className="mt-14 md:grid-cols-3">
          {s.related.map((r) => { const rs = solutionBySlug(r)!; return <SolutionCard key={r} s={rs} index={solutions.indexOf(rs)} />; })}
        </Ruled>
      </Section>
      <CTASection title={cta.h2} text={cta.intro} primary="Request a Consultation" />
    </>
  );
}
