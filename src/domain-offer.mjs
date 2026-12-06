import { config } from './config.mjs';
import { domainDisplayName, domainsForSale } from './content/domains.mjs';
import { href, locales } from './routes.mjs';
import { esc } from './ui.mjs';
import { domainOfferAmountPattern } from '../public/assets/inquiry.js';

const text = {
  en: {
    language: 'Language', home: 'High Intent home', domains: 'Domains', portfolio: 'Domain portfolio',
    hero: 'Contact High Intent for pricing and availability.', inquire: 'Inquire about this domain',
    heading: name => 'Inquiry about ' + name, seoTitle: name => name + ' Domain Inquiry',
    description: name => `Ask High Intent about pricing and availability for ${name}. Send a question or include an offer in Canadian dollars.`,
    intro: 'Your name and email are enough to ask about pricing or availability.',
    firstName: 'First name', lastName: 'Last name', email: 'Email address', phone: 'Phone (optional)',
    company: 'Company (optional)', offer: 'Your offer (optional)', message: 'Message (optional)',
    amountHint: 'Enter a positive amount in Canadian dollars with up to two decimal places.',
    send: 'Send inquiry', privacy: 'Privacy policy', emailInstead: 'Email High Intent',
  },
  fr: {
    language: 'Langue', home: 'Accueil de High Intent', domains: 'Noms de domaine', portfolio: 'Noms de domaine',
    hero: 'Écrivez à High Intent pour connaître le prix et la disponibilité.', inquire: 'Demander des renseignements',
    heading: name => 'Demande au sujet de ' + name, seoTitle: name => name + ' · Demande de renseignements',
    description: name => `Renseignez-vous auprès de High Intent sur le prix et la disponibilité de ${name}. Posez une question ou faites une offre en dollars canadiens.`,
    intro: 'Votre nom et votre courriel suffisent pour demander le prix ou vérifier la disponibilité.',
    firstName: 'Prénom', lastName: 'Nom de famille', email: 'Adresse courriel', phone: 'Téléphone (facultatif)',
    company: 'Entreprise (facultatif)', offer: 'Votre offre (facultatif)', message: 'Message (facultatif)',
    amountHint: 'Indiquez un montant positif en dollars canadiens avec au plus deux décimales.',
    send: 'Envoyer la demande', privacy: 'Politique de confidentialité', emailInstead: 'Écrire à High Intent',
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
  return `<form class="listing-form" method="post" action="${esc(config.formEndpoint)}" data-inquiry="domain" data-lang="${lang}" aria-labelledby="inquiry-heading">
    <input type="hidden" name="form_type" value="domain_inquiry">
    <input type="hidden" name="subject" value="${esc(subject)}">
    <input type="hidden" name="source" value="${esc(source)}">
    <input type="hidden" name="domain" value="${esc(name)}">
    <input type="hidden" name="currency" value="CAD">
    <input type="hidden" name="_language" value="${lang}">
    <input type="hidden" name="locale" value="${locales[lang]}">
    <div hidden><input name="_gotcha" autocomplete="off" tabindex="-1"></div>
    <h2 id="inquiry-heading" data-inquiry-heading>${esc(subject)}</h2>
    <div data-inquiry-content>
      <p class="listing-intro">${c.intro}</p>
      <div class="listing-fields">
        ${field(c, 'firstName', 'autocomplete="given-name" maxlength="100" required')}
        ${field(c, 'lastName', 'autocomplete="family-name" maxlength="100" required')}
        ${field(c, 'email', 'type="email" autocomplete="email" maxlength="254" required')}
        ${field(c, 'phone', 'type="tel" autocomplete="tel" maxlength="50"')}
        ${field(c, 'company', 'autocomplete="organization" maxlength="160"')}
        <label><span>${c.offer}</span><span class="listing-amount"><input name="offer" type="text" inputmode="decimal" maxlength="32" pattern="${esc(domainOfferAmountPattern)}" title="${esc(c.amountHint)}" aria-describedby="offer-currency error-offer"><span id="offer-currency">CAD</span></span><small id="error-offer"></small></label>
        <label class="listing-message"><span>${c.message}</span><textarea name="message" rows="3" maxlength="3000" aria-describedby="error-message"></textarea><small id="error-message"></small></label>
      </div>
      <div class="listing-form-actions"><button class="listing-cta" type="submit">${c.send}</button><a href="${href(lang, 'privacy')}">${c.privacy}</a></div>
    </div>
    <p class="listing-status" data-inquiry-status role="status" tabindex="-1"></p>
    <a class="listing-email" href="mailto:${esc(config.email)}?subject=${esc(encodeURIComponent(subject))}">${c.emailInstead}</a>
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
  const cards = domainsForSale.map(item =>
    `<a href="${href(lang, 'domain-' + item)}"${item === domain ? ' aria-current="page"' : ''}>${esc(domainDisplayName(item))}</a>`
  );
  return {
    title: name,
    description: c.description(name),
    seo: { title: c.seoTitle(name) },
    parentCrumb: { name: c.domains, path: href(lang, 'domains') },
    html: `<div class="listing-page">
      <header class="listing-top"><a class="listing-wordmark" href="${href(lang, 'home')}" aria-label="${c.home}">high intent</a>
        <nav class="listing-language locale" aria-label="${c.language}">${localeLinks}</nav>
      </header>
      <section class="listing-hero" aria-labelledby="domain-name">
        <h1 id="domain-name" dir="ltr">${esc(name.slice(0, dot))}<span>${esc(name.slice(dot))}</span></h1>
        <p class="listing-lede">${c.hero}</p>
        <details id="make-offer"><summary class="listing-cta">${c.inquire}</summary>
          ${inquiryForm(domain, lang)}
        </details>
      </section>
      <nav class="listing-portfolio" aria-labelledby="listing-portfolio-heading">
        <h2 id="listing-portfolio-heading">${c.portfolio}</h2>
        <div class="listing-cards">${cards.join('')}</div>
      </nav>
    </div>`,
  };
}
