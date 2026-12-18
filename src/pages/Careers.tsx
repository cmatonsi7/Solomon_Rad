import { useMemo, useState } from 'react';
import { MapPin, Search } from 'lucide-react';
import { Section, SectionHeading, FrameLines } from '@/components/Section';
import { CTASection } from '@/components/CTASection';
import { Ruled } from '@/components/Cards';
import { Picture } from '@/components/Picture';
import { LogoMarquee } from '@/components/LogoWall';
import { CareersForm, GENERAL } from '@/components/CareersForm';
import { Button, Card, CardIndex, Badge, ArrowLink, StatBlock, cn } from '@/components/ui';
import { usePageMeta } from '@/hooks/usePageMeta';
import { useReveal } from '@/hooks/useReveal';
import { CONTACT_EMAIL } from '@/utils/content';
import { stats } from '@/data/site';
import { IMG } from '@/data/images';
import { partnersLogos } from '@/data/logos';
import { roles, areas, locations, steps } from '@/data/careers';

const departments = areas.map((a) => a.name);

export default function Careers() {
  usePageMeta('Careers | Solomon Radclyffe', 'Join Solomon Radclyffe Intelligent Solutions. Work on integrated systems across the Middle East, Africa and Eastern Europe, from offices in the UAE and Zimbabwe.', '/careers');
  useReveal();
  const [q, setQ] = useState('');
  const [dept, setDept] = useState('');
  const [loc, setLoc] = useState('');
  const [applyFor, setApplyFor] = useState(GENERAL);

  const shown = useMemo(() => {
    const t = q.trim().toLowerCase();
    return roles.filter((r) => (!dept || r.department === dept) && (!loc || r.location === loc) && (!t || `${r.title} ${r.summary} ${r.department}`.toLowerCase().includes(t)));
  }, [q, dept, loc]);
  const filtered = !!(q || dept || loc);
  const clear = () => { setQ(''); setDept(''); setLoc(''); };
  const roleOptions = [GENERAL, ...departments, ...roles.map((r) => r.title)];

  return (
    <>
      {/* Hero: copy beside a photo mosaic */}
      <section className="surface-ink relative">
        <FrameLines />
        <div className="container-site below-nav relative grid items-center gap-12 pb-16 md:pb-24 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          <div>
            <p className="eyebrow mb-6">Careers</p>
            <h1 className="text-h1">Join the people who keep critical sites running</h1>
            <p className="text-lead mt-6 max-w-xl text-fg-mute">We design, install and support integrated systems for airports, banks, hotels and energy sites across the Middle East, Africa and Eastern Europe. If that is the kind of work you want to do, we would like to hear from you.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button to="#open-roles">View open roles</Button>
              <Button to="#apply" variant="ghost">Join our talent network</Button>
            </div>
            <p className="text-micro mt-8 flex items-center gap-3 text-fg-mute"><span className="status-dot" aria-hidden="true" />Offices in the UAE and Zimbabwe</p>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <Picture id={IMG.serverTechs} alt="Technicians lean over an open rack-mounted server, working on its internals in an equipment room." priority sizes="(min-width:1024px) 40vw, 100vw" className="col-span-2 aspect-[16/9] w-full" />
            <Picture id={IMG.fieldTeam} position="center 25%" alt="Two Solomon Radclyffe engineers in branded hard hats and high-visibility vests hold a rugged tablet beside network racks in a server room." sizes="(min-width:1024px) 20vw, 50vw" className="aspect-[4/3] w-full" />
            <Picture id={IMG.camera} alt="A Solomon Radclyffe technician in a hard hat and high-visibility vest services a dome security camera on a glass office facade from a ladder." sizes="(min-width:1024px) 20vw, 50vw" className="aspect-[4/3] w-full" />
          </div>
        </div>
      </section>

      {/* Where you could fit */}
      <Section surface="paper">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading eyebrow="Where you could fit" title="Teams across the whole project" lead="Our work runs from the first survey to long-term support. Pick the area closest to your experience and register your interest." />
          </div>
          <ul className="rows">
            {areas.map((a, n) => (
              <li key={a.name} className="reveal">
                <a href="#apply" onClick={() => setApplyFor(a.name)} aria-label={`Register interest in ${a.name}`} className="group grid grid-cols-[3rem_1fr_auto] items-center gap-4 py-6">
                  <CardIndex n={n + 1} />
                  <span>
                    <span className="text-row block text-fg-strong">{a.name}</span>
                    <span className="mt-2 block max-w-xl leading-relaxed text-fg-mute">{a.blurb}</span>
                  </span>
                  <span aria-hidden="true" className="arrow-slide text-xl text-accent">→</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* Technology */}
      <Section surface="paper-tint" label="Technology you could work with" innerClassName="!py-16 md:!py-20">
        <p className="text-micro reveal text-center text-label">You would work with equipment from manufacturers such as these</p>
        <LogoMarquee logos={partnersLogos} label="Technology manufacturers we work with" slow className="mt-10" />
      </Section>

      {/* Story */}
      <Section surface="ink">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Picture id={IMG.siteEngineer} alt="An engineer in a white hard hat and high-visibility vest checks a tablet beneath steel framework on a construction site." className="reveal aspect-[4/3] w-full" />
          <div>
            <SectionHeading eyebrow="Life at Solomon Radclyffe" title="From first survey to end of life" lead="We stay with a system through design, installation, commissioning and support, so the people who build it also see how it performs." />
            <div className="reveal mt-12 grid gap-8 sm:grid-cols-3">
              {stats.filter((s) => s.verified).map((s, i) => <StatBlock key={s.label} label={['Founded', 'Offices', 'Board'][i] ?? ''} value={s.value} caption={s.label} />)}
            </div>
          </div>
        </div>
      </Section>

      {/* Open roles (only when vacancies exist) */}
      {roles.length > 0 ? (
      <Section id="open-roles" label="Open roles" className="scroll-mt-24">
        <SectionHeading eyebrow="Open roles" title="Find your role" lead="Filter by area or location, or search by keyword." />
            <div className="card reveal mt-10 !p-5">
              <div className="grid gap-4 md:grid-cols-[1.4fr_1fr_1fr_auto] md:items-end">
                <div>
                  <label htmlFor="r-search" className="mb-2 block text-sm font-medium text-fg-strong">Search roles</label>
                  <div className="relative"><Search size={18} strokeWidth={1.5} aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-fg-mute" />
                    <input id="r-search" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Job title or keyword" className="field !pl-10" /></div>
                </div>
                <div>
                  <label htmlFor="r-dept" className="mb-2 block text-sm font-medium text-fg-strong">Area</label>
                  <select id="r-dept" value={dept} onChange={(e) => setDept(e.target.value)} className="field"><option value="">All areas</option>{departments.map((d) => <option key={d}>{d}</option>)}</select>
                </div>
                <div>
                  <label htmlFor="r-loc" className="mb-2 block text-sm font-medium text-fg-strong">Location</label>
                  <select id="r-loc" value={loc} onChange={(e) => setLoc(e.target.value)} className="field"><option value="">All locations</option>{locations.map((l) => <option key={l}>{l}</option>)}</select>
                </div>
                <Button variant="text" onClick={clear} className={cn(!filtered && 'invisible')} aria-label="Clear all filters">Clear ×</Button>
              </div>
            </div>
            <p role="status" aria-live="polite" className="text-micro mt-6 text-fg-mute">Showing {shown.length} of {roles.length} {roles.length === 1 ? 'role' : 'roles'}</p>
            {shown.length > 0 ? (
              <ul className="rows mt-4">
                {shown.map((r) => (
                  <li key={r.id} className="flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between">
                    <div className="min-w-0">
                      <h3 className="text-h3">{r.title}</h3>
                      <p className="mt-2 max-w-2xl text-fg-mute">{r.summary}</p>
                      <ul className="mt-3 flex flex-wrap gap-2" aria-label="Role details"><li><Badge>{r.department}</Badge></li><li><Badge><MapPin size={12} strokeWidth={1.5} aria-hidden="true" />{r.location}</Badge></li><li><Badge>{r.type}</Badge></li></ul>
                    </div>
                    <Button to="#apply" variant="ghost" size="sm" className="shrink-0" onClick={() => setApplyFor(r.title)} aria-label={`Apply for ${r.title}`}>Apply</Button>
                  </li>
                ))}
              </ul>
            ) : (
              <Card className="mt-4 p-10 text-center">
                <h3 className="text-h3">No open roles match those filters</h3>
                <p className="mx-auto mt-2 max-w-md text-fg-mute">Clear the filters, or send us your details and tell us what you are looking for.</p>
                <div className="mt-6 flex flex-wrap justify-center gap-3"><Button onClick={clear}>Clear filters</Button><Button to="#apply" variant="ghost" onClick={() => setApplyFor(GENERAL)}>Send us your CV</Button></div>
              </Card>
            )}
      </Section>
      ) : <span id="open-roles" className="block scroll-mt-24" aria-hidden="true" />}

      {/* How it works */}
      <Section surface="ink-raised">
        <SectionHeading eyebrow="How it works" title="What happens after you apply" />
        <Ruled as="ol" className="mt-14 md:grid-cols-3">
          {steps.map((s, n) => (
            <li key={s.h} className="card reveal"><CardIndex n={n + 1} /><h3 className="text-h3 mt-6">{s.h}</h3><p className="mt-3 leading-relaxed text-fg-mute">{s.p}</p></li>
          ))}
        </Ruled>
      </Section>

      {/* Application */}
      <Section id="apply" label="Apply" className="scroll-mt-24">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
          <div>
            <SectionHeading eyebrow={roles.length ? 'Apply' : 'Open roles'} title={roles.length ? 'Apply or join our talent network' : 'No vacancies listed right now'} lead={roles.length ? 'Choose an area or a role, or send a general application and we will keep your details for future openings.' : 'We are always interested in meeting capable engineers, project managers and service technicians. Send us your details and we will get in touch when something suits you.'} />
            <Card className="mt-10 !p-6 sm:!p-8"><CareersForm role={applyFor} onRole={setApplyFor} roleOptions={roleOptions} /></Card>
          </div>
          <aside className="space-y-8 lg:pt-28">
            <div><h2 className="text-micro text-label">Prefer email?</h2><ArrowLink href={`mailto:${CONTACT_EMAIL}?subject=Careers`} className="mt-4">{CONTACT_EMAIL}</ArrowLink></div>
            <div><h2 className="text-micro text-label">Where we hire</h2><ul className="mt-4 space-y-1 text-fg-strong"><li>United Arab Emirates</li><li>Zimbabwe</li></ul></div>
          </aside>
        </div>
      </Section>

      <CTASection title="Questions about working with us?" text="Get in touch and we will point you to the right person on the team." primary="Contact the team" />
    </>
  );
}
