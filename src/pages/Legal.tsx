import { Section, FrameLines } from '@/components/Section';
import { usePageMeta } from '@/hooks/usePageMeta';
import { privacyPolicy, termsOfUse, type LegalBlock, type LegalDoc } from '@/data/legal';

const link = 'text-link underline underline-offset-4';

function Block({ b, owner }: { b: LegalBlock; owner: string }) {
  if ('p' in b) return <p>{b.p}</p>;
  if ('h' in b) return <h3 className="pt-4 font-medium text-fg-strong">{b.h}</h3>;
  if ('ul' in b) return <ul className="list-disc space-y-2 pl-5 marker:text-label">{b.ul.map((t) => <li key={t}>{t}</li>)}</ul>;
  if ('ol' in b) return <ol className="list-decimal space-y-2 pl-6 marker:text-label">{b.ol.map((t) => <li key={t}>{t}</li>)}</ol>;
  if ('defs' in b) return <dl className="space-y-3">{b.defs.map(([t, d]) => <div key={t}><dt className="inline font-medium text-fg-strong">{t}: </dt><dd className="inline">{d}</dd></div>)}</dl>;
  return (
    <address className="border-l border-hairline-active pl-5 not-italic">
      {b.contact.web && <p className="font-medium text-fg-strong">{owner.split(' Intelligent')[0]}</p>}
      <p>Email: <a className={link} href={`mailto:${b.contact.email}`}>{b.contact.email}</a></p>
      {b.contact.web && <p>Website: <a className={link} href={`https://${b.contact.web}`} rel="noopener">{b.contact.web}</a></p>}
    </address>
  );
}

function Legal({ doc, path }: { doc: LegalDoc; path: string }) {
  usePageMeta(`${doc.title} | Solomon Radclyffe`, doc.intro, path, true);
  return (
    <>
      <section className="surface-ink relative">
        <FrameLines />
        <div className="container-site below-nav relative pb-16 md:pb-24">
          <p className="eyebrow mb-6">Legal</p>
          <h1 className="text-h1">{doc.title}</h1>
          <p className="text-lead mt-6 max-w-2xl text-fg-mute">{doc.owner}</p>
          <dl className="text-micro mt-8 flex flex-wrap gap-x-10 gap-y-2 text-fg-mute">
            <div><dt className="inline text-label">Effective </dt><dd className="inline">{doc.effective}</dd></div>
            <div><dt className="inline text-label">Last updated </dt><dd className="inline">{doc.updated}</dd></div>
          </dl>
        </div>
      </section>
      <Section surface="paper"><div className="mx-auto max-w-3xl">
        {doc.sections.map((s) => (
          <section key={s.h} className="mb-10 border-t border-hairline pt-6">
            <h2 className="text-h3">{s.h}</h2>
            <div className="mt-4 space-y-4 leading-relaxed text-fg-mute">{s.blocks.map((b, i) => <Block key={i} b={b} owner={doc.owner} />)}</div>
          </section>
        ))}
        <div className="border-t border-hairline pt-8">{doc.signoff.map((l) => <p key={l} className="font-medium text-fg-strong">{l}</p>)}</div>
      </div></Section>
    </>
  );
}

export function Privacy() { return <Legal doc={privacyPolicy} path="/privacy-policy" />; }
export function Terms() { return <Legal doc={termsOfUse} path="/terms-of-use" />; }
