import { useRef, useState, type FormEvent } from 'react';
import { CheckCircle2, AlertTriangle, Loader2 } from 'lucide-react';
import { CONTACT_EMAIL } from '@/utils/content';
import { Field } from './ui/Field';
import { Button } from './ui/Button';

const ENDPOINT = (import.meta.env.VITE_FORM_ENDPOINT as string | undefined)?.trim();
export const GENERAL = 'General application';
type Values = { name: string; email: string; phone: string; country: string; role: string; link: string; message: string };
const empty = (role: string): Values => ({ name: '', email: '', phone: '', country: '', role, link: '', message: '' });
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(v: Values) {
  const e: Partial<Record<keyof Values, string>> = {};
  if (!v.name.trim()) e.name = 'Enter your full name.';
  if (!v.email.trim()) e.email = 'Enter your email address.';
  else if (!emailRe.test(v.email.trim())) e.email = 'Enter a valid email address, for example name@example.com.';
  if (v.phone && !/^[+()\d\s.-]{6,20}$/.test(v.phone.trim())) e.phone = 'Enter a valid phone number, or leave it blank.';
  if (!v.country.trim()) e.country = 'Enter the country where you are based.';
  if (!v.role) e.role = 'Choose a role or a general application.';
  if (v.link && !/^https?:\/\/\S+\.\S+/i.test(v.link.trim())) e.link = 'Enter a full link starting with http:// or https://, or leave it blank.';
  if (v.message.trim().length < 10) e.message = 'Tell us a little about yourself (at least 10 characters).';
  return e;
}

/** Application form. Same honesty rule as the contact form: it never reports success unless an endpoint accepted the message. */
export function CareersForm({ role, onRole, roleOptions }: { role: string; onRole: (r: string) => void; roleOptions: string[] }) {
  const [v, setV] = useState<Values>(empty(role));
  const [errors, setErrors] = useState<ReturnType<typeof validate>>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error' | 'unconfigured'>('idle');
  const started = useRef(Date.now());
  const honey = useRef<HTMLInputElement>(null);
  const summary = useRef<HTMLDivElement>(null);
  const val = { ...v, role };
  const set = (k: keyof Values) => (e: { target: { value: string } }) => (k === 'role' ? onRole(e.target.value) : setV((p) => ({ ...p, [k]: e.target.value })));
  const common = (k: keyof Values) => ({ id: `c-${k}`, 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `e-${k}` : undefined, value: val[k], onChange: set(k), className: `field ${errors[k] ? '!border-red-600' : ''}` });

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const errs = validate(val);
    setErrors(errs);
    if (Object.keys(errs).length) { setStatus('idle'); requestAnimationFrame(() => summary.current?.focus()); return; }
    if (honey.current?.value) { setStatus('success'); return; } // bots: silently drop
    if (!ENDPOINT) { setStatus('unconfigured'); return; }
    setStatus('sending');
    try {
      const res = await fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ ...val, source: 'website-careers', elapsedMs: Date.now() - started.current }), signal: AbortSignal.timeout(15000) });
      if (!res.ok) throw new Error(String(res.status));
      setStatus('success'); setV(empty(GENERAL)); onRole(GENERAL);
    } catch { setStatus('error'); }
  }

  if (status === 'success') {
    return (
      <div role="status" className="rounded-xl border border-brand/30 bg-brand-tint p-8">
        <CheckCircle2 className="text-brand" size={32} aria-hidden="true" />
        <h3 className="mt-4 text-h3 font-semibold">Thank you. Your application has reached our team.</h3>
        <p className="mt-2 text-steel">We will be in touch.</p>
      </div>
    );
  }
  const list = Object.values(errors);
  return (
    <form onSubmit={onSubmit} noValidate aria-label="Careers application form" className="space-y-5">
      {list.length > 0 && (
        <div ref={summary} tabIndex={-1} role="alert" className="rounded-lg border border-red-300 bg-red-50 p-4 text-sm text-red-900">
          <p className="font-semibold">Please fix {list.length === 1 ? 'this field' : `these ${list.length} fields`}:</p>
          <ul className="mt-1 list-disc pl-5">{list.map((m) => <li key={m}>{m}</li>)}</ul>
        </div>
      )}
      <p className="text-sm text-steel">Fields marked <span className="text-red-700">*</span> are required.</p>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="c-name" label="Full name" required error={errors.name}><input {...common('name')} type="text" autoComplete="name" required /></Field>
        <Field id="c-email" label="Email" required error={errors.email}><input {...common('email')} type="email" autoComplete="email" inputMode="email" required /></Field>
        <Field id="c-phone" label="Phone" hint="optional" error={errors.phone}><input {...common('phone')} type="tel" autoComplete="tel" inputMode="tel" /></Field>
        <Field id="c-country" label="Country you are based in" required error={errors.country}><input {...common('country')} type="text" autoComplete="country-name" required /></Field>
        <Field id="c-role" label="Role" required error={errors.role}>
          <select {...common('role')} required>{roleOptions.map((o) => <option key={o}>{o}</option>)}</select>
        </Field>
        <Field id="c-link" label="Link to your CV or profile" hint="optional" error={errors.link}><input {...common('link')} type="url" inputMode="url" placeholder="https://" /></Field>
      </div>
      <p className="-mt-2 text-sm text-steel">File uploads are not supported yet. Share a link (LinkedIn, Google Drive, a portfolio) or mention your CV in the message and we will ask for it.</p>
      <Field id="c-message" label="Tell us about yourself" required error={errors.message}><textarea {...common('message')} rows={6} required /></Field>
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden"><label>Leave this field empty<input ref={honey} type="text" name="website" tabIndex={-1} autoComplete="off" /></label></div>
      {(status === 'error' || status === 'unconfigured') && (
        <div role="alert" className="flex gap-3 rounded-lg border border-red-300 bg-red-50 p-4 text-sm text-red-900">
          <AlertTriangle size={20} className="mt-0.5 shrink-0" aria-hidden="true" />
          <p>{status === 'unconfigured'
            ? <>This form is not connected to a mail service yet, so your application has not been sent. Please email us directly at <a className="font-medium underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</>
            : <>Something went wrong sending that. Please try again, or email <a className="font-medium underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</>}</p>
        </div>
      )}
      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit" size="lg" disabled={status === 'sending'} className="min-w-[10rem] disabled:opacity-70">
          {status === 'sending' ? <><Loader2 className="animate-spin" size={18} aria-hidden="true" />Sending…</> : 'Send application'}
        </Button>
        <p className="text-sm text-steel">We use your details only to consider your application.</p>
      </div>
    </form>
  );
}
