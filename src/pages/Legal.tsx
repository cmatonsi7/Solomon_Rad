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
        {sections.map(([h, body]) => <section key={h} className="mb-10 border-t border-hairline pt-6"><h2 className="text-h3">{h}</h2><div className="mt-3 space-y-4 leading-relaxed text-fg-mute">{body}</div></section>)}
      </div></Section>
    </>
  );
}
const tbd = (t: string) => <Placeholder title={t} />;
const mail = <a className="text-link underline underline-offset-4" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>;

// Section text drafted 2026-12-18 from what the site actually does (contact and careers forms, no analytics,
// self-hosted assets). Kept behind the "Draft for legal review" notice until counsel approves it.
export function Privacy() {
  return <Legal title="Privacy Policy" path="/privacy-policy" intro="How Solomon Radclyffe Intelligent Solutions handles personal information submitted through this website. Draft pending legal review." sections={[
    ['Who we are', <><p>Solomon Radclyffe Intelligent Solutions. Contact: {mail}.</p>{tbd('registered legal entity name and address')}</>],
    ['Information the contact form collects', <p>Full name, company, business email, phone number (optional), country, enquiry type and message. We use these details only to respond to your enquiry.</p>],
    ['Legal basis, retention and sharing', <div className="space-y-3">
      <p>We use the details you send us to respond to your enquiry or application. We do this because it is in our legitimate interest to answer the people who contact us and, where you ask us for a proposal, because it is a step towards a contract with you.</p>
      <p>We keep enquiry and application records only for as long as we need them to respond and to manage any relationship that follows. We review them at least once a year and delete or anonymise those we no longer need.</p>
      <p>We do not sell your information. We share it only with the service that delivers form submissions to our inbox and with the members of our team who need it to reply, and we disclose it to others only where the law requires us to.</p>
    </div>],
    ['Cookies and analytics', <p>This website does not use advertising or analytics cookies and does not track you across other websites. Its fonts and images are served from this website itself. If we add analytics in future, we will update this section and, where the law requires it, ask for your consent first.</p>],
    ['Your rights and international transfers', <div className="space-y-3">
      <p>Depending on where you are, you may have the right to ask for a copy of the personal information we hold about you, to have it corrected or deleted, or to object to how we use it. These include rights under the UAE’s Federal Decree-Law No. 45 of 2021 on the Protection of Personal Data and Zimbabwe’s Cyber and Data Protection Act [Chapter 12:07]. To make a request, email {mail}.</p>
      <p>We operate from offices in the UAE and Zimbabwe, so information you send us may be handled in either country. Wherever it is handled, we protect it to the standard this policy describes.</p>
    </div>],
  ]} />;
}
export function Terms() {
  return <Legal title="Terms of Use" path="/terms-of-use" intro="Conditions for using this website. Draft pending legal review." sections={[
    ['Use of this website', <p>You may use this website to learn about Solomon Radclyffe and to contact us. You agree not to misuse it, for example by attempting to gain unauthorised access, disrupting how it works, or submitting content that is unlawful, misleading or harmful.</p>],
    ['Intellectual property', <p>The text, photographs, graphics and design of this website belong to Solomon Radclyffe or are used with permission. Manufacturer and client names and logos belong to their owners and appear only to identify the products we work with and the organisations we have worked for; their appearance does not imply endorsement. You may view and print pages for your own reference, but you may not reproduce them for commercial use without our written permission.</p>],
    ['Information and liability', <p>The information on this website describes our services in general terms. It is not a design, specification or offer: every project is scoped and agreed in writing. We take care to keep it accurate, but we do not guarantee that it is complete or current and, to the extent the law allows, we are not liable for losses arising from reliance on it. Where we link to other websites, we are not responsible for their content.</p>],
    ['Governing law', <><p>These terms are governed by the laws of the United Arab Emirates, and the courts of the UAE have jurisdiction over any dispute arising from them.</p>{tbd('the emirate and courts to name, once the registered entity is confirmed')}</>],
  ]} />;
}
