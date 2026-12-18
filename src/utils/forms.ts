/**
 * Form delivery through Web3Forms (https://web3forms.com).
 * The access key is designed to be public: it only lets a form send mail to the inbox
 * registered for it. VITE_WEB3FORMS_KEY overrides it, e.g. for a test inbox.
 */
const ENDPOINT = 'https://api.web3forms.com/submit';
export const WEB3FORMS_KEY =
  (import.meta.env.VITE_WEB3FORMS_KEY as string | undefined)?.trim() || '2666ec91-44f2-415e-bdb4-7a5ba32b0ad4';

/** Sends one submission. Resolves only when Web3Forms confirms it; throws otherwise. */
export async function sendForm(subject: string, fields: Record<string, string>): Promise<void> {
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ access_key: WEB3FORMS_KEY, subject, from_name: 'Solomon Radclyffe website', ...fields }),
    signal: AbortSignal.timeout(15000),
  });
  const data = (await res.json().catch(() => null)) as { success?: boolean } | null;
  if (!res.ok || !data?.success) throw new Error(`Web3Forms ${res.status}`);
}
