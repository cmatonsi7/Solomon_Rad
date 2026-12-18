import { UserRound } from 'lucide-react';
import { Hero } from '@/components/Hero';
import { Section, SectionHeading } from '@/components/Section';
import { Steps, Check, CheckList, Ruled } from '@/components/Cards';
import { Picture } from '@/components/Picture';
import { Placeholder } from '@/components/Placeholder';
import { CTASection } from '@/components/CTASection';
import { ArrowLink, CardIndex, StatBlock } from '@/components/ui';
import { usePageMeta } from '@/hooks/usePageMeta';
import { copy } from '@/utils/content';
import { stats } from '@/data/site';
import { IMG } from '@/data/images';

const trail = (l: string) => [{ label: 'Who We Are', href: '/who-we-are' }, { label: l }];
const statLabels = ['Founded', 'Offices', 'Board'];

export function WhoWeAre() {
  const c = copy('who-we-are'); usePageMeta(c.title, c.description, '/who-we-are');
  const [, story, team, cta] = c.sections;
  return (
    <>
      <Hero title={c.h1} lead={c.lead} image={c.heroImages![0].id} alt={c.heroImages![0].alt} trail={[{ label: 'Who We Are' }]} primary={{ label: 'Speak to an Expert', to: '/contact' }} />
      <Section surface="ink-raised" label="Company facts" innerClassName="!py-16 md:!py-24">
        <div className="grid gap-10 sm:grid-cols-3">
          {stats.filter((s) => s.verified).map((s, i) => <StatBlock key={s.label} label={statLabels[i] ?? ''} value={s.value} caption={s.label} className="reveal" />)}
        </div>
      </Section>
      <Section surface="paper">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <div><SectionHeading eyebrow="Our story" title={story.h2} lead={story.intro} />
            <div className="mt-10 flex flex-wrap gap-x-10 gap-y-4"><ArrowLink to="/who-we-are/company-story">Company story</ArrowLink><ArrowLink to="/who-we-are/why-solomon-radclyffe">Why Solomon Radclyffe</ArrowLink></div></div>
          <Picture id={IMG.serverRoom} alt={story.images![0].alt} className="reveal aspect-[4/5] max-h-[32rem] w-full" />
        </div>
      </Section>
      <Section surface="paper-tint"><SectionHeading eyebrow="Delivery" title={team.h2} lead={team.intro} /><div className="mt-14"><Steps steps={team.items} /></div></Section>
      <CTASection title={cta.h2} text={cta.intro} />
    </>
  );
}

export function CompanyStory() {
  const c = copy('who-we-are/company-story'); usePageMeta(c.title, c.description, '/who-we-are/company-story');
  const w = copy('who-we-are').sections;
  return (
    <>
      <Hero title="Company story" lead="From RGS Global Security in 2007 to a multi-continent security integrator with offices in the UAE and Zimbabwe." image={IMG.skyline} alt="Nighttime skyline beside a waterfront, with illuminated towers and curving highways filled with light trails." trail={trail('Company Story')} />
      <Section surface="paper">
        <ol className="rows mx-auto max-w-3xl">
          {[['2007', 'Founded in the UAE as RGS Global Security.'], ['2010', 'Expansion into Africa as RGS Africa.'], ['Today', w[1].intro.split('. ').slice(-1)[0]]].map(([y, t]) => (
            <li key={y} className="reveal grid gap-3 py-8 sm:grid-cols-[8rem_1fr]"><p className="eyebrow">{y}</p><p className="text-h3 text-fg-strong">{t}</p></li>
          ))}
        </ol>
      </Section>
      <Section surface="paper-tint"><div className="grid gap-8 lg:grid-cols-2"><Placeholder title="fuller company history" /><Placeholder title="milestones and project history" /></div></Section>
      <CTASection title="Tell us what you are protecting" text="A single conversation is usually enough to tell you whether we are the right integrator for the site." />
    </>
  );
}

export function Vision() {
  const c = copy('who-we-are/vision'); usePageMeta(c.title, c.description, '/who-we-are/vision');
  const talk = copy('solutions').sections[1];
  return (
    <>
      <Hero title="Our vision" lead="The thinking behind intelligent integration: one coordinated security picture instead of disconnected systems." image={IMG.consoles} alt="Security operations room with consoles facing a large video wall." trail={trail('Vision')} />
      <Section surface="paper"><div className="mx-auto max-w-3xl"><SectionHeading eyebrow="Integration" title={talk.h2} lead={talk.intro} /><CheckList className="mt-10 text-lg">{talk.bullets.map((b) => <Check key={b}>{b}</Check>)}</CheckList></div></Section>
      <Section surface="paper-tint"><div className="mx-auto max-w-3xl"><Placeholder title="formal vision and mission statement" /></div></Section>
      <CTASection title="Discuss Your Requirements" text="Bring a drawing, an address or a system you have inherited." />
    </>
  );
}

export function Leadership() {
  const c = copy('who-we-are/leadership-board'); usePageMeta(c.title, c.description, '/who-we-are/leadership-board');
  return (
    <>
      <Hero title="Leadership & board" lead="A privately held group with a global board of 50+ years' combined experience." image={IMG.meeting} alt="Three professionals discuss documents and a laptop around a table in a bright glass-walled office." trail={trail('Leadership & Board')} />
      <Section surface="paper">
        <SectionHeading eyebrow="Board and leadership" title="The people accountable for delivery" />
        <Ruled as="ul" className="mt-14 sm:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map((n) => (
            <li key={n} className="card !p-0">
              <div className="flex aspect-[4/5] items-center justify-center border-b border-hairline text-fg-mute"><UserRound size={64} strokeWidth={1} aria-hidden="true" /><span className="sr-only">Photo to be supplied</span></div>
              <div className="p-6"><CardIndex n={n} /><p className="mt-3 font-medium text-fg-strong">Name to be supplied</p><p className="text-sm text-fg-mute">Title to be supplied</p><p className="mt-3 text-sm text-fg-mute">Verified biography to be supplied.</p></div>
            </li>
          ))}
        </Ruled>
        <Placeholder title="leadership and board profiles" className="mt-8" />
      </Section>
      <CTASection title="Speak to an Expert" text="You will hear back from the team that would deliver the work." />
    </>
  );
}

export function Why() {
  const c = copy('who-we-are/why-solomon-radclyffe'); usePageMeta(c.title, c.description, '/who-we-are/why-solomon-radclyffe');
  const sv = copy('services'); const faq = sv.sections[3].items;
  const reasons = [
    ['Self-financed and privately held', 'One privately held group and one board, with one standard of delivery across every office.'],
    ['Vendor independent', faq[1].p],
    ['Accountable across the lifecycle', sv.sections[0].intro],
    ['Engineers from the first conversation', faq[3].p],
  ];
  return (
    <>
      <Hero title="Why Solomon Radclyffe" lead="Self-financed, vendor-independent and accountable across the full lifecycle: the case for appointing us as your systems integrator." image={IMG.fieldTeam} alt="Two maintenance workers in navy uniforms examine a tablet inside an unfinished building." trail={trail('Why Solomon Radclyffe')} primary={{ label: 'Request a Consultation', to: '/contact' }} />
      <Section surface="ink-raised">
        <Ruled className="md:grid-cols-2">{reasons.map(([h, p], n) => <article key={h} className="card reveal"><CardIndex n={n + 1} /><h2 className="text-h3 mt-6">{h}</h2><p className="mt-3 leading-relaxed text-fg-mute">{p}</p></article>)}</Ruled>
      </Section>
      <Section surface="paper-tint"><Placeholder title="differentiators requiring evidence" /></Section>
      <CTASection title="Tell us what you are protecting" />
    </>
  );
}
