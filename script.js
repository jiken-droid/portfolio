// CURSOR
const ring = document.getElementById('cursorRing');
const dot = document.getElementById('cursorDot');
let mx = 0, my = 0, rx = 0, ry = 0;
document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY });
(function loop() {
  rx += (mx - rx) * .15;
  ry += (my - ry) * .15;
  dot.style.left = mx + 'px';
  dot.style.top = my + 'px';
  ring.style.left = rx + 'px';
  ring.style.top = ry + 'px';
  requestAnimationFrame(loop);
})();

// SCROLL PROGRESS
window.addEventListener('scroll', () => {
  document.getElementById('scrollProgress').style.transform =
    `scaleX(${window.scrollY / (document.body.scrollHeight - window.innerHeight)})`;
});

// REVEAL
document.querySelectorAll('.reveal').forEach(r =>
  new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) e.target.classList.add('visible');
  }), { threshold: .08 }).observe(r)
);

// SKILL BARS
new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting)
    e.target.querySelectorAll('.skill-bar-fill').forEach(b => b.style.width = b.dataset.width + '%');
}), { threshold: .3 }).observe(document.getElementById('skillsList'));

// HAMBURGER
const hb = document.getElementById('hamburger');
const mn = document.getElementById('mobileNav');
hb.addEventListener('click', () => { hb.classList.toggle('open'); mn.classList.toggle('open'); });
document.querySelectorAll('.mob-link').forEach(l =>
  l.addEventListener('click', () => { hb.classList.remove('open'); mn.classList.remove('open'); })
);
