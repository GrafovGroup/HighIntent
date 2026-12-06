// The homepage and Services directory use the same order in both languages.
export const serviceGroups = {
  brand: ['brand-positioning', 'brand-naming', 'domain-acquisition', 'digital-presence', 'bilingual-market-expansion'],
  demand: ['paid-search', 'organic-search', 'landing-pages', 'lead-management', 'reporting'],
};

// Service keys are shared with the route map and both language versions.
export const services = {
  'brand-positioning': {
    related: 'digital-presence',
    en: {
      title: 'Brand strategy and positioning',
      seo: {
        title: 'B2B Brand Positioning That Sets You Apart',
        description:
          'Give B2B buyers a reason to shortlist you. We turn customer feedback into sales messages that explain what sets you apart and give buyers evidence to share.',
      },
      benefit: 'Give buyers a reason to put you on the shortlist',
      description:
        'Brand positioning tells a buyer when to choose your company and why. We draw on recent proposals and, where possible, customer interviews to write a positioning statement your team can use on the website and in its next proposal.',
      heading: 'A message your sales team can use',
      steps: [
        [
          'Find out why customers choose you',
          'We review recent proposals with your sales team and, where possible, interview customers about a specific purchase. We look for what triggered their search, which alternatives they considered and what settled the decision.',
        ],
        [
          'Write your positioning statement',
          'We map the categories buyers already use and decide where your offer belongs. If the familiar labels fall short, we test a new description in buyer conversations. The final statement names the buyer, the alternative and the difference you can prove. [Ventilators.ca](project-ventilators) directs plant operators to industrial fans and hospital buyers to medical equipment.',
        ],
        [
          'Put the message to work',
          'You receive a short messaging guide with a company introduction, talking points and examples for your homepage and proposals. A salesperson and a buyer can use the same language to explain your offer.',
        ],
      ],
    },
    fr: {
      title: 'Stratégie et positionnement de marque',
      seo: {
        title: 'Positionnement de marque pour se démarquer en B2B',
        description:
          'Donnez aux acheteurs qui comparent des fournisseurs des arguments concrets pour expliquer ce qui vous distingue et recommander votre entreprise à leurs collègues.',
      },
      benefit: 'Donnez aux acheteurs une raison de retenir votre entreprise',
      description:
        'Le positionnement de marque aide un acheteur à expliquer pourquoi votre entreprise convient à son projet. Vos propositions récentes et, si possible, des entretiens avec vos clients nous servent à formuler un énoncé que vous pouvez reprendre sur le site et dans vos soumissions.',
      heading: 'Un message utile à votre équipe des ventes',
      steps: [
        [
          'Comprendre le choix de vos clients',
          'Nous examinons des propositions récentes avec votre équipe et, si possible, discutons d’un achat précis avec des clients. Qu’est-ce qui a déclenché leur recherche? Quelles options ont-ils envisagées? Qu’est-ce qui a fait pencher la balance?',
        ],
        [
          'Formuler votre positionnement',
          'Nous recensons les catégories que vos clients utilisent pour situer votre offre. Si aucune ne convient, nous leur soumettons une nouvelle façon de la décrire. L’énoncé final précise à qui vous vous adressez, quelles options ces acheteurs envisagent et ce qui vous distingue, preuves à l’appui. [Ventilators.ca](project-ventilators) oriente les responsables d’usines vers la ventilation industrielle et les acheteurs hospitaliers vers les appareils médicaux.',
        ],
        [
          'Donner des repères à votre équipe',
          'Vous recevez un guide de messages clés avec une courte présentation de l’entreprise, des arguments de vente et des exemples pour votre page d’accueil et vos propositions. Votre équipe et vos clients ont ainsi les mots pour présenter votre offre.',
        ],
      ],
    },
  },
  'brand-naming': {
    related: 'domain-acquisition',
    en: {
      title: 'Brand naming and architecture',
      seo: {
        title: 'Brand Naming for B2B Buyers in Canada',
        description:
          'Choose a name buyers can recall after a referral. Compare English and French options, map your brands and services, and identify domains for your shortlist.',
      },
      benefit: 'Choose a name buyers can ask for',
      description:
        'A new product line may need its own brand, or a clear label under your company name may be enough. We help you make that decision, test possible names in English and French, and give your team a guide to using the names together.',
      heading: 'From name to brand identity',
      steps: [
        [
          'Decide what needs its own name',
          'We lay out your company, product lines and services using the names on your site, quotes and price lists. Together we decide where a distinct brand helps the buyer and where a plain description is easier to use. [NiceRack.ca](project-nicerack) pairs a distinctive brand name with familiar product names such as pallet racks and industrial shelving.',
        ],
        [
          'Compare a shortlist in both languages',
          'For each candidate, we review pronunciation, spelling and meaning in English and French. We try the name in a spoken referral and on a quote, then compare likely search results and relevant .ca and .com addresses.',
        ],
        [
          'Develop the look and voice',
          'We put the shortlisted name on a wordmark, a website header and a sales proposal. Seeing it in use helps us choose the typography, imagery and tone of voice that make the same business recognizable in each setting.',
        ],
        [
          'Give your team a naming guide',
          'You receive a recommended name, the reasons behind it and a map showing how the names work together. We record the preferred spelling in each language, examples for sales materials and the domains to pursue.',
        ],
      ],
    },
    fr: {
      title: 'Création de noms et architecture de marque',
      seo: {
        title: 'Création de noms de marque pour le marché B2B',
        description:
          'Choisissez un nom que vos acheteurs retiendront. Comparez les options en français et en anglais, organisez vos marques et repérez les noms de domaine utiles.',
      },
      benefit: 'Choisissez un nom que les acheteurs retiendront',
      description:
        'Votre nouvelle gamme a-t-elle besoin d’une marque distincte? Un libellé clair sous le nom de votre entreprise peut parfois suffire. Nous vous aidons à trancher, à évaluer les noms en français et en anglais et à consigner vos choix dans un guide.',
      heading: 'Du nom à l’identité de marque',
      steps: [
        [
          'Déterminer ce qui mérite un nom distinct',
          'Nous recensons les noms de votre entreprise, de vos gammes et de vos services tels qu’ils figurent sur votre site, dans vos soumissions et dans vos listes de prix. Ensemble, nous déterminons où une marque distincte aiderait les acheteurs et où un terme descriptif suffirait. [NiceRack.ca](project-nicerack) associe un nom de marque distinctif à des termes de produit familiers, comme « palettiers » et « rayonnages industriels ».',
        ],
        [
          'Comparer les noms dans les deux langues',
          'Nous examinons le sens, l’orthographe et la prononciation de chaque nom en français et en anglais. Nous l’essayons dans une recommandation à voix haute et sur une soumission, puis examinons les résultats de recherche et les adresses en .ca et en .com.',
        ],
        [
          'Donner un visage et une voix à la marque',
          'Nous déclinons le nom retenu sur un logo typographique, un en-tête de site Web et une proposition commerciale. Ces essais guident le choix des caractères, des images et du ton qui permettront de reconnaître votre marque d’un support à l’autre.',
        ],
        [
          'Fournir un guide à votre équipe',
          'Vous recevez le nom recommandé, les raisons du choix et un schéma qui précise les liens entre vos marques. Le guide indique la graphie retenue dans chaque langue, donne des exemples pour vos documents de vente et répertorie les noms de domaine à envisager.',
        ],
      ],
    },
  },
  'domain-acquisition': {
    related: 'brand-positioning',
    en: {
      title: 'Domain acquisition',
      seo: {
        title: 'Acquire a Domain Name B2B Buyers Remember',
        description:
          'Make it easy for a referred buyer to find you by name. We shortlist domains, approach owners with your approval and coordinate the transfer to your account.',
      },
      benefit: 'Give your brand a domain buyers remember',
      description:
        'If the domain that suits your brand already has an owner, start by comparing other names and setting a spending limit. With your approval, we approach the owner. If you agree on a purchase, we coordinate the transfer to your company’s account.',
      heading: 'From a shortlist to a domain you control',
      buyingGuide: {
        heading: 'Who controls the domain after the purchase?',
        body: 'Your company controls the domain through its own registrar account. Once a purchase is agreed, we coordinate the transfer, check that your team can sign in and record who will renew it.',
        guideLabel: 'When a category-defining domain is worth the premium',
        guideText: 'Still deciding which name to pursue? [Tiling.ca](project-tiling) shows how a trade name can cover both materials and installation. Consider what a buyer would expect your own domain to cover before approaching its owner.',
      },
      steps: [
        [
          'Compare names and addresses',
          'We shortlist domains against your brand name, markets and budget. You see how each option sounds aloud, where the spelling could cause confusion and whether it is available to register or already held.',
        ],
        [
          'Decide what an address is worth to you',
          'We review alternatives with you and agree on a spending limit. With your approval, we ask whether the owner would consider selling. You decide what to offer and whether to proceed on the terms discussed.',
        ],
        [
          'Take control of the domain',
          'For an agreed purchase, we coordinate the transfer to your company’s registrar account, confirm access and record who handles renewal. We also identify what needs to happen to connect the address to your website or email.',
        ],
      ],
    },
    fr: {
      title: 'Acquisition de noms de domaine',
      seo: {
        title: 'Acquisition d’un nom de domaine facile à retenir',
        description:
          'Aidez les acheteurs B2B à vous retrouver après une recommandation. Nous comparons les noms de domaine et, avec votre accord, contactons le propriétaire.',
      },
      benefit: 'Donnez à votre marque une adresse facile à retenir',
      description:
        'Le nom de domaine qui convient à votre marque est déjà pris? Nous comparons d’autres noms avec vous et fixons un budget avant de joindre le propriétaire, avec votre accord. Si vous concluez une entente, nous coordonnons le transfert dans le compte de votre entreprise.',
      heading: 'Du choix du nom au transfert du domaine',
      buyingGuide: {
        heading: 'Qui garde le contrôle du domaine après l’achat?',
        body: 'Votre entreprise gère le domaine dans son propre compte chez le registraire. Une fois l’entente conclue, nous coordonnons le transfert, vérifions que votre équipe a accès au compte et consignons qui s’occupera du renouvellement.',
        guideLabel: 'Quand payer plus cher pour un nom de domaine',
        guideText: 'Vous hésitez encore sur le nom? [Tiling.ca](project-tiling) montre comment un nom de métier peut évoquer à la fois la vente de carrelage et sa pose. Avant de contacter le titulaire d’un domaine, demandez-vous ce que vos clients s’attendraient à y trouver.',
      },
      steps: [
        [
          'Comparer les noms et les adresses',
          'Nous préparons une courte liste selon votre marque, vos marchés et votre budget. Pour chaque nom, nous examinons la prononciation, les risques de confusion à l’écrit et la possibilité de l’enregistrer ou de l’acheter à son propriétaire.',
        ],
        [
          'Fixer vos conditions d’achat',
          'Nous évaluons ensemble les autres options et fixons un plafond de dépenses. Avec votre accord, nous demandons au propriétaire s’il envisage de vendre. Vous décidez du montant à proposer et des conditions d’achat qui vous conviennent.',
        ],
        [
          'Prendre le contrôle du domaine',
          'Si vous concluez une entente, nous coordonnons le transfert vers le compte de votre entreprise chez le registraire. Nous vérifions vos accès, consignons la responsabilité du renouvellement et précisons les étapes pour relier le domaine à votre site ou à votre messagerie.',
        ],
      ],
    },
  },
  'digital-presence': {
    related: 'organic-search',
    en: {
      title: 'Website and digital presence',
      seo: {
        title: 'B2B Websites That Show Buyers What You Can Do',
        description:
          'Help buyers vet your company before they ask for a quote. We build pages with specifications and project examples, and update the profiles buyers check.',
      },
      benefit: 'Help buyers verify what you can deliver',
      description:
        'After a referral, buyers check whether you do the work they need and where you can deliver it. We build those answers into your website, add project examples or specifications you approve, and update the company profiles buyers also consult.',
      heading: 'What a buyer finds when they look you up',
      steps: [
        [
          'Audit the buyer’s first stops',
          'We follow your company name from search results to your site, business profiles and industry directories. You get a prioritized list of gaps, from outdated descriptions to missing specifications or contact details.',
        ],
        [
          'Build pages buyers can pass along',
          'We build or revise pages that explain your capabilities, markets served and scope of work. We use material you approve, such as a project brief, specification sheet or work sample, so a buyer can evaluate your offer with colleagues. The [DronePatrol.ca project](project-dronepatrol) shows how a property manager can compare roof inspection with construction photography before preparing a brief.',
        ],
        [
          'Bring the details into agreement',
          'We align your company introduction, service descriptions and contact information across the profiles you control. Your team gets an inventory of those profiles and a clear record of what to update when an offer changes.',
        ],
      ],
    },
    fr: {
      title: 'Site Web et présence en ligne',
      seo: {
        title: 'Un site Web qui aide les acheteurs B2B à choisir',
        description:
          'Aidez les acheteurs à vérifier votre savoir-faire avant de demander un prix. Nous présentons vos réalisations sur votre site et harmonisons vos profils en ligne.',
      },
      benefit: 'Montrez aux acheteurs ce que vous pouvez réaliser',
      description:
        'Après une recommandation, les acheteurs vérifient si vous pouvez réaliser leur projet et desservir leur région. Nous le précisons sur votre site, ajoutons les exemples de réalisations ou les fiches techniques que vous approuvez et mettons vos profils d’entreprise à jour.',
      heading: 'Ce que les acheteurs trouvent à votre sujet',
      steps: [
        [
          'Examiner les premiers résultats',
          'Nous cherchons votre entreprise par son nom, puis consultons votre site, vos profils et les répertoires de votre secteur. Vous recevez une liste de correctifs par ordre de priorité, qu’il s’agisse d’une description périmée, d’une fiche technique manquante ou de coordonnées incomplètes.',
        ],
        [
          'Créer des pages à partager',
          'Nous créons ou révisons les pages qui présentent votre savoir-faire, vos marchés et la portée de vos services. Nous utilisons des documents que vous approuvez, comme une fiche de projet, des spécifications ou un exemple de réalisation, pour que l’acheteur puisse examiner votre offre avec ses collègues. Le [projet DronePatrol.ca](project-dronepatrol) montre comment un gestionnaire immobilier peut comparer l’inspection de toiture et la photographie de chantier avant de rédiger son mandat.',
        ],
        [
          'Harmoniser vos profils',
          'Nous harmonisons la présentation de votre entreprise, la description de vos services et vos coordonnées sur les profils que vous gérez. Votre équipe reçoit la liste de ces profils et sait quoi mettre à jour lorsque votre offre change.',
        ],
      ],
    },
  },
  'bilingual-market-expansion': {
    related: 'digital-presence',
    en: {
      title: 'Bilingual market expansion',
      seo: {
        title: 'Reach B2B Buyers in Québec and English Canada',
        description:
          'Enter a new Canadian market in the language your buyers use. Adapt your offer, search terms and quote process for Québec or English-speaking Canada.',
      },
      benefit: 'Reach buyers in their own language',
      description:
        'To enter Québec or English-speaking Canada, start with one offer your team can deliver in that market. We find the terms local buyers use, adapt the service page and test the quote request and first sales reply in their language.',
      heading: 'Launch one offer in a new market',
      steps: [
        [
          'Learn how local buyers ask for the work',
          'We choose a region and an offer your team can deliver there. We compare search terms with the wording in local buyers’ questions, recent quote requests and sales conversations, then agree on the terms to use.',
        ],
        [
          'Adapt the offer for that region',
          'We write a page in the buyer’s language that explains what you supply, where you deliver or provide service, and how to get pricing. You review the terminology and any project examples before the page goes live. The [Superclean.ca project](project-superclean) shows the English and French entry points for buyers looking for commercial cleaning.',
        ],
        [
          'Follow a quote request through to sales',
          'We test the form, confirmation and first reply in the same language as the page. Your team gets a shared glossary, reply templates and a record of who handles inquiries from the region.',
        ],
      ],
    },
    fr: {
      title: 'Développement de marchés en français et en anglais',
      seo: {
        title: 'Vendre en B2B au Québec et au Canada anglais',
        description:
          'Abordez un nouveau marché au Québec ou au Canada anglais. Adaptez votre offre, vos termes de recherche et vos demandes de prix à la langue de vos acheteurs.',
      },
      benefit: 'Joignez les acheteurs dans leur langue',
      description:
        'Pour aborder le marché québécois ou le Canada anglais, commencez par une offre que votre équipe peut livrer dans la région visée. Nous repérons le vocabulaire des acheteurs, adaptons la page du service et testons la demande de prix et la première réponse dans leur langue.',
      heading: 'Lancer une offre dans un nouveau marché',
      steps: [
        [
          'Cerner les mots qu’emploient les acheteurs',
          'Nous choisissons une région et un produit ou un service que vous pouvez y offrir. Nous comparons les termes de recherche avec les mots employés lors des échanges avec les clients et dans les demandes de prix de la région. Nous convenons ensuite avec vous du vocabulaire à employer.',
        ],
        [
          'Adapter l’offre à la région',
          'Nous rédigeons une page dans la langue de vos acheteurs. Elle précise ce que vous offrez, votre territoire de livraison ou de service et la façon d’obtenir un prix. Vous validez les termes et les exemples de projets avant la mise en ligne. Le [projet Superclean.ca](project-superclean) présente les points d’entrée en français et en anglais pour les acheteurs de services de nettoyage commercial.',
        ],
        [
          'Vérifier le suivi des demandes de prix',
          'Nous testons le formulaire, l’accusé de réception et la première réponse dans la langue de la page. Votre équipe reçoit un lexique commun, des modèles de réponse et la liste des personnes responsables des demandes de la région.',
        ],
      ],
    },
  },
  'paid-search': {
    related: 'landing-pages',
    en: {
      title: 'Paid search',
      seo: {
        title: 'B2B Paid Search for Buyers Ready to Get a Quote',
        description:
          'Reach buyers searching for prices, availability or a local supplier. We match each search ad to a relevant offer and refine targeting using your sales feedback.',
      },
      benefit: 'Reach buyers already searching for what you offer',
      description:
        'Paid search puts your offer in front of buyers looking for pricing, stock or a local supplier. We send each ad to the page that answers the search and use feedback from your sales team to decide which searches merit more of your budget.',
      heading: 'How we manage your ad spend',
      steps: [
        [
          'Choose the audience',
          'We agree on an offer, market and monthly budget. Together we define which inquiries your team would pursue.',
        ],
        [
          'Match the search',
          'We group queries by intent and connect each ad to a relevant page. Consider a search for warehouse beam cleaning. [HighDusting.ca](project-highdusting) shows the surfaces, access requirements and ceiling heights a buyer might need to discuss.',
        ],
        [
          'Adjust with sales feedback',
          'We review the actual search terms and the inquiries they produced. Your team’s feedback helps us exclude poor matches and direct spend toward better opportunities.',
        ],
      ],
    },
    fr: {
      title: 'Publicité sur les moteurs de recherche',
      seo: {
        title: 'Publicité B2B sur les moteurs de recherche',
        description:
          'Joignez les acheteurs qui cherchent un prix, un produit en stock ou un fournisseur local. Vos annonces les dirigent vers la page qui répond à leur demande.',
      },
      benefit: 'Joignez les acheteurs qui cherchent déjà ce que vous offrez',
      description:
        'Vos annonces dirigent les acheteurs qui cherchent un prix, un produit en stock ou un fournisseur local vers la page qui répond à leur demande. Votre équipe nous indique quels contacts valent un suivi pour orienter le budget vers les bonnes recherches.',
      heading: 'Comment nous gérons votre budget publicitaire',
      steps: [
        [
          'Définir le public',
          'Nous convenons avec vous d’une offre, d’un marché et d’un budget mensuel. Ensemble, nous précisons quelles demandes méritent un suivi de votre équipe.',
        ],
        [
          'Répondre à l’intention de recherche',
          'Nous regroupons les requêtes par intention et dirigeons chaque annonce vers la page pertinente. Prenons une recherche sur le nettoyage des poutres d’un entrepôt. [HighDusting.ca](project-highdusting) montre les surfaces, les conditions d’accès et la hauteur sous plafond à préciser.',
        ],
        [
          'Ajuster les campagnes',
          'Nous examinons les recherches réelles et les demandes reçues. Les observations de votre équipe nous aident à écarter les requêtes peu pertinentes et à mieux répartir le budget.',
        ],
      ],
    },
  },
  'organic-search': {
    related: 'landing-pages',
    en: {
      title: 'Organic search',
      seo: {
        title: 'B2B SEO for Buyers Comparing Suppliers',
        description:
          'Reach B2B buyers researching costs, specifications and supplier options. We turn the questions your sales team hears into pages that help buyers decide who to contact.',
      },
      benefit: 'Get found when buyers compare their options',
      description:
        'B2B buyers use search to compare specifications, costs and what each supplier includes. We turn recurring sales questions into pages that explain those differences, using evidence your team can share with a buyer.',
      heading: 'What your customers want to know',
      steps: [
        [
          'Find the recurring questions',
          'We review search data, customer inquiries and sales conversations to learn what people ask before they buy.',
        ],
        [
          'Publish answers you can support',
          'We build or improve pages about the offer, its scope and the trade-offs buyers face. We use your documented experience and cite the original source where a claim needs evidence. [BestSauna.ca](project-bestsauna) answers a common buying question by comparing equipment delivery, kit assembly and managed installation.',
        ],
        [
          'Follow the next step',
          'We make relevant pages easy to find and give readers a useful next action. Search visibility and qualified inquiries help us decide which pages to improve next.',
        ],
      ],
    },
    fr: {
      title: 'Référencement naturel',
      seo: {
        title: 'Référencement naturel pour les acheteurs B2B',
        description:
          'Joignez les acheteurs qui comparent des fournisseurs. Nous créons des pages qui répondent aux questions sur les prix et les services inclus dans votre offre.',
      },
      benefit: 'Gagnez en visibilité quand les acheteurs comparent leurs options',
      description:
        'Les acheteurs B2B cherchent en ligne des renseignements sur les caractéristiques techniques, les coûts et les services inclus. À partir des questions qu’entend votre équipe des ventes, nous rédigeons des pages qui expliquent ces différences, exemples à l’appui.',
      heading: 'Ce que votre clientèle cherche à savoir',
      steps: [
        [
          'Repérer les questions fréquentes',
          'Nous examinons les données de recherche, les demandes reçues et les conversations de vente pour comprendre ce que les gens veulent savoir avant d’acheter.',
        ],
        [
          'Publier des réponses étayées',
          'Nous améliorons les pages qui présentent votre offre, sa portée et les choix qui s’offrent à l’acheteur. Nous nous appuyons sur votre expérience documentée et citons les sources pertinentes. [BestSauna.ca](project-bestsauna) répond à une question d’achat concrète en comparant la livraison, l’assemblage de la trousse et la prise en charge de l’installation.',
        ],
        [
          'Suivre le parcours',
          'Nous facilitons l’accès aux pages pertinentes et proposons une prochaine étape utile. La visibilité dans les résultats et les demandes qualifiées orientent les prochaines améliorations.',
        ],
      ],
    },
  },
  'landing-pages': {
    related: 'lead-management',
    en: {
      title: 'Landing pages',
      seo: {
        title: 'B2B Landing Pages for Quote and Demo Requests',
        description:
          'Give buyers who click your ad the offer they came for. We build pages that explain what’s included and make it easy to request pricing or book a demo.',
      },
      benefit: 'Turn high-intent clicks into inquiries',
      description:
        'A landing page gives a buyer one clear next step after a search or an ad. We match the page to the offer and help you choose the right action, such as requesting a quote for a specified job or booking a consultation to compare options.',
      heading: 'A page built around one decision',
      steps: [
        [
          'Make the promise clear',
          'We match the page to the offer in the ad or search result. Visitors can see who the offer suits, what it includes and what happens next.',
        ],
        [
          'Choose the right action',
          'A buyer comparing options may want a consultation. Someone ready to proceed may want pricing. We build the page around the action that fits your sales process. The [Turfy.ca project](project-turfy) shows how an area calculator helps a buyer put a quantity on a turf request.',
        ],
        [
          'Improve the response',
          'We check the experience on mobile and desktop, test forms and calls, and compare completed inquiries with the opportunities your team accepts.',
        ],
      ],
    },
    fr: {
      title: 'Pages de destination',
      seo: {
        title: 'Pages de destination pour les demandes de prix',
        description:
          'Après un clic sur votre annonce, montrez aux acheteurs B2B ce qui est inclus et donnez-leur un moyen simple de demander une soumission ou une démo.',
      },
      benefit: 'Transformez les clics des acheteurs intéressés en demandes',
      description:
        'Une page de destination propose à l’acheteur une prochaine étape après une recherche ou un clic sur une annonce. Selon l’offre, il pourra demander une soumission pour des travaux précis ou prendre rendez-vous pour comparer ses options.',
      heading: 'Une page conçue pour une décision précise',
      steps: [
        [
          'Clarifier l’offre',
          'La page reprend l’offre de l’annonce ou du résultat de recherche. Les visiteurs voient à qui elle s’adresse, ce qu’elle comprend et la prochaine étape.',
        ],
        [
          'Choisir l’action utile',
          'Une personne qui compare les options peut vouloir une consultation. Une autre, prête à acheter, peut souhaiter un prix. Nous adaptons la page à votre processus de vente. Le [projet Turfy.ca](project-turfy) montre comment un calculateur de superficie aide l’acheteur à préciser la quantité de gazon synthétique à chiffrer.',
        ],
        [
          'Améliorer les résultats',
          'Nous vérifions le parcours sur téléphone et sur ordinateur, testons les formulaires et les appels, puis comparons les demandes reçues aux occasions retenues par votre équipe.',
        ],
      ],
    },
  },
  'lead-management': {
    related: 'reporting',
    en: {
      title: 'Inquiry management',
      seo: {
        title: 'B2B Inquiry Management and Quote Follow-Up',
        description:
          'Route quote requests to the right salesperson while buyers are still deciding. We set up your CRM to track who owns each inquiry and when to follow up.',
      },
      benefit: 'Follow up while buyers are still deciding',
      description:
        'For each quote request, your sales team needs to know who will reply, by when and what the buyer needs. We connect calls and forms to your CRM or shared tracker so the salesperson responsible can follow the request through to a decision.',
      heading: 'How inquiries reach the right person',
      steps: [
        [
          'Define a qualified inquiry',
          'We agree on which needs, markets and buying timelines your team can serve. We ask for the details that help someone decide how to respond. [Waving.ca](project-waving) collects the products, quantities, city and event date in a single quote request.',
        ],
        [
          'Assign and follow up',
          'We connect calls and forms to your CRM or shared tracker. Your team agrees on an owner, a response window and a way to flag unanswered calls.',
        ],
        [
          'Keep one opportunity record',
          'Repeated contacts about the same need belong in one record. Sales records the outcome or reason for declining so the next campaign can use that feedback.',
        ],
      ],
    },
    fr: {
      title: 'Gestion des demandes',
      seo: {
        title: 'Suivi des demandes de prix des acheteurs B2B',
        description:
          'Acheminez chaque demande de prix à la bonne personne et fixez un délai de réponse pour joindre l’acheteur pendant qu’il choisit son fournisseur.',
      },
      benefit: 'Faites le suivi pendant que les acheteurs évaluent leurs options',
      description:
        'Pour chaque demande de prix, votre équipe doit savoir qui répond, dans quel délai et à quel besoin. Nous relions les appels et les formulaires à votre outil de gestion de la clientèle ou à un tableau partagé pour suivre la demande jusqu’à la décision.',
      heading: 'Comment les demandes arrivent à la bonne personne',
      steps: [
        [
          'Définir une demande qualifiée',
          'Nous précisons les besoins, les marchés et les délais que votre équipe peut prendre en charge. Les questions du formulaire servent à décider comment répondre. [Waving.ca](project-waving) réunit les produits, les quantités, la ville et l’échéance dans une seule demande de prix.',
        ],
        [
          'Attribuer le suivi',
          'Nous relions les appels et les formulaires à votre outil de gestion de la clientèle ou à un tableau partagé. Votre équipe fixe les responsabilités, les délais et le suivi des appels manqués.',
        ],
        [
          'Tenir un dossier par occasion',
          'Nous regroupons les prises de contact qui concernent un même besoin. Les ventes consignent le résultat ou le motif du refus pour éclairer la prochaine campagne.',
        ],
      ],
    },
  },
  reporting: {
    related: 'paid-search',
    en: {
      title: 'Campaign reporting',
      seo: {
        title: 'B2B Campaign Reporting From Inquiry to Sale',
        description:
          'See which searches bring buyers who request quotes and become customers. We connect campaign spend to sales records so you can decide where to invest next.',
      },
      benefit: 'See which searches lead to sales',
      description:
        'A monthly campaign report shows which inquiries your sales team accepted, which reached a proposal and which became sales. We match those records to campaign spend so you can decide where to invest while longer buying decisions are still open.',
      heading: 'What goes into your monthly report',
      steps: [
        [
          'Follow the buying cycle',
          'We reconcile unique inquiries with sales-accepted opportunities, proposals and outcomes. Pending decisions stay open so longer buying cycles are visible. In the [CanPave.ca project](project-canpave), one request can cover several properties. For a campaign with that buying pattern, count the inquiry once and track each quoted site separately.',
        ],
        [
          'Separate spend and value',
          'Your report shows setup costs, monthly management fees and ad spend separately. Cost per qualified opportunity is attributable media spend divided by accepted opportunities for the same campaign and period. With zero accepted opportunities, we report the count and leave the ratio blank.',
        ],
        [
          'Decide what changes',
          'We review proposed value and confirmed sales separately when your records support them. Each report ends with specific changes to targeting, pages or follow-up.',
        ],
      ],
      example: [
        'An opportunity in the tracker',
        'On 30 September, inquiry A-01 came from a paid search ad. Sales accepted it and sent a proposal. The decision is pending, so the proposed value stays out of confirmed revenue until the buyer signs.',
      ],
    },
    fr: {
      title: 'Rapports de rendement',
      seo: {
        title: 'Rapports de campagne B2B, de la demande à la vente',
        description:
          'Reliez vos dépenses aux demandes de prix, aux soumissions et aux ventes conclues pour voir quelles campagnes attirent les acheteurs prêts à passer commande.',
      },
      benefit: 'Découvrez quelles recherches mènent à des ventes',
      description:
        'Le rapport mensuel indique quelles demandes votre équipe a retenues, lesquelles ont mené à une soumission et lesquelles ont abouti à une vente. Nous relions ces données aux dépenses de campagne pour guider vos investissements, même quand certaines décisions d’achat sont encore en suspens.',
      heading: 'Le contenu de votre rapport mensuel',
      steps: [
        [
          'Suivre le cycle d’achat',
          'Nous rapprochons les demandes uniques des occasions retenues, des propositions et des résultats. Les décisions en attente restent ouvertes pour tenir compte des cycles de vente plus longs. Dans le [projet CanPave.ca](project-canpave), une demande peut porter sur plusieurs propriétés. Pour une campagne qui suit ce parcours, on compte la demande une fois et on suit chaque site visé par une soumission.',
        ],
        [
          'Distinguer les dépenses et les ventes',
          'Votre rapport présente séparément les frais de mise en place, les frais de gestion mensuels et les dépenses publicitaires. Le coût par occasion qualifiée correspond aux dépenses publicitaires attribuables divisées par le nombre d’occasions retenues pour la même campagne et la même période. Si ce nombre est nul, le rapport indique zéro occasion et laisse le ratio vide.',
        ],
        [
          'Choisir les prochains ajustements',
          'Lorsque vos dossiers le permettent, nous présentons séparément la valeur des propositions et celle des ventes conclues. Chaque rapport précise les ajustements de ciblage, de pages ou de suivi.',
        ],
      ],
      example: [
        'Une occasion dans le tableau de suivi',
        'Le 30 septembre, la demande A-01 provenait d’une annonce de recherche. Les ventes ont retenu l’occasion et envoyé une proposition. La décision est en attente. La valeur proposée comptera dans les ventes conclues une fois la proposition signée.',
      ],
    },
  },
};

// Add an entry only after reviewing the source and the two language versions.
// Each entry has id, type, paths.{en,fr}, verification and en/fr content objects.
// A location also has a level. Verification references stay in source.
export const editorialRecords = [];
const locationLevels = ['province', 'territory', 'city', 'metro'];
const fields = {
  'case-study': ['title', 'description', 'market', 'period', 'scope', 'method', 'result', 'attribution'],
  location: ['title', 'description', 'market', 'localContext', 'territory', 'buyingSituation'],
};
const nonempty = (value) => typeof value === 'string' && value.trim().length > 0;

export function publishedEditorialPages(records = editorialRecords) {
  return records.filter((entry) => {
    if (!entry || !Object.hasOwn(fields, entry.type)) return false;
    const v = entry.verification;
    if (!v || v.ownerApproved !== true || !nonempty(v.sourceReference) || !nonempty(v.approvedBy))
      return false;
    if (entry.type === 'case-study' && v.attributionApproved !== true) return false;
    if (entry.type === 'location' && !locationLevels.includes(entry.level)) return false;
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(entry.id || '')) return false;
    return ['en', 'fr'].every((lang) => {
      const directory =
        entry.type === 'location' ? 'canada' : lang === 'en' ? 'case-studies' : 'etudes-de-cas';
      const prefix = '/' + lang + '/' + directory + '/';
      const path = entry.paths?.[lang];
      return (
        typeof path === 'string' &&
        path.startsWith(prefix) &&
        /^[a-z0-9-]+(?:\/[a-z0-9-]+)*\/$/.test(path.slice(prefix.length)) &&
        fields[entry.type].every((field) => nonempty(entry[lang]?.[field]))
      );
    });
  });
}
