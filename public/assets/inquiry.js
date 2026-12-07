const consultationFields = { name: 120, company: 160, email: 254, services: 400, area: 250, desired: 1400, phone: 50, website: 500 };
const chatFields = { name: consultationFields.name, email: consultationFields.email, message: 1400 };
const domainFields = { email: 254, offer: 32, currency: 3, message: 3000, company: 160, phone: 50 };
const fieldSets = {
  chat: chatFields,
  consultation: consultationFields,
  domain: { name: 120, ...domainFields },
  legacyDomain: { firstName: 100, lastName: 100, ...domainFields },
};
const requiredFields = {
  consultation: ['name', 'company', 'email', 'services', 'area'],
  chat: ['name', 'email', 'message'],
  domain: ['name', 'email'],
  legacyDomain: ['firstName', 'lastName', 'email'],
};
// The same pattern validates the amount on a native HTML submission.
export const domainOfferAmountPattern = String.raw`\s*(?=.*[1-9])(?:[0-9]+(?:[.,][0-9]{1,2})?|[0-9]{1,3}(?:,[0-9]{3})+(?:\.[0-9]{1,2})?|[0-9]{1,3}(?:[ \u00a0\u202f][0-9]{3})+(?:[.,][0-9]{1,2})?)\s*`;
const domainOfferAmount = new RegExp('^' + domainOfferAmountPattern + '$', 'u');
const offerCurrencies = ['CAD', 'USD'];
const messages = {
  en: {
    required: 'Complete this field.',
    length: 'Shorten this entry.',
    email: 'Enter a valid email address.',
    offer: 'Enter a positive amount with up to two decimal places.',
    currency: 'Choose CAD or USD.',
    offerPreview: amount => 'Your offer: ' + amount,
    website: 'Enter a complete website address beginning with https:// or http://.',
    invalid: 'Review the marked fields.',
    waiting: 'Sending your request…',
    error: 'We couldn’t confirm receipt. Your entries are still here. Try again or email us.',
    rateLimited: 'Too many requests came in at once. Please wait a minute before trying again.',
    received: 'Message received',
    success: 'Thank you. We’ve received your message.',
    domainSuccess: (domain) => 'Thank you. We’ve received your inquiry about ' + domain + '.',
    retry: 'Retry sending',
  },
  fr: {
    required: 'Remplissez ce champ.',
    length: 'Raccourcissez votre réponse.',
    email: 'Entrez une adresse courriel valide.',
    offer: 'Indiquez un montant positif avec au plus deux décimales.',
    currency: 'Choisissez CAD ou USD.',
    offerPreview: amount => 'Votre offre : ' + amount,
    website: 'Entrez une adresse Web complète commençant par https:// ou http://.',
    invalid: 'Vérifiez les champs indiqués.',
    waiting: 'Envoi de votre demande…',
    error:
      'Nous n’avons pas pu confirmer la réception. Vos réponses sont toujours là. Réessayez ou écrivez-nous.',
    rateLimited: 'Trop de demandes sont arrivées en même temps. Attendez une minute avant de réessayer.',
    received: 'Message reçu',
    success: 'Merci. Nous avons reçu votre message.',
    domainSuccess: (domain) => 'Merci. Nous avons reçu votre demande au sujet de ' + domain + '.',
    retry: 'Réessayer l’envoi',
  },
};

function fieldProfile(data, kind) {
  // Previously published domain forms send separate first and last names.
  if (kind === 'domain' && !Object.hasOwn(data, 'name') && ('firstName' in data || 'lastName' in data)) return 'legacyDomain';
  return kind;
}

export function formatDomainOffer(value, currency, lang) {
  if (!value || value.length > domainFields.offer || !domainOfferAmount.test(value) || !offerCurrencies.includes(currency)) return '';
  const amount = value.trim();
  const fraction = amount.match(/[.,]([0-9]{1,2})$/);
  const whole = (fraction ? amount.slice(0, fraction.index) : amount).replace(/[,\s]/g, '');
  const cents = (fraction?.[1] ?? '').padEnd(2, '0');
  const formatter = new Intl.NumberFormat(lang + '-CA', { style: 'currency', currency, currencyDisplay: 'code' });
  // Formatting the integer as a BigInt preserves every digit of large offers.
  const formatted = formatter.formatToParts(BigInt(whole)).map(part => part.type === 'fraction' ? cents : part.value).join('');
  return messages[lang].offerPreview(formatted);
}

export function validateInquiry(data, kind = 'consultation') {
  const errors = {};
  const profile = fieldProfile(data, kind);
  for (const [name, limit] of Object.entries(fieldSets[profile])) {
    const value = kind === 'domain' ? data[name] ?? '' : data[name];
    if (typeof value !== 'string' || (requiredFields[profile].includes(name) && !value.trim())) errors[name] = 'required';
    else if (value.length > limit) errors[name] = 'length';
  }
  if (!errors.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.email = 'email';
  if (kind === 'domain') {
    if (!errors.offer && data.offer?.trim() && !domainOfferAmount.test(data.offer)) errors.offer = 'offer';
    if ((data.currency || (profile === 'domain' && data.offer)) && !offerCurrencies.includes(data.currency)) errors.currency = 'currency';
  }
  if (!errors.website && data.website) {
    try {
      const url = new URL(data.website);
      if (!['https:', 'http:'].includes(url.protocol) || !url.hostname) errors.website = 'website';
    } catch {
      errors.website = 'website';
    }
  }
  return errors;
}

export function createSubmission(endpoint, lang, fetcher = fetch, kind = 'consultation') {
  let pending = false;
  let complete = false;
  return async function send(data) {
    if (complete || pending) return { state: 'ignored' };
    const errors = validateInquiry(data, kind);
    if (Object.keys(errors).length) return { state: 'invalid', errors };
    if (data._gotcha) return { state: 'error' };
    pending = true;
    const timeout = new AbortController();
    const timer = setTimeout(() => timeout.abort(), 15000);
    try {
      const response = await fetcher(endpoint, {
        method: 'POST',
        credentials: 'omit',
        referrerPolicy: 'strict-origin',
        redirect: 'error',
        headers: { Accept: 'application/json', 'Accept-Language': lang },
        body: new URLSearchParams(data),
        signal: timeout.signal,
      });
      if (response.status === 429) return { state: 'rateLimited' };
      if (!response.ok) return { state: 'error' };
      const result = await response.json();
      if (result?.error || result?.errors?.length || result?.ok === false || typeof result?.next !== 'string')
        return { state: 'error' };
      complete = true;
      return { state: 'success' };
    } catch {
      return { state: 'error' };
    } finally {
      clearTimeout(timer);
      pending = false;
    }
  };
}

const events = new Set([
  'consultation_click',
  'consultation_start',
  'consultation_submit_success',
  'contact_email_click',
]);
export function signal(name) {
  if (
    !events.has(name) ||
    document.documentElement.dataset.analytics !== 'enabled' ||
    window.highIntentConsent?.analytics !== true
  )
    return;
  const language = document.documentElement.lang.startsWith('fr') ? 'fr-CA' : 'en-CA';
  window.dispatchEvent(new CustomEvent('highintent:measure', { detail: { event: name, language } }));
}

// An older release permanently redirected both listing addresses to the directory.
async function restoreListingAddress() {
  const path = window.location.pathname.replace(/\/$/, '');
  try {
    const refreshed = await Promise.all([path, path + '/'].map(async (address) => {
      const response = await fetch(address, { cache: 'reload', mode: 'same-origin', redirect: 'error' });
      if (!response.ok) return false;
      const page = new DOMParser().parseFromString(await response.text(), 'text/html');
      return page.body.dataset.page === document.body.dataset.page;
    }));
    if (refreshed.every(Boolean)) history.replaceState(history.state, '', path + window.location.hash);
  } catch {
    // The form at the recovery URL is usable even if refreshing the cache fails.
  }
}

function attachForm(form) {
  const lang = form.dataset.lang;
  const copy = messages[lang];
  const kind = Object.hasOwn(fieldSets, form.dataset.inquiry) ? form.dataset.inquiry : 'consultation';
  if (kind === 'domain' && window.location.search === '?restore=1') void restoreListingAddress();
  const send = createSubmission(form.action, lang, fetch, kind);
  const status = form.querySelector('[data-inquiry-status]');
  const button = form.querySelector('button[type=submit]');
  const currency = kind === 'domain' ? form.querySelector('select[name="currency"]') : null;
  const preview = form.querySelector('[data-offer-preview]');
  function updateOfferPreview() {
    const text = formatDomainOffer(form.elements.offer.value, currency.value, lang);
    preview.textContent = text;
    preview.hidden = !text;
  }
  if (currency && preview) {
    form.elements.offer.addEventListener('input', updateOfferPreview);
    currency.addEventListener('change', updateOfferPreview);
    updateOfferPreview();
  }
  // When the enhancement is unavailable, the browser validates and submits the same fields.
  form.noValidate = true;
  if (kind !== 'domain') form.addEventListener('input', () => signal('consultation_start'), { once: true });
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (button.disabled) return;
    const data = Object.fromEntries(
      [...new FormData(form)].map(([key, value]) => [key, String(value).trim()]),
    );
    const errors = validateInquiry(data, kind);
    for (const name of Object.keys(fieldSets[fieldProfile(data, kind)])) {
      const input = form.elements.namedItem(name);
      const hint = form.querySelector('#error-' + name);
      if (!input || !hint) continue;
      const message = errors[name] ? copy[errors[name]] : '';
      hint.textContent = message;
      if (message) input.setAttribute('aria-invalid', 'true');
      else input.removeAttribute('aria-invalid');
    }
    if (Object.keys(errors).length) {
      status.textContent = copy.invalid;
      const firstInvalid = form.elements.namedItem(Object.keys(errors)[0]);
      const disclosure = firstInvalid.closest('details:not([open])');
      if (disclosure) disclosure.open = true;
      firstInvalid.focus();
      return;
    }
    button.disabled = true;
    form.setAttribute('aria-busy', 'true');
    // Keep the submitted snapshot and visible values aligned until receipt.
    const controls = form.querySelectorAll('input,textarea');
    controls.forEach((input) => {
      input.readOnly = true;
    });
    if (currency) currency.disabled = true;
    status.textContent = copy.waiting;
    const result = await send(data);
    form.removeAttribute('aria-busy');
    if (result.state === 'success') {
      form.reset();
      if (currency && preview) updateOfferPreview();
      form.querySelector('[data-inquiry-content]').hidden = true;
      form.querySelector('[data-inquiry-heading]').textContent = copy.received;
      status.textContent = kind === 'domain' ? copy.domainSuccess(data.domain) : copy.success;
      if (kind !== 'domain') signal('consultation_submit_success');
    } else {
      controls.forEach((input) => {
        input.readOnly = false;
      });
      if (currency) currency.disabled = false;
      button.disabled = false;
      button.textContent = copy.retry;
      status.textContent = result.state === 'rateLimited' ? copy.rateLimited : copy.error;
    }
    status.focus();
  });
}

if (typeof document !== 'undefined') {
  const onDirectory = document.body.dataset.page === 'domains';
  if (onDirectory || document.querySelector('form[data-inquiry="domain"]')) {
    const scope = document.documentElement.lang.startsWith('fr') ? '/fr/domaines/' : '/domains/';
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register(scope + 'listing-navigation.js', { scope, updateViaCache: 'none' }).catch(() => {});
    }
    if (onDirectory) import('./domain-redirect-recovery.js').catch(() => {});
  }
  const menu = document.querySelector('.mobile-menu');
  if (menu) {
    menu.addEventListener('click', (event) => {
      const link = event.target.closest('a');
      if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      menu.open = false;
      if (link.pathname === location.pathname && link.hash) {
        document.getElementById(link.hash.slice(1))?.focus({ preventScroll: true });
      }
    });
    document.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape' || !menu.open) return;
      menu.open = false;
      menu.querySelector('summary').focus();
    });
    const closeOutsideMenu = (event) => {
      if (menu.open && !menu.contains(event.target)) menu.open = false;
    };
    document.addEventListener('click', closeOutsideMenu);
    document.addEventListener('focusin', closeOutsideMenu);
  }
  const languageLink = document.querySelector('.locale a');
  if (languageLink) {
    const pairedSections = new Set(['perspective', 'work', 'brand-cards', 'services', 'service-demo', 'make-offer', 'buying-steps', 'consultation']);
    const matchSection = () => {
      const id = window.location.hash.slice(1);
      languageLink.hash = pairedSections.has(id) && document.getElementById(id) ? id : '';
    };
    matchSection();
    window.addEventListener('hashchange', matchSection);
  }
  document.querySelectorAll('form[data-inquiry]').forEach(attachForm);
  document.addEventListener('click', (event) => {
    const link = event.target.closest?.('a');
    if (!link) return;
    if (link.hasAttribute('data-consultation-cta')) signal('consultation_click');
    else if (link.protocol === 'mailto:') signal('contact_email_click');
  });
}
