// Shared by the static form and the Worker. Keep this module free of secrets.
export const notice = '/privacy/';
export const endpoint = '/api/pilot';
export const limits = {
  name: 100,
  email: 254,
  company: 120,
  role: 100,
  servers: 7,
  goal: 1000,
};
export type Details = Record<keyof typeof limits, string>;

export function validate(details: Details, acknowledged: boolean) {
  for (const key of Object.keys(limits) as (keyof Details)[]) {
    const value = details[key];
    const singleLine = key === 'goal' ? value.replace(/\r?\n/g, '') : value;
    if (
      value.length > limits[key] ||
      /[\x00-\x1f\x7f-\x9f\u2028\u2029]/.test(singleLine)
    )
      return 'Check field lengths and remove unexpected control characters.';
  }
  if (!details.name.trim() || !details.company.trim())
    return 'Enter your full name and company.';
  const [local, domain, ...extra] = details.email.trim().split('@');
  if (
    !domain ||
    extra.length ||
    !/^[a-z0-9_+.'%-]{1,64}$/i.test(local) ||
    local.startsWith('.') ||
    local.endsWith('.') ||
    local.includes('..') ||
    !domain.includes('.') ||
    domain
      .split('.')
      .some((part) => !/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(part))
  )
    return 'Enter a valid work email.';
  if (details.servers && !/^\d{1,7}$/.test(details.servers))
    return 'Enter a whole number of servers, up to 9,999,999.';
  // Catch common accidental pastes. This cannot identify all confidential text.
  if (
    /-----BEGIN [A-Z ]*PRIVATE KEY-----|\b(?:password|api[_-]?key|access[_-]?token|authorization)\s*[:=]|^\s*\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}:\d{2}/im.test(
      details.goal,
    )
  )
    return 'Remove credentials or log excerpts and describe your use case in general terms.';
  if (!acknowledged) return 'Please acknowledge the privacy notice.';
}
