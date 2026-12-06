import { config } from './config.mjs';
import { domainDisplayName } from './content/domains.mjs';
import { href, locales } from './routes.mjs';
import { esc } from './ui.mjs';
import { domainOfferAmountPattern } from '../public/assets/inquiry.js';

const text = {
  en: {
    language: 'Language', home: 'High Intent home', domains: 'Domains', inquire: 'Inquire about this domain',
    heading: name => 'Inquiry about ' + name, seoTitle: name => name + ' Domain Inquiry',
    description: name => `Ask High Intent about pricing and availability for ${name}, or send an offer for the domain name in Canadian or US dollars.`,
    intro: 'Ask for pricing or make an offer for the domain name. We’ll reply by email.',
    name: 'Full name', email: 'Email address', phone: 'Phone number (optional)',
    company: 'Company (optional)', extra: 'Add company or phone details', offer: 'Purchase offer (optional)', currency: 'Offer currency',
    amountHint: 'Enter an amount greater than zero with up to two decimal places.',
    message: 'Message (optional)', messageHint: 'Ask a question or tell us about your project and when you’d like to acquire the domain.',
    send: 'Send inquiry', privacy: 'Privacy policy', emailInstead: 'Email us directly',
  },
  fr: {
    language: 'Langue', home: 'Accueil de High Intent', domains: 'Noms de domaine', inquire: 'Demander des renseignements',
    heading: name => 'Demande au sujet de ' + name, seoTitle: name => name + ' · Demande de renseignements',
    description: name => `Renseignez-vous auprès de High Intent sur le prix et la disponibilité de ${name}, ou faites une offre en dollars canadiens ou américains.`,
    intro: 'Demandez le prix du nom de domaine ou faites une offre. Nous vous répondrons par courriel.',
    name: 'Nom complet', email: 'Adresse courriel', phone: 'Numéro de téléphone (facultatif)',
    company: 'Entreprise (facultatif)', extra: 'Ajouter une entreprise ou un numéro de téléphone', offer: 'Offre d’achat (facultatif)', currency: 'Devise de l’offre',
    amountHint: 'Indiquez un montant supérieur à zéro avec au plus deux décimales.',
    message: 'Message (facultatif)', messageHint: 'Posez une question ou précisez votre projet et la date à laquelle vous souhaitez acquérir le domaine.',
    send: 'Envoyer la demande', privacy: 'Politique de confidentialité', emailInstead: 'Nous écrire directement',
  },
};

function field(c, name, attributes) {
  return `<label><span>${esc(c[name])}</span><input name="${name}" ${attributes} aria-describedby="error-${name}"><small id="error-${name}"></small></label>`;
}

function inquiryForm(domain, lang) {
  const c = text[lang];
  const name = domainDisplayName(domain);
  const subject = c.heading(name);
  const source = config.origin + href(lang, 'domain-' + domain);
  return `<form id="make-offer" class="listing-form" method="post" action="${esc(config.formEndpoint)}" data-inquiry="domain" data-lang="${lang}" aria-labelledby="inquiry-heading">
    <input type="hidden" name="form_type" value="domain_inquiry">
    <input type="hidden" name="subject" value="${esc(subject)}">
    <input type="hidden" name="source" value="${esc(source)}">
    <input type="hidden" name="domain" value="${esc(name)}">
    <input type="hidden" name="_language" value="${lang}">
    <input type="hidden" name="locale" value="${locales[lang]}">
    <div hidden><input name="_gotcha" autocomplete="off" tabindex="-1"></div>
    <h2 id="inquiry-heading" data-inquiry-heading>${c.inquire}</h2>
    <div data-inquiry-content>
      <p class="listing-intro">${c.intro}</p>
      <div class="listing-fields">
        ${field(c, 'name', 'autocomplete="name" maxlength="120" required')}
        ${field(c, 'email', 'type="email" autocomplete="email" maxlength="254" required')}
        <div class="listing-offer">
          <label><span>${c.offer}</span><input name="offer" type="text" inputmode="decimal" maxlength="32" pattern="${esc(domainOfferAmountPattern)}" title="${esc(c.amountHint)}" aria-describedby="error-offer"><small id="error-offer"></small></label>
          <label><span>${c.currency}</span><select name="currency" required aria-describedby="error-currency"><option value="CAD" selected>CAD</option><option value="USD">USD</option></select><small id="error-currency"></small></label>
          <p class="listing-offer-preview" data-offer-preview aria-live="polite" hidden></p>
        </div>
        <label class="listing-message"><span>${c.message}</span><small id="message-hint">${c.messageHint}</small><textarea name="message" rows="3" maxlength="3000" aria-describedby="message-hint error-message"></textarea><small id="error-message"></small></label>
        <details class="listing-extra"><summary>${c.extra}</summary><div class="listing-fields">
          ${field(c, 'company', 'autocomplete="organization" maxlength="160"')}
          ${field(c, 'phone', 'type="tel" autocomplete="tel" maxlength="50"')}
        </div></details>
      </div>
      <div class="listing-form-actions"><button class="listing-cta" type="submit">${c.send}</button><a href="mailto:${esc(config.email)}?subject=${esc(encodeURIComponent(subject))}">${c.emailInstead}</a><a href="${href(lang, 'privacy')}">${c.privacy}</a></div>
    </div>
    <p class="listing-status" data-inquiry-status role="status" tabindex="-1"></p>
  </form>`;
}

export function domainOfferPage(domain, lang) {
  const c = text[lang];
  const name = domainDisplayName(domain);
  const dot = name.lastIndexOf('.');
  const id = 'domain-' + domain;
  const localeLinks = ['en', 'fr'].map(key => {
    const label = key.toUpperCase();
    return lang === key ? `<span lang="${locales[key]}" aria-current="true">${label}</span>`
      : `<a href="${href(key, id)}" lang="${locales[key]}" hreflang="${locales[key]}" aria-label="${key === 'en' ? 'English' : 'Français'}">${label}</a>`;
  }).join('<span aria-hidden="true">/</span>');
  return {
    title: name,
    description: c.description(name),
    seo: { title: c.seoTitle(name) },
    parentCrumb: { name: c.domains, path: href(lang, 'domains') },
    html: `<div class="listing-page">
      <header class="listing-top"><a class="listing-logo" href="${href(lang, 'home')}" aria-label="${c.home}"><img src="/brand/bubble.svg?v=flat" width="48" height="48" alt=""></a>
        <nav class="listing-language locale" aria-label="${c.language}">${localeLinks}</nav>
      </header>
      <div class="listing-hero">
        <h1 id="domain-name" dir="ltr">${esc(name.slice(0, dot))}<span>${esc(name.slice(dot))}</span></h1>
      </div>
      ${inquiryForm(domain, lang)}
    </div>`,
  };
}
