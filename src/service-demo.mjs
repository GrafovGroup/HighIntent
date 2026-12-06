import { href } from './routes.mjs';
import { esc } from './ui.mjs';

const demo = {
  en: {
    service: 'Inquiry management',
    heading: 'Who gets the inquiry?',
    intro: 'Choose a sample message to see who would handle it and what they’d do next.',
    action: 'Explore inquiry management',
    choose: 'Choose a sample inquiry',
    incoming: 'Incoming message',
    owner: 'Assigned to',
    next: 'Next step',
    examples: [
      ['quote', 'Quote request', '“We need tile for a 1,200 sq. ft. showroom. Can you quote for delivery in June?”', 'Commercial sales', 'Confirm the tile finish and delivery address, then prepare a quote.'],
      ['product', 'Product question', '“Which finish would you recommend for a busy restaurant entrance?”', 'Product specialist', 'Ask about foot traffic and cleaning, then suggest suitable finishes.'],
      ['order', 'Order follow-up', '“Our tiles are arriving on Friday. Can we move the delivery to Monday?”', 'Order support', 'Find the order and check the next available delivery slot.'],
    ],
  },
  fr: {
    service: 'Gestion des demandes',
    heading: 'Qui répond à la demande?',
    intro: 'Choisissez un exemple pour voir à qui la demande serait confiée et quelle suite lui donner.',
    action: 'Découvrir la gestion des demandes',
    choose: 'Choisissez un exemple de demande',
    incoming: 'Message reçu',
    owner: 'Responsable',
    next: 'Prochaine étape',
    examples: [
      ['quote', 'Demande de prix', '« Nous cherchons du carrelage pour une salle d’exposition de 1 200 pi². Quel serait votre prix pour une livraison en juin? »', 'Ventes commerciales', 'Confirmer le fini et l’adresse de livraison, puis préparer une soumission.'],
      ['product', 'Conseil produit', '« Quel fini conseillez-vous pour l’entrée d’un restaurant très fréquenté? »', 'Spécialiste des produits', 'Se renseigner sur l’achalandage et l’entretien, puis proposer des finis adaptés.'],
      ['order', 'Suivi de commande', '« Nos carreaux doivent arriver vendredi. Peut-on reporter la livraison à lundi? »', 'Service des commandes', 'Retrouver la commande et vérifier la prochaine plage de livraison.'],
    ],
  },
};

export function serviceDemo(lang) {
  const c = demo[lang];
  const scenarios = c.examples.map(([key, label, message, owner, next], index) => `
    <input type="radio" class="demo-choice" name="demo-scenario" id="demo-${key}"
      aria-controls="demo-response-${key}"${index === 0 ? ' checked' : ''}>
    <label for="demo-${key}">${esc(label)}</label>
    <div class="demo-response" id="demo-response-${key}">
      <div class="demo-message">
        <p class="demo-caption">${c.incoming}</p>
        <p class="demo-quotation">${esc(message)}</p>
      </div>
      <dl class="demo-handoff">
        <div><dt>${c.owner}</dt><dd>${esc(owner)}</dd></div>
        <div><dt>${c.next}</dt><dd>${esc(next)}</dd></div>
      </dl>
    </div>`).join('');
  return `<section class="service-demo" id="service-demo" aria-labelledby="demo-heading">
    <div class="wrap demo-layout">
      <div class="demo-intro">
        <p class="eyebrow">${c.service}</p>
        <h2 id="demo-heading">${c.heading}</h2>
        <p class="deck">${c.intro}</p>
        <a class="text-link" href="${href(lang, 'lead-management')}">${c.action} <span aria-hidden="true">→</span></a>
      </div>
      <fieldset class="demo-preview">
        <legend>${c.choose}</legend>${scenarios}
      </fieldset>
    </div>
  </section>`;
}
