import { SITE } from './site';

/** False until a Web3Forms access key is set in site.config.json. */
export const formsEnabled = SITE.web3formsAccessKey !== '';

/** Sends a form to Web3Forms, which emails it to us. Throws if it was not accepted. */
export async function sendForm(form: HTMLFormElement, subject: string): Promise<void> {
  const response = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      ...Object.fromEntries(new FormData(form)),
      access_key: SITE.web3formsAccessKey,
      subject,
      from_name: `${SITE.name} website`,
    }),
  });
  const result = await response.json();
  if (!response.ok || !result.success) throw new Error(result.message ?? 'Form was not accepted');
}
