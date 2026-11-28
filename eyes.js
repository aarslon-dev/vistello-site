// "Every look means something": step through the moments on their own until someone picks one.
(() => {
  const box = document.querySelector('.mood-controls');
  if (!box) return;
  const buttons = [...box.querySelectorAll('[data-mood]')];
  const STEP = 2400;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let visible = false, stopped = false, timer = null;
  const paused = () => reduced.matches || document.body.classList.contains('motion-paused') || document.hidden;
  const stop = () => { clearTimeout(timer); timer = null; box.classList.remove('cycling'); };
  const schedule = () => {
    stop();
    if (stopped || !visible || paused()) return;
    box.classList.add('cycling');
    timer = setTimeout(() => {
      const i = buttons.findIndex(b => b.getAttribute('aria-pressed') === 'true');
      buttons[(i + 1) % buttons.length].click();
      schedule();
    }, STEP);
  };
  // a real tap or keypress hands control to the visitor for good
  box.addEventListener('click', e => { if (e.isTrusted) { stopped = true; stop(); } });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(es => { visible = es[0].isIntersecting; schedule(); }, { threshold: 0.4 })
      .observe(document.querySelector('.eyes-demo') || box);
  }
  new MutationObserver(schedule).observe(document.body, { attributes: true, attributeFilter: ['class'] });
  document.addEventListener('visibilitychange', schedule);
  if (reduced.addEventListener) reduced.addEventListener('change', schedule);
})();
