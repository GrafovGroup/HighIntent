import { href } from './routes.mjs';
import { cta, esc, linkedCopy } from './ui.mjs';
import { projectById, projectIdForSite } from './content/projects.mjs';

export function domainType(name) {
  const dot = name.lastIndexOf('.');
  if (dot < 0) return esc(name);
  return `${esc(name.slice(0, dot))}<span class="domain-ending">${esc(name.slice(dot))}</span>`;
}

export function projectCard(site, lang, { domainOnly = false } = {}) {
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
}

const words = {
  en: {
    all: 'All projects', more: 'Explore more projects', visit: 'Visit', breakdown: 'Inside the project',
    homepage: 'English homepage', expand: 'View full size', newTab: 'opens in a new tab',
    invitation: 'What’s next for your brand?',
    invitationText: 'Tell us what you’re building and which buyers you want to reach.',
  },
  fr: {
    all: 'Tous les projets', more: 'Découvrir d’autres projets', visit: 'Visiter', breakdown: 'Le projet en détail',
    homepage: 'Page d’accueil en français', expand: 'Voir en grand', newTab: 's’ouvre dans un nouvel onglet',
    invitation: 'Quelle est la prochaine étape pour votre marque?',
    invitationText: 'Parlez-nous de votre projet et des acheteurs que vous souhaitez rejoindre.',
  },
};

function moreProjects(project, lang, portfolio) {
  const t = words[lang];
  const allLink = `<a class="project-back" href="${portfolio}">${t.all}</a>`;
  const others = [...projectById.values()].filter(item => item.key !== project.key);
  if (!others.length) return `<nav class="project-return" aria-label="${t.all}">${allLink}</nav>`;
  const cards = others.map(item => projectCard(item.site, lang, { domainOnly: true })).join('');
  return `<nav class="project-related" aria-labelledby="more-projects-title">
    <div class="project-related-heading"><h2 id="more-projects-title">${t.more}</h2>${allLink}</div>
    <ul class="work-grid" role="list">${cards}</ul>
  </nav>`;
}

export function projectPage(project, lang, imageVersion = '') {
  const { site, key, profile, photoAlt } = project;
  const content = profile[lang];
  const siteLang = project.liveUrls[lang] ? lang : 'en';
  const liveUrl = project.liveUrls[siteLang];
  const suffix = imageVersion ? '?v=' + encodeURIComponent(imageVersion) : '';
  const screenSrc = `/images/projects/${key}-${siteLang}.webp${suffix}`;
  const photoSrc = `/images/projects/${key}-photo.webp${suffix}`;
  const portfolio = href(lang, 'home') + '#brand-cards';
  const t = words[lang];
  const visitLabel = `${t.visit} ${site.name}${siteLang === lang ? '' : ' (en anglais)'}`;
  const screenWidth = siteLang === 'en' && key !== 'tiling' ? 1152 : 1160;
  const homepage = siteLang === lang ? t.homepage : 'Page d’accueil en anglais';
  const screenAlt = lang === 'fr'
    ? `Capture de la page d’accueil de ${site.name} en ${siteLang === 'fr' ? 'français' : 'anglais'}.`
    : `Screenshot of the English homepage of ${site.name}.`;
  const rows = content.details.map(([heading, body]) =>
    `<section class="project-note"><h3>${esc(heading)}</h3><p>${linkedCopy(lang, body)}</p></section>`
  ).join('');
  const html = `<article class="project-story wrap" aria-labelledby="project-name">
    <header class="project-heading">
      <div class="project-introduction">
        <p class="eyebrow">${esc(content.sector)}</p>
        <h1 id="project-name">${domainType(site.name)}</h1>
        <div class="project-summary">
          <p>${esc(content.intro)}</p>
          <a class="button" href="${esc(liveUrl)}" target="_blank" rel="noopener" aria-label="${esc(visitLabel)}, ${t.newTab}"${siteLang === lang ? '' : ' hreflang="en"'}>${esc(visitLabel)}</a>
        </div>
      </div>
    </header>
    <figure class="project-screen">
      <div class="project-screen-mat"><img src="${esc(screenSrc)}" alt="${esc(screenAlt)}" width="${screenWidth}" height="720" decoding="async"></div>
      <figcaption><span>${homepage}</span><a href="${esc(screenSrc)}">${t.expand}</a></figcaption>
    </figure>
    <section class="project-breakdown" aria-labelledby="project-details">
      <div class="project-photo"><img src="${esc(photoSrc)}" alt="${esc(photoAlt[lang === 'fr' ? 1 : 0])}" width="740" height="402" loading="lazy" decoding="async"></div>
      <div class="project-details">
        <h2 id="project-details">${t.breakdown}</h2>${rows}
      </div>
    </section>
    <section class="project-invitation" aria-labelledby="project-invitation-title">
      <div>
        <h2 id="project-invitation-title">${esc(t.invitation)}</h2>
        <p>${esc(t.invitationText)}</p>
      </div>
      ${cta(lang)}
    </section>
  </article>
  ${moreProjects(project, lang, portfolio)}`;
  return {
    title: site.name,
    parentCrumb: { name: t.all, path: portfolio },
    description: content.intro,
    seo: { title: `${site.name} · ${content.searchLabel ?? content.sector}` },
    html,
  };
}
