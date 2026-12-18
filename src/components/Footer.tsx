import { Link } from 'react-router-dom';
import { Logo } from './Logo';
import { FrameLines } from './Section';
import { ArrowLink } from './ui/ArrowLink';
import { solutions, footerExplore } from '@/data/site';
import { CONTACT_EMAIL } from '@/utils/content';

const col = 'text-sm text-fg-mute transition-colors duration-200 hover:text-fg-strong';
const company: [string, string][] = [['Who We Are', '/who-we-are'], ['Company Story', '/who-we-are/company-story'], ['Vision', '/who-we-are/vision'], ['Leadership & Board', '/who-we-are/leadership-board'], ['Why Solomon Radclyffe', '/who-we-are/why-solomon-radclyffe'], ['Careers', '/careers']];
const legal: [string, string][] = [['Privacy Policy', '/privacy-policy'], ['Terms of Use', '/terms-of-use']];

function Column({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <nav aria-label={title}>
      <h2 className="text-micro mb-6 text-label">{title}</h2>
      <ul className="space-y-3">{links.map(([l, h]) => <li key={h}><Link className={col} to={h}>{l}</Link></li>)}</ul>
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="surface-ink-deep relative">
      <FrameLines />
      <div className="container-site relative pb-10 pt-[72px] md:pt-[136px]">
        <Link to="/" aria-label="Solomon Radclyffe Intelligent Solutions home" className="inline-block">
          <Logo className="h-16 md:h-20" sizes="(min-width:768px) 125px, 100px" />
        </Link>
        <div className="mt-16 grid gap-12 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <p className="max-w-xs leading-relaxed text-fg-mute">Intelligent solutions and integration across the Middle East, Africa and Eastern Europe. Turnkey design, installation and lifecycle support.</p>
            <ArrowLink href={`mailto:${CONTACT_EMAIL}`} className="mt-6">{CONTACT_EMAIL}</ArrowLink>
          </div>
          <Column title="Solutions" links={solutions.map((s) => [s.name, `/solutions/${s.slug}`])} />
          <Column title="Company" links={company} />
          <div className="space-y-12">
            <Column title="Explore" links={footerExplore.map((l) => [l.label, l.href])} />
            <Column title="Legal" links={legal} />
          </div>
        </div>
        <div className="text-micro mt-20 flex flex-col gap-4 border-t border-hairline pt-6 text-fg-mute md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Solomon Radclyffe Intelligent Solutions. All rights reserved.</p>
          <ul className="flex flex-wrap gap-x-8 gap-y-2">
            <li><Link className="hover:text-fg-strong" to="/privacy-policy">Privacy Policy</Link></li>
            <li><Link className="hover:text-fg-strong" to="/terms-of-use">Terms of Use</Link></li>
            <li>UAE · Zimbabwe</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
