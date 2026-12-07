import { config } from './config.mjs';
import { esc, menuIcon, wordmarkLetters } from './ui.mjs';
import { href, locales, isServicePage, serviceSlugs } from './routes.mjs';
import { projectById } from './content/projects.mjs';
import { featuredWebsites } from './content/websites.mjs';
import { domainById } from './content/domains.mjs';
export const umamiScript = config.production
  ? '<script defer src="https://cloud.umami.is/script.js" data-website-id="6315dae7-b5e7-4a93-b590-d08ee2591f05"></script>'
  : '';
const labels = {
  en: {
    home: 'Home',
    work: 'Work',
    skip: 'Skip to content',
    services: 'Services',
    domains: 'Domains',
    contact: 'Contact',
    about: 'About',
    privacy: 'Privacy Policy',
    terms: 'Terms of Service',
    legal: 'Legal information',
    rights: 'All rights reserved.',
    navigation: 'Main navigation',
    language: 'Language',
    menu: 'Menu',
    company: 'Company',
    position: 'We help B2B companies get found and give buyers the evidence they need to put a supplier on their shortlist.',
    footerContact: 'Get in touch',
    crumbs: 'Breadcrumb',
    homeTitle: 'Be the Brand B2B Buyers Find',
    homeDescription:
      'We help Canadian B2B companies position their brand, acquire a domain and show up in search when buyers are ready to choose a supplier.',
  },
  fr: {
    home: 'Accueil',
    work: 'Réalisations',
    skip: 'Aller au contenu',
    services: 'Services',
    domains: 'Domaines',
    contact: 'Contact',
    about: 'À propos',
    privacy: 'Politique de confidentialité',
    terms: 'Conditions d’utilisation',
    legal: 'Renseignements juridiques',
    rights: 'Tous droits réservés.',
    navigation: 'Navigation principale',
    language: 'Langue',
    menu: 'Menu',
    company: 'Entreprise',
    position:
      'Nous aidons les entreprises B2B à se faire connaître et à montrer aux acheteurs pourquoi les retenir comme fournisseurs.',
    footerContact: 'Nous joindre',
    crumbs: 'Fil d’Ariane',
    homeTitle: 'Soyez la marque que les acheteurs B2B trouvent',
    homeDescription:
      'Nous aidons les entreprises B2B au Canada à bâtir leur marque, à acquérir un nom de domaine et à se faire connaître des acheteurs qui cherchent un fournisseur.',
  },
};
export const homeMeta = (lang) => ({
  title: labels[lang].homeTitle,
  description: labels[lang].homeDescription,
});
const abs = (path) => config.origin + path;
function nav(id, lang, mobile = false) {
  const t = labels[lang];
  const ids = ['services', 'domains'];
  if (mobile) ids.push('contact');
  return `<nav class="${mobile ? 'mobile-nav' : 'main-nav'}" aria-label="${t.navigation}">
    ${(featuredWebsites.length || !config.production) ? `<a href="${href(lang, 'home')}#work"${projectById.has(id) ? ' aria-current="location"' : ''}>${t.work}</a>` : ''}
    ${ids.map((key) => {
      let current = '';
      if (id === key) current = ' aria-current="page"';
      else if (key === 'services' && isServicePage(id))
        current = ' aria-current="location"';
      return `<a${current} href="${href(lang, key)}">${t[key]}</a>`;
    }).join('')}
  </nav>`;
}
function shellHeader(id, lang) {
  const t = labels[lang];
  const langName = { fr: 'Français', en: 'English' };
  const locale = (l) =>
    l === lang
      ? `<b lang="${l}" aria-current="true">${l.toUpperCase()}</b>`
      : `<a lang="${l}" hreflang="${locales[l]}" aria-label="${langName[l]}" href="${href(l, id)}">${l.toUpperCase()}</a>`;
  return `<a href="#main" class="skip-link">${t.skip}</a>
  <header class="site-header"><div class="wrap header-in">
    <a class="brand" href="${href(lang, 'home')}" aria-label="High Intent · ${t.home}"><img src="/brand/bubble.svg?v=flat" width="64" height="64" alt=""></a>
    ${nav(id, lang)}
    <a class="header-contact" ${id === 'contact' ? 'aria-current="page"' : ''} href="${href(lang, 'contact')}">${t.contact}</a>
    <nav class="locale" aria-label="${t.language}">${locale('en')}<span aria-hidden="true">/</span>${locale('fr')}</nav>
    <details class="mobile-menu"><summary class="menu-toggle">${menuIcon}<span>${t.menu}</span></summary>${nav(id, lang, true)}</details>
  </div></header>`;
}
function footer(id, lang, wordmark) {
  const t = labels[lang];
  const legalLinks = ['privacy', 'terms'].map(key =>
    `<a href="${href(lang, key)}"${id === key ? ' aria-current="page"' : ''}>${t[key]}</a>`
  ).join('\n');
  const agency = domainById.has(id) ? '' : `<div class="foot-grid"><div><a class="brand foot-brand" href="${href(lang, 'home')}" aria-label="High Intent · ${t.home}"><img src="/brand/bubble.svg?v=flat" width="64" height="64" alt=""></a><p>${t.position}</p></div>
      <div class="foot-links"><h2>${t.company}</h2><a href="${href(lang, 'about')}">${t.about}</a></div>
      <div class="foot-links"><h2>${t.footerContact}</h2><a href="${href(lang, 'contact')}">${t.contact}</a><a href="mailto:${config.email}">${config.email}</a></div>
    </div>`;
  return `<footer class="footer" id="footer"><div class="wrap">
    ${agency}${wordmark ? `<p class="foot-wordmark" aria-hidden="true">${wordmarkLetters(wordmark)}</p>` : ''}<div class="foot-base footer-legal"><span>©2026 High Intent Inc. ${t.rights}</span><nav aria-label="${t.legal}">${legalLinks}</nav></div>
  </div></footer>`;
}
function crumbs(id, lang, title, parentCrumb) {
  if (id === 'home') return [];
  const t = labels[lang];
  const nodes = [{ name: t.home, path: href(lang, 'home') }];
  if (Object.hasOwn(serviceSlugs, id)) nodes.push({ name: t.services, path: href(lang, 'services') });
  if (parentCrumb) nodes.push(parentCrumb);
  nodes.push({ name: title, path: href(lang, id) });
  return nodes;
}
function breadcrumbNav(nodes, lang) {
  return nodes.length
    ? `<nav class="wrap breadcrumbs" aria-label="${labels[lang].crumbs}"><ol>${nodes.map((n, i) => `<li>${i === nodes.length - 1 ? `<span aria-current="page">${esc(n.name)}</span>` : `<a href="${n.path}">${esc(n.name)}</a>`}</li>`).join('')}</ol></nav>`
    : '';
}
function pageGraph(id, lang, page, url, name, description, nodes) {
  const orgId = abs('/#organization');
  const siteId = abs('/#website');
  const country = { '@type': 'Country', name: 'Canada' };
  const pageType = { about: 'AboutPage', contact: 'ContactPage', services: 'CollectionPage' }[id] ?? 'WebPage';
  const pageNode = {
    '@type': pageType,
    '@id': url + '#webpage',
    url, name, description,
    inLanguage: locales[lang],
    isPartOf: { '@id': siteId },
  };
  const graph = [
    {
      '@type': 'Organization',
      '@id': orgId,
      name: 'High Intent',
      legalName: 'High Intent Inc.',
      url: abs('/'),
      logo: abs('/brand/bubble.svg?v=flat'),
      email: config.email,
      areaServed: country,
      contactPoint: {
        '@type': 'ContactPoint',
        email: config.email,
        availableLanguage: Object.values(locales),
      },
    },
    {
      '@type': 'WebSite',
      '@id': siteId,
      name: 'High Intent',
      alternateName: 'HighIntent.ca',
      url: abs('/'),
      inLanguage: Object.values(locales),
      publisher: { '@id': orgId },
    },
    pageNode,
  ];
  if (nodes.length) {
    const trailId = url + '#breadcrumb';
    pageNode.breadcrumb = { '@id': trailId };
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': trailId,
      itemListElement: nodes.map((n, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: n.name,
        item: abs(n.path),
      })),
    });
  }
  if (Object.hasOwn(serviceSlugs, id)) {
    // Both language pages describe the same service.
    const serviceId = abs(href('en', id)) + '#service';
    pageNode.mainEntity = { '@id': serviceId };
    graph.push({
      '@type': 'Service',
      '@id': serviceId,
      name: page.title,
      description: page.description,
      provider: { '@id': orgId },
      areaServed: country,
      url,
    });
  } else if (projectById.has(id)) {
    const { site, liveUrls, profile } = projectById.get(id);
    pageNode.about = { '@type': 'WebSite', name: site.name, url: liveUrls[lang] ?? liveUrls.en };
    if (profile.websiteByHighIntent) pageNode.about.creator = { '@id': orgId };
  } else if (['home', 'about', 'contact'].includes(id)) {
    pageNode.about = { '@id': orgId };
  }
  return graph;
}
export function layout(id, lang, page, {
  homeStyle = 'studio-home.css',
  includeDemoStyles = true,
  includeSilverStyles = true,
  socialImageVersion = '',
  shellStyle = '',
  extraStyles = [],
  pageScript = id === 'home' ? '/assets/studio-sky.js' : '',
  footerWordmark = '',
} = {}) {
  const other = lang === 'en' ? 'fr' : 'en';
  const defaultTitle = page.benefit ? `${page.title} – ${page.benefit}` : page.title;
  const pageName = page.seo?.title ?? defaultTitle;
  const description = page.seo?.description ?? page.description;
  const url = abs(href(lang, id)),
    title = pageName + ' | ' + (page.seo?.titleBrand ?? 'High Intent'),
    desc = esc(description),
    nodes = crumbs(id, lang, page.title, page.parentCrumb);
  const graph = pageGraph(id, lang, page, url, pageName, description, nodes);
  const listing = domainById.has(id);
  const inquiryVersion = listing || id === 'domains' ? 'direct-domain-navigation' : 'chat-form';
  const servicePage = isServicePage(id);
  const style = (file) => `<link rel="stylesheet" href="/assets/${file}">`;
  const pageStyles = [style('site.css')];
  if (id === 'home') {
    if (includeDemoStyles) pageStyles.push(style('demo.css'));
  } else if (!listing) {
    pageStyles.push(style('interior.css'), style('inquiry.css'), style('low-light.css'));
    if (servicePage) pageStyles.push(style('services.css'));
    else {
      if (id === 'domains') pageStyles.push(style('domain-directory.css?v=domain-strategy'));
      pageStyles.push(style('secondary.css'));
    }
    if (includeSilverStyles) pageStyles.push(style('silver.css'));
    pageStyles.push(style('frame.css'));
    if (projectById.has(id)) pageStyles.push(style('projects.css?v=project-invitation'), style('domain-cards.css?v=square-buttons'));
  }
  pageStyles.push(style('footer-legal.css'), style('studio.css'));
  if (!listing) pageStyles.push(style(id === 'home' ? homeStyle : 'studio-interiors.css'));
  if (shellStyle) pageStyles.push(style(shellStyle));
  if (listing) pageStyles.push(style('domain-inquiry.css?v=compact-footer'));
  else pageStyles.push(...extraStyles.map(style));
  const imageURL = new URL(page.socialImage?.path ?? ('/social/' + id + '-' + lang + '.jpg'), config.origin);
  if (listing || socialImageVersion) imageURL.searchParams.set('v', listing ? 'domain-availability' : socialImageVersion);
  const imageAlt = page.socialImage?.alt ?? page.title;
  return `<!doctype html>
<html lang="${locales[lang]}"${config.analyticsEnabled ? ' data-analytics="enabled"' : ''}><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${desc}"><meta name="robots" content="${config.production && !listing ? 'index, follow' : 'noindex, nofollow'}"><link rel="canonical" href="${url}">
${['en', 'fr'].map((l) => `<link rel="alternate" hreflang="${locales[l]}" href="${abs(href(l, id))}">`).join('')}<link rel="alternate" hreflang="x-default" href="${abs(href('en', id))}">
<meta property="og:type" content="website"><meta property="og:site_name" content="High Intent"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${desc}"><meta property="og:url" content="${url}"><meta property="og:locale" content="${locales[lang].replace('-', '_')}"><meta property="og:locale:alternate" content="${locales[other].replace('-', '_')}"><meta property="og:image" content="${imageURL}"><meta property="og:image:width" content="${page.socialImage?.width ?? 1200}"><meta property="og:image:height" content="${page.socialImage?.height ?? 630}"><meta property="og:image:alt" content="${esc(imageAlt)} | High Intent"><meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0a0a0a"><link rel="icon" href="/brand/bubble.svg?v=flat" type="image/svg+xml"><link rel="preload" as="font" type="font/woff2" href="/fonts/dm-sans-latin.woff2" crossorigin>${pageStyles.join('')}
${umamiScript}<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replaceAll('<', '\\u003c')}</script><script type="module" src="/assets/inquiry.js?v=${inquiryVersion}"></script>${pageScript ? `<script type="module" src="${esc(pageScript)}"></script>` : ''}</head>
<body data-page="${esc(id)}">${listing ? `<a href="#main" class="skip-link">${labels[lang].skip}</a>` : shellHeader(id, lang)}<main id="main" tabindex="-1">${listing ? '' : breadcrumbNav(nodes, lang)}${page.html}</main>${footer(id, lang, footerWordmark)}</body></html>\n`;
}
