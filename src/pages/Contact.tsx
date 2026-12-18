import { Hero } from '@/components/Hero';
import { Section } from '@/components/Section';
import { ContactForm } from '@/components/ContactForm';
import { ArrowLink, CardIndex } from '@/components/ui';
import { usePageMeta } from '@/hooks/usePageMeta';
import { copy, CONTACT_EMAIL } from '@/utils/content';
import { offices, telHref } from '@/data/site';

export default function Contact() {
  const c = copy('contact'); usePageMeta(c.title, c.description, '/contact');
  const [form, steps] = c.sections;
  return (
    <>
      <Hero title={c.h1} lead={c.lead} image={c.heroImages?.[0]?.id ?? form.images![0].id} alt={c.heroImages?.[0]?.alt ?? form.images![0].alt} trail={[{ label: 'Contact' }]} />
      <Section surface="paper">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
          <div><h2 className="text-h2">{form.h2}</h2><p className="text-lead mb-10 mt-6 text-fg-mute">{form.intro}</p><ContactForm /></div>
          <aside className="space-y-12 lg:border-l lg:border-hairline lg:pl-12">
            <div><h2 className="text-micro text-label">Email</h2><ArrowLink href={`mailto:${CONTACT_EMAIL}`} className="mt-4">{CONTACT_EMAIL}</ArrowLink></div>
            <div><h2 className="text-micro text-label">Our offices</h2><ul className="mt-4 space-y-6">{offices.map((o) => <li key={o.country}><p className="text-fg-strong">{o.country}</p><address className="mt-1 text-sm not-italic text-fg-mute">{o.address.join(', ')}</address><ul className="mt-2 space-y-1">{o.phones.map((n) => <li key={n}><ArrowLink href={telHref(n)}>{n}</ArrowLink></li>)}</ul></li>)}</ul></div>
            <div><h2 className="text-micro text-label">{steps.h2}</h2>
              <ol className="rows mt-4">{steps.items.map((i, n) => <li key={i.h} className="grid grid-cols-[2.5rem_1fr] gap-2 py-5"><CardIndex n={n + 1} className="pt-1" /><div><h3 className="font-medium text-fg-strong">{i.h}</h3><p className="mt-1 text-sm text-fg-mute">{i.p}</p></div></li>)}</ol></div>
          </aside>
        </div>
      </Section>
    </>
  );
}
