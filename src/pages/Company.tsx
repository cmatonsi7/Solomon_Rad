import { Hero } from '@/components/Hero';
import { Section, SectionHeading } from '@/components/Section';
import { Steps, Check, CheckList, Ruled } from '@/components/Cards';
import { Picture } from '@/components/Picture';
import { CTASection } from '@/components/CTASection';
import { ArrowLink, CardIndex, StatBlock } from '@/components/ui';
import { usePageMeta } from '@/hooks/usePageMeta';
import { copy } from '@/utils/content';
import { stats, founders, foundersTogether } from '@/data/site';
import { IMG } from '@/data/images';
import { companyHistory, visionStatement, whyFacts } from '@/data/drafts';

const trail = (l: string) => [{ label: 'Who We Are', href: '/who-we-are' }, { label: l }];
const statLabels = ['Founded', 'Offices', 'Board'];

export function WhoWeAre() {
  const c = copy('who-we-are'); usePageMeta(c.title, c.description, '/who-we-are');
  const [, story, team, cta] = c.sections;
  return (
    <>
      <Hero title={c.h1} lead={c.lead} image={c.heroImages![0].id} alt={c.heroImages![0].alt} position="center 30%" trail={[{ label: 'Who We Are' }]} primary={{ label: 'Speak to an Expert', to: '/contact' }} />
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
      <Section surface="paper-tint">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
          <div className="reveal">
            <p className="eyebrow mb-6">Our history</p>
            <h2 className="text-h2">{companyHistory.heading}</h2>
            <div className="text-lead mt-8 space-y-6 text-fg-mute">{companyHistory.paragraphs.map((p) => <p key={p}>{p}</p>)}</div>
          </div>
          <div>
            <p className="eyebrow mb-6">{companyHistory.constantsHeading}</p>
            <ol className="rows">{companyHistory.constants.map((x, n) => <li key={x.h} className="reveal grid grid-cols-[3rem_1fr] gap-2 py-6"><CardIndex n={n + 1} className="pt-1" /><div><h3 className="text-h3">{x.h}</h3><p className="mt-2 text-fg-mute">{x.p}</p></div></li>)}</ol>
          </div>
        </div>
      </Section>
      <CTASection title="Tell us what you are protecting" text="A single conversation is usually enough to tell you whether we are the right integrator for the site." />
    </>
  );
}

export function Vision() {
  const c = copy('who-we-are/vision'); usePageMeta(c.title, c.description, '/who-we-are/vision');
  const talk = copy('solutions').sections[1];
  return (
    <>
      <Hero title="Our vision" lead="The thinking behind intelligent integration: one coordinated security picture instead of disconnected systems." image={IMG.consoles} position="75% center" alt="Silhouette of a person at a floor-to-ceiling window, looking out over a sprawling city under a hazy sky." trail={trail('Vision')} />
      <Section surface="paper"><div className="mx-auto max-w-3xl"><SectionHeading eyebrow="Integration" title={talk.h2} lead={talk.intro} /><CheckList className="mt-10 text-lg">{talk.bullets.map((b) => <Check key={b}>{b}</Check>)}</CheckList></div></Section>
      <Section surface="ink-raised">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
          <div className="reveal"><p className="eyebrow mb-6">Our vision</p><p className="text-h2">{visionStatement.vision}</p><p className="text-lead mt-8 text-fg-mute">{visionStatement.aspiration}</p></div>
          <div className="reveal lg:pt-14"><p className="eyebrow mb-6">Our mission</p><p className="text-lead text-fg">{visionStatement.mission}</p></div>
        </div>
        <Ruled as="ul" className="mt-16 sm:grid-cols-2 lg:grid-cols-4">{visionStatement.values.map((v, n) => <li key={v} className="card reveal"><CardIndex n={n + 1} /><h3 className="text-h3 mt-6">{v}</h3></li>)}</Ruled>
      </Section>
      <Section surface="paper-tint">
        <div className="reveal mx-auto max-w-3xl"><p className="eyebrow mb-6">Our commitment</p><p className="text-lead text-fg-strong">{visionStatement.commitment}</p></div>
      </Section>
      <CTASection title="Discuss Your Requirements" text="Bring a drawing, an address or a system you have inherited." />
    </>
  );
}

export function Leadership() {
  const c = copy('who-we-are/leadership-board'); usePageMeta(c.title, c.description, '/who-we-are/leadership-board');
  return (
    <>
      <Hero title="Leadership & board" lead="A privately held group with a global board of 50+ years' combined experience." image={IMG.boardroom} alt="Three executives at a wooden boardroom table fitted with conference microphones and screens, one leaning in to speak." trail={trail('Leadership & Board')} />
      <Section surface="paper">
        <SectionHeading eyebrow="Our founders" title="The people accountable for delivery" lead="Solomon Radclyffe is led by its founders, who pair disciplined programme delivery and operational leadership with entrepreneurial experience in security and technology integration." />
      </Section>
      {founders.map((f, n) => (
        <Section key={f.name} surface={n % 2 ? 'paper' : 'paper-tint'} label={f.name}>
          <article className="grid gap-12 lg:grid-cols-[22rem_1fr] lg:gap-16">
            <div className="reveal"><Picture id={f.image} alt={f.alt} position="center 20%" sizes="(min-width:1024px) 22rem, 100vw" className="aspect-[4/5] w-full max-w-md border border-hairline" /></div>
            <div>
              <p className="eyebrow mb-6">{f.title}</p>
              <h2 className="text-h2">{f.name}</h2>
              <p className="mt-4 text-fg-mute">{f.role}</p>
              <dl className="mt-10 grid gap-6 sm:grid-cols-3">
                {f.credentials.map((x) => <div key={x.value} className="flex flex-col border-t border-hairline pt-4"><dt className="text-micro order-last mt-2 text-label">{x.label}</dt><dd className="text-h3 text-fg-strong">{x.value}</dd></div>)}
              </dl>
              <div className="mt-10 max-w-3xl space-y-5 leading-relaxed text-fg-mute">
                {f.bio.map((p, i) => <p key={i} className={i === 0 ? 'text-fg-strong' : undefined}>{p}</p>)}
              </div>
              {f.quote && <figure className="mt-12 border-l border-hairline-active pl-6"><figcaption className="text-micro text-label">{f.quoteLabel}</figcaption><blockquote className="text-h3 mt-3 text-fg-strong">{f.quote}</blockquote></figure>}
              {f.expertise.length > 0 && <><p className="text-micro mt-12 text-label">Areas of expertise</p><Ruled as="ul" className="mt-4 sm:grid-cols-2 xl:grid-cols-4">{f.expertise.map((x, i) => <li key={x.h} className="card"><CardIndex n={i + 1} /><h3 className="mt-4 font-medium text-fg-strong">{x.h}</h3><p className="mt-2 text-sm text-fg-mute">{x.p}</p></li>)}</Ruled></>}
            </div>
          </article>
        </Section>
      ))}
      <Section surface="ink-raised" innerClassName="!py-20 md:!py-28">
        <div className="reveal mx-auto max-w-4xl"><p className="eyebrow mb-6">Together</p><p className="text-h2">{foundersTogether}</p></div>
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
      <Hero title="Why Solomon Radclyffe" lead="Self-financed, vendor-independent and accountable across the full lifecycle: the case for appointing us as your systems integrator." position="center 12%" image={IMG.fieldTeam} alt="Two Solomon Radclyffe engineers in branded hard hats and high-visibility vests hold a rugged tablet beside network racks in a server room." trail={trail('Why Solomon Radclyffe')} primary={{ label: 'Request a Consultation', to: '/contact' }} />
      <Section surface="ink-raised">
        <Ruled className="md:grid-cols-2">{reasons.map(([h, p], n) => <article key={h} className="card reveal"><CardIndex n={n + 1} /><h2 className="text-h3 mt-6">{h}</h2><p className="mt-3 leading-relaxed text-fg-mute">{p}</p></article>)}</Ruled>
      </Section>
      <Section surface="paper-tint">
        <SectionHeading eyebrow="The evidence" title="The facts behind it" />
        <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">{whyFacts.map((f) => <StatBlock key={f.label} {...f} className="reveal" />)}</div>
      </Section>
      <CTASection title="Tell us what you are protecting" />
    </>
  );
}
