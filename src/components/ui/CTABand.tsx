import type { ReactNode } from 'react';
/** Floating rounded call-to-action panel. Put buttons in children. */
export function CTABand({ title, text, children }: { title: string; text?: string; children: ReactNode }) {
  return (
    <section aria-label={title} className="bg-white py-16 sm:py-20">
      <div className="container-site">
        <div className="on-dark reveal rounded-2xl bg-brand px-6 py-12 text-white sm:px-12 sm:py-14">
          <div className="grid items-center gap-8 lg:grid-cols-[1.4fr_1fr]">
            <div><h2 className="text-h2 font-semibold">{title}</h2>{text && <p className="mt-4 max-w-2xl text-lg text-white">{text}</p>}</div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-start">{children}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
