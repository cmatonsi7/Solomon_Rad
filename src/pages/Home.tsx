import { Link } from 'react-router-dom';
import { HomeHero } from '@/components/HomeHero';
import { Section, SectionHeading } from '@/components/Section';
import { SolutionCard, Ruled, Check, CheckList } from '@/components/Cards';
import { Picture } from '@/components/Picture';
import { LogoMarquee } from '@/components/LogoWall';
import { CTASection } from '@/components/CTASection';
import { Button, StatBlock, Accordion, CardIndex, CardArrow, cardClass } from '@/components/ui';
import { clientsLogos, partnersLogos } from '@/data/logos';
import { usePageMeta, useJsonLd } from '@/hooks/usePageMeta';
import { copy, SITE_URL, CONTACT_EMAIL } from '@/utils/content';
import { solutions, industries, companyStats, reliabilityStats } from '@/data/site';
import { IMG } from '@/data/images';

const c = copy('index');
const [adv, sol, ind, svc, rel, , tech, team, routes] = c.sections;
const half = Math.ceil(partnersLogos.length / 2);
const routeLinks = [['/contact', 'Speak to an Expert'], ['/contact', 'Request support'], ['/careers', 'Join our team']] as const;
const orgLd = { '@context': 'https://schema.org', '@type': 'Organization', name: 'Solomon Radclyffe Intelligent Solutions', url: SITE_URL, email: CONTACT_EMAIL, areaServed: ['Middle East', 'Africa', 'Eastern Europe'] };

export default function Home() {
  usePageMeta(c.title, c.description, '/');
  useJsonLd('ld-org', orgLd);
  return (
    <>
      {/* 1. Hero */}
      <HomeHero title={c.h1} lead={c.lead} image={IMG.homeHero} alt={c.heroImages![0].alt} badge={c.badge!} regions={c.regions!} cards={c.heroCards!} scrollTo="#clients" />

      {/* 2. Trust band */}
      <Section surface="ink-deep" id="clients" label="Selected clients" innerClassName="!py-16 md:!py-20">
        <p className="text-micro reveal text-center text-label">{c.trustLabel}</p>
        <LogoMarquee logos={clientsLogos} label="Selected clients" treatment="mono" height={32} className="mt-10" />
        <p className="reveal mt-10 text-center text-fg-mute">{c.trustLine}</p>
      </Section>

      {/* 3. Who we are */}
      <Section surface="paper">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="reveal relative">
            <Picture id={IMG.fieldTeam} position="center 30%" alt="Two Solomon Radclyffe engineers in branded hard hats and high-visibility vests hold a rugged tablet beside network racks in a server room." className="aspect-[4/5] w-full sm:aspect-[4/3] lg:aspect-[4/5]" />
            <div className="tone-dark absolute inset-x-0 bottom-0 grid grid-cols-2 gap-6 bg-ink-veil p-6 sm:inset-x-auto sm:left-0 sm:w-[26rem] sm:p-8">
              {companyStats.map((s) => <StatBlock key={s.label} {...s} />)}
            </div>
          </div>
          <div>
            <SectionHeading eyebrow="Who we are" title={adv.h2} lead={adv.intro} />
            <ol className="rows mt-12">
              {adv.items.map((i, n) => (
                <li key={i.h} className="reveal grid grid-cols-[3rem_1fr] gap-4 py-6 md:grid-cols-[4rem_7rem_1fr]">
                  <CardIndex n={n + 1} className="pt-1" />
                  <h3 className="text-h3">{i.h}</h3>
                  <p className="col-start-2 text-fg-mute md:col-start-3">{i.p}</p>
                </li>
              ))}
            </ol>
            <Button to="/who-we-are" className="mt-10">Who we are</Button>
          </div>
        </div>
      </Section>

      {/* 4. Solutions: the centrepiece */}
      <Section surface="ink">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-end lg:gap-20">
          <SectionHeading eyebrow="Solutions" title={sol.h2} />
          <div className="reveal">
            <p className="text-lead text-fg-mute">{sol.intro}</p>
            <Button to="/solutions" variant="ghost" className="mt-8">All solutions</Button>
          </div>
        </div>
        <Ruled className="mt-16 sm:grid-cols-2 lg:grid-cols-4">
          {solutions.map((s, i) => <SolutionCard key={s.slug} s={s} index={i} />)}
        </Ruled>
      </Section>

      {/* 5. Industries */}
      <Section surface="paper-tint">
        <SectionHeading eyebrow="Industries" title={ind.h2} lead={ind.intro} />
        <Accordion className="mt-14" defaultOpen={[0]} items={industries.map((x) => ({ title: x.name, body: <p>{x.text}</p> }))} />
        <div className="mt-10 flex justify-end"><Button to="/industries" variant="ghost">All industries</Button></div>
      </Section>

      {/* 6. Services: photo split */}
      <Section surface="ink" bare>
        <div className="grid lg:grid-cols-2">
          <div className="relative min-h-[22rem] lg:min-h-full">
            <Picture id={IMG.camera} alt={rel.images![0].alt} position="50% center" className="absolute inset-0 h-full w-full" />
          </div>
          <div className="section-y px-5 md:px-12 lg:pl-16 lg:pr-[calc(max(24px,(100vw_-_1328px)/2)_+_24px)]">
            <SectionHeading eyebrow="Services" title={svc.h2} lead={svc.intro} />
            <ol className="rows mt-12">
              {svc.items.map((i, n) => (
                <li key={i.h} className="reveal grid grid-cols-[3rem_1fr] gap-4 py-6">
                  <CardIndex n={n + 1} className="pt-1" />
                  <div><h3 className="text-h3">{i.h}</h3><p className="mt-2 text-fg-mute">{i.p}</p></div>
                </li>
              ))}
            </ol>
            <Button to="/services" className="mt-10">Our delivery process</Button>
          </div>
        </div>
      </Section>

      {/* 7. Reliability */}
      <Section surface="ink-raised">
        <SectionHeading align="center" eyebrow="Reliability" title={rel.h2} lead={rel.intro} />
        <div className="mx-auto mt-16 grid max-w-5xl gap-10 sm:grid-cols-3">
          {reliabilityStats.map((s) => <StatBlock key={s.label} {...s} className="reveal" />)}
        </div>
      </Section>

      {/* 8. Technology */}
      <Section surface="paper">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-end lg:gap-20">
          <SectionHeading eyebrow="Technology" title={tech.h2} />
          <div className="reveal">
            <p className="text-lead text-fg-mute">{tech.intro}</p>
            <Button to="/technology-partners" variant="ghost" className="mt-8">Technology approach</Button>
          </div>
        </div>
        <div className="mt-16 space-y-10">
          <LogoMarquee logos={partnersLogos.slice(0, half)} label="Technology manufacturers we work with" slow />
          <LogoMarquee logos={partnersLogos.slice(half)} label="Technology manufacturers we work with, continued" slow reverse />
        </div>
      </Section>

      {/* 9. Engineering */}
      <Section surface="ink">
        <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
          <div>
            <SectionHeading eyebrow="Engineering" title={team.h2} />
            <CheckList className="mt-10 text-lg text-fg">{team.bullets.map((b) => <Check key={b}>{b}</Check>)}</CheckList>
          </div>
          <Picture id={IMG.serverRoom} position="center 18%" alt="Two Solomon Radclyffe engineers in hard hats and safety glasses review a rugged tablet beside network server racks." className="reveal aspect-[4/5] max-h-[36rem] w-full" />
        </div>
      </Section>

      {/* 10. Routes */}
      <Section surface="ink-deep">
        <SectionHeading title={routes.h2} lead={routes.intro} />
        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {routes.items.map((i, n) => (
            <Link key={i.h} to={routeLinks[n][0]} className={cardClass({ interactive: true, className: 'reveal flex flex-col' })}>
              <CardIndex n={n + 1} />
              <h3 className="text-h3 mt-8">{i.h}</h3>
              <p className="mt-3 flex-1 text-fg-mute">{i.p}</p>
              <span className="mt-8"><CardArrow>{routeLinks[n][1]}</CardArrow></span>
            </Link>
          ))}
        </div>
      </Section>

      {/* 11. Final CTA */}
      <CTASection title="Request a consultation" text="Tell us the site, the risk and the timeline. You will speak to the team that would deliver the work." primary="Request a Consultation" />
    </>
  );
}
