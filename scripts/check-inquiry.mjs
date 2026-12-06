import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createSubmission, domainOfferAmountPattern, formatDomainOffer, signal, validateInquiry } from '../public/assets/inquiry.js';

// Fixtures use an injected fetch function; no request leaves the process.
const fields = {
  name: 'Preview Example',
  company: 'Example Services',
  email: 'owner@example.test',
  services: 'Office cleaning',
  area: 'Ottawa',
  desired: 'Recurring evening work',
  phone: '',
  website: '',
  form_type: 'consultation',
  _language: 'en',
  locale: 'en-CA',
  source: 'https://highintent.ca/en/contact/',
  subject: 'High Intent consultation request',
  _gotcha: '',
};
const endpoint = 'https://formspree.io/f/offline';
const accepted = () => Response.json({ ok: true, next: '/thanks' });

test('invalid fields and honeypot entries are rejected before transmission', async () => {
  let requests = 0;
  const send = createSubmission(endpoint, 'en', async () => {
    requests++;
    return accepted();
  });
  assert.deepEqual(await send({ ...fields, name: ' ', email: 'invalid', website: 'ftp://example.test' }), {
    state: 'invalid',
    errors: { name: 'required', email: 'email', website: 'website' },
  });
  assert.deepEqual(await send({ ...fields, company: 'x'.repeat(161) }), {
    state: 'invalid', errors: { company: 'length' },
  });
  assert.equal((await send({ ...fields, _gotcha: 'bot' })).state, 'error');
  assert.equal(requests, 0);
});

test('a consultation posts recipient-friendly fields using the provider’s HTML form encoding', async () => {
  const send = createSubmission(endpoint, 'en', async (url, request) => {
    assert.equal(url, endpoint);
    assert.equal(request.method, 'POST');
    assert.equal(request.credentials, 'omit');
    assert.equal(request.referrerPolicy, 'strict-origin');
    assert.equal(request.headers.Accept, 'application/json');
    assert.equal(request.headers['Accept-Language'], 'en');
    assert.ok(request.body instanceof URLSearchParams);
    assert.deepEqual(Object.fromEntries(request.body), fields);
    return accepted();
  });
  assert.equal((await send(fields)).state, 'success');
});

test('the compact chat accepts a project message with a name and reply address', async () => {
  for (const lang of ['en', 'fr']) {
    const data = { name: 'Taylor', email: 'taylor@example.test', message: 'A new brand for our studio.' };
    let sent = 0;
    const send = createSubmission(endpoint, lang, async (url, request) => {
      sent++;
      assert.equal(url, endpoint);
      assert.deepEqual(Object.fromEntries(request.body), data);
      return accepted();
    }, 'chat');
    assert.deepEqual(await send({ ...data, message: '  ' }), { state: 'invalid', errors: { message: 'required' } });
    assert.deepEqual(await send({ ...data, message: 'x'.repeat(1401) }), { state: 'invalid', errors: { message: 'length' } });
    assert.equal((await send(data)).state, 'success');
    assert.equal(sent, 1);
  }
});

test('domain inquiries from previously published forms keep their split names and CAD offers', async () => {
  for (const lang of ['en', 'fr']) {
    const directory = lang === 'fr' ? '/fr/domaines/' : '/domains/';
    const data = {
      firstName: 'Jean', lastName: 'Exemple', email: 'buyer@example.test',
      form_type: 'domain_inquiry', domain: 'Morning.ca', currency: 'CAD', _gotcha: '',
      locale: lang + '-CA', _language: lang, subject: 'Morning.ca', source: 'https://highintent.ca' + directory + 'morning.ca/',
    };
    assert.deepEqual(validateInquiry(data, 'domain'), {});
    const missing = await createSubmission(endpoint, lang, () => assert.fail('invalid form was sent'), 'domain')(
      { ...data, firstName: ' ', lastName: '', email: 'broken' },
    );
    assert.deepEqual(missing, { state: 'invalid', errors: { firstName: 'required', lastName: 'required', email: 'email' } });
    const body = lang === 'en' ? data : { ...data, offer: '12 500,50', message: 'Je souhaite acquérir ce domaine.' };
    let calls = 0;
    const send = createSubmission(endpoint, lang, async (url, request) => {
      calls++;
      assert.equal(url, endpoint);
      assert.equal(request.headers['Accept-Language'], lang);
      assert.deepEqual(Object.fromEntries(request.body), body);
      return calls === 1 ? new Response(null, { status: 429 }) : accepted();
    }, 'domain');
    assert.equal((await send({ ...body, _gotcha: 'spam' })).state, 'error');
    assert.equal((await send(body)).state, 'rateLimited');
    assert.equal((await send(body)).state, 'success');
    assert.equal((await send(body)).state, 'ignored');
    assert.equal(calls, 2);
  }
});

test('a buyer can ask for pricing with a full name and email, or include a CAD or USD offer', async () => {
  const contact = { name: 'Camille Dubois', email: 'buyer@example.test', domain: 'Morning.ca' };
  assert.deepEqual(validateInquiry(contact, 'domain'), {});
  assert.deepEqual(validateInquiry({ ...contact, name: '' }, 'domain'), { name: 'required' });
  assert.deepEqual(validateInquiry({ ...contact, name: 'x'.repeat(121) }, 'domain'), { name: 'length' });
  assert.deepEqual(validateInquiry({ ...contact, offer: '52' }, 'domain'), { currency: 'currency' });
  for (const currency of ['CAD', 'USD']) {
    const body = { ...contact, currency, offer: '5 800,25' };
    const send = createSubmission(endpoint, 'fr', async (_url, request) => {
      assert.deepEqual(Object.fromEntries(request.body), body);
      return accepted();
    }, 'domain');
    assert.deepEqual(await send({ ...body, currency: 'EUR' }), { state: 'invalid', errors: { currency: 'currency' } });
    assert.equal((await send(body)).state, 'success');
  }
});

test('enhanced and native offer validation accept English and French formats', () => {
  const data = { firstName: 'Jean', lastName: 'Exemple', email: 'buyer@example.test' };
  const native = new RegExp('^(?:' + domainOfferAmountPattern + ')$', 'v');
  for (const value of ['0.01', '1', '25.50', '25,50', '12,000.00', '12 000,00', '1\u00a0000', '1\u202f000,75']) {
    assert(native.test(value), value);
    assert.deepEqual(validateInquiry({ ...data, offer: value }, 'domain'), {}, value);
  }
  for (const value of ['-1', '0', '0,00', 'CAD 50', '1234.567', '1e4', '2,2,2', '12 34']) {
    assert(!native.test(value), value);
    assert.deepEqual(validateInquiry({ ...data, offer: value }, 'domain'), { offer: 'offer' }, value);
  }
  assert.deepEqual(validateInquiry({ ...data, offer: '1'.repeat(33) }, 'domain'), { offer: 'length' });
});

test('the offer preview uses the selected currency, locale and exact digits before sending', () => {
  const normalize = text => text.replace(/[\u00a0\u202f]/g, ' ');
  assert.equal(normalize(formatDomainOffer('12,500.75', 'CAD', 'en')), 'Your offer: CAD 12,500.75');
  assert.equal(normalize(formatDomainOffer('12 500,75', 'USD', 'fr')), 'Votre offre : 12 500,75 USD');
  assert.equal(normalize(formatDomainOffer('1,250', 'USD', 'en')), 'Your offer: USD 1,250.00');
  assert.equal(normalize(formatDomainOffer('0,1', 'CAD', 'fr')), 'Votre offre : 0,10 CAD');
  assert.equal(normalize(formatDomainOffer('9007199254740993.01', 'CAD', 'en')), 'Your offer: CAD 9,007,199,254,740,993.01');
  for (const amount of ['', '0', '-50', '1,23,4', '1'.repeat(33)]) assert.equal(formatDomainOffer(amount, 'CAD', 'en'), '');
  assert.equal(formatDomainOffer('50', 'XXX', 'fr'), '');
});

test('simultaneous and post-success taps send only one request', async () => {
  let release;
  let requests = 0;
  const delayed = new Promise((resolve) => { release = resolve; });
  const send = createSubmission(endpoint, 'fr', async () => {
    requests++;
    await delayed;
    return accepted();
  });
  const first = send({ ...fields, _language: 'fr', locale: 'fr-CA' });
  assert.equal((await send(fields)).state, 'ignored');
  release();
  assert.equal((await first).state, 'success');
  assert.equal((await send(fields)).state, 'ignored');
  assert.equal(requests, 1);
});

test('network, validation and rate-limit failures retain the ability to retry', async () => {
  const responses = [
    Error('offline'),
    Response.json({ errors: [{ message: 'invalid' }] }, { status: 422 }),
    Response.json({ error: 'not accepted', next: '/thanks' }),
    new Response('not JSON'),
    Response.json({ accepted: true, receipt: 'legacy-format' }),
    Response.json({ error: 'rate limit' }, { status: 429 }),
    accepted(),
  ];
  const send = createSubmission(endpoint, 'en', async () => {
    const result = responses.shift();
    if (result instanceof Error) throw result;
    return result;
  });
  for (let i = 0; i < 5; i++) assert.equal((await send(fields)).state, 'error');
  assert.equal((await send(fields)).state, 'rateLimited');
  assert.equal((await send(fields)).state, 'success');
});

test('both localized forms expose native POST and provider metadata without JavaScript', async () => {
  const previous = process.env.FORM_ENDPOINT;
  process.env.FORM_ENDPOINT = endpoint;
  try {
    const { contactPage, privacyPage } = await import('../src/inquiry.mjs');
    for (const lang of ['en', 'fr']) {
      const html = contactPage(lang).html;
      const form = html.match(/<form\b[^>]*>/)[0];
      assert.ok(form.includes('method="post"') && form.includes('action="' + endpoint + '"'));
      assert.doesNotMatch(form, /\s(?:novalidate|hidden)(?:\s|>)/);
      for (const [key,value] of Object.entries({
        form_type:'consultation', _language:lang, locale:lang+'-CA',
        source:'https://highintent.ca/'+lang+'/contact/',
        subject:lang==='fr'?'Demande de consultation High Intent':'High Intent consultation request',
      })) assert.ok(html.includes('name="'+key+'" value="'+value+'"'), key);
      assert.match(html, /name="email"[^>]+required/);
      assert.match(html, /name="_gotcha"/);
      assert.match(html, /mailto:info@highintent.ca/);
      assert.match(privacyPage(lang).html, /Formspree/);
    }
  } finally {
    if (previous === undefined) delete process.env.FORM_ENDPOINT;
    else process.env.FORM_ENDPOINT = previous;
  }
});

test('measurement requires two opt-ins and only emits allowlisted event and language', () => {
  const received = [];
  globalThis.document = { documentElement: { dataset: {}, lang: 'fr-CA' } };
  globalThis.window = { dispatchEvent: (e) => received.push(e.detail) };
  try {
    signal('consultation_click');
    document.documentElement.dataset.analytics = 'enabled';
    signal('consultation_click');
    window.highIntentConsent = { analytics: true };
    signal('agency_opportunity_accepted');
    signal('owner@example.test');
    assert.equal(received.length, 0);
    signal('consultation_start');
    assert.deepEqual(received, [{ event: 'consultation_start', language: 'fr-CA' }]);
  } finally {
    delete globalThis.document;
    delete globalThis.window;
  }
});
