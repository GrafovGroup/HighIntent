const mode = process.env.SITE_ENV || 'preview';
if (!['preview', 'production'].includes(mode))
  throw new Error('SITE_ENV must be preview or production.');
const origin = new URL(process.env.SITE_ORIGIN || 'https://highintent.ca');
if (origin.protocol !== 'https:' || origin.href !== origin.origin + '/')
  throw new Error('SITE_ORIGIN must be an HTTPS origin.');
const endpoint = process.env.FORM_ENDPOINT || 'https://formspree.io/f/mrpqodvj';
const relative = endpoint.startsWith('/');
const url = new URL(endpoint, origin);
if (
  (!relative && !endpoint.startsWith('https://')) ||
  url.protocol !== 'https:' ||
  (relative && (endpoint.startsWith('//') || url.origin !== origin.origin)) ||
  endpoint.includes('\\') ||
  /[?#]/.test(endpoint) ||
  url.username ||
  url.password
) {
  throw new Error(
    'Use an HTTPS form endpoint or same-origin path without credentials, query or fragment.',
  );
}
export const config = {
  production: mode === 'production',
  origin: origin.origin,
  email: 'info@highintent.ca',
  domainEmail: 'domains@highintent.ca',
  formEndpoint: endpoint,
  analyticsEnabled: process.env.ANALYTICS_ENABLED === 'true',
};
