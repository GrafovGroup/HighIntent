import { config } from '../../src/config.mjs';
import { inquiryForm } from '../../src/inquiry.mjs';
import { esc } from '../../src/ui.mjs';

export const talkCopy = {
  en: {
    title: 'Let’s talk.',
    intro: 'What do you want your brand to be known for? Tell us what you’re building and who you want to reach.',
    prompts: [
      ['A place to start', 'Share a link to your website, a market you want to enter or a launch date you have in mind.'],
      ['After you send it', 'We’ll read your message and reply by email about your project and where we can help.'],
    ],
    direct: 'Prefer email?',
  },
  fr: {
    title: 'Parlons-en.',
    intro: 'Qu’aimeriez-vous que vos clients retiennent de votre marque? Parlez-nous de ce que vous préparez et du marché que vous visez.',
    prompts: [
      ['Par où commencer?', 'Un lien vers votre site, un marché à explorer ou une date de lancement nous donne un premier repère.'],
      ['Après votre envoi', 'Nous lirons votre message et vous répondrons par courriel pour discuter de votre projet et de ce que nous pouvons y apporter.'],
    ],
    direct: 'Vous préférez le courriel?',
  },
};

export function talkSection(lang, { page = 'home' } = {}) {
  const copy = talkCopy[lang];
  const home = page === 'home';
  const heading = home ? 'h2' : 'h1';
  return `<section class="talk-section" id="consultation" tabindex="-1" aria-labelledby="invite-title">
    <picture class="talk-scene">
      <source media="(max-width: 46rem)" srcset="/images/folvora/lightwell-mobile.webp">
      <img src="/images/folvora/lightwell.webp" width="1672" height="941" alt="" decoding="async"${home ? ' loading="lazy"' : ''}>
    </picture>
    <div class="talk-layout">
      <header class="talk-intro"><${heading} id="invite-title">${esc(copy.title)}</${heading}>
        <p>${esc(copy.intro)}</p>
      </header>
      <div class="talk-panel">
        <div class="talk-signature" id="brand-signature" aria-hidden="true" data-motion-src="/brand/wordmark-to-bubble.svg">
          <img src="/brand/bubble.svg?v=flat" width="64" height="64" alt="">
        </div>
        <script type="module" src="/assets/folvora/brand-signature.js"></script>
        ${inquiryForm(lang, { page, compact: true })}
      </div>
      <div class="talk-aside">
        <dl class="talk-prompts">${copy.prompts.map(([title, text]) => `<div><dt>${esc(title)}</dt><dd>${esc(text)}</dd></div>`).join('')}</dl>
        <div class="talk-direct"><span>${esc(copy.direct)}</span>
          <a href="mailto:${esc(config.email)}">${esc(config.email)}</a>
        </div>
      </div>
    </div>
  </section>`;
}
