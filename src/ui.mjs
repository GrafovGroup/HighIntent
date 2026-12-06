import { href } from './routes.mjs';
export const esc = (value) =>
  String(value).replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  );
// Editorial paragraphs may link a phrase to a site route with [label](route-id).
export function linkedCopy(lang, text) {
  return esc(text).replace(/\[([^\]\n]+)\]\(([a-z0-9-]+)\)/g,
    (_, label, id) => `<a href="${esc(href(lang, id))}">${label}</a>`);
}
export function wordmarkLetters(name) {
  return esc(name).replace(/(^|\s)(\p{L})/gu, '$1<span class="wordmark-initial">$2</span>');
}
export const menuIcon =
  '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M3 7h18"/><path d="M3 12h18"/><path d="M3 17h18"/></svg>';
export const chatLabels = { en: 'Let’s chat', fr: 'Parlons-en' };
export const cta = (
  lang,
  label = chatLabels[lang],
  destination = href(lang, 'contact') + '#consultation',
) =>
  `<a class="button" data-consultation-cta href="${esc(destination)}">${esc(label)}</a>`;
export const detailsList = (lang, rows) =>
  `<div class="link-list">${rows.map(([id, title, desc]) => `<a href="${href(lang, id)}"><h3>${esc(title)}</h3><p>${esc(desc)}</p></a>`).join('')}</div>`;
