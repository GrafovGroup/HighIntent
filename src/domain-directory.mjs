import { href } from './routes.mjs';
import { chatLabels } from './ui.mjs';
import { domainById, domainDisplayName } from './content/domains.mjs';

const copy = {
  en: {
    title: 'Domains',
    headline: 'The right domain for your brand',
    seo: {
      title: 'Domain Strategy and Acquisition for Category-Defining Brands',
      description: 'We help B2B companies define their brand, choose a name buyers will remember and acquire the right domain for launch.',
    },
    intro: 'We help you build a category-defining brand. We start with what you want buyers to know you for, then help you choose a name and secure the web address that makes it easy to find you.',
    guideTitle: 'When is a category-defining domain worth the premium?',
    guideIntro: 'A domain that names your category can justify a higher price if buyers recognize what you offer at a glance and can spell the name after hearing it once. We test it in English and French against a lower-cost alternative before you set a budget.',
    steps: [
      ['Define your place in the market', 'We talk through the buyers you serve, the alternatives they consider and the reason they choose you. That gives us a brief for naming the brand.'],
      ['Test the shortlist', 'We say each name aloud and ask what a buyer would expect to find there. Then we check spelling, English and French usage, and which domain options fit your budget.'],
      ['Secure the name for launch', 'If someone already holds the right address, we can approach them on your behalf. You approve the terms and control the registrar account. We coordinate the handoff with your website launch.'],
    ],
    closing: 'What should buyers know you for?',
    closingText: 'Tell us about the brand you’re building, whether you’re starting with an idea, a shortlist or a name you already own.',
    acquisition: 'How we handle domain acquisition',
    portfolio: 'Domain portfolio',
  },
  fr: {
    title: 'Noms de domaine',
    headline: 'Le bon domaine pour votre marque',
    seo: {
      title: 'Stratégie et acquisition de domaines pour les marques B2B',
      description: 'Nous aidons les entreprises B2B à bâtir une marque de référence, à choisir un nom que les acheteurs retiendront et à obtenir le bon domaine pour le lancement.',
    },
    intro: 'Nous vous aidons à bâtir une marque de référence dans votre secteur. Nous partons de ce que vos clients devraient retenir de vous pour choisir un nom et obtenir une adresse Web où ils vous retrouveront facilement.',
    guideTitle: 'Quand vaut-il la peine de payer plus cher pour un nom de domaine?',
    guideIntro: 'Un domaine qui porte le nom de votre catégorie peut justifier un prix plus élevé si les acheteurs comprennent votre offre au premier regard et savent écrire le nom après l’avoir entendu une seule fois. Nous le comparons à une option moins chère, en français et en anglais, avant que vous fixiez votre budget.',
    steps: [
      ['Préciser votre place sur le marché', 'Nous examinons votre clientèle, les autres fournisseurs qu’elle envisage et ce qui lui fait choisir votre entreprise. Ces réponses guident la recherche du nom.'],
      ['Mettre les noms à l’essai', 'Nous prononçons chaque nom à voix haute et demandons ce qu’un acheteur s’attendrait à y trouver. Nous examinons aussi l’orthographe, l’usage en français et en anglais et les domaines qui respectent votre budget.'],
      ['Obtenir le domaine pour le lancement', 'Si l’adresse appartient déjà à quelqu’un, nous pouvons contacter le propriétaire en votre nom. Vous approuvez les conditions et gardez le contrôle du compte chez le registraire. Nous coordonnons le transfert avec le lancement du site.'],
    ],
    closing: 'Pourquoi vos clients devraient-ils se souvenir de vous?',
    closingText: 'Parlez-nous de la marque que vous bâtissez, que vous en soyez à la première idée, à quelques noms possibles ou à un domaine qui vous appartient déjà.',
    acquisition: 'Notre service d’acquisition de domaines',
    portfolio: 'Noms de domaine',
  },
};

export function domainDirectoryPage(lang) {
  const c = copy[lang];
  const contact = href(lang, 'contact') + '#consultation';
  return {
    title: c.title, description: c.seo.description, seo: c.seo, socialImage: { alt: c.headline },
    html: `<div class="domain-market">
      <header class="domain-mast domain-columns">
        <h1>${c.headline}</h1><div><p>${c.intro}</p>
          <a class="domain-primary" data-consultation-cta href="${contact}">${chatLabels[lang]}</a>
        </div>
      </header>
      <section id="domain-value" class="domain-guide" aria-labelledby="domain-value-title">
        <header class="domain-columns"><h2 id="domain-value-title">${c.guideTitle}</h2><p>${c.guideIntro}</p></header>
        <div class="domain-principles" id="buying-steps">${c.steps.map(([title, text]) => `<section><h3>${title}</h3><p>${text}</p></section>`).join('')}</div>
        <a href="${href(lang, 'domain-acquisition')}">${c.acquisition}</a>
      </section>
      <section class="domain-acquire domain-columns" id="listed-domains" aria-labelledby="domain-acquire-title">
        <h2 id="domain-acquire-title">${c.closing}</h2><div id="make-offer"><p>${c.closingText}</p><a data-consultation-cta href="${contact}">${chatLabels[lang]}</a></div>
      </section>
      <nav class="domain-portfolio" id="domain-portfolio" aria-labelledby="domain-portfolio-title">
        <h2 id="domain-portfolio-title">${c.portfolio}</h2>
        <ul role="list">${[...domainById].map(([id, name]) => `<li><a href="${href(lang, id)}">${domainDisplayName(name)}</a></li>`).join('')}</ul>
      </nav>
    </div>`,
  };
}
