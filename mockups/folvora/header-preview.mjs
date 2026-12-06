// Read only by the local Folvora preview server.
import { fileURLToPath } from 'node:url';
import { readFile } from 'node:fs/promises';

const groups = [
  {
    id: 'architecture',
    title: { en: 'Header preview', fr: 'Aperçu des en-têtes' },
    link: { en: 'Earlier options', fr: 'Série précédente' },
    options: [
      { slug: 'lightwell', en: 'Concrete lightwell', fr: 'Puits de lumière en béton' },
      { slug: 'tidal-channel', en: 'Tidal channel', fr: 'Chenal de marée' },
      { slug: 'mountain-road', en: 'Mountain road', fr: 'Route de montagne' },
      { slug: 'machined-aluminum', en: 'Machined aluminum', fr: 'Aluminium usiné' },
    ],
  },
  {
    id: 'boutique',
    title: { en: 'Futuristic concepts', fr: 'Concepts futuristes' },
    options: [
      { slug: 'optical-focus', en: 'Optical focus', fr: 'Mise au point optique' },
      { slug: 'precision-fit', en: 'Precision fit', fr: 'Ajustement de précision' },
      { slug: 'photon-field', en: 'Photonic circuit', fr: 'Circuit photonique' },
    ],
  },
  {
    id: 'focus',
    title: { en: 'Focus studies', fr: 'Études de mise au point' },
    options: [
      { slug: 'focal-plane', en: 'Focal plane', fr: 'Plan focal' },
      { slug: 'aperture', en: 'Aperture', fr: 'Diaphragme' },
      { slug: 'signal-window', en: 'Signal window', fr: 'Fenêtre de sélection' },
    ],
  },
  {
    id: 'dark',
    title: { en: 'Black backgrounds', fr: 'Fonds noirs' },
    options: [
      { slug: 'pure-black', en: 'Pure black', fr: 'Noir pur' },
      { slug: 'black-fade', en: 'Black fade', fr: 'Dégradé noir' },
      { slug: 'black-grain', en: 'Black grain', fr: 'Noir grainé' },
    ],
  },
];
const outlines = {
  id: 'outlines',
  title: { en: 'Wordmark outlines', fr: 'Contours du mot-symbole' },
  options: [
    { slug: 'hairline', en: 'Fine outline', fr: 'Contour fin' },
    { slug: 'double', en: 'Double outline', fr: 'Double contour' },
    { slug: 'amber', en: 'Amber edge', fr: 'Liseré ambré' },
  ],
};
const groupsBySlug = new Map(groups.flatMap(group => group.options.map(option => [option.slug, group])));

export function headerImageFile(path) {
  const slug = /^\/header-options\/([a-z-]+)\.webp$/.exec(path)?.[1];
  return groupsBySlug.has(slug) ? fileURLToPath(new URL(`./header-options/${slug}.webp`, import.meta.url)) : null;
}

const styles = `<style>
.header-comparison { display:flex; flex-wrap:wrap; align-items:center; gap:.5rem 1rem; padding:.55rem max(1rem,var(--folio-gutter)); background:#202020; color:#f5f5f5; border-bottom:1px solid #454545; font:500 .9rem/1.25 var(--sans); }
.header-comparison > strong { margin-right:auto; }
.header-comparison a, .header-review-return { display:inline-flex; align-items:center; justify-content:center; min-height:2.75rem; color:inherit; text-decoration:none; }
.header-choices { display:flex; flex-wrap:wrap; gap:.25rem; }
.header-choices a { padding:.55rem .85rem; border:1px solid #666; border-radius:4px; }
.header-choices a[aria-current] { background:#f5f5f5; border-color:#f5f5f5; color:#111; }
.header-choices a:hover { border-color:#fff; }
.header-review-nav { display:flex; flex-wrap:wrap; justify-content:flex-end; gap:.75rem; }
.header-review-nav a, .header-review-return { text-decoration:underline; text-underline-offset:.23em; }
.header-review-return { margin-top:2rem; font-size:1rem; color:#ddd; }
.header-comparison a:focus-visible, .header-review-return:focus-visible { outline:3px solid #b3ccff; outline-offset:2px; }
@media(max-width:60rem) { .header-comparison { display:grid; grid-template-columns:1fr auto; gap:.1rem .65rem; } .header-choices { grid-area:2/1/3/-1; } .header-review-nav { grid-area:1/2; } }
@media(max-width:35rem) { .header-comparison { padding:.2rem .75rem .6rem; display:flex; flex-direction:column; align-items:stretch; gap:.2rem; } .header-comparison > strong { margin:.5rem 0 .25rem; } .header-choices { display:grid; grid-template-columns:1fr 1fr; } .header-choices[data-count="3"] { grid-template-columns:repeat(3,minmax(0,1fr)); } .header-choices a { padding:.4rem; text-align:center; } .header-review-nav { justify-content:flex-start; gap:0 .75rem; } }
</style>`;

function addSwitcher(html, lang, key, group, slug, relatedLinks, extraStyle = '') {
  const id = `${key}-comparison`;
  const heading = group.title[lang];
  const footer = lang === 'fr' ? 'Voir le pied de page' : 'View footer';
  const back = key === 'outline'
    ? (lang === 'fr' ? 'Retour aux contours' : 'Back to outline options')
    : (lang === 'fr' ? 'Retour aux en-têtes' : 'Back to header options');
  const links = group.options.map(option =>
    `<a data-${key}="${option.slug}" href="/${lang}/?${key}=${option.slug}"${option.slug === slug ? ' aria-current="true"' : ''}>${option[lang]}</a>`
  ).join('');
  const controls = `<nav id="${id}" class="header-comparison" aria-label="${heading}"><strong>${heading}</strong><div class="header-choices" data-group="${group.id}" data-count="${group.options.length}">${links}</div><div class="header-review-nav">${relatedLinks}<a class="header-review-footer" href="#footer">${footer}</a></div></nav>`;
  // Update existing home and locale links before inserting the unmodified-page control.
  return html
    .replace(/href="\/(en|fr)\/(#[^"]*)?"/g, (_match, locale, hash) => `href="/${locale}/?${key}=${slug}${hash || ''}"`)
    .replace('</head>', styles + extraStyle + '</head>')
    .replace('<header class="site-header">', controls + '<header class="site-header">')
    .replace('<div class="foot-base ', `<a class="header-review-return" href="#${id}">${back}</a><div class="foot-base `);
}

export function compareHeader(html, lang, slug) {
  const group = groupsBySlug.get(slug);
  if (!group) return html;
  const otherGroups = groups.filter(other => other !== group).map(other =>
    `<a href="/${lang}/?header=${other.options[0].slug}">${(other.link || other.title)[lang]}</a>`
  ).join('');
  const hero = `<picture class="folio-scene"><img src="/header-options/${slug}.webp" width="1672" height="941" fetchpriority="high" alt=""></picture>`;
  return addSwitcher(html.replace(/<picture class="folio-scene">[\s\S]*?<\/picture>/, hero), lang, 'header', group, slug, otherGroups);
}

export async function compareHomepage(html, lang, query) {
  const outline = outlines.options.find(option => option.slug === query.get('outline'));
  if (!outline) return compareHeader(html, lang, query.get('header'));
  const baseline = `<a href="/${lang}/">${lang === 'fr' ? 'Version actuelle' : 'Current design'}</a>`;
  // Keep the deployed picture and typography. Only mark the initials already identified in each wordmark.
  const page = html.replace('<html ', `<html data-outline="${outline.slug}" `)
    .replace(/<p class="(?:folio|foot)-wordmark"[^>]*>[\s\S]*?<\/p>/g, wordmark =>
      wordmark.replace(/<span class="wordmark-initial">([hi])<\/span>/g, '<span class="wordmark-initial" data-letter="$1">$1</span>'));
  const css = await readFile(new URL('./wordmark-outlines.css', import.meta.url), 'utf8');
  return addSwitcher(page, lang, 'outline', outlines, outline.slug, baseline, `<style>${css}</style>`);
}
