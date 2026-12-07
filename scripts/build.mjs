import { cp, mkdir, writeFile, readFile, rename, rm, mkdtemp, access } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDirectory as out, folvora } from './build-target.mjs';
import { routes, languages, href, locales, redirects } from '../src/routes.mjs';
import { config } from '../src/config.mjs';
import { layout, homeMeta, umamiScript } from '../src/layout.mjs';
import { home } from '../src/home.mjs';
import { detail, editorialTemplate } from '../src/details.mjs';
import { publishedEditorialPages } from '../src/content/detail-data.mjs';
import { contactPage, privacyPage } from '../src/inquiry.mjs';
import { termsPage } from '../src/terms.mjs';
import { domainDirectoryPage } from '../src/domain-directory.mjs';
import { domainById } from '../src/content/domains.mjs';
import { domainOfferPage } from '../src/domain-offer.mjs';
import { projectById } from '../src/content/projects.mjs';
import { projectPage } from '../src/projects.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const theme = folvora ? await import('../mockups/folvora/theme.mjs') : null;
await mkdir(dirname(out), { recursive: true });
const stage = await mkdtemp(join(dirname(out), '.highintent-build-'));
const write = async (path, content) => {
  const dest = join(stage, path);
  await mkdir(dirname(dest), { recursive: true });
  await writeFile(dest, content);
};
const editorial = new Map(publishedEditorialPages().map((entry) => [entry.id, entry]));
for (const [id, entry] of editorial) {
  if (Object.hasOwn(routes, id)) throw new Error('Editorial ID collides with a published route: ' + id);
  routes[id] = entry.paths;
}
try {
  await cp(join(root, 'public'), stage, { recursive: true });
  if (theme) {
    await cp(join(root, 'mockups/wordmark-motion/wordmark-to-bubble.svg'), join(stage, 'brand/wordmark-to-bubble.svg'));
    for (const dir of ['assets', 'images']) {
      await cp(join(root, 'mockups/folvora', dir), join(stage, dir, 'folvora'), { recursive: true });
    }
    for (const photo of ['lightwell.webp', 'aperture.webp', 'black-fade.webp']) {
      await cp(join(root, 'mockups/folvora/header-options', photo), join(stage, 'images/folvora', photo));
    }
    await cp(join(root, 'mockups/folvora/social'), join(stage, 'social'), { recursive: true });
  }
  // Keep shared images for retired pages in sync with their destinations.
  for (const lang of languages) {
    await cp(join(stage, 'social', 'domains-' + lang + '.jpg'), join(stage, 'social', 'domain-offers-' + lang + '.jpg'));
    await cp(join(stage, 'social', 'services-' + lang + '.jpg'), join(stage, 'social', 'approach-' + lang + '.jpg'));
  }
  const domainDirectoryRules = [
    'Options -Indexes',
    '<IfModule mod_headers.c>',
    '  <Files "index.html">',
    '    Header set Cache-Control "no-cache"',
    '  </Files>',
    '</IfModule>',
    '',
  ].join('\n');
  // Disable the former receiver even when this release is copied over an older installation.
  await write('domains/.htaccess', domainDirectoryRules + [
    '<FilesMatch "^(?:offer\\.php|listings\\.json)$">',
    '  Require all denied',
    '</FilesMatch>',
    '',
  ].join('\n'));
  await write('fr/domaines/.htaccess', domainDirectoryRules);
  const listingWorker = await readFile(join(root, 'src/domain-navigation-worker.js'));
  for (const lang of languages)
    await write(join(href(lang, 'domains'), 'listing-navigation.js'), listingWorker);
  for (const id of Object.keys(routes))
    for (const lang of languages) {
      let page;
      if (id === 'home') page = { ...homeMeta(lang), html: home(lang) };
      else if (id === 'contact') page = contactPage(lang);
      else if (id === 'privacy') page = privacyPage(lang, { compact: folvora });
      else if (id === 'terms') page = termsPage(lang);
      else if (id === 'domains') page = domainDirectoryPage(lang);
      else if (domainById.has(id)) page = domainOfferPage(domainById.get(id), lang);
      else if (projectById.has(id)) page = projectPage(projectById.get(id), lang, theme?.projectImageVersion);
      else if (editorial.has(id)) page = editorialTemplate(editorial.get(id), lang);
      else page = detail(id, lang);
      const html = theme
        ? theme.folvoraLayout(id, lang, theme.folvoraPage(id, lang, page))
        : layout(id, lang, page);
      await write(join(href(lang, id), 'index.html'), html);
    }
  const origin = config.origin;
  const redirectRules = [];
  const redirectStyle = theme
    ? '<style>:root{color-scheme:dark}body{margin:2rem;background:#0b0b0b;color:#fff;font:1rem/1.5 system-ui,sans-serif}a{color:inherit}a:focus-visible{outline:2px solid currentColor;outline-offset:3px}</style>'
    : '';
  for (const [from, to] of redirects) {
    const lang = to.startsWith('/fr/') ? 'fr' : 'en';
    const [targetPath, fragment] = to.split('#');
    const isDomain = to === href(lang, 'domains');
    const title = fragment === 'work' ? (lang === 'fr' ? 'Nos réalisations' : 'Selected work')
      : isDomain ? (lang === 'fr' ? 'Domaines' : 'Domains') : 'Services';
    const linkText = isDomain || fragment ? title : (lang === 'fr' ? 'Voir nos services' : 'Explore our services');
    await write(
      join(from, 'index.html'),
      `<!doctype html><html lang="${locales[lang]}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title} | High Intent</title><meta name="robots" content="noindex, follow"><meta http-equiv="refresh" content="0;url=${to}"><link rel="canonical" href="${origin + targetPath}">${redirectStyle}</head><body><a href="${to}">${linkText}</a></body></html>\n`,
    );
    const literalPath = from.slice(1, -1).replaceAll('.', '\\.');
    const pattern = `^${literalPath}(?:/index\\.html|/)?$`;
    if (fragment) {
      // Apache otherwise appends an incoming query after the redirect fragment.
      redirectRules.push('RewriteCond %{QUERY_STRING} !^$',
        `RewriteRule ${pattern} ${targetPath}?%{QUERY_STRING}#${fragment} [R=301,L,NE]`);
    }
    redirectRules.push(`RewriteRule ${pattern} ${to} [R=301,L${fragment ? ',NE' : ''}]`);
  }
  const xml = Object.entries(routes).filter(([id]) => !domainById.has(id)).flatMap(([, pair]) =>
    languages.map(
      (lang) =>
        `  <url><loc>${origin + pair[lang]}</loc>${languages.map((l) => `<xhtml:link rel="alternate" hreflang="${locales[l]}" href="${origin + pair[l]}"/>`).join('')}<xhtml:link rel="alternate" hreflang="x-default" href="${origin + pair.en}"/></url>`,
    ),
  );
  await write(
    'sitemap.xml',
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' +
      xml.join('\n') +
      '\n</urlset>\n',
  );
  await write(
    'robots.txt',
    config.production
      ? `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`
      : 'User-agent: *\nDisallow: /\n',
  );
  await write(
    'index.html',
    `<!doctype html><html lang="en-CA"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex, follow"><meta http-equiv="refresh" content="0;url=/en/"><link rel="alternate" hreflang="en-CA" href="${origin}/en/"><link rel="alternate" hreflang="fr-CA" href="${origin}/fr/"><link rel="alternate" hreflang="x-default" href="${origin + routes.home.en}"><link rel="canonical" href="${origin}/en/"><title>High Intent</title>${redirectStyle}</head><body><a href="/en/">Continue in English</a> · <a href="/fr/" lang="fr-CA">Continuer en français</a></body></html>\n`,
  );
  const errorStyles = ['site.css', 'low-light.css?v=white-shadow', 'secondary.css?v=white-shadow',
    ...(theme ? [theme.shellStyle, theme.interiorStyle, theme.paletteStyle] : ['silver.css?v=white-shadow'])];
  const errorScript = theme ? `<script type="module" src="${theme.outlineScript}"></script>` : '';
  await write(
    '404.html',
    `<!doctype html><html lang="en-CA"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">${errorStyles.map(file => `<link rel="stylesheet" href="/assets/${file}">`).join('')}<link rel="icon" href="/brand/bubble.svg?v=flat"><title>Page not found · Page introuvable | High Intent</title>${umamiScript}${errorScript}</head>
<body data-page="not-found"><main class="missing-page"><img src="/brand/bubble.svg?v=flat" width="48" height="48" alt="High Intent"><p class="eyebrow">404</p><h1>Page not found</h1><p>Return to the <a href="/en/">English homepage</a>.</p><section lang="fr-CA"><h2>Page introuvable</h2><p>Retourner à <a href="/fr/">l’accueil en français</a>.</p></section></main></body></html>\n`,
  );
  const domainNames = [...domainById.values()].map(domain => domain.replaceAll('.', '\\.')).join('|');
  const listingPath = `(?:domains|fr/domaines)/(?:${domainNames})`;
  await write(
    '.htaccess',
    [
      'DirectoryIndex index.html',
      'ErrorDocument 404 /404.html',
      '<IfModule !LiteSpeed>',
      `<If "%{REQUEST_URI} =~ m#^/${listingPath}$#">`,
      'DirectorySlash Off',
      '</If>',
      '</IfModule>',
      '<IfModule mod_rewrite.c>',
      'RewriteEngine On',
      ...(config.production && origin === 'https://highintent.ca'
        ? [
            '# Leave HTTP domain-validation files on the hostname being verified.',
            'RewriteCond %{THE_REQUEST} !\\s/+(?:\\.well-known/|[0-9a-f]{32}\\.txt[?\\s]) [NC]',
            'RewriteCond %{HTTP_HOST} ^(?:www\\.)?highintent\\.ca\\.?(?::[0-9]+)?$ [NC]',
            'RewriteCond %{HTTPS} !=on [OR]',
            'RewriteCond %{HTTP_HOST} ^www\\. [NC]',
            '# Capture the original path so escaped characters survive the redirect.',
            'RewriteCond %{THE_REQUEST} \\s(/[^?\\s]*)',
            'RewriteRule ^ https://highintent.ca%1 [R=301,L,NE]',
          ]
        : []),
      // Only the friendly listing URL serves the form. DirectoryIndex still works internally.
      'RewriteCond %{THE_REQUEST} \\s/+[^?\\s]*/index\\.html[?\\s] [NC]',
      'RewriteRule ^(?:domains|fr/domaines)/[^/]+\\.[^/]+/index\\.html$ - [R=404,L,NC]',
      `RewriteRule ^(${listingPath})$ $1/index.html [L]`,
      'RewriteRule ^$ /en/ [R=302,L]',
      ...redirectRules,
      '</IfModule>',
      '',
    ].join('\n'),
  );
  const marker = '.highintent-generated';
  await write(marker, 'Static build output. Rebuild from source.\n');
  // Replace only an output directory previously created by this generator.
  try {
    await access(out);
    await readFile(join(out, marker));
    const backup = stage + '-previous';
    await rename(out, backup);
    try {
      await rename(stage, out);
    } catch (error) {
      await rename(backup, out);
      throw error;
    }
    await rm(backup, { recursive: true });
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
    await rename(stage, out);
  }
  console.log(
    `Built ${Object.keys(routes).length * 2} localized pages in ${out} (${config.production ? 'production' : 'noindex preview'}).`,
  );
} finally {
  await rm(stage, { recursive: true, force: true });
}
