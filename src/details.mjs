import { href } from './routes.mjs';
import { cta, esc, linkedCopy } from './ui.mjs';
import { services, serviceGroups, publishedEditorialPages } from './content/detail-data.mjs';

const labels = {
  en: {
    sample: 'Illustrative example',
    related: 'Related service',
    case: 'Case study',
    location: 'Campaign coverage',
    caseHeadings: ['Market and period', 'Scope', 'Approach', 'Verified result', 'Attribution'],
    locationHeadings: ['Local buying context', 'Campaign territory', 'Buying situation'],
  },
  fr: {
    sample: 'Exemple illustratif',
    related: 'Service connexe',
    case: 'Étude de cas',
    location: 'Territoire de campagne',
    caseHeadings: ['Marché et période', 'Mandat', 'Approche', 'Résultat vérifié', 'Attribution'],
    locationHeadings: ['Besoins des acheteurs locaux', 'Territoire de campagne', 'Situation d’achat'],
  },
};

const general = {
  en: {
    services: {
      title: 'B2B brand and marketing services',
      seo: {
        title: 'B2B Branding and Search Marketing Services',
        description:
          'Build a brand buyers recognize and get found when they compare suppliers. Explore B2B services for positioning, domains, websites, search and sales follow-up.',
      },
      benefit: 'Make the buyer’s shortlist',
      description:
        'The person researching your company may need colleagues to sign off on the purchase. We help that buyer find you, understand what you do best and bring a clear case for your offer to the team.',
      brand: {
        heading: 'Build your brand',
        body: 'What name will a buyer remember after a referral? How would they describe your offer in English or French? We help you answer those questions when you name a business, build its website or enter a new Canadian market.',
      },
      demand: {
        heading: 'Reach buyers ready to act',
        body: 'When buyers are comparing suppliers, a useful next step might be a specification sheet, a pricing discussion or a quote. Connect the search to that next step, then follow the inquiry through to a sales decision.',
      },
    },
    approach: {
      title: 'How we work',
      seo: {
        title: 'How We Build B2B Brands Around Buyer Decisions',
        description:
          'See how buyers’ words shape your positioning, how we help you acquire a domain, and how we set the scope and fees for brand and website projects.',
      },
      description:
        'We start with a recent sale. What did the buyer call your category? Why did they choose you? Their words help us decide what your brand should stand for and how to express it in your name, your website and your sales conversations.',
      heading: 'How we scope the work',
      steps: [
        [
          'Trace a buying decision',
          'We review customer questions, proposals and available search data with your team. You receive a short brief identifying the buyers to reach, what they need to know and the first change we recommend. The proposal states whether this review is included in setup or priced separately.',
        ],
        [
          'Agree on a project',
          'We agree on deliverables, fees and approvals before work begins. You might need a messaging guide, a website or an address that fits your new brand. For [domain acquisition](domain-acquisition), we agree on your budget and get your approval before contacting an owner.',
        ],
        [
          'Run and review campaigns',
          'For ongoing campaigns, we agree on setup costs, a monthly management fee and the media budget you pay directly. We review which inquiries led to a sales conversation or proposal. That feedback guides the next round of targeting, page changes and follow-up.',
        ],
      ],
    },
    about: {
      title: 'About High Intent',
      seo: {
        title: 'About Our Work With B2B Suppliers',
        description:
          'Learn why High Intent focuses on the moment buyers compare suppliers, and how we help your sales team give them a reason to shortlist your company.',
      },
      description:
        'High Intent is a Canadian B2B branding agency. Our name comes from the moment a buyer starts comparing suppliers, checking specifications or asking for a quote. We build the name, message and website that help a buying team recognize the right supplier.',
      heading: 'What B2B buyers look for',
      steps: [
        [
          'An offer they can explain',
          'The person who finds you may have to introduce you to operations, finance or purchasing. Our [brand positioning work](brand-positioning) starts with the reason customers chose you and puts it into words that a buyer can share with colleagues.',
        ],
        [
          'Evidence they can share',
          'A purchasing lead might need a specification sheet. An operations manager might ask how a rollout went for a similar customer. We help you choose material you can stand behind and make it easy to find on your site.',
        ],
        [
          'A direct line to your team',
          'A buyer who asks for pricing or a meeting reaches your business. You control your advertising accounts, customer records and follow-up. Your team tells us which inquiries turned into sales.',
        ],
      ],
    },
    coverage: {
      title: 'Marketing across Canada',
      seo: {
        title: 'B2B Marketing Across Canada',
        description:
          'Reach buyers in one Canadian city, across a region or nationwide. Plan a B2B campaign around where your business can sell and the languages your buyers use.',
      },
      description:
        'High Intent works with businesses across all ten provinces and three territories. A campaign can focus on one city, a region or a national audience.',
      heading: 'Canadian coverage',
      body: 'We agree on a target market based on your customers, the languages they use and where your business can sell.',
      regions: [
        [
          'Atlantic Canada',
          'Newfoundland and Labrador, Prince Edward Island, Nova Scotia and New Brunswick.',
        ],
        ['Central Canada', 'Québec and Ontario.'],
        ['Prairies and Pacific', 'Manitoba, Saskatchewan, Alberta and British Columbia.'],
        ['Northern Canada', 'Yukon, Northwest Territories and Nunavut.'],
      ],
    },
  },
  fr: {
    services: {
      title: 'Marketing et stratégie de marque B2B',
      seo: {
        title: 'Services de marketing B2B et de stratégie de marque',
        description:
          'Du positionnement de marque aux campagnes de recherche, découvrez comment joindre les acheteurs qui comparent des fournisseurs et faciliter leurs demandes de prix.',
      },
      benefit: 'Faites partie des fournisseurs à consulter',
      description:
        'La personne qui découvre votre entreprise doit parfois faire approuver l’achat par ses collègues. Nous l’aidons à vous trouver, à comprendre ce qui vous distingue et à expliquer à son équipe pourquoi votre offre convient.',
      brand: {
        heading: 'Développer votre marque',
        body: 'Quel nom un acheteur retiendra-t-il après une recommandation? Quels mots utilisera-t-il pour décrire votre offre en français ou en anglais? Ces questions guident notre travail, du choix de votre nom à la création de votre site Web ou à votre arrivée sur un nouveau marché canadien.',
      },
      demand: {
        heading: 'Joindre les acheteurs prêts à agir',
        body: 'Un acheteur qui compare des fournisseurs peut chercher une fiche technique, vouloir discuter des prix ou demander une soumission. Nous facilitons cette démarche et suivons la demande avec vos ventes jusqu’à la décision d’achat.',
      },
    },
    approach: {
      title: 'Notre approche',
      seo: {
        title: 'Notre approche de la stratégie de marque B2B',
        description:
          'Voyez comment les mots de vos clients orientent votre marque, comment nous vous aidons à acquérir un domaine et comment nous définissons le mandat et les honoraires.',
      },
      description:
        'Nous partons d’une vente récente. Quels mots le client a-t-il employés pour décrire ce qu’il cherchait? Pourquoi vous a-t-il choisi? Ses réponses nous aident à préciser ce qui distingue votre marque et à l’exprimer dans votre nom, votre site et vos échanges avec les acheteurs.',
      heading: 'Comment nous définissons le mandat',
      steps: [
        [
          'Reconstituer une décision d’achat',
          'Avec votre équipe, nous examinons les questions des clients, les propositions commerciales et les données de recherche disponibles. Vous recevez une synthèse des acheteurs à joindre, des réponses qu’ils cherchent et de la première amélioration recommandée. La proposition précise si cette analyse est facturée séparément ou comprise dans la mise en place.',
        ],
        [
          'Définir le projet',
          'Avant de commencer, nous convenons des livrables, des honoraires et des approbations nécessaires. Il peut s’agir d’un guide de messages, d’un site Web ou d’une adresse pour votre nouvelle marque. Pour [acquérir un nom de domaine](domain-acquisition), nous fixons le budget avec vous et obtenons votre accord avant de joindre le propriétaire.',
        ],
        [
          'Gérer les campagnes dans la durée',
          'Pour une campagne en continu, nous convenons des frais de mise en place, des honoraires mensuels et du budget média que vous versez directement aux plateformes. Nous examinons les demandes qui ont mené à une discussion ou à une soumission pour ajuster le ciblage, les pages et le suivi.',
        ],
      ],
    },
    about: {
      title: 'À propos de High Intent',
      seo: {
        title: 'Notre rôle auprès des fournisseurs B2B',
        description:
          'Découvrez ce qui guide le travail de High Intent. Nous aidons les entreprises à montrer leur savoir-faire aux acheteurs qui préparent une demande de prix.',
      },
      description:
        'High Intent est une agence canadienne de stratégie de marque B2B. Notre nom évoque le moment où l’acheteur compare des fournisseurs, vérifie une fiche technique ou demande une soumission. Nous créons le nom, les messages et le site Web qui l’aident à reconnaître le fournisseur qui lui convient.',
      heading: 'Ce que cherchent les acheteurs en entreprise',
      steps: [
        [
          'Une offre facile à expliquer',
          'La personne qui vous découvre devra peut-être vous présenter aux responsables des opérations, des finances ou des achats. Notre travail de [positionnement de marque](brand-positioning) part de ce qui a convaincu vos clients. Nous le formulons dans des mots qu’un acheteur peut reprendre auprès de ses collègues.',
        ],
        [
          'Des faits à transmettre',
          'Le service des achats peut avoir besoin d’une fiche technique. Une responsable des opérations voudra peut-être savoir comment s’est passée la mise en œuvre chez un client comparable. Nous vous aidons à choisir les documents qui répondent à ces questions et à les rendre faciles à trouver sur votre site.',
        ],
        [
          'Un contact direct avec votre équipe',
          'Les demandes de prix ou de rencontre arrivent chez vous. Vous gardez la maîtrise de vos comptes publicitaires, de vos dossiers clients et de vos suivis. Votre équipe nous indique ensuite quelles demandes ont mené à une vente.',
        ],
      ],
    },
    coverage: {
      title: 'Du marketing partout au Canada',
      seo: {
        title: 'Marketing B2B partout au Canada',
        description:
          'Joignez les acheteurs dans une ville, une région ou partout au Canada. Nous ciblons les marchés que votre équipe peut servir, dans la langue de vos clients.',
      },
      description:
        'High Intent accompagne les entreprises dans les dix provinces et les trois territoires. Une campagne peut viser une ville, une région ou l’ensemble du pays.',
      heading: 'Notre couverture au Canada',
      body: 'Nous déterminons ensemble le marché à cibler selon votre clientèle, les langues qu’elle utilise et les régions où votre entreprise peut vendre.',
      regions: [
        [
          'Canada atlantique',
          'Terre-Neuve-et-Labrador, Île-du-Prince-Édouard, Nouvelle-Écosse et Nouveau-Brunswick.',
        ],
        ['Centre du Canada', 'Québec et Ontario.'],
        ['Prairies et Pacifique', 'Manitoba, Saskatchewan, Alberta et Colombie-Britannique.'],
        ['Nord canadien', 'Yukon, Territoires du Nord-Ouest et Nunavut.'],
      ],
    },
  },
};

function introduction(lang, content, name = '') {
  return `<div>${name ? `<p class="inside-kicker">${esc(name)}</p>` : ''}<h1>${esc(content.title)}</h1></div>
    <div><p class="inside-deck">${esc(content.description)}</p><div class="actions">${cta(lang)}</div></div>`;
}

function serviceHero(lang, page) {
  return `<section class="inside-hero service-hero" aria-labelledby="service-title">
    <div class="wrap service-hero-copy">
      <h1 id="service-title">${esc(page.title)}</h1>
      <p class="service-benefit">${esc(page.benefit)}</p>
      <p class="inside-deck">${esc(page.description)}</p>
      <div class="actions">${cta(lang)}</div>
    </div>
  </section>`;
}

function sectionRows(lang, content, rows, id = '') {
  return `<section class="wrap inside-section inside-columns"${id ? ` id="${id}"` : ''}>
    <div class="inside-section-intro"><h2>${esc(content.heading)}</h2>
      ${content.body ? `<p>${linkedCopy(lang, content.body)}</p>` : ''}</div>
    <div class="inside-rows">${rows.join('')}</div>
  </section>`;
}

function rowsFor(lang, steps) {
  return steps.map(([title, body]) => `<article><h3>${esc(title)}</h3><p>${linkedCopy(lang, body)}</p></article>`);
}

function serviceDirectory(lang, page) {
  return Object.entries(serviceGroups).map(([group, ids]) => {
    const rows = ids.map((id) => {
      const { title, benefit } = services[id][lang];
      return `<a href="${href(lang, id)}"><h3>${esc(title)}</h3><p>${esc(benefit)}</p></a>`;
    });
    return sectionRows(lang, page[group], rows);
  }).join('');
}

function examplePanel(lang, [title, text]) {
  return `<aside class="wrap inside-example" id="sample-record">
    <p class="inside-kicker">${esc(labels[lang].sample)}</p>
    <h2>${esc(title)}</h2><p>${esc(text)}</p>
  </aside>`;
}

export function detail(id, lang) {
  const service = services[id];
  const page = service?.[lang] || general[lang][id];
  if (!page) throw new Error('Unknown detail page: ' + id);

  const related = service?.related;
  const relatedLabel = labels[lang].related;
  const guide = page.buyingGuide;
  const hero = service || id === 'services'
    ? serviceHero(lang, page)
    : `<section class="inside-hero secondary-hero">${introduction(lang, page)}</section>`;
  const html = `${hero}
    ${id === 'services' ? serviceDirectory(lang, page) : sectionRows(lang, page, rowsFor(lang, page.steps || page.regions))}${guide ? '\n    ' + sectionRows(lang, guide, [
      `<article><p>${linkedCopy(lang, guide.guideText)}</p><a href="${href(lang, 'domains')}#domain-value">${esc(guide.guideLabel)}</a></article>`,
    ], 'premium-ca') : ''}
    ${page.example ? examplePanel(lang, page.example) : ''}
    ${
      related
        ? `<nav class="wrap inside-related" aria-label="${relatedLabel}">
      <span>${relatedLabel}</span>
      <a href="${href(lang, related)}">${esc(services[related][lang].title)}</a></nav>`
        : ''
    }`;
  return { title: page.title, benefit: page.benefit, description: page.description, seo: page.seo, html };
}

export function editorialTemplate(entry, lang) {
  if (!publishedEditorialPages([entry]).length)
    throw new Error('Editorial page lacks bilingual content, evidence or approval.');
  const words = labels[lang];
  const data = entry[lang];
  const isCase = entry.type === 'case-study';
  const sectionTitles = isCase ? words.caseHeadings : words.locationHeadings;
  const paragraphs = isCase
    ? [data.market + ' · ' + data.period, data.scope, data.method, data.result, data.attribution]
    : [data.market + ' · ' + data.localContext, data.territory, data.buyingSituation];
  const html = `<section class="wrap inside-hero inside-general-hero">
    ${introduction(lang, data, isCase ? words.case : words.location)}
  </section>
  <div class="wrap inside-section inside-editorial">
    ${sectionTitles.map((title, i) => `<section><h2>${esc(title)}</h2><p>${esc(paragraphs[i])}</p></section>`).join('')}
  </div>`;
  return { title: data.title, description: data.description, html };
}
