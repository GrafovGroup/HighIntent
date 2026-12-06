import { href } from './routes.mjs';
import { esc } from './ui.mjs';
import { projectById } from './content/projects.mjs';

export function domainType(name) {
  const dot = name.lastIndexOf('.');
  if (dot < 0) return esc(name);
  return `${esc(name.slice(0, dot))}<span class="domain-ending">${esc(name.slice(dot))}</span>`;
}

const words = {
  en: {
    all: 'All projects', more: 'Explore more projects', visit: 'Visit', breakdown: 'Inside the project',
    homepage: 'English homepage', expand: 'View full size', newTab: 'opens in a new tab',
  },
  fr: {
    all: 'Tous les projets', more: 'Découvrir d’autres projets', visit: 'Visiter', breakdown: 'Le projet en détail',
    homepage: 'Page d’accueil en français', expand: 'Voir en grand', newTab: 's’ouvre dans un nouvel onglet',
  },
};

function moreProjects(project, lang, portfolio) {
  const t = words[lang];
  const allLink = `<a class="project-back" href="${portfolio}">${t.all}</a>`;
  const projects = [...projectById.entries()];
  const current = projects.findIndex(([, item]) => item.key === project.key);
  const others = projects.slice(current + 1).concat(projects.slice(0, current)).slice(0, 4);
  if (!others.length) return `<nav class="project-return" aria-label="${t.all}">${allLink}</nav>`;
  const cards = others.map(([id, item]) =>
    `<li><a class="work-card" href="${href(lang, id)}"><span class="work-name">${domainType(item.site.name)}</span></a></li>`
  ).join('');
  return `<nav class="project-related" aria-labelledby="more-projects-title">
    <div class="project-related-heading"><h2 id="more-projects-title">${t.more}</h2>${allLink}</div>
    <ul class="related-project-grid" role="list">${cards}</ul>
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
    `<section class="project-note"><h3>${esc(heading)}</h3><p>${esc(body)}</p></section>`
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
    ${moreProjects(project, lang, portfolio)}
  </article>`;
  return {
    title: site.name,
    parentCrumb: { name: t.all, path: portfolio },
    description: content.intro,
    seo: { title: lang === 'en' ? `${site.name} Project` : `Projet ${site.name}` },
    html,
  };
}
