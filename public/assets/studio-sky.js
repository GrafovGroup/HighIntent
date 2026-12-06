// Soft points of light sit at different depths behind the studio artwork.
// The scene is static until a visitor moves their pointer.
const canvas = document.querySelector('.hero-stars');
const hero = canvas.closest('.studio-hero');
const context = canvas.getContext('2d');
const motion = matchMedia('(prefers-reduced-motion: no-preference) and (pointer: fine)');

if (context) {
  let seed = 4201;
  function random() {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  }
  const points = Array.from({ length: 145 }, () => ({
    x: random(), y: random(), depth: random(), brightness: random(),
  }));
  let offsetX = 0, offsetY = 0, frame = 0;
  function paint() {
    frame = 0;
    const width = canvas.clientWidth, height = canvas.clientHeight;
    if (!width || !height) return;
    const ratio = Math.min(devicePixelRatio, 2);
    const pixelsX = Math.round(width * ratio), pixelsY = Math.round(height * ratio);
    if (canvas.width !== pixelsX || canvas.height !== pixelsY) {
      canvas.width = pixelsX;
      canvas.height = pixelsY;
    }
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    context.clearRect(0, 0, width, height);
    const count = Math.min(points.length, Math.round(width / 9) + 15);
    for (const point of points.slice(0, count)) {
      const x = point.x * width + offsetX * point.depth;
      const y = point.y * height + offsetY * point.depth;
      const radius = .65 + 7 * point.depth ** 4;
      const distance = Math.hypot((point.x - .5) * 1.5, point.y - .44);
      const opacity = (.22 + point.brightness * .64) * Math.max(.09, 1 - distance);
      const glow = context.createRadialGradient(x, y, 0, x, y, radius * 2.4);
      glow.addColorStop(0, `rgba(231,236,255,${opacity})`);
      glow.addColorStop(.18, `rgba(208,220,246,${opacity * .62})`);
      glow.addColorStop(.48, `rgba(166,184,220,${opacity * .16})`);
      glow.addColorStop(1, 'rgba(166,184,220,0)');
      context.fillStyle = glow;
      context.fillRect(x - radius * 2.4, y - radius * 2.4, radius * 4.8, radius * 4.8);
    }
  }
  function queuePaint() {
    if (!frame) frame = requestAnimationFrame(paint);
  }
  function recenter() { offsetX = 0; offsetY = 0; queuePaint(); }
  hero.addEventListener('pointermove', event => {
    if (!motion.matches || event.pointerType === 'touch') return;
    const bounds = hero.getBoundingClientRect();
    offsetX = ((event.clientX - bounds.left) / bounds.width - .5) * 18;
    offsetY = ((event.clientY - bounds.top) / bounds.height - .5) * 14;
    queuePaint();
  }, { passive: true });
  hero.addEventListener('pointerleave', recenter);
  motion.addEventListener('change', recenter);
  new ResizeObserver(queuePaint).observe(hero);
  paint();
}
