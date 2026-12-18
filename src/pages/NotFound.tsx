import { FrameLines } from '@/components/Section';
import { Button } from '@/components/ui';
import { usePageMeta } from '@/hooks/usePageMeta';
export default function NotFound() {
  usePageMeta('Page not found | Solomon Radclyffe', 'The page you requested could not be found.', '/404', true);
  return (
    <section className="surface-ink relative">
      <FrameLines />
      <div className="container-site below-nav relative min-h-[70vh] pb-28">
        <p className="eyebrow">Error 404</p><h1 className="text-h1 mt-6 max-w-3xl">We could not find that page</h1>
        <p className="text-lead mt-6 text-fg-mute">The address may have changed or been mistyped.</p>
        <div className="mt-10 flex flex-wrap gap-3"><Button to="/">Back to home</Button><Button to="/solutions" variant="ghost">Explore Solutions</Button><Button to="/contact" variant="ghost">Contact Our Team</Button></div>
      </div>
    </section>
  );
}
