import { Link } from 'react-router-dom';
export function Breadcrumbs({ trail }: { trail: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-micro mb-8 text-fg-mute">
      <ol className="flex flex-wrap items-center gap-2">
        <li><Link to="/" className="hover:text-fg-strong">Home</Link></li>
        {trail.map((t, i) => (
          <li key={t.label} className="flex items-center gap-2">
            <span aria-hidden="true">/</span>
            {t.href && i < trail.length - 1 ? <Link to={t.href} className="hover:text-fg-strong">{t.label}</Link> : <span aria-current="page" className="text-label">{t.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
