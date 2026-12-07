import { layout } from '../../src/layout.mjs';
import { homeCopy, websiteShowcase } from '../../src/home.mjs';
import { cta, esc, wordmarkLetters } from '../../src/ui.mjs';
import { folioServices } from './services.mjs';
import { serviceContent } from './service-content.mjs';
import { talkCopy, talkSection } from './talk.mjs';

export const projectImageVersion = 'original-color';
export const shellStyle = 'folvora/shell.css?v=footer-wordmark';
export const interiorStyle = 'folvora/interiors.css?v=all-headings';
export const paletteStyle = 'folvora/dark-pages.css?v=streamlined-domains';

export const outlineScript = '/assets/folvora/scroll-outline.js?v=footer-wordmark';

const wordmark = 'high intent';
const shareVersions = { home: 'active-buyers-caps', services: 'brand-strategy', contact: 'lets-talk', domains: 'brand-domains', 'domain-acquisition': 'brand-domains' };

const content = {
  en: {
    headline: 'GET DISCOVERED BY ACTIVE BUYERS',
    homeSeo: {
      title: 'Create Category-Defining Branding & Get Discovered by Active Buyers',
      description: 'We help Canadian B2B companies build a distinctive brand, choose a domain that names their category and reach buyers who are looking for a supplier.',
    },
    contactSeo: {
      title: 'Let’s Talk About Your B2B Brand',
      description: 'Planning a brand launch, a new identity or a website? Send a message to High Intent and tell us what you have in mind.',
    },
    faq: 'Before we start',
    showAnswer: 'Show',
    hideAnswer: 'Hide',
    questions: [
      ['Can we start with one project?', 'Yes. A messaging guide, a domain shortlist or a new set of website pages can each be a standalone project. We agree on a handoff and fee before work begins.'],
      ['Who owns the ad accounts and sales inquiries?', 'You do. Your company controls its ad accounts and customer records, pays the platforms directly and decides how to follow up with each buyer.'],
      ['Can we reach buyers in English and French?', 'Yes. We adapt the message, search terms and pages to the language buyers use in each market.'],
    ],
  },
  fr: {
    headline: 'FAITES-VOUS CONNAÎTRE DES ACHETEURS PRÊTS À COMMANDER',
    homeSeo: {
      title: 'Créez la marque de référence de votre marché et attirez les acheteurs prêts à commander',
      description: 'Nous aidons les entreprises B2B au Canada à bâtir une marque de référence et à choisir un nom de domaine qui dit aux acheteurs ce qu’elles vendent.',
    },
    contactSeo: {
      title: 'Parlons de votre marque B2B',
      description: 'Vous préparez un lancement, une nouvelle identité ou un site Web? Écrivez à High Intent pour nous parler de votre projet.',
    },
    faq: 'Avant de commencer',
    showAnswer: 'Afficher',
    hideAnswer: 'Masquer',
    questions: [
      ['Peut-on commencer par un seul projet?', 'Oui. Un guide de messages, une sélection de noms de domaine ou de nouvelles pages Web peuvent faire l’objet d’un mandat distinct. Nous convenons des livrables et des honoraires avant de commencer.'],
      ['À qui appartiennent les comptes publicitaires et les demandes reçues?', 'À votre entreprise. Vous gardez le contrôle de vos comptes publicitaires et de vos dossiers clients, payez les plateformes directement et décidez du suivi à donner à chaque demande.'],
      ['Peut-on joindre des acheteurs en français et en anglais?', 'Oui. Nous adaptons les messages, les termes de recherche et les pages à la langue qu’emploient les acheteurs dans chaque marché.'],
    ],
  },
};

function homepage(lang) {
  const c = homeCopy[lang];
  const t = content[lang];
  return `<section class="folio-hero" aria-labelledby="masthead-title">
    <picture class="folio-scene">
      <source media="(max-width: 640px)" srcset="/images/folvora/black-fade-mobile.webp" width="1672" height="941">
      <img src="/images/folvora/black-fade.webp" width="1672" height="941" fetchpriority="high" alt="">
    </picture>
    <p class="folio-wordmark" aria-hidden="true">${wordmarkLetters(wordmark)}</p>
    <div class="folio-hero-base">
      <h1 id="masthead-title"><span>${esc(t.headline)}</span></h1>
      <div class="folio-hero-notes">
        <p>${esc(c.intro)}</p><div class="folio-actions">${cta(lang, c.action, '#consultation')}<a class="folio-secondary" href="#services">${c.secondary}</a></div>
      </div>
    </div>
  </section>
  ${websiteShowcase(lang, { domainOnly: true })}
  ${folioServices(lang, { page: 'home' })}
  <section class="folio-faq folio-sheet" aria-labelledby="faq-title">
    <h2 id="faq-title">${t.faq}</h2><div>${t.questions.map(([question, answer]) => `<details>
      <summary>${esc(question)}<span class="faq-toggle" aria-hidden="true"><span>${t.showAnswer}</span><span>${t.hideAnswer}</span></span></summary>
      <p>${esc(answer)}</p></details>`).join('')}</div>
  </section>
  ${talkSection(lang)}`;
}

export function folvoraPage(id, lang, page) {
  if (id === 'home') {
    const { headline, homeSeo } = content[lang];
    return {
      ...page, title: headline, description: homeSeo.description,
      seo: { ...homeSeo, titleBrand: 'HighIntent.ca' }, html: homepage(lang),
    };
  }
  if (id === 'contact') {
    const seo = content[lang].contactSeo;
    return {
      title: 'Contact', description: seo.description, seo, socialImage: { alt: talkCopy[lang].title },
      html: talkSection(lang, { page: 'contact' }),
    };
  }
  if (id === 'services') {
    const { label, title, intro, seo } = serviceContent[lang];
    return {
      title: label, description: intro, seo, socialImage: { alt: title },
      html: folioServices(lang, { page: 'hub' }),
    };
  }
  return page;
}

export function folvoraLayout(id, lang, page) {
  const extraStyles = [];
  if (id === 'home') extraStyles.push('inquiry.css', 'domain-cards.css?v=square-buttons');
  if (id !== 'home') extraStyles.push(
    id.startsWith('project-') ? 'folvora/interiors.css?v=color-previews' : interiorStyle,
  );
  if (id === 'home' || id === 'services') extraStyles.push('folvora/services.css?v=square-buttons');
  if (id === 'home' || id === 'contact') extraStyles.push('folvora/talk.css?v=brand-signature');
  extraStyles.push(paletteStyle);
  return layout(id, lang, page, {
    homeStyle: 'folvora/home.css?v=hero-outline',
    includeDemoStyles: false,
    includeSilverStyles: false,
    shellStyle,
    socialImageVersion: shareVersions[id] ?? 'monochrome',
    pageScript: outlineScript,
    extraStyles,
    footerWordmark: wordmark,
  });
}
