import { useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight, MapPin, Search, X, Mail } from 'lucide-react';
import { Section } from '@/components/Section';
import { Picture } from '@/components/Picture';
import { LogoMarquee } from '@/components/LogoWall';
import { CareersForm, GENERAL } from '@/components/CareersForm';
import { Button, Card, Badge, SectionHeader, CTABand, cn } from '@/components/ui';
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
      <section className="bg-white pb-16 pt-10 sm:pb-20 sm:pt-14 lg:pt-16">
        <div className="container-site grid items-center gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          <div>
            <p className="eyebrow mb-4">Careers</p>
            <h1 className="text-display font-semibold">Join the people who keep critical sites running</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-steel">We design, install and support integrated systems for airports, banks, hotels and energy sites across the Middle East, Africa and Eastern Europe. If that is the kind of work you want to do, we would like to hear from you.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button to="#open-roles" size="lg">View open roles<ArrowRight size={18} aria-hidden="true" /></Button>
              <Button to="#apply" variant="outline" size="lg">Join our talent network</Button>
            </div>
            <p className="mt-6 flex items-center gap-2 text-sm text-steel"><MapPin size={16} aria-hidden="true" className="shrink-0 text-brand" />Offices in the UAE and Zimbabwe</p>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <Picture id={IMG.meeting} alt="Three professionals discuss documents and a laptop around a table in a bright glass-walled office." priority sizes="(min-width:1024px) 40vw, 100vw" className="col-span-2 aspect-[16/9] w-full rounded-2xl" />
            <Picture id={IMG.fieldTeam} alt="Two maintenance workers in navy uniforms examine a tablet inside an unfinished building." sizes="(min-width:1024px) 20vw, 50vw" className="aspect-[4/3] w-full rounded-2xl" />
            <Picture id={IMG.camera} alt="Technician in dark workwear repairs a dome security camera beside a commercial building using a ladder." sizes="(min-width:1024px) 20vw, 50vw" className="aspect-[4/3] w-full rounded-2xl" />
          </div>
        </div>
      </section>

      {/* Where you could fit */}
      <Section tone="mist">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeader badge="Where you could fit" title="Teams across the whole project" lead="Our work runs from the first survey to long-term support. Pick the area closest to your experience and register your interest." />
          </div>
          <ul className="divide-y divide-line border-y border-line">
            {areas.map((a) => (
              <li key={a.name} className="reveal">
                <a href="#apply" onClick={() => setApplyFor(a.name)} aria-label={`Register interest in ${a.name}`} className="group flex items-center justify-between gap-6 rounded-lg px-2 py-6 transition-colors hover:bg-white sm:px-4">
                  <span>
                    <span className="block text-xl font-semibold text-ink">{a.name}</span>
                    <span className="mt-1.5 block max-w-xl leading-relaxed text-steel">{a.blurb}</span>
                  </span>
                  <span aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line text-steel transition group-hover:border-brand group-hover:bg-brand group-hover:text-white"><ArrowUpRight size={18} /></span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* Technology */}
      <section className="bg-white py-14 sm:py-16" aria-label="Technology you could work with">
        <div className="container-site">
          <p className="reveal text-center text-sm text-steel">You would work with equipment from manufacturers such as these</p>
          <LogoMarquee logos={partnersLogos} label="Technology manufacturers we work with" className="mt-8" />
        </div>
      </section>

      {/* Story */}
      <Section tone="dark">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Picture id={IMG.survey} alt="Two technicians inspect electrical wiring in an unfinished office beside a ladder, toolbox, and tablet." className="reveal aspect-[4/3] w-full rounded-2xl" />
          <div>
            <SectionHeader badge="Life at Solomon Radclyffe" title="From first survey to end of life" lead="We stay with a system through design, installation, commissioning and support, so the people who build it also see how it performs." />
            <dl className="reveal mt-10 grid grid-cols-3 gap-6 border-t border-white/15 pt-8">
              {stats.filter((s) => s.verified).map((s) => (
                <div key={s.label}><dd className="text-3xl font-semibold text-white sm:text-4xl">{s.value}</dd><dt className="mt-1 text-sm text-white/70">{s.label}</dt></div>
              ))}
            </dl>
          </div>
        </div>
      </Section>

      {/* Open roles (only when vacancies exist) */}
      {roles.length > 0 ? (
      <Section id="open-roles" label="Open roles" className="scroll-mt-24">
        <SectionHeader badge="Open roles" title="Find your role" lead="Filter by area or location, or search by keyword." />
            <div className="reveal mt-8 rounded-xl border border-line bg-mist p-4 sm:p-5">
              <div className="grid gap-4 md:grid-cols-[1.4fr_1fr_1fr_auto] md:items-end">
                <div>
                  <label htmlFor="r-search" className="mb-1.5 block text-sm font-medium text-ink">Search roles</label>
                  <div className="relative"><Search size={18} aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-steel-light" />
                    <input id="r-search" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Job title or keyword" className="field !pl-10" /></div>
                </div>
                <div>
                  <label htmlFor="r-dept" className="mb-1.5 block text-sm font-medium text-ink">Area</label>
                  <select id="r-dept" value={dept} onChange={(e) => setDept(e.target.value)} className="field"><option value="">All areas</option>{departments.map((d) => <option key={d}>{d}</option>)}</select>
                </div>
                <div>
                  <label htmlFor="r-loc" className="mb-1.5 block text-sm font-medium text-ink">Location</label>
                  <select id="r-loc" value={loc} onChange={(e) => setLoc(e.target.value)} className="field"><option value="">All locations</option>{locations.map((l) => <option key={l}>{l}</option>)}</select>
                </div>
                <Button variant="ghost" onClick={clear} className={cn(!filtered && 'invisible')} aria-label="Clear all filters"><X size={16} aria-hidden="true" />Clear</Button>
              </div>
            </div>
            <p role="status" aria-live="polite" className="mt-5 text-sm text-steel">Showing {shown.length} of {roles.length} {roles.length === 1 ? 'role' : 'roles'}</p>
            {shown.length > 0 ? (
              <ul className="mt-4 divide-y divide-line border-y border-line">
                {shown.map((r) => (
                  <li key={r.id} className="flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between">
                    <div className="min-w-0">
                      <h3 className="text-h3 font-semibold">{r.title}</h3>
                      <p className="mt-1.5 max-w-2xl text-steel">{r.summary}</p>
                      <ul className="mt-3 flex flex-wrap gap-2" aria-label="Role details"><li><Badge tone="brand">{r.department}</Badge></li><li><Badge><MapPin size={12} aria-hidden="true" />{r.location}</Badge></li><li><Badge>{r.type}</Badge></li></ul>
                    </div>
                    <Button to="#apply" variant="outline" size="sm" className="shrink-0" onClick={() => setApplyFor(r.title)} aria-label={`Apply for ${r.title}`}>Apply<ArrowRight size={16} aria-hidden="true" /></Button>
                  </li>
                ))}
              </ul>
            ) : (
              <Card className="mt-4 p-10 text-center">
                <h3 className="text-h3 font-semibold">No open roles match those filters</h3>
                <p className="mx-auto mt-2 max-w-md text-steel">Clear the filters, or send us your details and tell us what you are looking for.</p>
                <div className="mt-6 flex flex-wrap justify-center gap-3"><Button onClick={clear}>Clear filters</Button><Button to="#apply" variant="outline" onClick={() => setApplyFor(GENERAL)}>Send us your CV</Button></div>
              </Card>
            )}
      </Section>
      ) : <span id="open-roles" className="block scroll-mt-24" aria-hidden="true" />}

      {/* How it works */}
      <Section tone="mist">
        <SectionHeader badge="How it works" title="What happens after you apply" />
        <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
          {steps.map((s) => (
            <li key={s.h} className="reveal border-t-2 border-ink pt-5"><h3 className="text-h3 font-semibold">{s.h}</h3><p className="mt-3 leading-relaxed text-steel">{s.p}</p></li>
          ))}
        </ol>
      </Section>

      {/* Application */}
      <Section id="apply" label="Apply" className="scroll-mt-24">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
          <div>
            <SectionHeader badge={roles.length ? 'Apply' : 'Open roles'} title={roles.length ? 'Apply or join our talent network' : 'No vacancies listed right now'} lead={roles.length ? 'Choose an area or a role, or send a general application and we will keep your details for future openings.' : 'We are always interested in meeting capable engineers, project managers and service technicians. Send us your details and we will get in touch when something suits you.'} />
            <Card className="mt-8 p-6 sm:p-8"><CareersForm role={applyFor} onRole={setApplyFor} roleOptions={roleOptions} /></Card>
          </div>
          <aside className="space-y-8 lg:pt-28">
            <div><h2 className="text-lg font-semibold">Prefer email?</h2><a href={`mailto:${CONTACT_EMAIL}?subject=Careers`} className="mt-2 inline-flex items-center gap-2 text-brand underline-offset-4 hover:underline"><Mail size={18} aria-hidden="true" />{CONTACT_EMAIL}</a></div>
            <div><h2 className="text-lg font-semibold">Where we hire</h2><ul className="mt-3 space-y-1 text-steel"><li>United Arab Emirates</li><li>Zimbabwe</li></ul></div>
          </aside>
        </div>
      </Section>

      <CTABand title="Questions about working with us?" text="Get in touch and we will point you to the right person on the team.">
        <Button to="/contact" variant="light" size="lg">Contact the team<ArrowRight size={18} aria-hidden="true" /></Button>
      </CTABand>
    </>
  );
}
