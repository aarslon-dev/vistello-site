// Recorded clips: load when near the screen, play only while visible.
// Respects "reduce motion" and the page's Pause motion button (the poster frame stays).
(() => {
  const clips = [...document.querySelectorAll('video.clip')];
  if (!clips.length) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const paused = () => reduced.matches || document.body.classList.contains('motion-paused');
  const seen = new Set();
  const load = v => {
    if (v.dataset.loaded) return;
    v.querySelectorAll('source[data-src]').forEach(s => { s.src = s.dataset.src; });
    v.dataset.loaded = '1';
    v.load();
  };
  const sync = v => {
    if (seen.has(v) && !paused()) { load(v); const p = v.play(); if (p) p.catch(() => {}); }
    else if (!v.paused) v.pause();
  };
  if (!('IntersectionObserver' in window)) { clips.forEach(v => { seen.add(v); sync(v); }); return; }
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) seen.add(e.target); else seen.delete(e.target);
    sync(e.target);
  }), { rootMargin: '150px 0px' });
  clips.forEach(v => io.observe(v));
  const all = () => clips.forEach(sync);
  new MutationObserver(all).observe(document.body, { attributes: true, attributeFilter: ['class'] });
  if (reduced.addEventListener) reduced.addEventListener('change', all);
  document.addEventListener('visibilitychange', () => document.hidden ? clips.forEach(v => v.pause()) : all());
})();
