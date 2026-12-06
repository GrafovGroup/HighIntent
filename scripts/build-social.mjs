// Regenerate the checked-in share images after building the localised site.
import { readFile, mkdir } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
import { isServicePage, languages, routes } from '../src/routes.mjs';
import { publishedEditorialPages } from '../src/content/detail-data.mjs';
import { domainById } from '../src/content/domains.mjs';
import { wordmarkLetters } from '../src/ui.mjs';
import { folvora, buildDirectory as builtSite } from './build-target.mjs';

const { chromium } = createRequire(import.meta.url)('playwright');
const root = fileURLToPath(new URL('../', import.meta.url));
const output = resolve(root, folvora ? 'mockups/folvora/social' : 'public/social');
const sharedOutput = resolve(root, 'public/social');
const routeMap = { ...routes };
for (const entry of publishedEditorialPages()) routeMap[entry.id] = entry.paths;
const requested = process.argv.slice(2).find(arg => arg !== '--folvora');
const cards = Object.entries(routeMap)
  .filter(([id]) => requested === '--projects' ? id.startsWith('project-') : !requested || id === requested);
if (!cards.length) throw new Error('Unknown card: ' + requested);

const descriptor = {
  en: 'Reach high-intent buyers',
  fr: 'Joignez les clients prêts à acheter',
};
const domainDescriptor = { en: 'Brand strategy', fr: 'Stratégie de marque' };

async function localAsset(path, type) {
  const bytes = await readFile(resolve(root, path));
  return 'data:' + type + ';base64,' + bytes.toString('base64');
}

const [emblem, typeface, orbit] = await Promise.all([
  localAsset('public/brand/bubble.svg', 'image/svg+xml'),
  localAsset('public/fonts/dm-sans-latin.woff2', 'font/woff2'),
  folvora ? null : localAsset('public/images/studio-orbit.webp', 'image/webp'),
]);

const viewport = { width: 1200, height: 630 };
const fontFace = `@font-face { font-family: DM; src: url("${typeface}") format("woff2"); font-weight: 100 1000; }`;
const folvoraStyles = `
  body { background: black; color: white; }
  #scene, body::before { display: none; }
  header { border-color: #444; }
  #domain { color: white; }
  main { inset: 134px 54px 56px; justify-content: flex-end; align-items: flex-start; text-align: left; }
  h1 { text-shadow: none; }
  #kicker { color: #ccc; }
  #kicker::before { border-radius: 0; background: white; box-shadow: none; }
  #detail { color: #ddd; }
  body.project #scene { display: block; inset: 126px 54px 54px auto; width: 456px; height: 450px; object-fit: cover; }
  body.project main { inset: 132px 562px 56px 54px; gap: 22px; }
`;

// Homepage artwork follows the live hero. Its share layout has a separate, approved crop and type scale.
async function renderFolvoraHome(page, html, lang) {
  const { clauses, scene } = await page.evaluate(source => {
    const doc = new DOMParser().parseFromString(source, 'text/html');
    return {
      clauses: Array.from(doc.querySelectorAll('.folio-hero h1 > span'), span => span.textContent.trim()),
      scene: doc.querySelector('.folio-scene img')?.getAttribute('src')?.split(/[?#]/)[0],
    };
  }, html);
  if (!clauses.length || clauses.some(clause => !clause) || !/^\/images\/folvora\/[a-z0-9-]+\.webp$/.test(scene))
    throw new Error('The built Folvora homepage is missing its headline or hero image.');
  const photo = await localAsset(resolve(builtSite, scene.slice(1)), 'image/webp');
  await page.setContent(`<!doctype html><html lang="${lang}"><meta charset="utf-8"><style>
    ${fontFace}
    * { box-sizing: border-box; }
    body { margin: 0; width: 1200px; height: 630px; position: relative; overflow: hidden; background: #121212; color: white; font-family: DM, sans-serif; }
    #photo { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: center 47%; }
    body::after { content: ''; position: absolute; inset: 0; background: linear-gradient(90deg, rgba(4,4,4,.31), transparent 63%), linear-gradient(180deg, rgba(4,4,4,.48), rgba(4,4,4,.32) 37%, transparent 60%, rgba(4,4,4,.48)); }
    .content { position: absolute; inset: 0; z-index: 1; }
    header { position: absolute; inset: 24px 45px auto; display: flex; align-items: center; justify-content: space-between; height: 35px; }
    header img { width: 36px; height: 36px; }
    header small { font: 500 17px/1 DM, sans-serif; letter-spacing: -.025em; }
    .wordmark { position: absolute; left: 40px; top: 65px; color: white; font-size: 158px; line-height: 1; font-weight: 450; letter-spacing: -.06em; word-spacing: .04em; white-space: nowrap; }
    .wordmark-initial { color: black; -webkit-text-fill-color: black; -webkit-text-stroke: clamp(1px, .01em, 2.5px) white; paint-order: stroke fill; }
    h1 { position: absolute; left: 48px; bottom: 40px; margin: 0; max-width: 626px; font-size: 53px; line-height: .99; font-weight: 540; letter-spacing: -.055em; text-wrap: balance; }
    html:lang(fr) h1 { max-width: 630px; font-size: 45px; }
    h1 span { display: block; }
  </style><img id="photo" alt="" src="${photo}"><div class="content">
    <header><img alt="High Intent" src="${emblem}"><small>highintent.ca</small></header>
    <div class="wordmark">${wordmarkLetters('high intent')}</div><h1></h1>
  </div></html>`);
  await page.evaluate(async clauses => {
    const heading = document.querySelector('h1');
    for (const clause of clauses) {
      const line = document.createElement('span');
      line.textContent = clause;
      heading.append(line);
    }
    await document.fonts.load('450 158px DM');
    await document.fonts.ready;
    await Promise.all([...document.images].map(image => image.decode()));
    const mark = document.querySelector('.wordmark');
    const size = parseFloat(getComputedStyle(mark).fontSize);
    mark.style.fontSize = (size * 1114 / mark.getBoundingClientRect().width) + 'px';
    const box = heading.getBoundingClientRect();
    if (box.top < 365 || box.right > 680 || box.bottom > 601)
      throw new Error('Homepage headline exceeds its share-card area: ' + clauses.join(' '));
  }, clauses);
}

async function renderDomainCard(page, html, lang) {
  await page.setContent(`<!doctype html><html lang="${lang}"><meta charset="utf-8"><style>
    * { box-sizing: border-box; }
    body { margin: 0; width: 1200px; height: 630px; overflow: hidden; color: #fafafa; font-family: "Helvetica Neue", Arial, sans-serif;
      background: radial-gradient(ellipse 760px 590px at 50% 690px, #151515, #0a0a0a); }
    header { margin: 0 64px; padding-top: 38px; height: 107px; display: flex; align-items: center;
      justify-content: space-between; border-bottom: 1px solid #3a3a3a; font-size: 35px; font-weight: 500; }
    header small { font-size: 21px; color: #c7c7c7; }
    main { position: absolute; inset: 228px 70px auto; text-align: center; }
    h1 { width: max-content; margin: 0 auto; font-size: 128px; line-height: 1.12; font-weight: 500; white-space: nowrap; }
    h1 span { color: #aaa; }
    p { margin: 8px 0 0; font-size: 32px; line-height: 1.3; color: #d7d7d7; }
  </style><header><span></span><small>${lang.toUpperCase()}</small></header><main><h1></h1><p></p></main></html>`);
  await page.evaluate(source => {
    const listing = new DOMParser().parseFromString(source, 'text/html');
    const name = listing.querySelector('.listing-hero h1');
    const cta = listing.querySelector('summary.listing-cta');
    const mark = listing.querySelector('.listing-wordmark');
    if (!name?.querySelector('span') || !cta?.textContent || !mark?.textContent)
      throw new Error('The built listing is missing its domain, inquiry action or wordmark.');
    document.querySelector('header span').textContent = mark.textContent;
    const heading = document.querySelector('h1');
    heading.replaceChildren(...name.childNodes);
    document.querySelector('p').textContent = cta.textContent;
    const width = heading.getBoundingClientRect().width;
    if (width > 1060) heading.style.fontSize = (128 * 1060 / width) + 'px';
  }, html);
}

const template = `<!doctype html>
<meta charset="utf-8">
<style>
  ${fontFace}
  * { box-sizing: border-box; }
  body {
    margin: 0; width: 1200px; height: 630px; overflow: hidden; position: relative;
    isolation: isolate; background: #0a0a0b; color: #fafafa; font: 400 20px/1.3 DM, sans-serif;
  }
  #scene { position: absolute; z-index: -2; inset: 0; width: 100%; height: 100%; object-fit: cover; }
  body::before {
    content: ""; position: absolute; z-index: -1; inset: 0;
    background: linear-gradient(180deg, rgba(7,8,11,.48), rgba(7,8,11,.42) 55%, rgba(7,8,11,.76));
  }
  header {
    position: absolute; inset: 0 54px auto; height: 90px; display: flex;
    align-items: center; justify-content: space-between; border-bottom: 1px solid rgba(235,239,255,.17);
  }
  #brand { width: 46px; height: 46px; }
  #domain { color: #e6e7ef; font-size: 20px; font-weight: 550; letter-spacing: -.025em; }
  main {
    position: absolute; inset: 104px 64px 46px; display: flex; flex-direction: column;
    align-items: center; justify-content: center; gap: 22px; text-align: center;
  }
  #kicker {
    margin: 0; display: flex; align-items: center; justify-content: center; gap: 13px;
    font-size: 16px; line-height: 1.3; font-weight: 600; text-transform: uppercase; letter-spacing: .19em;
    color: #dde4f1;
  }
  #kicker::before { content: ''; width: 9px; height: 9px; border-radius: 50%; background: #87a9ff; box-shadow: 0 0 17px #618aff; }
  h1 {
    max-width: 100%; margin: 0; font-weight: 660; font-size: 87px; line-height: 1.01;
    letter-spacing: -.053em; text-wrap: balance; text-shadow: 0 2px 28px rgba(0,0,0,.4);
  }
  h1 span { display: block; white-space: nowrap; }
  #detail { margin: 0; max-width: 780px; font-size: 27px; line-height: 1.28; color: #e1e5ed; text-wrap: balance; }
  #detail:empty { display: none; }
  body.project #scene { height: 375px; object-position: center; }
  body.project::before { background: linear-gradient(180deg, rgba(6,7,9,.76), transparent 34%, transparent 58%, #0a0a0b 65%); }
  body.project main { inset: 375px 54px 22px; align-items: flex-start; gap: 16px; text-align: left; }
  ${folvora ? folvoraStyles : ''}
</style>
<img id="scene" alt=""${orbit ? ` src="${orbit}"` : ''}>
<header><img id="brand" alt="High Intent" src="${emblem}"><span id="domain">highintent.ca</span></header>
<main><p id="kicker"></p><h1></h1><p id="detail"></p></main>`;

const browser = await chromium.launch({
  executablePath: process.env.CHROME_BIN || undefined,
  args: folvora ? ['--disable-gpu', '--no-first-run'] : undefined,
});
try {
  await mkdir(output, { recursive: true });
  const page = await browser.newPage({ viewport, deviceScaleFactor: 1 });
  const focusedPage = cards.some(([id]) => (folvora && id === 'home') || domainById.has(id))
    ? await browser.newPage({ viewport, deviceScaleFactor: 1 }) : null;
  await page.setContent(template);
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all([...document.images].filter(image => image.hasAttribute('src')).map(image => image.decode()));
  });

  for (const [id, paths] of cards) {
    for (const lang of languages) {
      const html = await readFile(resolve(builtSite, paths[lang].slice(1), 'index.html'), 'utf8');
      const listing = domainById.has(id);
      const capture = { path: resolve(listing ? sharedOutput : output, id + '-' + lang + '.jpg'), type: 'jpeg', quality: 87 };
      if (listing || (folvora && id === 'home')) {
        if (listing) await renderDomainCard(focusedPage, html, lang);
        else await renderFolvoraHome(focusedPage, html, lang);
        await focusedPage.screenshot(capture);
        continue;
      }
      const photo = await page.evaluate(
        ({ html, lang, isHome, isService, isProject, useBreadcrumb, description }) => {
          document.documentElement.lang = lang;
          document.body.classList.toggle('project', isProject);
          const built = new DOMParser().parseFromString(html, 'text/html');
          const requiredText = selector => {
            const text = built.querySelector(selector)?.textContent.trim();
            if (!text) throw new Error('Missing published text for ' + selector);
            return text;
          };
          const heading = document.querySelector('h1');
          const original = built.querySelector('h1');
          for (const br of original?.querySelectorAll('br') || []) br.replaceWith(' ');
          heading.textContent = requiredText('h1');
          if (isHome) {
            const clauses = [...original.children].map(node => {
              const span = document.createElement('span');
              span.textContent = node.textContent.trim();
              return span;
            });
            if (clauses.length) heading.replaceChildren(...clauses);
          }
          const kicker = document.querySelector('#kicker');
          const detail = document.querySelector('#detail');
          kicker.textContent = isHome ? requiredText('.studio-kicker') : isProject ? requiredText('.project-introduction .eyebrow') : description;
          if (useBreadcrumb) kicker.textContent = requiredText('.breadcrumbs [aria-current="page"]');
          detail.textContent = isHome ? requiredText('.hero-intro') : isService ? requiredText('.service-benefit') : '';

          const main = document.querySelector('main');
          const fits = () => {
            const text = heading.getBoundingClientRect();
            const frame = main.getBoundingClientRect();
            const bottom = detail.textContent ? detail.getBoundingClientRect().bottom : text.bottom;
            return heading.scrollWidth <= main.clientWidth && kicker.getBoundingClientRect().top >= frame.top && bottom <= frame.bottom;
          };
          let size = isProject ? 87 : isHome ? 88 : 82;
          heading.style.fontSize = size + 'px';
          while (!fits() && size > 42) heading.style.fontSize = --size + 'px';
          if (!fits()) throw new Error('Content exceeds the share card: ' + heading.textContent);
          if (!isProject) return null;
          const photo = built.querySelector('.project-photo img')?.getAttribute('src');
          if (!photo?.startsWith('/images/projects/')) throw new Error('Missing project photo.');
          return new URL(photo, 'https://highintent.ca').pathname;
        },
        {
          html, lang, isHome: id === 'home', isService: isServicePage(id), isProject: id.startsWith('project-'),
          useBreadcrumb: folvora && (id === 'services' || id === 'contact'),
          description: (id === 'domains' ? domainDescriptor : descriptor)[lang],
        },
      );
      if (photo || orbit) {
        const photoRoot = resolve(root, folvora ? 'mockups/folvora/project-images' : 'public/images/projects');
        const scene = photo ? await localAsset(resolve(photoRoot, photo.slice('/images/projects/'.length)), 'image/webp') : orbit;
        await page.locator('#scene').evaluate(async (image, src) => {
          if (image.src !== src) image.src = src;
          await image.decode();
        }, scene);
      }
      await page.screenshot(capture);
    }
  }
  console.log('Generated ' + cards.length * languages.length + ' localized social preview images.');
} finally {
  await browser.close();
}
