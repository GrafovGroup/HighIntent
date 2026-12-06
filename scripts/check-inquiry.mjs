import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createSubmission, signal } from '../public/assets/inquiry.js';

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
