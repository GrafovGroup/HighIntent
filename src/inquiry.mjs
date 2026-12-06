import { config } from './config.mjs';
import { href } from './routes.mjs';
import { esc as escape } from './ui.mjs';

const words = {
  en: {
    contact: 'Consultation',
    contactTitle: 'Who do you want to reach?',
    contactSeo: {
      title: 'Request a B2B Marketing Consultation',
      description: 'Tell us what you sell and who buys it. We’ll discuss how your brand, website or campaigns can help you reach buyers when they’re choosing a supplier.',
    },
    intro:
      'Tell us what you sell, who buys it and where you could use help. You might be naming a new business, acquiring a domain or trying to reach buyers in a new market.',
    direct: 'Email us',
    directHelp: 'A short introduction and a link to your website, if you have one, are enough to start.',
    email: 'Email',
    privacyLink: 'Privacy',
    detailsUse: 'High Intent uses the information you share to respond to this inquiry.',
    formHeading: 'Request a consultation',
    chatHeading: 'Tell us about your project',
    message: 'Your message',
    sendMessage: 'Send message',
    chatPrivacyHeading: 'Sending a project inquiry',
    chatPrivacy: 'The project form on our homepage and contact page asks for your name, email address and a message about your project. We use these details to respond. Please leave out personal information about your customers.',
    subject: 'High Intent consultation request',
    mandatory: 'Fields are required unless marked optional.',
    optional: 'optional',
    name: 'Your name',
    company: 'Company',
    emailField: 'Email address',
    services: 'What does your business offer?',
    area: 'Markets you serve',
    desired: 'What would you like this project to achieve?',
    phoneField: 'Phone number',
    website: 'Company website',
    submit: 'Send request',
    trap: 'Leave this field empty',
    directAlt: 'Prefer to email us?',
    follow: 'During the consultation',
    followCopy:
      'We’ll look at how buyers find you and what they need to see before they contact sales. Together we’ll identify which part of your brand, website or campaign to work on first.',
    privacyTitle: 'Privacy',
    privacyUpdated: 'Last updated December 6, 2026',
    privacySeo: {
      title: 'Privacy for Project and Domain Inquiries',
      description: 'Learn how High Intent handles project and domain inquiries, where form submissions are processed and how to request access to your personal information.',
    },
    privacyIntro:
      'This policy explains how High Intent Inc. handles your personal information when you visit HighIntent.ca, ask about a project or domain, or contact us by email.',
    sections: [
      [
        'Requesting a consultation',
        'The form asks for your name, company, email address, what your business offers and the markets you serve. Your phone number, company website and project goals are optional. We use these details to assess your request and reply. Please leave out personal information about your customers.',
      ],
      [
        'Asking about a domain',
        'The domain inquiry form asks for your first name, last name and email address. You can also include your company, phone number, message and an offer in Canadian dollars. We use this information and the selected domain name to reply to your inquiry.',
      ],
      [
        'Contacting us by email',
        'You can email us directly instead of using a form. Your email provider and ours handle your address and the contents of the messages we exchange so we can reply and follow up on your inquiry.',
      ],
    ],
    providerHeading: 'Who processes your form',
    providerCopy:
      'When you submit an inquiry, your browser sends your entries, the form type, the source page and its language to Formspree on our behalf. Formspree hosts its service in the United States. Your information may be processed outside Canada and may be accessible to public authorities under local law.',
    providerLink: 'Formspree’s privacy policy',
    measure: 'When you visit the site',
    hostCopy: 'Our web host, Web Hosting Canada, receives technical details such as your IP address and the page you request to deliver the site to your browser.',
    trackingOff: 'Optional website analytics are turned off.',
    trackingOn:
      'When you allow optional analytics, the site can signal consultation clicks, form starts, accepted form submissions and email link use. These signals contain the event type and page language. They exclude contact details and what you write in the form.',
    rightsHeading: 'Your information and privacy requests',
    rightsCopy: 'To ask what personal information we hold about you, who can access it or how long we keep it, email the person responsible for privacy at High Intent Inc. You can use the same address to request a copy, a correction or deletion, to withdraw consent to a particular use or disclosure, or to raise a privacy concern. Include the subject and approximate date of your inquiry so we can find it.',
  },
  fr: {
    contact: 'Consultation',
    contactTitle: 'Quelle clientèle souhaitez-vous joindre?',
    contactSeo: {
      title: 'Demander une consultation en marketing B2B',
      description: 'Décrivez votre offre et vos marchés. Discutez avec nous de la façon de faire connaître votre marque aux acheteurs qui cherchent un fournisseur.',
    },
    intro:
      'Que vendez-vous et à qui? Dites-nous où vous en êtes, que vous cherchiez un nom pour votre entreprise, un domaine à acquérir ou des acheteurs dans un nouveau marché.',
    direct: 'Écrivez-nous',
    directHelp:
      'Quelques mots sur votre entreprise et un lien vers votre site Web, si vous en avez un, suffisent pour commencer.',
    email: 'Courriel',
    privacyLink: 'Confidentialité',
    detailsUse:
      'High Intent utilise les renseignements que vous fournissez pour donner suite à votre demande.',
    formHeading: 'Demander une consultation',
    chatHeading: 'Parlez-nous de votre projet',
    message: 'Votre message',
    sendMessage: 'Envoyer le message',
    chatPrivacyHeading: 'Nous écrire au sujet d’un projet',
    chatPrivacy: 'Le formulaire de la page d’accueil et de la page de contact demande votre nom, votre adresse courriel et un message au sujet de votre projet. Ces renseignements nous servent à vous répondre. Évitez d’inclure des renseignements personnels sur votre clientèle.',
    subject: 'Demande de consultation High Intent',
    mandatory: 'Tous les champs sont obligatoires, sauf indication contraire.',
    optional: 'facultatif',
    name: 'Votre nom',
    company: 'Entreprise',
    emailField: 'Adresse courriel',
    services: 'Que propose votre entreprise?',
    area: 'Marchés desservis',
    desired: 'Que souhaitez-vous accomplir avec ce projet?',
    phoneField: 'Numéro de téléphone',
    website: 'Site Web de l’entreprise',
    submit: 'Envoyer la demande',
    trap: 'Laissez ce champ vide',
    directAlt: 'Vous préférez nous écrire?',
    follow: 'Pendant la consultation',
    followCopy:
      'Nous verrons comment les acheteurs vous trouvent et ce qu’ils cherchent à savoir avant de joindre votre équipe des ventes. Nous pourrons ensuite déterminer quoi travailler en premier, qu’il s’agisse de votre marque, de votre site ou de vos campagnes.',
    privacyTitle: 'Confidentialité',
    privacyUpdated: 'Mise à jour le 6 décembre 2026',
    privacySeo: {
      title: 'Confidentialité des demandes de projet et de domaine',
      description: 'Découvrez comment High Intent traite les demandes portant sur un projet ou un nom de domaine et comment demander l’accès à vos renseignements personnels.',
    },
    privacyIntro:
      'Cette politique explique comment High Intent Inc. traite vos renseignements personnels lorsque vous visitez HighIntent.ca, nous écrivez au sujet d’un projet ou d’un nom de domaine, ou communiquez avec nous par courriel.',
    sections: [
      [
        'Demandes de consultation',
        'Le formulaire demande votre nom, le nom de votre entreprise, votre adresse courriel, ce que votre entreprise offre et les marchés que vous servez. Votre numéro de téléphone, le site Web de votre entreprise et les objectifs de votre projet sont facultatifs. Ces renseignements nous servent à évaluer votre demande et à vous répondre. Évitez d’inclure des renseignements personnels sur votre clientèle.',
      ],
      [
        'Demandes au sujet d’un nom de domaine',
        'Le formulaire demande votre prénom, votre nom de famille et votre adresse courriel. Vous pouvez aussi indiquer votre entreprise, votre téléphone, un message ou une offre en dollars canadiens. Nous utilisons ces renseignements et le nom de domaine choisi pour répondre à votre demande.',
      ],
      [
        'Échanges par courriel',
        'Vous pouvez nous écrire directement sans passer par un formulaire. Votre fournisseur de messagerie et le nôtre traitent votre adresse courriel et le contenu de nos échanges pour que nous puissions vous répondre et assurer le suivi de votre demande.',
      ],
    ],
    providerHeading: 'Traitement des formulaires',
    providerCopy:
      'Lorsque vous envoyez un formulaire, votre navigateur transmet vos réponses, le type de formulaire, la page d’origine et sa langue à Formspree, qui traite les envois pour notre compte. Formspree héberge son service aux États-Unis. Vos renseignements peuvent donc être traités à l’extérieur du Canada, où les autorités publiques peuvent y avoir accès en vertu des lois locales.',
    providerLink: 'Politique de confidentialité de Formspree (en anglais)',
    measure: 'Lorsque vous visitez le site',
    hostCopy: 'Notre hébergeur, Hébergement Web Canada, reçoit des données techniques, comme votre adresse IP et la page demandée, pour afficher le site dans votre navigateur.',
    trackingOff: 'La mesure facultative de la fréquentation du site est désactivée.',
    trackingOn:
      'Avec votre accord, le site peut signaler les clics sur les liens de consultation ou de courriel, le début d’un formulaire et les demandes acceptées par le service de réception. Ces signaux indiquent le type d’événement et la langue de la page. Vos coordonnées et vos réponses au formulaire en sont exclues.',
    rightsHeading: 'Vos renseignements et vos droits',
    rightsCopy: 'Pour savoir quels renseignements personnels nous détenons à votre sujet, qui y a accès ou combien de temps nous les conservons, écrivez à la personne responsable de la protection des renseignements personnels chez High Intent Inc. Vous pouvez aussi lui demander une copie, une rectification ou une suppression, retirer votre consentement à une utilisation ou à une communication précise, ou déposer une plainte. Indiquez le sujet et la date approximative de votre demande pour nous aider à la retrouver.',
  },
};

function contactLinks(c) {
  return `<div class="inquiry-links">
    <a href="mailto:${escape(config.email)}"><span>${c.email}</span><strong>${escape(config.email)}</strong></a>
  </div>`;
}

function renderFields(c, compact) {
  const nameField = ['name', c.name, 'text', 'name', 120];
  const emailField = ['email', c.emailField, 'email', 'email', 254];
  const fields = compact ? [nameField, emailField, ['message', c.message, 'textarea', 'off', 1400]] : [
    nameField,
    ['company', c.company, 'text', 'organization', 160],
    emailField,
    ['services', c.services, 'text', 'off', 400],
    ['area', c.area, 'text', 'off', 250],
    ['desired', c.desired, 'textarea', 'off', 1400, true],
    ['phone', c.phoneField, 'tel', 'tel', 50, true],
    ['website', c.website, 'url', 'url', 500, true],
  ];
  return fields
    .map(([name, label, type, autocomplete, max, optional]) => {
      const attrs = `id="inquiry-${name}" name="${name}" maxlength="${max}" autocomplete="${autocomplete}" aria-describedby="error-${name}"${optional ? '' : ' required'}`;
      return `<div class="inquiry-field${type === 'textarea' ? ' wide' : ''}"><label for="inquiry-${name}">${label}${optional ? ` <span>(${c.optional})</span>` : ''}</label>
      ${type === 'textarea' ? `<textarea ${attrs} rows="3"></textarea>` : `<input ${attrs} type="${type}">`}
      <small id="error-${name}" class="inquiry-error"></small></div>`;
    })
    .join('');
}

export function inquiryForm(lang, { page = 'contact', compact = false, heading = page === 'home' ? 'h3' : 'h2' } = {}) {
  const c = words[lang];
  const privacy = `<p class="inquiry-privacy">${c.detailsUse} <a href="${href(lang, 'privacy')}">${c.privacyLink}</a>.</p>`;
  const submit = `<button type="submit" class="inquiry-submit">${compact ? c.sendMessage : c.submit}</button>`;
  return `<form method="post" action="${escape(config.formEndpoint)}" class="inquiry-form" aria-labelledby="inquiry-heading" data-inquiry="${compact ? 'chat' : 'consultation'}" data-lang="${lang}">
      <input type="hidden" name="form_type" value="consultation">
      <input type="hidden" name="_language" value="${lang}">
      <input type="hidden" name="locale" value="${lang}-CA">
      <input type="hidden" name="source" value="${escape(config.origin + href(lang, page))}">
      <input type="hidden" name="subject" value="${escape(c.subject)}">
      <${heading} id="inquiry-heading" data-inquiry-heading>${compact ? c.chatHeading : c.formHeading}</${heading}><div data-inquiry-content>${compact ? '' : `<p>${c.mandatory}</p>`}<div class="inquiry-grid">${renderFields(c, compact)}</div>
      <div class="inquiry-trap" aria-hidden="true" inert><label>${c.trap}<input name="_gotcha" type="text" tabindex="-1" autocomplete="off" maxlength="200"></label></div>
      ${compact ? submit + privacy : privacy + submit}</div>
      <p role="status" aria-live="polite" aria-atomic="true" data-inquiry-status tabindex="-1"></p>
    </form>`;
}

export function inquiry(lang, heading = 'h3') {
  const c = words[lang];
  return `<div class="inquiry-panel">${inquiryForm(lang, { heading })}
    <div class="inquiry-alternate"><${heading}>${c.directAlt}</${heading}>${contactLinks(c)}</div></div>`;
}

export function contactPage(lang) {
  const c = words[lang];
  return {
    title: c.contactTitle,
    description: c.contactSeo.description,
    seo: c.contactSeo,
    html: `<section id="consultation" class="inquiry-contact"><header class="secondary-hero secondary-hero-compact"><p class="inside-kicker">${c.contact}</p><h1>${c.contactTitle}</h1><p class="inside-deck">${c.intro}</p></header>${inquiry(lang, 'h2')}</section>
    <section class="wrap inquiry-follow"><h2>${c.follow}</h2><p>${c.followCopy}</p></section>`,
  };
}

export function privacyPage(lang, { compact = false } = {}) {
  const c = words[lang];
  const sections = [...c.sections];
  if (compact) sections[0] = [c.chatPrivacyHeading, c.chatPrivacy];
  if (new URL(config.formEndpoint, config.origin).origin === 'https://formspree.io') {
    sections.push([c.providerHeading, c.providerCopy, 'https://formspree.io/legal/privacy-policy/', c.providerLink]);
  }
  sections.push(
    [c.measure, c.hostCopy + ' ' + (config.analyticsEnabled ? c.trackingOn : c.trackingOff)],
    [c.rightsHeading, c.rightsCopy, 'mailto:' + config.email, config.email],
  );
  return {
    title: c.privacyTitle,
    description: c.privacySeo.description,
    seo: c.privacySeo,
    html: `<section class="inquiry-policy"><header class="secondary-hero"><p class="inside-kicker"><time datetime="2026-12-06">${c.privacyUpdated}</time></p><h1>${c.privacyTitle}</h1><p class="inside-deck">${c.privacyIntro}</p></header>
      ${sections.map(([title, body, url, label]) => `<section><h2>${title}</h2><p>${body}</p>${url ? `<a href="${escape(url)}">${escape(label)}</a>` : ''}</section>`).join('')}
    </section>`,
  };
}
