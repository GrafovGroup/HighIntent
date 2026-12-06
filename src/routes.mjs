import { projectById } from './content/projects.mjs';

export const languages = ['en', 'fr'];
export const locales = { en: 'en-CA', fr: 'fr-CA' };
const paired = {
  home: ['', ''],
  services: ['services/', 'services/'],
  approach: ['how-we-work/', 'notre-approche/'],
  about: ['about/', 'a-propos/'],
  coverage: ['canada/', 'canada/'],
  contact: ['contact/', 'contact/'],
  privacy: ['privacy/', 'confidentialite/'],
  terms: ['terms-of-service/', 'conditions-dutilisation/'],
};
export const serviceSlugs = {
  'brand-positioning': 'strategie-de-marque',
  'brand-naming': 'creation-de-noms-et-architecture-de-marque',
  'domain-acquisition': 'acquisition-de-noms-de-domaine',
  'digital-presence': 'presence-en-ligne',
  'bilingual-market-expansion': 'developpement-de-marches-en-francais-et-en-anglais',
  'paid-search': 'publicite-sur-les-moteurs-de-recherche',
  'organic-search': 'referencement-naturel',
  'landing-pages': 'pages-de-destination',
  'lead-management': 'gestion-des-demandes',
  reporting: 'rapports-de-rendement',
};
export function isServicePage(id) {
  return id === 'services' || Object.hasOwn(serviceSlugs, id);
}

for (const [en, fr] of Object.entries(serviceSlugs))
  paired[en] = ['services/' + en + '/', 'services/' + fr + '/'];
export const routes = Object.fromEntries(
  Object.entries(paired).map(([id, [en, fr]]) => [id, { en: '/en/' + en, fr: '/fr/' + fr }]),
);
routes.domains = { en: '/domains/', fr: '/fr/domaines/' };
for (const [id, { key }] of projectById)
  routes[id] = { en: `/en/projects/${key}/`, fr: `/fr/projets/${key}/` };

export function href(lang, id) {
  const path = routes[id]?.[lang];
  if (!path) throw new Error('Unknown route ' + id + ' in ' + lang);
  return path;
}

// Keep previous public URLs reachable after the agency's industry pages were retired.
const oldSectorPaths = {
  en: [
    'who-we-help/',
    'who-we-help/commercial-cleaning/',
    'who-we-help/facility-maintenance/',
    'who-we-help/commercial-restoration/',
    'who-we-help/commercial-security/',
    'who-we-help/industrial-services/',
  ],
  fr: [
    'secteurs/',
    'secteurs/entretien-menager-commercial/',
    'secteurs/entretien-des-immeubles/',
    'secteurs/restauration-apres-sinistre/',
    'secteurs/services-de-securite/',
    'secteurs/services-industriels/',
  ],
};
export const redirects = new Map(
  languages.flatMap((lang) =>
    oldSectorPaths[lang].map((path) => [`/${lang}/${path}`, href(lang, 'services')]),
  ),
);

// Preserve published listing URLs independently of the present-day domain portfolio.
const retiredListings = ['morning.ca', 'cleanplus.ca', 'bioline.ca', 'supersafe.ca'];
for (const directory of Object.values(routes.domains))
  for (const name of retiredListings) redirects.set(directory + name + '/', directory);

redirects.set('/en/projects/', href('en', 'home') + '#work');
redirects.set('/fr/projets/', href('fr', 'home') + '#work');

export function redirectTarget(pathname) {
  const path = pathname.replace(/\/index\.html$/, '/');
  return redirects.get(path.endsWith('/') ? path : path + '/');
}
