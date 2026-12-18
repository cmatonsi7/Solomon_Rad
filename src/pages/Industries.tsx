import { Link } from 'react-router-dom';
import { Hero } from '@/components/Hero';
import { Section, SectionHeading } from '@/components/Section';
import { Picture } from '@/components/Picture';
import { Icon } from '@/components/Icon';
import { CTASection } from '@/components/CTASection';
import { CardIndex } from '@/components/ui';
import { usePageMeta } from '@/hooks/usePageMeta';
import { copy } from '@/utils/content';
import { industries, solutions } from '@/data/site';
import { IMG } from '@/data/images';

const c = copy('industries');
export default function Industries() {
  usePageMeta(c.title, c.description, '/industries');
  const [list, fail, cta] = c.sections;
  return (
    <>
      <Hero title={c.h1} lead={c.lead} image={c.heroImages![0].id} alt={c.heroImages![0].alt} trail={[{ label: 'Industries' }]} primary={{ label: 'Discuss Your Requirements', to: '/contact' }} />
      <Section surface="paper">
        <SectionHeading eyebrow="Sectors" title={list.h2} lead={list.intro} />
        <div className="rows mt-14">
          {industries.map((x, n) => {
            const rel = solutions.filter((s) => s.sectors.includes(x.id));
            return (
              <article key={x.id} id={x.id} className="reveal grid scroll-mt-24 gap-6 py-10 md:grid-cols-[4rem_1fr_1.2fr] md:gap-10">
                <div className="flex items-center gap-4 md:flex-col md:items-start"><CardIndex n={n + 1} /><Icon name={x.icon} size={24} className="icon-signal" /></div>
                <div><h3 className="text-row">{x.name}</h3><p className="mt-3 leading-relaxed text-fg-mute">{x.text}</p></div>
                <div><p className="text-micro text-label">Relevant solutions</p>
                  <ul className="mt-4 flex flex-wrap gap-2">{rel.map((s) => <li key={s.slug}><Link to={`/solutions/${s.slug}`} className="inline-block border border-hairline px-3 py-1.5 text-sm transition-colors duration-200 hover:border-hairline-active hover:text-fg-strong">{s.name}</Link></li>)}</ul></div>
              </article>
            );
          })}
        </div>
      </Section>
      <Section surface="ink">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Picture id={fail.images![0].id} alt={fail.images![0].alt} className="reveal aspect-[4/3] w-full" />
          <div><SectionHeading eyebrow="Risk" title={fail.h2} lead={fail.intro} /></div>
        </div>
      </Section>
      <CTASection title={cta.h2} text={cta.intro} />
    </>
  );
}
