import { Section, FrameLines } from '@/components/Section';
import { usePageMeta } from '@/hooks/usePageMeta';
import { Placeholder } from '@/components/Placeholder';
import { CONTACT_EMAIL } from '@/utils/content';

function Legal({ title, path, intro, sections }: { title: string; path: string; intro: string; sections: [string, React.ReactNode][] }) {
  usePageMeta(`${title} | Solomon Radclyffe`, intro, path, true);
  return (
    <>
      <section className="surface-ink relative">
        <FrameLines />
        <div className="container-site below-nav relative pb-16 md:pb-24"><p className="eyebrow mb-6">Legal</p><h1 className="text-h1">{title}</h1><p className="text-lead mt-6 max-w-2xl text-fg-mute">{intro}</p></div>
      </section>
      <Section surface="paper"><div className="mx-auto max-w-3xl">
        <div role="note" className="mb-12 border border-caution p-5 text-caution"><strong className="font-medium">Draft for legal review.</strong> This page is a structural draft and is not an approved company policy. Do not publish without review by qualified legal counsel.</div>
        {sections.map(([h, body]) => <section key={h} className="mb-10 border-t border-hairline pt-6"><h2 className="text-h3">{h}</h2><div className="mt-3 leading-relaxed text-fg-mute">{body}</div></section>)}
      </div></Section>
    </>
  );
}
const tbd = (t: string) => <Placeholder title={t} />;
export function Privacy() {
  return <Legal title="Privacy Policy" path="/privacy-policy" intro="How Solomon Radclyffe Intelligent Solutions handles personal information submitted through this website. Draft pending legal review." sections={[
    ['Who we are', <p>Solomon Radclyffe Intelligent Solutions. Contact: <a className="text-link underline underline-offset-4" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. {`Registered legal entity name and address to be supplied.`}</p>],
    ['Information the contact form collects', <p>Full name, company, business email, phone number (optional), country, enquiry type and message. We use these details only to respond to your enquiry.</p>],
    ['Legal basis, retention and sharing', tbd('legal basis, retention periods and recipients')],
    ['Cookies and analytics', tbd('cookie and analytics disclosure (none have been configured in this build)')],
    ['Your rights and international transfers', tbd('rights by jurisdiction (UAE, Zimbabwe and other regions served)')],
  ]} />;
}
export function Terms() {
  return <Legal title="Terms of Use" path="/terms-of-use" intro="Conditions for using this website. Draft pending legal review." sections={[
    ['Use of this website', tbd('acceptable use terms')], ['Intellectual property', tbd('ownership of content and trademarks')],
    ['Information and liability', tbd('disclaimers and limitation of liability')], ['Governing law', tbd('governing law and jurisdiction')],
  ]} />;
}
