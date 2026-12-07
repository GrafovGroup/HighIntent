// These listings once had permanent redirects to their language's domain directory.
const previousListings = ['Morning.ca', 'CleanPlus.ca', 'BioLine.ca', 'SuperSafe.ca'];
const directory = new URL(document.querySelector('link[rel="canonical"]').href);

function isDirectory(address) {
  if (!address) return false;
  const url = new URL(address);
  return url.origin === directory.origin &&
    url.pathname.replace(/(?:\/index\.html|\/)?$/, '/') === directory.pathname;
}

async function cachedResponse(address, redirect) {
  try {
    return await fetch(address, { cache: 'only-if-cached', mode: 'same-origin', redirect });
  } catch {
    return null;
  }
}

async function cachedRedirect(address) {
  const cached = await cachedResponse(address, 'manual');
  if (cached?.type === 'opaqueredirect') {
    const target = await cachedResponse(address, 'follow');
    return { address, toDirectory: isDirectory(target?.url) };
  }
  if (!cached?.ok) return null;
  // An older static build also used a meta refresh when rewrite rules were unavailable.
  const html = await cached.text();
  if (!html.includes('http-equiv="refresh"')) return null;
  const doc = new DOMParser().parseFromString(html, 'text/html');
  const target = doc.querySelector('meta[http-equiv="refresh" i]')?.content.match(/^0;url=(.+)$/i)?.[1];
  return target && isDirectory(new URL(target, address).href) ? { address, toDirectory: true, metaRefresh: true } : null;
}

async function refreshAddress({ address }) {
  try {
    const page = await fetch(address, { cache: 'reload', mode: 'same-origin', redirect: 'error' });
    const text = await page.text(); // Consume the response so it replaces the saved redirect.
    return page.ok && text.includes('data-inquiry="domain"');
  } catch {
    return false;
  }
}

async function recoverListings() {
  const paths = previousListings.map(name => new URL(name.toLowerCase(), directory).href);
  const directoryAliases = [directory.href.slice(0, -1), directory.href + 'index.html'];
  // Inspect all cache keys before updating any of them; one old redirect may lead to another.
  const [aliases, groups] = await Promise.all([
    Promise.all(directoryAliases.map(cachedRedirect)),
    Promise.all(paths.map(path => Promise.all([path, path + '/', path + '/index.html'].map(cachedRedirect)))),
  ]);
  const affected = groups.map((entries, i) => ({ path: paths[i], name: previousListings[i], entries: entries.filter(Boolean) }))
    .filter(group => group.entries.length);
  if (!affected.length) return;
  const results = await Promise.all(affected.map(group => Promise.all(group.entries.map(refreshAddress))));
  const navigation = performance.getEntriesByType('navigation')[0];
  if (affected.length !== 1 || navigation?.type !== 'navigate' || location.search || location.hash) return;

  const [group] = affected;
  const usable = group.entries.find((entry, i) => results[0][i] && !entry.address.endsWith('/index.html'));
  if (!usable) return;
  const fromMetaRefresh = group.entries.some(entry => entry.metaRefresh && entry.address === document.referrer);
  if (!navigation.redirectCount && !fromMetaRefresh) return;
  // A direct directory visit has zero hops. An older redirect for the bare directory
  // itself makes the source ambiguous, so offer a link without moving that visitor.
  if (fromMetaRefresh || (navigation.redirectCount === 1 && !aliases.some(Boolean) &&
      group.entries.every(entry => entry.toDirectory && !entry.address.endsWith('/index.html')))) {
    location.replace(usable.address);
    return;
  }
  const action = document.createElement('a');
  action.href = usable.address;
  action.className = 'domain-primary';
  action.textContent = document.documentElement.lang.startsWith('fr')
    ? 'Ouvrir le formulaire pour ' + group.name
    : 'Open the ' + group.name + ' inquiry form';
  document.querySelector('.domain-mast > div')?.prepend(action);
}

recoverListings().catch(() => {}); // Cache access may be unavailable in a private browser.
