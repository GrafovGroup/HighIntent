// Start with two rows of selected work. All projects are visible without JavaScript.
const grid = document.getElementById('brand-cards');
if (grid && grid.children.length > 6) {
  const rest = [...grid.children].slice(6);
  const french = document.documentElement.lang.startsWith('fr');
  const show = french ? `Voir les ${grid.children.length} projets` : `View all ${grid.children.length} projects`;
  const hide = french ? 'Afficher moins de projets' : 'Show fewer projects';
  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'folio-gallery-toggle';
  toggle.setAttribute('aria-controls', grid.id);

  function setExpanded(expanded) {
    for (const item of rest) item.hidden = !expanded;
    toggle.setAttribute('aria-expanded', String(expanded));
    toggle.textContent = expanded ? hide : show;
  }
  setExpanded(false);
  grid.after(toggle);
  toggle.addEventListener('click', () => {
    const expand = toggle.getAttribute('aria-expanded') === 'false';
    setExpanded(expand);
    if (expand) rest[0].querySelector('a')?.focus();
    else toggle.focus();
  });
}
