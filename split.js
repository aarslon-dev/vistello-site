// Dark/light comparison: drag (or use the arrow keys) to show more of either side.
(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('.mode-split').forEach(fig => {
    const r = fig.querySelector('.ms-range');
    if (!r) return;
    let touched = false;
    const set = v => fig.style.setProperty('--pos', v + '%');
    r.addEventListener('input', () => { touched = true; set(r.value); });
    set(r.value);
    if (reduced || !('IntersectionObserver' in window)) return;
    // one gentle hint the first time it comes into view, so people see it moves
    const io = new IntersectionObserver(es => {
      if (!es.some(e => e.isIntersecting)) return;
      io.disconnect();
      const keys = [[0, 50], [700, 68], [1500, 32], [2200, 50]], t0 = performance.now() + 400;
      const step = now => {
        if (touched) return;
        const t = now - t0;
        if (t < 0) return requestAnimationFrame(step);
        let i = keys.findIndex(k => k[0] > t);
        if (i === -1) { set(50); r.value = 50; return; }
        const [ta, va] = keys[i - 1], [tb, vb] = keys[i], f = (t - ta) / (tb - ta), e = f < .5 ? 2 * f * f : 1 - Math.pow(-2 * f + 2, 2) / 2;
        const v = va + (vb - va) * e; set(v); r.value = Math.round(v);
        requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }, { threshold: 0.6 });
    io.observe(fig);
  });
})();
