const introduction = {
  en: {
    label: 'Our services',
    title: 'Brands that define their category.',
    intro: 'When a buyer recommends you, what do you want them to say? We build B2B brands around that answer, from the name and visual identity to the website and launch.',
    seo: {
      title: 'Brand Strategy, Identity and Website Development for B2B',
      description: 'Build a category-defining B2B brand. Explore High Intent’s work in positioning, naming, visual identity, website development and brand launches in Canada.',
    },
  },
  fr: {
    label: 'Nos services',
    title: 'Devenez la référence de votre marché.',
    intro: 'Quand un client vous recommande, que voulez-vous qu’il dise de vous? Sa réponse guide la création de votre marque B2B, du nom à l’identité visuelle, jusqu’au site Web et au lancement.',
    seo: {
      title: 'Stratégie, identité de marque et création de sites Web B2B',
      description: 'Faites de votre marque B2B une référence au Canada. Découvrez nos services de positionnement, de création de noms, d’identité visuelle et de développement Web.',
    },
  },
};

const disciplines = [
  {
    project: 'tiling',
    services: ['brand-positioning', 'bilingual-market-expansion'],
    en: {
      title: 'Category strategy',
      description: 'What do buyers compare you with, and what makes them choose you? We use their answers to define the market you can lead and write a positioning statement your team can use.',
    },
    fr: {
      title: 'Stratégie de marque',
      description: 'À qui vos clients vous comparent-ils? Qu’est-ce qui les fait pencher en votre faveur? Leurs réponses nous aident à cerner le marché où vous pouvez devenir la référence et à formuler votre positionnement.',
    },
  },
  {
    project: 'promomerch',
    services: ['brand-naming', 'domain-acquisition'],
    en: {
      title: 'Naming & identity',
      description: 'A name has to work in a referral as well as on a screen. We develop the name, domain, visual identity and voice together so a buyer can recognize your brand wherever they meet it.',
    },
    fr: {
      title: 'Nom et identité',
      description: 'Un bon nom se retient aussi bien à l’oreille qu’à l’écran. Nous accordons le nom de domaine, l’identité visuelle et le ton de votre marque pour que vos clients la reconnaissent au premier contact.',
    },
  },
  {
    project: 'bestsauna',
    services: ['digital-presence', 'landing-pages', 'organic-search'],
    en: {
      title: 'Brand websites',
      description: 'We design and build the place buyers go to check you out. Your offer, product details and best work sit side by side, so someone can understand your business and share it with their team.',
    },
    fr: {
      title: 'Sites Web de marque',
      description: 'Nous concevons le site que vos clients consultent après avoir entendu votre nom. Votre offre, vos fiches produits et vos réalisations les aident à comprendre votre savoir-faire et à en parler à leurs collègues.',
    },
  },
  {
    project: 'eventphoto',
    services: ['paid-search', 'lead-management', 'reporting'],
    en: {
      title: 'Launch & growth',
      description: 'We introduce your brand where buyers are already looking, then follow the first inquiries through to sales conversations. What people ask for helps us sharpen the message after launch.',
    },
    fr: {
      title: 'Lancement et croissance',
      description: 'Nous lançons votre marque là où les acheteurs cherchent déjà et suivons les premières demandes avec votre équipe des ventes. Les questions reçues nous permettent ensuite d’affiner les messages.',
    },
  },
];

export const studyProjects = disciplines.map(group => group.project);

export const serviceContent = Object.fromEntries(
  Object.entries(introduction).map(([lang, copy]) => [lang, {
    ...copy,
    groups: disciplines.map(({ [lang]: text, services, project }) => ({ ...text, services, project })),
  }]),
);
