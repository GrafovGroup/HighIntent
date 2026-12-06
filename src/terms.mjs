import { href } from './routes.mjs';

const copy = {
  en: {
    title: 'Terms of Service',
    updated: 'Last updated November 29, 2026',
    intro: 'These terms apply when you use HighIntent.ca to explore the services of High Intent Inc. or contact us about a project, including help acquiring a domain name.',
    consultation: 'Requesting a consultation',
    request: 'Use the contact form to tell us about your business and the markets you serve. We use those details to review your request and reply. If we decide to work together, we agree with you on what we’ll deliver, the fees and the approvals needed before work begins.',
    acquisition: 'Working with us to acquire a domain',
    purchase: 'If you ask us to help acquire a domain, we agree on a budget and obtain your approval before contacting its owner. The owner decides whether to sell. You decide whether to proceed at the price and terms discussed. If you reach an agreement, we help coordinate the transfer to your registrar account.',
    questions: 'Privacy and contact',
    privacy: 'Read our privacy policy',
    privacyDetail: ' to see how we use the information you share.',
    contact: 'Contact High Intent',
    contactDetail: ' if you have a question about these terms.',
  },
  fr: {
    title: 'Conditions d’utilisation',
    updated: 'Mise à jour le 29 novembre 2026',
    intro: 'Ces conditions s’appliquent lorsque vous utilisez HighIntent.ca pour découvrir les services de High Intent Inc. ou nous parler d’un projet, y compris l’acquisition d’un nom de domaine.',
    consultation: 'Demander une consultation',
    request: 'Utilisez le formulaire de contact pour nous présenter votre entreprise et les marchés que vous servez. Ces renseignements nous permettent d’examiner votre demande et de vous répondre. Si nous décidons de travailler ensemble, nous convenons avec vous des livrables, des honoraires et des approbations nécessaires avant le début des travaux.',
    acquisition: 'Nous confier un mandat d’acquisition de domaine',
    purchase: 'Si vous nous demandez de vous aider à acquérir un domaine, nous convenons d’un budget et obtenons votre accord avant de contacter le propriétaire. Celui-ci décide s’il souhaite vendre. Vous décidez si le prix et les conditions vous conviennent. Si vous concluez une entente, nous vous aidons à coordonner le transfert vers votre compte chez le registraire.',
    questions: 'Confidentialité et coordonnées',
    privacy: 'Consultez notre politique de confidentialité',
    privacyDetail: ' pour savoir comment nous utilisons les renseignements que vous nous transmettez.',
    contact: 'Écrivez à High Intent',
    contactDetail: ' si vous avez une question au sujet de ces conditions.',
  },
};

export function termsPage(lang) {
  const c = copy[lang];
  return {
    title: c.title,
    description: c.intro,
    html: `<section class="inquiry-policy">
      <header class="secondary-hero"><p class="inside-kicker"><time datetime="2026-11-29">${c.updated}</time></p><h1>${c.title}</h1><p class="inside-deck">${c.intro}</p></header>
      <section><h2>${c.consultation}</h2><p>${c.request}</p></section>
      <section><h2>${c.acquisition}</h2><p>${c.purchase}</p></section>
      <section><h2>${c.questions}</h2><p><a href="${href(lang, 'privacy')}">${c.privacy}</a>${c.privacyDetail} <a href="${href(lang, 'contact')}">${c.contact}</a>${c.contactDetail}</p></section>
    </section>`,
  };
}
