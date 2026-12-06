import { featuredWebsites } from './websites.mjs';

// Each breakdown describes features visible on the corresponding brand's public website.
export const projectContent = {
  tiling: {
    en: {
      sector: 'Tile supply and installation',
      intro: 'A homeowner planning a shower and a contractor sourcing tile for an office can start in different places on Tiling.ca.',
      details: [
        ['Start with the space', 'Service pages explain the preparation and materials for each job. A shower leads to waterproofing details, while an office floor leads to carpet tiles and planks.'],
        ['Plan the quote', 'Buyers can compare finishes and care requirements, check the pricing guides and find their city before requesting a quote.'],
      ],
    },
    fr: {
      sector: 'Vente et pose de carrelage',
      intro: 'Tiling.ca propose un point de départ différent au propriétaire qui rénove une douche et à l’entrepreneur qui cherche un revêtement pour un bureau.',
      details: [
        ['Partir de la pièce', 'Chaque page de service décrit la préparation et les matériaux propres aux travaux. Pour une douche, on aborde l’étanchéité. Pour un bureau, on présente les carreaux et les lames de tapis.'],
        ['Préparer la demande de prix', 'On peut comparer les finis et leur entretien, consulter les guides de prix et vérifier les services offerts dans sa ville avant de demander une soumission.'],
      ],
    },
  },
  waving: {
    en: {
      sector: 'Flags and flagpoles',
      intro: 'A flag display can involve a custom flag, a pole and someone to install it. Waving.ca brings those choices together for property managers and event organizers.',
      details: [
        ['Buy, rent or repair', 'The homepage offers a starting point for each job, from renting portable poles for a festival to replacing a rope on an existing display.'],
        ['One quote list', 'Visitors can add both products and services to one list, then include the quantities, city and timing in a single request.'],
      ],
    },
    fr: {
      sector: 'Drapeaux et mâts',
      intro: 'Pour installer un drapeau, il faut parfois une impression sur mesure, un mât et une équipe de pose. Waving.ca réunit ces choix pour les gestionnaires d’immeubles et les organisateurs d’événements.',
      details: [
        ['Acheter, louer ou réparer', 'L’accueil propose un parcours pour chaque besoin, de la location de mâts portatifs pour un festival au remplacement de la corde d’un mât existant.'],
        ['Une seule demande de prix', 'Le visiteur ajoute les produits et les services à la même liste, puis précise les quantités, la ville et l’échéance dans sa demande.'],
      ],
    },
  },
  halifaxlaw: {
    en: {
      sector: 'Legal services in Nova Scotia',
      intro: 'HalifaxLaw.ca helps people put a name to their legal issue and prepare for a first appointment with a Halifax lawyer.',
      details: [
        ['Find the right practice area', 'The homepage connects familiar situations, such as selling a home, separating from a partner or reviewing a lease, to the relevant area of law.'],
        ['Prepare for a first meeting', 'A consultation guide prompts visitors to gather key dates and questions. The lawyer’s profile lists appointment languages and links to the Nova Scotia Barristers’ Society directory.'],
      ],
    },
    fr: {
      sector: 'Services juridiques en Nouvelle-Écosse',
      intro: 'HalifaxLaw.ca aide les gens à cerner leur besoin juridique et à préparer un premier rendez-vous avec un avocat à Halifax.',
      details: [
        ['Trouver le domaine de pratique', 'L’accueil part de situations courantes, comme vendre sa maison, se séparer ou faire examiner un bail, pour orienter le visiteur vers le domaine de droit pertinent.'],
        ['Préparer la rencontre', 'Un guide invite le visiteur à noter ses questions et les dates importantes. Le profil de l’avocat précise les langues de consultation et donne accès au répertoire de la Nova Scotia Barristers’ Society.'],
      ],
    },
  },
  eventphoto: {
    en: {
      sector: 'Event photography',
      intro: 'EventPhoto.ca helps organizers turn a run of show into a photography brief, whether they are planning a short reception or a multi-day conference.',
      details: [
        ['Match coverage to the schedule', 'Three sample schedules show what changes as an event grows. One reception might need arrivals and a presentation, while concurrent sessions call for a plan for several rooms.'],
        ['Plan where the photos will go', 'Examples connect specific shots to their audience, including speaker photos for the press, booth photos for sponsors and crowd shots for next year’s invitation.'],
      ],
    },
    fr: {
      sector: 'Photographie événementielle',
      intro: 'EventPhoto.ca aide les organisateurs à transformer le programme d’une réception ou d’un congrès de plusieurs jours en mandat photo.',
      details: [
        ['Adapter la couverture à l’horaire', 'Trois exemples montrent comment les besoins évoluent. Pour une réception, on peut cibler les arrivées et une remise de prix. Des séances simultanées exigent une répartition entre les salles.'],
        ['Prévoir l’usage des images', 'Les exemples associent chaque photo à son public, des portraits de conférenciers pour la presse aux photos de kiosques pour les commanditaires et aux vues d’ensemble pour l’invitation de l’an prochain.'],
      ],
    },
  },
  diversity: {
    en: {
      sector: 'Workplace inclusion and accessibility',
      intro: 'Diversity.ca gives employers and public agencies a way to define an inclusion project around a decision, a service or an existing plan.',
      details: [
        ['Choose a practical priority', 'Each starting point names something a team can use. A policy project might produce an editable decision tool, while an accessibility review might produce a map of barriers.'],
        ['Follow the right brief', 'Corporate and public-sector paths lead to different services. Guides on accessibility assessments and inclusive procurement help buyers decide what to include in a brief.'],
      ],
    },
    fr: {
      sector: 'Inclusion et accessibilité au travail',
      intro: 'Diversity.ca aide les employeurs et les organismes publics à définir un projet d’inclusion autour d’une décision, d’un service ou d’un plan existant.',
      details: [
        ['Choisir une priorité concrète', 'Chaque point de départ mène à un outil utilisable. Un projet de politique peut aboutir à une grille de décision modifiable, et une évaluation de l’accessibilité, à un relevé des obstacles.'],
        ['Préciser le mandat', 'Des parcours distincts présentent les services aux entreprises et au secteur public. Les guides sur l’accessibilité et l’approvisionnement inclusif aident à rédiger le mandat.'],
      ],
    },
  },
  eebd: {
    en: {
      sector: 'Emergency escape breathing devices',
      intro: 'EEBD.ca gives marine and industrial buyers a focused reference for comparing escape breathing equipment and preparing a purchasing inquiry.',
      details: [
        ['Compare three models', 'Each model guide groups specifications, documents and details to confirm. Fleet buyers can identify the exact model they want to discuss.'],
        ['Describe the equipment need', 'Visitors can take separate paths for new equipment, crew familiarization or replacement. An inquiry can start with the intended application, quantity and destination, even if the model is unknown.'],
      ],
    },
    fr: {
      sector: 'Appareils respiratoires d’évacuation',
      intro: 'EEBD.ca aide les acheteurs des secteurs maritime et industriel à comparer les appareils respiratoires d’évacuation et à préparer une demande de prix.',
      details: [
        ['Comparer trois modèles', 'Le guide de chaque modèle réunit les caractéristiques, les documents et les points à confirmer. Les responsables de flotte peuvent ainsi préciser le modèle qui les intéresse.'],
        ['Décrire le besoin', 'Le site distingue l’achat d’équipement, la familiarisation de l’équipage et le remplacement d’un appareil. Si le modèle est inconnu, l’acheteur peut indiquer l’usage prévu, la quantité et la destination.'],
      ],
    },
  },
  bestsauna: {
    en: {
      sector: 'Residential and commercial saunas',
      intro: 'BestSauna.ca helps buyers work out which sauna fits their space and how much help they will need to get it in place.',
      details: [
        ['Narrow the options', 'A selector asks about the property, indoor or outdoor placement and preferred heat source. Its recommendation leads to a guide for that type of sauna.'],
        ['Compare levels of support', 'A side-by-side service comparison spells out what equipment delivery, kit assembly and managed installation each cover, including which site preparations are separate.'],
      ],
    },
    fr: {
      sector: 'Saunas résidentiels et commerciaux',
      intro: 'BestSauna.ca aide les acheteurs à trouver un sauna adapté à leur espace et à déterminer l’aide dont ils auront besoin pour l’installer.',
      details: [
        ['Préciser ses préférences', 'Un outil pose des questions sur la propriété, l’emplacement intérieur ou extérieur et la source de chaleur souhaitée. Le résultat mène à un guide sur le type de sauna proposé.'],
        ['Comparer les services', 'Le comparatif détaille la livraison, l’assemblage de la trousse et la prise en charge de l’installation. Il précise aussi les travaux préparatoires à prévoir séparément.'],
      ],
    },
  },
  promomerch: {
    en: {
      sector: 'Branded merchandise',
      intro: 'PromoMerch.ca helps teams choose products for a uniform, event or gift kit and see how their branding could look on the finished piece.',
      details: [
        ['See the finish up close', 'Two portfolio examples show details that a product list cannot convey. Buyers can examine logo embroidery on a quilted vest and see how matching ties and pocket squares carry a team colour.'],
        ['Brief an order', 'Planning and artwork guides help buyers specify quantities, budget, timing and logo files before requesting a quote.'],
      ],
    },
    fr: {
      sector: 'Articles promotionnels',
      intro: 'PromoMerch.ca aide les équipes à choisir des articles pour un uniforme, un événement ou un coffret-cadeau et à voir comment leur marque pourrait prendre forme sur le produit fini.',
      details: [
        ['Examiner la finition', 'Deux réalisations montrent en gros plan le lettrage brodé sur une veste matelassée et l’agencement de cravates et de pochettes aux couleurs d’une équipe.'],
        ['Préparer la commande', 'Les guides de planification et de préparation des fichiers aident à préciser les quantités, le budget, les délais et les fichiers de logo avant de demander une soumission.'],
      ],
    },
  },
  highdusting: {
    en: {
      sector: 'Commercial and industrial cleaning',
      intro: 'HighDusting.ca helps facility managers describe an overhead cleaning job while accounting for the people and equipment working below.',
      details: [
        ['Identify the surfaces', 'Service pages distinguish beams, exposed pipes, elevated fixtures and ceiling fans. Industry pages add context for spaces such as warehouses and manufacturing plants.'],
        ['Plan access and timing', 'The quote process asks for the site location, approximate area, ceiling height and photos. Managers can identify after-hours windows or a planned shutdown.'],
      ],
    },
    fr: {
      sector: 'Nettoyage commercial et industriel',
      intro: 'HighDusting.ca aide les gestionnaires d’installations à décrire des travaux de dépoussiérage en hauteur en tenant compte des personnes et de l’équipement qui se trouvent en dessous.',
      details: [
        ['Repérer les surfaces', 'Les pages de service distinguent les poutres, les conduites apparentes, les luminaires en hauteur et les ventilateurs de plafond. Les pages par secteur abordent notamment les entrepôts et les usines.'],
        ['Planifier l’accès et l’horaire', 'La demande de soumission invite à préciser l’emplacement, la superficie approximative et la hauteur du plafond, puis à fournir des photos. On peut aussi signaler un arrêt de production ou une plage horaire en soirée.'],
      ],
    },
  },
  defibrillators: {
    en: {
      sector: 'Defibrillator equipment and support',
      intro: 'Defibrillators.ca lets a household planning its first AED and a facilities team managing several locations explore equipment and ongoing support in one place.',
      details: [
        ['Plan a site', 'Equipment, accessories and installation have their own pages. Buyers can consider cabinets and signs alongside a device, then raise site-specific questions in a quote request.'],
        ['Plan for upkeep', 'The program pages connect equipment selection with future checks, replacement supplies and training coordination. A buyer seeking replacement pads or batteries is prompted to identify the AED make and model.'],
      ],
    },
    fr: {
      sector: 'Défibrillateurs et services de soutien',
      intro: 'Defibrillators.ca réunit l’équipement et les services de suivi pour les ménages qui envisagent un premier défibrillateur et les équipes qui gèrent plusieurs établissements.',
      details: [
        ['Préparer un emplacement', 'L’équipement, les accessoires et l’installation ont chacun leur page. L’acheteur peut prévoir une armoire et de la signalisation avec l’appareil, puis préciser les besoins du site dans sa demande de prix.'],
        ['Prévoir le suivi', 'Les pages sur les programmes abordent les vérifications, les fournitures de remplacement et la coordination de la formation. Pour commander des électrodes ou une batterie, l’acheteur est invité à préciser la marque et le modèle de son appareil.'],
      ],
    },
  },
};

const photoDescriptions = {
  tiling: ['A tile installer sets a square floor tile into freshly combed mortar.', 'Un carreleur pose un carreau de sol sur du mortier fraîchement peigné.'],
  waving: ['Three flags on poles outside an office building, with the Canadian flag at the centre.', 'Trois drapeaux devant un immeuble de bureaux, avec le drapeau canadien au centre.'],
  halifaxlaw: ['A waterfront meeting room with two chairs and a round wooden table.', 'Salle de réunion avec vue sur l’eau, deux fauteuils et une table ronde en bois.'],
  eventphoto: ['A speaker on a lit stage in front of a conference audience.', 'Une personne sur scène devant le public d’un congrès.'],
  diversity: ['People listening to a presentation at a workplace gathering.', 'Des personnes assistent à une présentation en milieu de travail.'],
  eebd: ['A worker wearing an orange emergency escape breathing hood in an industrial passageway.', 'Un travailleur porte une cagoule respiratoire d’évacuation orange dans un passage industriel.'],
  bestsauna: ['A wood-lined outdoor sauna overlooking a wooded shoreline.', 'Un sauna extérieur en bois au bord d’un lac entouré d’arbres.'],
  promomerch: ['A sweatshirt, tumbler, canvas tote and notebook arranged on a display table.', 'Un chandail, un gobelet, un sac en toile et un carnet sur une table de présentation.'],
  highdusting: ['A worker on a scissor lift reaching overhead beams inside a warehouse.', 'Dans un entrepôt, un travailleur sur une plateforme élévatrice atteint les poutres du plafond.'],
  defibrillators: ['A yellow automated external defibrillator beside its wall cabinet.', 'Un défibrillateur externe automatisé jaune à côté de son armoire murale.'],
};

// Only sites with a project profile have an internal project page.
export function projectIdForSite(site) {
  if (!site.url) return null;
  const address = new URL(site.url);
  if (address.protocol !== 'https:' || address.username || address.password)
    throw new Error('Expected a public HTTPS address for ' + site.name);
  const key = address.hostname.replace(/\.ca$/, '');
  return address.hostname === key + '.ca' && Object.hasOwn(projectContent, key) ? 'project-' + key : null;
}

export const projectById = new Map();
for (const site of featuredWebsites) {
  const id = projectIdForSite(site);
  if (!id) continue;
  const key = id.slice('project-'.length);
  projectById.set(id, { site, key, profile: projectContent[key], photoAlt: photoDescriptions[key] });
}
