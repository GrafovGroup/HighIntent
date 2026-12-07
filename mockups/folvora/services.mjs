import { services } from '../../src/content/detail-data.mjs';
import { serviceProcess } from '../../src/details.mjs';
import { href } from '../../src/routes.mjs';
import { cta, esc } from '../../src/ui.mjs';
import { serviceContent } from './service-content.mjs';

const motifs = ['position', 'identity', 'website', 'growth'];

function study(lang, project, motif) {
  const photo = '/images/folvora/studies/' + project;
  return `<span class="discipline-study" aria-hidden="true">
    <img src="${photo}-photo.webp" alt="" width="72" height="72" loading="lazy" decoding="async">
    <img src="${photo}-${lang}.webp" alt="" width="72" height="72" loading="lazy" decoding="async">
    <span class="discipline-swatch discipline-swatch--${motif}"></span>
  </span>`;
}

function discipline(lang, group, index, heading) {
  const paths = group.services.map(id => `<li><a href="${href(lang, id)}">${esc(services[id][lang].title)}</a></li>`);
  const number = '(' + String(index + 1).padStart(2, '0') + ')';
  return `<details class="service-discipline"${index === 0 ? ' open' : ''}>
    <summary>
      <span class="discipline-number" aria-hidden="true">${number}</span>
      ${study(lang, group.project, motifs[index])}
      <${heading} class="discipline-title">${esc(group.title)}</${heading}>
      <span class="discipline-toggle" aria-hidden="true"></span>
    </summary>
    <div class="discipline-body">
      <p>${esc(group.description)}</p>
      <ul role="list">${paths.join('')}</ul>
    </div>
  </details>`;
}

export function folioServices(lang, { page = 'home' } = {}) {
  const copy = serviceContent[lang];
  const hub = page === 'hub';
  const heading = hub ? 'h1' : 'h2';
  const headingId = hub ? 'service-title' : 'services-title';
  return `<section id="services" tabindex="-1" class="discipline-index${hub ? ' discipline-index--hub' : ''}" aria-labelledby="${headingId}">
    <header class="discipline-header">
      ${hub ? '' : `<p class="discipline-label">${esc(copy.label)}</p>`}
      <${heading} id="${headingId}">${esc(copy.title)}</${heading}>
      <p class="discipline-intro${hub ? ' service-benefit' : ''}">${esc(copy.intro)}</p>
    </header>
    <div class="discipline-list">${copy.groups.map((group, i) => discipline(lang, group, i, hub ? 'h2' : 'h3')).join('')}</div>
    ${hub ? `<div class="discipline-contact">${cta(lang)}</div>` : ''}
  </section>${hub ? serviceProcess(lang) : ''}`;
}
