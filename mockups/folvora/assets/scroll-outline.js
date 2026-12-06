const wordmark = document.querySelector('.folio-wordmark');
const footerMark = document.querySelector('.foot-wordmark');
const header = document.querySelector('.site-header');
const headings = Array.from(document.querySelectorAll('main h1, main h2'), element => ({
  element,
  start: 0,
  end: 0,
}));
const motion = matchMedia('screen and (prefers-reduced-motion: no-preference) and (forced-colors: none)');
const animateMarks = wordmark && footerMark;

if (headings.length && 'ResizeObserver' in window && CSS.supports('-webkit-text-stroke', '1px white')) {
  let frame = 0;
  let outlineDistance = 1;
  let footerStart = 0;
  let footerEnd = 1;

  function setProgress(element, value) {
    const progress = Math.max(0, Math.min(1, value)).toFixed(3);
    if (element.style.getPropertyValue('--outline-progress') !== progress)
      element.style.setProperty('--outline-progress', progress);
  }

  function render() {
    frame = 0;
    const y = Math.max(0, window.scrollY);
    if (animateMarks) {
      setProgress(wordmark, y / outlineDistance);
      setProgress(footerMark, (y - footerStart) / (footerEnd - footerStart));
    }
    for (const heading of headings) {
      const distance = heading.end - heading.start;
      setProgress(heading.element, distance > 0 ? (y - heading.start) / distance : 0);
    }
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(render);
  }

  function measure() {
    if (!motion.matches) return;
    const y = window.scrollY;
    const height = window.innerHeight;
    const headerHeight = header?.offsetHeight ?? 0;
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - height);
    if (animateMarks) {
      const markBox = wordmark.getBoundingClientRect();
      const gapAboveMark = markBox.top + y - headerHeight;
      // Finish the two-stage reveal while the lower half of the mark is still visible.
      outlineDistance = Math.max(1, gapAboveMark + markBox.height * .5);
      const footerTop = footerMark.getBoundingClientRect().top + y;
      footerStart = Math.max(0, footerTop - height);
      footerEnd = Math.max(footerStart + 1, Math.min(footerTop - height * .45, maxScroll - 8));
    }
    for (const heading of headings) {
      const box = heading.element.getBoundingClientRect();
      const top = box.top + y;
      // Most of the title should still be visible when its outline is complete.
      const clearOfHeader = top - headerHeight - 8;
      const lastVisible = clearOfHeader + Math.min(box.height * .4, height * .08);
      const lastScroll = Math.max(0, Math.min(lastVisible, maxScroll));
      const entry = Math.max(0, Math.min(top - height * .66, lastScroll - height * .37));
      const travel = Math.min(height * .5, lastScroll - entry);
      // Reserve room for a gradual fade; a short page ending at the viewport edge
      // has to share its existing travel between the solid hold and the fade.
      const fadeDistance = Math.min(height * .37, Math.max(0, clearOfHeader), maxScroll);
      const extra = travel - fadeDistance;
      const hold = extra > 1 ? Math.min(travel * .18, extra * .6) : travel * .12;
      heading.start = entry + hold;
      heading.end = entry + travel;
    }
    schedule();
  }

  const layoutObserver = new ResizeObserver(measure);

  function configure() {
    if (motion.matches) {
      for (const { element } of headings) element.dataset.scrollOutline = '';
      if (animateMarks) {
        wordmark.dataset.scrollOutline = '';
        footerMark.dataset.scrollOutline = '';
      }
      measure();
      layoutObserver.observe(document.body);
      window.addEventListener('scroll', schedule, { passive: true });
      window.addEventListener('resize', measure);
      window.addEventListener('pageshow', measure);
    } else {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', measure);
      window.removeEventListener('pageshow', measure);
      layoutObserver.disconnect();
      cancelAnimationFrame(frame);
      frame = 0;
      for (const { element } of headings) {
        delete element.dataset.scrollOutline;
        element.style.removeProperty('--outline-progress');
      }
      if (animateMarks) {
        for (const mark of [wordmark, footerMark]) {
          delete mark.dataset.scrollOutline;
          mark.style.removeProperty('--outline-progress');
        }
      }
    }
  }

  configure();
  motion.addEventListener('change', configure);
  document.fonts?.ready.then(measure);
}
