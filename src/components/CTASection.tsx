import { Button } from './ui/Button';
import { ArrowLink } from './ui/ArrowLink';
import { CONTACT_EMAIL } from '@/utils/content';

/** Final call to action: the one full --signal surface on a page, with a white hairline frame inset 24px. */
export function CTASection({ title, text, primary = 'Speak to an Expert', to = '/contact' }: { title: string; text?: string; primary?: string; to?: string }) {
  return (
    <section className="surface-signal relative" aria-label="Contact call to action">
      <div aria-hidden="true" className="pointer-events-none absolute inset-6 border border-hairline" />
      <div className="container-site section-y relative grid items-center gap-10 lg:grid-cols-[1.4fr_1fr]">
        <div className="reveal">
          <h2 className="text-h2">{title}</h2>
          {text && <p className="text-lead mt-6 max-w-2xl">{text}</p>}
        </div>
        <div className="reveal flex flex-col items-start gap-6">
          <Button to={to} variant="inverse">{primary}</Button>
          <ArrowLink href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</ArrowLink>
        </div>
      </div>
    </section>
  );
}
