import { href } from './routes.mjs';
import { chatLabels, cta, esc } from './ui.mjs';
import { config } from './config.mjs';
import { projectById, projectIdForSite } from './content/projects.mjs';
import { domainType } from './projects.mjs';
import { serviceDemo } from './service-demo.mjs';
import { featuredWebsites } from './content/websites.mjs';
import { services, serviceGroups } from './content/detail-data.mjs';

export const homeCopy = {
  en: {
    eyebrow: 'Capturing high intent',
    headline: ['When buyers are ready to buy,', 'be the brand they find.'],
    intro: 'We help you capture demand from buyers already searching for what you sell',
    action: chatLabels.en,
    secondary: 'Explore B2B services',
    scroll: 'Scroll',
    perspective: 'Why High Intent',
    statement: 'A buyer checks a specification, compares two suppliers, then asks for a quote.',
    emphasis: 'That’s the moment we help you show up.',
    workLabel: 'Selected work',
    workTitle: 'Successful brands launched',
    workIntro: 'These brands generate new leads every day.',
    workPreview: 'Preview · Sample website names',
    servicesLabel: 'Our services',
    groupLabels: { brand: 'Build your brand', demand: 'Capture demand' },
    servicesTitle: 'Get on the buyer’s shortlist.',
    servicesIntro: 'In B2B sales, the person who finds you often has to recommend you to someone else. We help you explain what sets you apart and give buyers a page they can share with colleagues when they compare suppliers.',
    approach: 'How we work',
    contactTitle: 'Which buyers do you want to reach?',
  },
  fr: {
    eyebrow: 'Capter l’intention d’achat',
    headline: ['Quand vos clients sont prêts à acheter,', 'soyez la marque qu’ils trouvent.'],
    intro: 'Nous vous aidons à capter la demande des acheteurs qui cherchent déjà ce que vous vendez',
    action: chatLabels.fr,
    secondary: 'Voir nos services B2B',
    scroll: 'Défiler',
    perspective: 'Pourquoi High Intent',
    statement: 'Un acheteur vérifie une fiche technique, compare deux fournisseurs, puis demande un prix.',
    emphasis: 'C’est là que nous vous aidons à vous faire connaître.',
    workLabel: 'Nos réalisations',
    workTitle: 'Marques lancées avec succès',
    workIntro: 'Ces marques génèrent chaque jour de nouvelles demandes de clients potentiels.',
    workPreview: 'Aperçu · Noms de sites fictifs',
    servicesLabel: 'Nos services',
    groupLabels: { brand: 'Développer votre marque', demand: 'Capter la demande' },
    servicesTitle: 'Faites partie des fournisseurs à consulter.',
    servicesIntro: 'En vente interentreprises, la personne qui vous découvre doit souvent expliquer son choix à des collègues. Nous vous aidons à montrer ce qui vous distingue et à réunir sur une page les renseignements utiles pour comparer les fournisseurs.',
    approach: 'Notre approche',
    contactTitle: 'Quels acheteurs souhaitez-vous joindre?',
  },
};

export function serviceDirectory(lang) {
  return Object.entries(serviceGroups).map(([group, ids]) => {
    const rows = ids.map((id) => {
      const { title, benefit } = services[id][lang];
      return `<li><a href="${href(lang, id)}"><span class="service-name">${esc(title)}</span><span class="service-outcome">${esc(benefit)}</span></a></li>`;
    }).join('');
    return `<div class="studio-service-group"><h3>${homeCopy[lang].groupLabels[group]}</h3><ul role="list">${rows}</ul></div>`;
  }).join('');
}

export function websiteShowcase(lang, { domainOnly = false } = {}) {
  const c = homeCopy[lang];
  const showSamples = !config.production && !featuredWebsites.length;
  const sites = showSamples
    ? [{ name: 'Northline.example' }, { name: 'Forma.example' }, { name: 'Fieldwork.example' }]
    : featuredWebsites;
  if (!sites.length) return '';
  const items = sites.map((site) => {
    const id = projectIdForSite(site);
    const project = projectById.get(id);
    const url = project ? href(lang, id) : site.url;
    const name = `<span class="work-name">${domainType(site.name)}</span>`;
    let body = name;
    if (!domainOnly) {
      const photo = project ? `<div class="work-image"><img src="/images/projects/${project.key}-photo.webp" width="740" height="402" loading="lazy" decoding="async" alt=""></div>` : '';
      const sector = project ? `<span class="work-sector">${esc(project.profile[lang].sector)}</span>` : '';
      body = `${photo}<div class="work-caption">${sector}${name}</div>`;
    }
    return url ? `<li><a class="work-card" href="${esc(url)}">${body}</a></li>` : `<li><div class="work-card">${body}</div></li>`;
  }).join('');
  return `<section id="work" tabindex="-1" class="studio-section wrap" aria-labelledby="work-title">
    <div class="section-heading"><p class="studio-kicker">${showSamples ? c.workPreview : c.workLabel}</p>
      <h2 id="work-title">${c.workTitle}</h2>${showSamples ? '' : `<p class="studio-deck">${c.workIntro}</p>`}
    </div>
    <ul id="brand-cards" class="work-grid" role="list" aria-labelledby="work-title">${items}</ul>
  </section>`;
}

export function home(lang) {
  const c = homeCopy[lang];
  return `<section class="studio-hero" aria-labelledby="masthead-title">
    <canvas class="hero-stars" aria-hidden="true"></canvas>
    <picture class="hero-scene" aria-hidden="true">
      <source media="(max-width: 640px)" srcset="/images/studio-orbit-mobile.webp">
      <img src="/images/studio-orbit.webp" width="1672" height="941" fetchpriority="high" alt="">
    </picture>
    <div class="hero-content wrap">
      <p class="studio-kicker">${c.eyebrow}</p>
      <h1 id="masthead-title"><span>${c.headline[0]}</span> <span>${c.headline[1]}</span></h1>
      <p class="hero-intro">${c.intro}</p>
      <div class="hero-actions">${cta(lang, c.action)}<a class="hero-secondary" href="#services">${c.secondary}</a></div>
    </div>
    <a class="scroll-cue" href="#perspective">${c.scroll}</a>
  </section>
  <section class="studio-perspective wrap" id="perspective" aria-labelledby="perspective-title">
    <h2 id="perspective-title" class="studio-kicker">${c.perspective}</h2>
    <p>${c.statement} <em>${c.emphasis}</em></p>
  </section>
  ${websiteShowcase(lang)}
  <section id="services" class="studio-capabilities" aria-labelledby="services-title"><div class="studio-section wrap">
    <div class="section-heading"><p class="studio-kicker">${c.servicesLabel}</p><h2 id="services-title">${c.servicesTitle}</h2>
      <p class="studio-deck">${c.servicesIntro}</p></div>
    ${serviceDirectory(lang)}
    <a class="studio-text-link" href="${href(lang, 'approach')}">${c.approach}</a>
  </div></section>
  ${serviceDemo(lang)}
  <section class="studio-contact" id="consultation" aria-labelledby="invite-title"><div class="wrap">
    <h2 id="invite-title">${c.contactTitle}</h2>${cta(lang, c.action)}
  </div></section>`;
}
