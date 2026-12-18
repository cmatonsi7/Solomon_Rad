import type { ReactNode } from 'react';
/** Labelled form field with inline error. Must live at module level (not inside a form component) so inputs keep focus while typing. */
export function Field({ id, label, required, hint, error, children }: { id: string; label: string; required?: boolean; hint?: string; error?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-fg-strong">{label}{required && <span aria-hidden="true" className="text-alert"> *</span>}{hint && <span className="font-normal text-fg-mute"> ({hint})</span>}</label>
      {children}
      {error && <p id={`e-${id.replace(/^[a-z]+-/, '')}`} className="mt-2 text-sm text-alert">{error}</p>}
    </div>
  );
}
