// "What would you put on yours?": once its menu reaches the top it stays pinned as a slim bar
// while the cards stack, lights up the card in view, and leaves with the last card.
(() => {
  const sec = document.querySelector('.feature-flow .feature-nav');
  const nav = sec && sec.querySelector('nav');
  if (!nav) return;
  const links = [...nav.querySelectorAll('a[href^="#"]')];
  const panels = links.map(a => document.getElementById(a.getAttribute('href').slice(1)));
  let current = null, ticking = false, full = 0;
  const topOf = () => parseFloat(getComputedStyle(sec).top) || 0;
  const setStuck = on => {
    if (on === sec.classList.contains('is-stuck')) return;
    if (on) { full = sec.offsetHeight; sec.classList.add('is-stuck'); sec.style.marginBottom = (full - sec.offsetHeight) + 'px'; }
    else { sec.classList.remove('is-stuck'); sec.style.marginBottom = ''; nav.scrollLeft = 0; }
  };
  const update = () => {
    ticking = false;
    // stuck once its own place has reached the pin line under the header
    const r = sec.getBoundingClientRect();
    setStuck(r.top <= topOf() + 0.5);
    let active = null;
    if (sec.classList.contains('is-stuck')) {
      const line = Math.max(sec.getBoundingClientRect().bottom + 60, innerHeight * 0.45);
      panels.forEach((p, i) => { if (p && p.getBoundingClientRect().top <= line) active = links[i]; });
    }
    if (active !== current) {
      links.forEach(a => a === active ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
      current = active;
      if (active && nav.scrollWidth > nav.clientWidth) nav.scrollTo({ left: active.offsetLeft - (nav.clientWidth - active.offsetWidth) / 2, behavior: 'smooth' });
    }
  };
  const req = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  addEventListener('scroll', req, { passive: true });
  addEventListener('resize', () => { setStuck(false); req(); });
  update();
})();
