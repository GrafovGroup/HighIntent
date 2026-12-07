const signature = document.querySelector('.talk-signature');
const motion = matchMedia('screen and (prefers-reduced-motion: no-preference) and (forced-colors: none)');

if (signature && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(([entry]) => {
    if (entry.intersectionRatio < .6 || !motion.matches) return;
    observer.disconnect();
    motion.removeEventListener('change', observe);
    const artwork = new Image();
    artwork.alt = '';
    artwork.className = 'signature-motion';
    artwork.onload = () => signature.append(artwork);
    artwork.src = signature.dataset.motionSrc;
  }, { threshold: .6 });

  function observe() {
    if (motion.matches) observer.observe(signature);
    else observer.disconnect();
  }
  motion.addEventListener('change', observe);
  observe();
}
