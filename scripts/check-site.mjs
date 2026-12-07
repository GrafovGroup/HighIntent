import assert from 'node:assert/strict';
import { readdir, readFile, stat } from 'node:fs/promises';
import { join } from 'node:path';
import { buildDirectory as dist, folvora } from './build-target.mjs';
import { config } from '../src/config.mjs';
import { routes, languages, locales, serviceSlugs, redirects, redirectTarget, href } from '../src/routes.mjs';
import { publishedEditorialPages, services } from '../src/content/detail-data.mjs';
import { chatLabels, esc, linkedCopy } from '../src/ui.mjs';
import { projectById } from '../src/content/projects.mjs';
import { domainById, domainDisplayName } from '../src/content/domains.mjs';

const site = config.origin;
const routeMap = { ...routes };
for (const record of publishedEditorialPages()) routeMap[record.id] = record.paths;
const expected = new Set(Object.values(routeMap).flatMap((pair) => Object.values(pair)));
const html = new Map();
const targets = new Map();
const titleSet = new Set(),
  descriptionSet = new Set(),
  socialSet = new Set();
const absolute = (path) => site + path;

function attrs(tag) {
  return Object.fromEntries(
    [...tag.matchAll(/\s([\w:-]+)\s*=\s*(["'])(.*?)\2/gs)].map((match) => [match[1], match[3]]),
  );
}
function tags(source, name) {
  return [...source.matchAll(new RegExp('<' + name + '\\b[^>]*>', 'gi'))].map((match) =>
    attrs(match[0]),
  );
}
function linksWithText(source) {
  return [...source.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi)].map(([, attributes, body]) => ({
    ...attrs(attributes),
    text: body.replace(/<[^>]+>/g, '').trim(),
  }));
}
function paragraphLinks(source) {
  const main = source.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)[1];
  return [...main.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/g)].flatMap(([, body]) => linksWithText(body));
}
function navigationBody(source, className, expectedHeading) {
  const groups = [...source.matchAll(/<nav\b([^>]*)>([\s\S]*?)<\/nav>/gi)]
    .filter(([, attributes]) => attrs(attributes).class?.split(/\s+/).includes(className));
  assert.equal(groups.length, 1, 'Missing or duplicate navigation: ' + className);
  const [, opening, body] = groups[0];
  if (expectedHeading) {
    const heading = body.match(/<h2\b([^>]*)>([\s\S]*?)<\/h2>/i);
    assert(heading && attrs(heading[1]).id, className + ' navigation heading');
    assert.equal(attrs(opening)['aria-labelledby'], attrs(heading[1]).id, className + ' accessible navigation label');
    assert.equal(heading[2].replace(/<[^>]+>/g, '').trim(), expectedHeading, className + ' localized heading');
  }
  return body;
}
function alternateTags(source, name = 'link') {
  const matched = tags(source, name).filter((tag) => tag.rel === 'alternate');
  assert.equal(matched.length, 3, 'Missing or duplicate hreflang alternate');
  return Object.fromEntries(matched.map((tag) => [tag.hreflang, tag.href]));
}
function alternatives(pair) {
  return {
    'en-CA': absolute(pair.en),
    'fr-CA': absolute(pair.fr),
    'x-default': absolute(pair.en),
  };
}
async function inspectOutput(dir, prefix = '') {
  for (const file of await readdir(dir, { withFileTypes: true })) {
    const path = prefix + '/' + file.name;
    if (file.isDirectory()) await inspectOutput(join(dir, file.name), path);
    else if (file.name.endsWith('.html')) {
      const url = file.name === 'index.html' ? path.slice(0, -10) : path;
      const source = await readFile(join(dist, path), 'utf8');
      if (/^\/google[a-f0-9]+\.html$/.test(path)) {
        assert.equal(source.trim(), 'google-site-verification: ' + file.name, 'Google ownership verification');
        continue;
      }
      html.set(url, source);
      const trackPage = config.production && (expected.has(url) || url === '/404.html');
      const trackers = tags(source, 'script').filter(tag => tag.src === 'https://cloud.umami.is/script.js');
      assert.equal(trackers.length, trackPage ? 1 : 0, url + ' Umami script count');
      if (trackPage) {
        const head = source.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i)?.[1] || '';
        assert.match(head, /<script\b[^>]*\sdefer\b[^>]*\ssrc="https:\/\/cloud\.umami\.is\/script\.js"/, url + ' deferred Umami script in head');
        assert.equal(trackers[0]['data-website-id'], '6315dae7-b5e7-4a93-b590-d08ee2591f05', url + ' Umami website ID');
      }
      const ids = [...source.matchAll(/\s+id="([^"]+)"/g)].map((match) => match[1]);
      assert.equal(new Set(ids).size, ids.length, 'Duplicate HTML ID in ' + url);
      targets.set(url, new Set(ids));
    }
  }
}
function useUnique(group, value, label) {
  assert(value && !group.has(value), 'Missing or duplicated ' + label + ': ' + value);
  group.add(value);
}
const files = new Map();
async function asset(path) {
  if (!files.has(path)) {
    const file = join(dist, decodeURIComponent(path));
    const info = await stat(file);
    assert(info.isFile() && info.size > 0, 'Missing or empty asset ' + path);
    files.set(path, file);
  }
  return files.get(path);
}
let referenceCount = 0;
async function reference(from, raw) {
  const ref = new URL(raw.replaceAll('&amp;', '&'), absolute(from));
  if (ref.origin !== site) return;
  referenceCount++;
  assert(
    !redirectTarget(ref.pathname),
    'Internal link points at a retired page: ' + raw + ' from ' + from,
  );
  if (html.has(ref.pathname)) {
    if (ref.hash)
      assert(
        targets.get(ref.pathname).has(decodeURIComponent(ref.hash.slice(1))),
        'Unknown anchor ' + raw + ' from ' + from,
      );
  } else {
    assert(!ref.pathname.endsWith('/'), 'Unknown page ' + raw + ' from ' + from);
    await asset(ref.pathname);
  }
}
function jpegSize(bytes) {
  assert.equal(bytes.readUInt16BE(0), 0xffd8, 'Social image must be JPEG');
  let pos = 2;
  while (pos + 8 < bytes.length) {
    const marker = bytes.readUInt16BE(pos);
    if ([0xffc0, 0xffc1, 0xffc2].includes(marker))
      return [bytes.readUInt16BE(pos + 7), bytes.readUInt16BE(pos + 5)];
    const segment = bytes.readUInt16BE(pos + 2);
    assert(segment >= 2 && marker >> 8 === 255, 'Invalid JPEG segment');
    pos += 2 + segment;
  }
  throw new Error('Social image dimensions missing');
}

function checkForm(source, id, lang, url) {
  const forms = [...source.matchAll(/(<form\b[^>]*>)([\s\S]*?)<\/form>/gi)];
  const compact = folvora && (id === 'home' || id === 'contact');
  const domain = domainById.get(id);
  assert.equal(forms.length, id === 'contact' || compact || domain ? 1 : 0, url + ' form count');
  if (!forms.length) return;
  const [, opening, body] = forms[0];
  const form = attrs(opening);
  assert.equal(form.action, config.formEndpoint, url + ' form endpoint');
  assert.equal(form.method?.toLowerCase(), 'post', url + ' form method');
  assert.doesNotMatch(opening, /\s(?:hidden|novalidate)(?=[\s=>])/i, url + ' native form');
  assert(tags(body, 'button').some((t) => t.type === 'submit'), url + ' submission control');
  const inputs = tags(body, 'input');
  const hidden = Object.fromEntries(inputs.filter((t) => t.type === 'hidden').map((t) => [t.name, t.value]));
  assert.equal(hidden.form_type, domain ? 'domain_inquiry' : 'consultation', url + ' submission type');
  assert.equal(hidden._language, lang, url + ' submission language');
  assert.equal(hidden.source, url, url + ' submission source');
  assert(hidden.subject?.trim(), url + ' submission subject');
  assert(inputs.some((t) => t.name === 'email' && t.type === 'email'), url + ' reply address');
  assert(inputs.some((t) => t.name === '_gotcha'), url + ' spam filter');
  assert.equal(hidden.locale, locales[lang], url + ' form locale');
  if (domain) {
    assert.equal(form['data-inquiry'], 'domain', url + ' domain inquiry handler');
    assert.equal(hidden.domain, domainDisplayName(domain), url + ' prefilled domain');
    assert(hidden.subject.toLowerCase().includes(domain), url + ' domain in message subject');
    const visible = [...inputs, ...tags(body, 'textarea'), ...tags(body, 'select')].filter(t => t.type !== 'hidden' && t.name !== '_gotcha');
    assert.deepEqual(visible.map(t => t.name).sort(),
      ['company', 'currency', 'email', 'message', 'name', 'offer', 'phone'], url + ' buyer fields');
    const requiredFields = [...body.matchAll(/<(?:input|textarea)\b[^>]*>/gi)]
      .map(match => match[0]).filter(tag => /\srequired(?=[\s=>])/i.test(tag));
    assert.deepEqual(requiredFields.map(tag => attrs(tag).name).sort(), ['email', 'name'], url + ' required buyer fields');
    const currency = body.match(/<select\b([^>]*)>([\s\S]*?)<\/select>/i);
    assert.equal(currency && attrs(currency[1]).name, 'currency', url + ' offer currency control');
    const options = [...currency[2].matchAll(/<option\b[^>]*>/gi)].map(match => match[0]);
    assert.deepEqual(options.map(tag => attrs(tag).value), ['CAD', 'USD'], url + ' supported offer currencies');
    const selected = options.find(tag => /\sselected(?=[\s=>])/i.test(tag)) ?? options[0];
    assert.equal(attrs(selected).value, 'CAD', url + ' default offer currency');
    assert(inputs.find(t => t.name === 'offer')?.pattern, url + ' native offer amount validation');
    assert.match(body, /\sdata-offer-preview(?=[\s=>])/, url + ' offer preview');
    for (const details of body.matchAll(/<details\b[^>]*>[\s\S]*?<\/details>/gi))
      assert(!tags(details[0], 'input').some(input => ['company', 'phone'].includes(input.name)), url + ' contact fields visible without expanding a section');
    const links = tags(body, 'a');
    assert(links.some(t => t.href === 'mailto:' + config.domainEmail + '?subject=' + encodeURIComponent(hidden.subject)), url + ' direct domain inquiry email');
    assert(!links.some(t => t.href === href(lang, 'privacy')), url + ' no privacy link inside domain form');
  }
  if (compact) {
    assert.equal(form['data-inquiry'], 'chat', url + ' compact project form');
    const visibleFields = [...inputs.filter(input => input.type !== 'hidden' && input.name !== '_gotcha'), ...tags(body, 'textarea')];
    assert.deepEqual(visibleFields.map(input => input.name).sort(), ['email', 'message', 'name'], url + ' chat fields');
  }
}

function checkPortfolio(source, id, lang, path) {
  if (id === 'home') {
    if (folvora) {
      const hero = source.match(/<section\b[^>]*class="folio-hero"[^>]*>([\s\S]*?)<\/section>/i);
      assert(hero, path + ' Folvora hero');
      const heroText = hero[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').toLowerCase();
      const retiredPhrases = lang === 'en'
        ? ['capturing high intent', 'b2b marketing · canada']
        : ['capter l’intention d’achat', 'marketing b2b · canada'];
      for (const phrase of retiredPhrases)
        assert(!heroText.includes(phrase), path + ' removed hero phrase: ' + phrase);
    }
    const list = source.match(/<ul\b[^>]*id="brand-cards"[^>]*>([\s\S]*?)<\/ul>/)?.[1];
    if (projectById.size) {
      assert(list, path + ' portfolio card grid');
      const projects = [...projectById];
      if (folvora) {
        assert.equal(tags(list, 'a').length, projects.length, path + ' domain-only portfolio');
        assert.doesNotMatch(list, /<li\b[^>]*\s(?:hidden|inert|aria-hidden\s*=\s*["']true["'])(?=[\s=>])/i, path + ' all projects visible');
        assert(!tags(source, 'script').some(tag => tag.src?.split('?')[0] === '/assets/folvora/gallery.js'), path + ' portfolio opens in full');
      }
      const projectPaths = new Set(projects.map(([id]) => href(lang, id)));
      const cards = [...list.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi)]
        .filter(([, opening]) => projectPaths.has(attrs(opening).href));
      assert.equal(cards.length, projects.length, path + ' one gallery link per project');
      for (const [index, [id, project]] of projects.entries()) {
        const [, opening, body] = cards[index];
        const link = attrs(opening);
        const label = path + ' gallery card for ' + project.site.name;
        assert(link.class?.split(/\s+/).includes('work-card'), label + ' class');
        assert.equal(link.href, href(lang, id), label + ' localized destination in portfolio order');
        if (folvora) {
          assert.equal(body.replace(/<[^>]+>/g, '').trim(), esc(project.site.name), label + ' domain-only text');
          assert.match(body.trim(), /^<span class="work-name">[^<]*<span class="domain-ending">[^<]+<\/span><\/span>$/, label + ' name and suffix only');
          assert.doesNotMatch(opening, /\s(?:aria-label(?:ledby)?|aria-hidden|hidden|inert|role)(?=[\s=>]|$)/i, label + ' accessible link name comes from its text');
          continue;
        }
        const photos = tags(body, 'img');
        assert.equal(photos.length, 1, label + ' photo count');
        assert.equal(photos[0].src, '/images/projects/' + project.key + '-photo.webp', label + ' photo');
        assert.equal(photos[0].alt, '', label + ' decorative photo alt');
        for (const [className, value] of [['work-name', project.site.name], ['work-sector', project.profile[lang].sector]]) {
          const span = new RegExp('<span\\b[^>]*\\bclass="[^"]*\\b' + className + '\\b[^"]*"[^>]*>([\\s\\S]*?)</span>', 'i');
          const content = body.match(span)?.[1].replace(/<[^>]+>/g, '').trim();
          assert.equal(content, esc(value), label + ' ' + className);
        }
      }
    }
    assert(!targets.get(path).has('studio-facts'), path + ' homepage omits the statistics strip');
    if (folvora) {
      for (const removed of ['perspective', 'process-title', 'service-demo'])
        assert(!targets.get(path).has(removed), path + ' homepage omits ' + removed);
      return;
    }
    const demo = source.match(/<section\b[^>]*id="service-demo"[^>]*>([\s\S]*?)<\/section>/)?.[1];
    assert(demo, path + ' interactive inquiry demo');
    const examples = tags(demo, 'input').filter(t => t.type === 'radio');
    assert.deepEqual(examples.map(t => t.id), ['demo-quote', 'demo-product', 'demo-order']);
    for (const item of examples) {
      assert(targets.get(path).has(item['aria-controls']), path + ' demo response panel');
      assert(tags(demo, 'label').some(label => label.for === item.id), path + ' demo example label');
    }
  }
  const project = projectById.get(id);
  if (!project) return;
  const main = source.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)[1];
  const siteLang = project.liveUrls[lang] ? lang : 'en';
  const liveUrl = project.liveUrls[siteLang];
  const links = linksWithText(main);
  const visit = links.find(link => link.href === liveUrl);
  assert(visit?.text.includes(project.site.name), path + ' live project link');
  assert.equal(visit.target, '_blank', path + ' client website opens separately');
  assert(visit.rel?.split(/\s+/).includes('noopener'), path + ' client website opener isolation');
  const newTabLabel = lang === 'fr' ? 's’ouvre dans un nouvel onglet' : 'opens in a new tab';
  assert.equal(visit['aria-label'], visit.text + ', ' + newTabLabel, path + ' accessible client website label');
  assert(links.filter(link => link.href?.startsWith('/')).every(link => !link.target || link.target === '_self'), path + ' internal links keep browsing context');
  if (siteLang !== lang) {
    assert(visit.hreflang === 'en' && visit.text.endsWith('(en anglais)'), path + ' external site language');
    assert(main.includes('Page d’accueil en anglais'), path + ' English screenshot caption');
  }
  const otherProjects = [...projectById].filter(([otherId]) => otherId !== id);
  const navigation = otherProjects.length
    ? navigationBody(main, 'project-related', lang === 'fr' ? 'Découvrir d’autres projets' : 'Explore more projects')
    : navigationBody(main, 'project-return');
  const invitation = main.match(/<section\b([^>]*\bclass="project-invitation"[^>]*)>([\s\S]*?)<\/section>/);
  assert(invitation, path + ' project invitation');
  const [, opening, body] = invitation;
  const lastDetail = project.profile[lang].details.at(-1);
  const breakdownEnd = main.indexOf(lastDetail ? linkedCopy(lang, lastDetail[1]) : 'id="project-details"');
  assert(breakdownEnd >= 0 && breakdownEnd < invitation.index && invitation.index < main.indexOf(navigation),
    path + ' invitation follows the breakdown and precedes project navigation');
  assert.equal(attrs(opening)['aria-labelledby'], 'project-invitation-title', path + ' invitation label');
  assert.match(body, /<h2\b[^>]*\bid="project-invitation-title"[^>]*>\s*\S[\s\S]*?<\/h2>/, path + ' invitation heading');
  assert.match(body, /<a\b[^>]*\sdata-consultation-cta\b/, path + ' standard consultation link');
  assert.deepEqual(linksWithText(body).map(link => [link.href, link.text]),
    [[href(lang, 'contact') + '#consultation', chatLabels[lang]]], path + ' localized project invitation');
  const related = linksWithText(navigation);
  const gallery = href(lang, 'home') + '#brand-cards';
  assert.deepEqual(related.filter(link => link.href === gallery).map(link => link.text),
    [lang === 'fr' ? 'Tous les projets' : 'All projects'], path + ' localized gallery link');
  assert.equal(related.length, otherProjects.length + 1, path + ' one choice per other project and a gallery link');
  if (otherProjects.length) {
    const grid = navigation.match(/<ul\b([^>]*)>([\s\S]*?)<\/ul>/i);
    assert(grid && attrs(grid[1]).class?.split(/\s+/).includes('work-grid'), path + ' homepage grid styling');
    assert.doesNotMatch(grid[0], /\s(?:hidden|inert|aria-hidden\s*=\s*["']true["'])(?=[\s=>])/i, path + ' all project choices visible');
    const cards = linksWithText(grid[2]);
    assert(cards.every(link => link.class?.split(/\s+/).includes('work-card')), path + ' homepage card styling');
    assert.deepEqual(cards.map(link => [link.href, link.text]),
      otherProjects.map(([otherId, other]) => [href(lang, otherId), esc(other.site.name)]),
      path + ' all other domains in gallery order and in the same language');
  }
  const imageSuffix = folvora ? '?v=original-color' : '';
  assert.deepEqual(tags(main, 'img').map(t => t.src), [
    '/images/projects/' + project.key + '-' + siteLang + '.webp' + imageSuffix,
    '/images/projects/' + project.key + '-photo.webp' + imageSuffix,
  ], path + ' localized screenshot and project photo');
  const profile = project.profile[lang];
  assert(main.includes(esc(profile.intro)), path + ' project introduction');
  for (const [heading, body] of profile.details)
    assert(main.includes(esc(heading)) && main.includes(linkedCopy(lang, body)), path + ' project breakdown');
}

function checkDirectoryLinks(source, id, lang, path) {
  const directory = href(lang, 'domains');
  if (domainById.has(id)) {
    const heading = source.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i);
    assert.equal(heading?.[1].replace(/<[^>]+>/g, '').trim(), domainDisplayName(domainById.get(id)), path + ' domain name heading');
    assert(source.indexOf('<form') > heading.index, path + ' contact form below the domain name');
    assert(![...source.matchAll(/<details\b[^>]*>([\s\S]*?)<\/details>/gi)].some(([, body]) => /<form\b/i.test(body)), path + ' form available on arrival');
    const header = source.match(/<header\b[^>]*>([\s\S]*?)<\/header>/i)?.[1] ?? '';
    const home = [...header.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi)].find(([, attributes]) => attrs(attributes).href === href(lang, 'home'));
    assert(home, path + ' header link to agency home');
    const [image] = tags(home[2], 'img');
    assert.equal(image?.src.split('?')[0], '/brand/bubble.svg', path + ' header logo');
    assert(attrs(home[1])['aria-label']?.trim() || image.alt?.trim(), path + ' accessible logo link');
    const otherListings = new Set([...domainById.keys()].filter(key => key !== id).flatMap(key => Object.values(routeMap[key])));
    assert(!tags(source, 'a').some(link => {
      const url = new URL(link.href, absolute(path));
      return url.origin === site && otherListings.has(url.pathname);
    }), path + ' no links to other domain listings');
    assert(!tags(source, 'nav').some(tag => tag.class === 'main-nav'), path + ' standalone listing header');
    return;
  }
  const label = lang === 'en' ? 'Domains' : 'Domaines';
  for (const link of tags(source, 'a')) {
    const url = new URL(link.href, absolute(path));
    assert(url.origin !== site || !listingRoutes.has(url.pathname.replace(/(?:\/index\.html|\/)?$/, '/')), path + ' links to an unlisted domain page');
  }
  const active = id === 'domains' ? 'page' : undefined;
  for (const menu of ['main-nav', 'mobile-nav']) {
    const menuLinks = linksWithText(navigationBody(source, menu));
    assert(!menuLinks.some(link => redirects.has(link.href)), path + ' menu links to a retired page');
    const matching = menuLinks.filter(link => link.href === directory);
    assert.equal(matching.length, 1, path + ' directory link in ' + menu);
    assert.equal(matching[0].text, label, path + ' directory label in ' + menu);
    assert.equal(matching[0]['aria-current'], active, path + ' current section in ' + menu);
  }
  if (id !== 'domains') return;
  const market = source.match(/<div class="domain-market">([\s\S]*?)<\/main>/i)?.[1];
  assert(market, path + ' domain strategy content');
  const contact = href(lang, 'contact') + '#consultation';
  assert(!targets.get(path).has('domain-portfolio'), path + ' removed portfolio section');
  assert.deepEqual(linksWithText(market).map(link => link.href),
    [contact, href(lang, 'domain-acquisition'), contact], path + ' domain strategy calls to action');
  for (const anchor of ['domain-value', 'listed-domains', 'make-offer', 'buying-steps'])
    assert(targets.get(path).has(anchor), path + ' legacy bookmark #' + anchor);
}

await inspectOutput(dist);
for (const retired of ['domains/offer.php', 'domains/listings.json'])
  await assert.rejects(stat(join(dist, retired)), { code: 'ENOENT' }, 'Retired receiver file: ' + retired);
assert.deepEqual(
  new Set(html.keys()),
  new Set([...expected, ...redirects.keys(), '/', '/404.html']),
  'Generated routes differ from the approved route map',
);
const root = html.get('/'),
  missing = html.get('/404.html');
const listingRoutes = new Set([...domainById.keys()].flatMap(id => Object.values(routeMap[id])));
await asset('/assets/domain-redirect-recovery.js');
for (const lang of languages) await asset(href(lang, 'domains') + 'listing-navigation.js');
if (folvora) {
  for (const [path, source] of html) {
    assert(!tags(source, 'link').some(t => /^\/assets\/silver\.css(?:\?|$)/.test(t.href)), path + ' flat theme');
    if (expected.has(path) || path === '/404.html') {
      const outlines = tags(source, 'script').filter(tag => tag.src?.split('?')[0] === '/assets/folvora/scroll-outline.js');
      assert.equal(outlines.length, 1, path + ' shared scroll outline script');
    }
    if (listingRoutes.has(path)) {
      assert(tags(source, 'link').some(tag => tag.rel === 'stylesheet' && tag.href.split('?')[0] === '/assets/domain-inquiry.css'), path + ' listing styles');
    } else if (expected.has(path) || path === '/404.html') {
      const styles = tags(source, 'link').filter(link => link.rel === 'stylesheet');
      assert.equal(styles.at(-1)?.href?.split('?')[0], '/assets/folvora/dark-pages.css', path + ' dark palette');
    }
  }
}
assert(
  tags(root, 'meta').some(
    (t) => t['http-equiv']?.toLowerCase() === 'refresh' && t.content === '0;url=/en/',
  ),
  'Root redirect',
);
assert.match(missing, /<h1>Page not found<\/h1>/i);
assert.match(missing, /lang="fr-CA"/);
for (const source of [root, missing]) {
  const anchors = tags(source, 'a').map((a) => a.href);
  assert(anchors.includes('/en/') && anchors.includes('/fr/'), 'Missing language escape route');
  assert(
    tags(source, 'meta').some((t) => t.name === 'robots' && t.content.includes('noindex')),
    'Utility page indexing',
  );
}
const apache = await readFile(join(dist, '.htaccess'), 'utf8');
assert.match(apache, /^DirectoryIndex\s+index\.html$/m);
assert.match(apache, /^ErrorDocument\s+404\s+\/404\.html$/m);
const permanentRules = [...apache.matchAll(/^(RewriteCond %\{QUERY_STRING\} !\^\$\n)?RewriteRule (\S+) (\/\S+) \[R=301,L(,NE)?\]$/gm)]
  .map(([, queryOnly, pattern, target, noescape]) => ({
    queryOnly: Boolean(queryOnly), pattern: new RegExp(pattern), target, noescape: Boolean(noescape),
  }));
for (const [path, target] of redirects) {
  const source = html.get(path);
  const lang = target.startsWith('/fr/') ? 'fr' : 'en';
  const [targetPath, fragment] = target.split('#');
  assert(expected.has(targetPath), 'Redirect target missing: ' + targetPath);
  if (fragment) assert(targets.get(targetPath).has(fragment), 'Redirect anchor missing: ' + target);
  assert.equal(tags(source, 'html')[0]?.lang, locales[lang], path + ' redirect language');
  assert.equal(tags(source, 'form').length, 0, path + ' redirect must not accept offers');
  assert(
    tags(source, 'meta').some(
      (tag) => tag['http-equiv'] === 'refresh' && tag.content === '0;url=' + target,
    ),
    path + ' static redirect',
  );
  assert(
    tags(source, 'meta').some((tag) => tag.name === 'robots' && tag.content.includes('noindex')),
    path + ' redirect page indexing',
  );
  assert(
    tags(source, 'link').some((tag) => tag.rel === 'canonical' && tag.href === absolute(targetPath)),
    path + ' redirect canonical',
  );
  assert(
    tags(source, 'a').some((tag) => tag.href === target),
    path + ' redirect fallback link',
  );
  for (const variant of [path, path.slice(0, -1), path + 'index.html']) {
    assert.equal(redirectTarget(variant), target, variant + ' preview redirect');
    const matches = permanentRules.filter(rule => rule.pattern.test(variant.slice(1)));
    assert.deepEqual(matches.filter(rule => !rule.queryOnly).map(rule => rule.target), [target], variant + ' permanent server redirect');
    if (fragment) {
      assert(matches.every(rule => rule.noescape), variant + ' literal fragment in Location');
      assert(matches[0].queryOnly && matches[0].target === targetPath + '?%{QUERY_STRING}#' + fragment,
        variant + ' query before fragment');
    }
  }
}
for (const [path, target] of [['/en/projects/', '/en/#work'], ['/fr/projets/', '/fr/#work']]) {
  assert.equal(redirectTarget(path), target, path + ' portfolio index');
  assert(!permanentRules.some(rule => rule.pattern.test(path.slice(1) + 'tiling/')), path + ' project detail still reachable');
}
const directRule = apache.match(/^RewriteRule (\S+) \$1\/index\.html \[L\]$/m);
assert(directRule, 'Direct listing URLs must serve the form without a redirect');
const directPattern = new RegExp(directRule[1]);
for (const path of expected) {
  const withoutSlash = path.slice(1, -1);
  assert.equal(directPattern.test(withoutSlash), listingRoutes.has(path), path + ' direct listing scope');
}
for (const listing of listingRoutes)
  for (const variant of [listing, listing.slice(0,-1), listing+'index.html']) {
    assert.equal(redirectTarget(variant), undefined, variant + ' listing preview route');
    assert(!permanentRules.some(rule => rule.pattern.test(variant.slice(1))), variant + ' listing is not retired on the server');
  }
const robots = await readFile(join(dist, 'robots.txt'), 'utf8');
assert.match(robots, /^User-agent:\s*\*$/m);
if (config.production) {
  assert.match(robots, /^Allow:\s*\/$/m);
  assert(robots.split('\n').includes('Sitemap: ' + absolute('/sitemap.xml')));
  assert.doesNotMatch(robots, /^Disallow:\s*\/$/m);
} else {
  assert.match(robots, /^Disallow:\s*\/$/m);
}
const sitemap = await readFile(join(dist, 'sitemap.xml'), 'utf8');
const siteEntries = new Map();
for (const match of sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
  const loc = match[1].match(/<loc>([^<]+)<\/loc>/)?.[1];
  assert(loc && !siteEntries.has(loc), 'Missing or duplicate sitemap location');
  siteEntries.set(loc, alternateTags(match[1], 'xhtml:link'));
}
assert.deepEqual(new Set(siteEntries.keys()), new Set([...expected].filter(path => !listingRoutes.has(path)).map(absolute)), 'Public sitemap coverage');
for (const [id, pair] of Object.entries(routeMap)) {
  for (const lang of languages) {
    const path = pair[lang],
      source = html.get(path),
      url = absolute(path);
    const check = (valid, what) => assert(valid, path + ' ' + what);
    const other = lang === 'en' ? 'fr' : 'en';
    checkDirectoryLinks(source, id, lang, path);
    checkPortfolio(source, id, lang, path);
    if (domainById.has(id)) {
      const footer = source.match(/<\/main>(<footer\b[\s\S]*?<\/footer>)/i)?.[1] || '';
      check(footer.includes('footer-legal') && !footer.includes('foot-grid'), 'compact footer follows the listing form');
      assert.deepEqual(tags(footer, 'a').map(link => link.href), ['privacy', 'terms'].map(key => href(lang, key)), path + ' localized footer links');
      if (folvora) check(footer.includes('foot-wordmark'), 'listing footer wordmark');
    }
    if (id === 'home' || id === 'services') {
      const section = id === 'home'
        ? source.match(/<section\b[^>]*id="services"[^>]*>([\s\S]*?)<\/section>/i)[1]
        : source.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)[1];
      const process = section.match(/<section\b[^>]*\bid="process"[^>]*>[\s\S]*?<\/section>/i)?.[0] || '';
      if (id === 'services') {
        check(tags(process, 'h3').length === 3, 'three project scoping steps');
        check(linksWithText(process).some(link => link.href === href(lang, 'domain-acquisition')), 'project scope links to domain acquisition');
      }
      const directory = section.replace(process, '');
      const servicePaths = Object.keys(serviceSlugs).map((key) => href(lang, key)).sort();
      const listed = linksWithText(directory).map((link) => link.href).filter((value) => servicePaths.includes(value));
      assert.deepEqual(listed.sort(), servicePaths, path + ' should link to every service exactly once');
      if (folvora) {
        const summaries = [...directory.matchAll(/<summary>([\s\S]*?)<\/summary>/g)];
        const headingTag = id === 'home' ? 'h3' : 'h2';
        check(summaries.length === 4 && summaries.every(match => tags(match[1], headingTag).length === 1), 'four service categories with correctly nested headings');
      }
    }
    checkForm(source, id, lang, url);
    check(tags(source, 'html')[0]?.lang === locales[lang], 'document language');
    check(tags(source, 'h1').length === 1, 'H1 count');
    const metadata = Object.fromEntries(
      tags(source, 'meta').map((t) => [t.property || t.name, t.content]),
    );
    const links = tags(source, 'link');
    const title = source.match(/<title>([^<]+)<\/title>/)?.[1];
    if (folvora && id === 'home') {
      const expectedTitle = lang === 'en'
        ? 'Create Category-Defining Branding & Get Discovered by Active Buyers | HighIntent.ca'
        : 'Créez la marque de référence de votre marché et attirez les acheteurs prêts à commander | HighIntent.ca';
      check(title === esc(expectedTitle), 'localized homepage title');
    }
    useUnique(titleSet, title, 'title');
    useUnique(descriptionSet, metadata.description, 'description');
    const canonical = links.filter((t) => t.rel === 'canonical');
    check(canonical.length === 1 && canonical[0].href === url, 'canonical URL');
    assert.deepEqual(alternateTags(source), alternatives(pair), path + ' page alternates');
    if (domainById.has(id)) check(!siteEntries.has(url), 'unlisted domain excluded from sitemap');
    else assert.deepEqual(siteEntries.get(url), alternatives(pair), path + ' sitemap alternates');
    check(
      tags(source, 'a').some((a) => a.hreflang === locales[other] && a.href === pair[other]),
      'language switch',
    );
    check(
      metadata.robots === (config.production && !domainById.has(id) ? 'index, follow' : 'noindex, nofollow'),
      'indexing directive',
    );
    check(
      metadata['og:title'] === title &&
        metadata['og:description'] === metadata.description &&
        metadata['og:url'] === url,
      'social title, summary or URL',
    );
    check(
      metadata['og:locale'] === locales[lang].replace('-', '_') &&
        metadata['og:locale:alternate'] === locales[other].replace('-', '_'),
      'social locales',
    );
    check(
      metadata['twitter:card'] === 'summary_large_image' && metadata['og:image:alt'],
      'social image accessibility',
    );
    const imageUrl = new URL(metadata['og:image']);
    check(imageUrl.origin === site && !imageUrl.hash, 'social image origin');
    const folvoraVersion = { home: 'active-buyers-caps', services: 'brand-strategy', contact: 'lets-talk', domains: 'brand-domains', 'domain-acquisition': 'brand-domains' }[id] ?? 'monochrome';
    const shareVersion = domainById.has(id) ? 'domain-availability' : folvora && folvoraVersion;
    check(imageUrl.search === (shareVersion ? '?v=' + shareVersion : ''), 'social image version');
    check(!imageUrl.pathname.startsWith('/social/domain-offers-'), 'retired offer image used for sharing');
    useUnique(socialSet, imageUrl.href, 'social image URL');
    const imagePath = await asset(imageUrl.pathname);
    const dimensions = [Number(metadata['og:image:width']), Number(metadata['og:image:height'])];
    assert.deepEqual(dimensions, [1200, 630], path + ' social dimensions');
    assert.deepEqual(
      jpegSize(await readFile(imagePath)),
      dimensions,
      path + ' image dimensions differ from metadata',
    );
    const graph = JSON.parse(
      source.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1] || '{}',
    );
    check(graph['@context'] === 'https://schema.org' && Array.isArray(graph['@graph']), 'JSON-LD');
    const getType = (type) => graph['@graph'].find((node) => node['@type'] === type);
    const org = getType('Organization');
    check(org?.name === 'High Intent' && org.legalName === 'High Intent Inc.' &&
      org.url === absolute('/') && org['@id'] === absolute('/#organization') &&
      org.email === config.email && org.areaServed?.name === 'Canada', 'organization');
    check(org.contactPoint?.email === config.email, 'organization contact address');
    assert.deepEqual(org.contactPoint.availableLanguage, Object.values(locales), path + ' contact languages');
    await reference(path, org.logo);
    const website = getType('WebSite');
    check(website?.['@id'] === absolute('/#website') && website.url === absolute('/') &&
      website.name === org.name && website.alternateName === 'HighIntent.ca' &&
      website.publisher?.['@id'] === org['@id'], 'published website identity');
    assert.deepEqual(website.inLanguage, Object.values(locales), path + ' website languages');
    const pageType = { about: 'AboutPage', contact: 'ContactPage', services: 'CollectionPage' }[id] ?? 'WebPage';
    const pageNode = getType(pageType);
    check(pageNode?.['@id'] === url + '#webpage' && pageNode.url === url &&
      pageNode.inLanguage === locales[lang] && pageNode.isPartOf?.['@id'] === website['@id'] &&
      title.startsWith(esc(pageNode.name) + ' | ') && esc(pageNode.description) === metadata.description,
      'localized page identity and metadata');
    if (['home', 'about', 'contact'].includes(id))
      check(pageNode.about?.['@id'] === org['@id'], 'page identifies the agency');
    if (projectById.has(id)) {
      const { site, liveUrls, profile } = projectById.get(id);
      check(pageNode.about?.['@type'] === 'WebSite' && pageNode.about.name === site.name &&
        pageNode.about.url === (liveUrls[lang] ?? liveUrls.en), 'project identifies its featured website');
      assert.deepEqual(pageNode.about.creator, profile.websiteByHighIntent ? { '@id': org['@id'] } : undefined,
        path + ' uses the approved website credit');
    }
    if (id !== 'home') {
      const breadcrumb = getType('BreadcrumbList');
      check(breadcrumb?.['@id'] === url + '#breadcrumb' && pageNode.breadcrumb?.['@id'] === breadcrumb['@id'],
        'page points to its breadcrumb trail');
      const trail = breadcrumb.itemListElement;
      if (domainById.has(id))
        assert.deepEqual(trail.map(node => node.item), [absolute(href(lang, 'home')), absolute(href(lang, 'domains')), url],
          path + ' domain hierarchy');
      check(
        trail?.[0]?.item === absolute(href(lang, 'home')) &&
          trail.at(-1)?.item === url,
        'breadcrumb endpoints',
      );
      check(
        trail.every(
          (node, i) => node.position === i + 1 && node.name && expected.has(new URL(node.item).pathname),
        ),
        'breadcrumb entries',
      );
    }
    if (Object.hasOwn(serviceSlugs, id)) {
      const projectPaths = new Set([...projectById.keys()].map(project => href(lang, project)));
      const examples = paragraphLinks(source).filter(link => projectPaths.has(link.href));
      check(examples.length > 0, 'localized project example in service copy');
      for (const example of examples)
        check(paragraphLinks(html.get(example.href)).some(link => link.href === path), 'project example links back to this service');
      const seo = services[id][lang].seo;
      check(seo?.title && title === esc(seo.title + ' | High Intent'), 'localized service SEO title');
      check(seo?.description && metadata.description === esc(seo.description), 'localized service meta description');
      const service = getType('Service');
      check(
        service?.['@id'] === absolute(href('en', id)) + '#service' &&
          pageNode.mainEntity?.['@id'] === service['@id'] && service.provider?.['@id'] === org['@id'] &&
          service.url === url &&
          service.name &&
          service.areaServed?.name === 'Canada',
        'service schema',
      );
    }
  }
}

for (const [path, source] of html) {
  for (const name of ['a', 'link', 'script', 'img', 'source']) {
    for (const tag of tags(source, name)) {
      if (tag.href || tag.src) await reference(path, tag.href || tag.src);
      for (const item of (tag.srcset || '').split(',').filter(Boolean))
        await reference(path, item.trim().split(/\s+/)[0]);
      if (name === 'img')
        assert(
          'alt' in tag && Number(tag.width) > 0 && Number(tag.height) > 0,
          'Image lacks alt text or dimensions at ' + path,
        );
    }
  }
}
for (const [path, file] of files) {
  if (path.startsWith('/images/projects/') && path.endsWith('.webp')) {
    const original = await readFile(new URL('../public' + path, import.meta.url));
    assert(original.equals(await readFile(file)), 'Project preview differs from original: ' + path);
  }
  if (!path.endsWith('.css')) continue;
  const css = await readFile(file, 'utf8');
  for (const match of css.matchAll(/url\(\s*["']?([^'")]+)["']?\s*\)/g)) await reference(path, match[1]);
}
const shareImages = (await readdir(join(dist, 'social'))).map((name) => '/social/' + name);
const legacyShareImages = [];
for (const lang of languages) {
  for (const [oldId, currentId] of [['domain-offers', 'domains'], ['approach', 'services']]) {
    const name = oldId + '-' + lang + '.jpg';
    const current = await readFile(join(dist, 'social', currentId + '-' + lang + '.jpg'));
    const previous = await readFile(join(dist, 'social', name));
    assert(current.equals(previous), name + ' must mirror its redirect destination');
    legacyShareImages.push('/social/' + name);
  }
}
assert.deepEqual(
  new Set(shareImages),
  new Set([
    ...[...socialSet].map((url) => new URL(url).pathname),
    ...legacyShareImages,
  ]),
  'Social directory should contain only published page images',
);
console.log(
  'Verified ' +
    expected.size +
    ' localized pages, ' +
    redirects.size +
    ' retired page redirects, root redirect, bilingual 404, ' +
    socialSet.size +
    ' social previews and ' +
    referenceCount +
    ' internal references (' +
    (config.production ? 'production' : 'preview') +
    ').',
);
