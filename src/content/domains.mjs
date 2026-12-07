// Display spelling is shared by both languages. Each name uses the same inquiry template.
const listings = [
  'Morning.ca', 'CleanPlus.ca', 'BioLine.ca', 'SuperSafe.ca',
  'Stoho.ca', 'Nuvio.ca', 'Telsa.ca', 'Oryn.ca', 'Migra.ca', 'Zova.ca', 'Viso.ca',
  'Fluxora.ca', 'Sibyl.ca', 'Metr.ca',
];

const hostname = /^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z](?:[a-z0-9-]{0,61}[a-z0-9])$/;
export const domainProfiles = Object.create(null);
export const domainById = new Map();
for (const displayName of listings) {
  const domain = displayName.toLowerCase();
  const id = 'domain-' + domain;
  if (
    domain.length > 253 || !hostname.test(domain) ||
    ['offer.php', 'listings.json'].includes(domain) || domainById.has(id)
  ) throw new Error('Invalid or duplicate domain listing: ' + displayName);
  domainProfiles[domain] = { displayName };
  domainById.set(id, domain);
}

export const domainsForSale = Object.keys(domainProfiles);
export const domainDisplayName = (domain) => domainProfiles[domain.toLowerCase()]?.displayName ??
  domain.charAt(0).toUpperCase() + domain.slice(1);
