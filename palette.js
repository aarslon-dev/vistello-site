// "Same companion. A different mood.": a small note glides to the chosen palette and says what it is.
(() => {
  const box = document.querySelector('.style-controls');
  const tip = box && box.querySelector('.palette-tip');
  if (!tip) return;
  const text = tip.querySelector('.tip-text');
  const notes = {
    vistello: 'Vistello, in light mode. The palette a new Vistello starts with.',
    light: 'Paper, in light mode. Change it any time; only the colors change.',
    dark: 'Terminal, in dark mode. Every palette has a light and a dark version.',
    more: 'Also in Settings: Frost, Sage and High contrast, each in light and dark.'
  };
  const more = box.querySelector('[data-more]');
  let target = box.querySelector('[data-style][aria-pressed="true"]');
  const place = () => {
    if (!target) return;
    const c = target.offsetLeft + target.offsetWidth / 2;
    const w = tip.offsetWidth, max = box.clientWidth - w;
    const left = Math.max(0, Math.min(max, c - w / 2));
    tip.style.transform = `translate(${left}px, ${target.offsetTop + target.offsetHeight + 12}px)`;
    tip.style.setProperty('--arrow', `${Math.max(16, Math.min(w - 16, c - left))}px`);
  };
  const show = (btn, key) => {
    target = btn;
    tip.classList.toggle('on-dark', key === 'dark');
    if (text.textContent !== notes[key]) {
      tip.classList.add('swap');
      setTimeout(() => { text.textContent = notes[key]; tip.classList.remove('swap'); place(); }, 160);
    }
    place();
  };
  box.querySelectorAll('[data-style]').forEach(b => b.addEventListener('click', () => {
    more.setAttribute('aria-pressed', 'false');
    show(b, b.dataset.style);
  }));
  more.addEventListener('click', () => {
    more.setAttribute('aria-pressed', 'true');
    show(more, 'more');
  });
  addEventListener('resize', place);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(place);
  requestAnimationFrame(place);
})();
