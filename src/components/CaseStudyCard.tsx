import { Placeholder } from './Placeholder';
export interface CaseStudy { title: string; sector: string; location?: string; scope: string[]; outcome?: string; image?: string }
/** Reusable case-study layout. Pass approved data only; with no data it renders a marked placeholder. */
export function CaseStudyCard({ study }: { study?: CaseStudy }) {
  if (!study) return <Placeholder title="approved case study" />;
  return (
    <article className="card">
      <p className="eyebrow">{study.sector}{study.location ? ` · ${study.location}` : ''}</p>
      <h3 className="text-h3 mt-4">{study.title}</h3>
      <ul className="mt-4 list-disc space-y-1 pl-5 text-fg-mute">{study.scope.map((s) => <li key={s}>{s}</li>)}</ul>
      {study.outcome && <p className="mt-6 border-t border-hairline pt-4">{study.outcome}</p>}
    </article>
  );
}
