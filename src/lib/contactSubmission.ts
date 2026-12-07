export function acceptsNetlifyContacts(hostname: string) {
  return hostname.endsWith('.netlify.app');
}

export async function submitContact(form: HTMLFormElement, hostname: string) {
  if (!acceptsNetlifyContacts(hostname)) throw new Error('Contacts require the configured Netlify website');
  const params = new URLSearchParams();
  new FormData(form).forEach((value, key) => params.set(key, String(value).trim()));
  if (params.get('bot-field')) throw new Error('Submission refused');
  for (const field of ['fullName', 'email', 'phone', 'country', 'interest']) {
    if (!params.get(field)) throw new Error('Missing required contact information');
  }
  params.set('form-name', 'founding-partners');
  const company = params.get('company');
  if (company) params.set('message', `${params.get('message') || ''}\nCompany: ${company}; EIN / CNPJ: ${params.get('taxId') || ''}`);
  params.delete('company');
  params.delete('taxId');
  const response = await fetch('/__forms.html', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: params.toString(),
  });
  if (!response.ok) throw new Error('Contact submission refused');
}
