/* "More from ImaginaDev": on a computer, a click on a game opens a card with a QR code to scan with an iPhone; on a phone, the link goes straight to the App Store. */
(function () {
  var phone = function () { return window.matchMedia("(pointer: coarse)").matches || window.innerWidth < 760; };
  var veil;
  function esc(t) { var d = document.createElement("div"); d.textContent = t; return d.innerHTML; }
  function close() { if (veil) { veil.hidden = true; document.removeEventListener("keydown", onKey); } }
  function onKey(e) { if (e.key === "Escape") close(); }
  function open(a) {
    if (!veil) {
      veil = document.createElement("div");
      veil.className = "gq-veil";
      veil.addEventListener("click", function (e) { if (e.target === veil || e.target.closest(".gq-x")) close(); });
      document.body.appendChild(veil);
    }
    var d = a.dataset;
    veil.innerHTML = '<div class="gq-card" role="dialog" aria-modal="true" aria-label="' + esc(d.name) + ' on the App Store">' +
      '<button class="gq-x" type="button" aria-label="Close">×</button>' +
      '<div class="gq-head"><img src="' + d.icon + '" width="64" height="64" alt=""><div><b>' + esc(d.name) + '</b><span>' + esc(d.kind) + ' · ' + esc(d.dev) + '</span></div></div>' +
      '<p>' + esc(d.line) + '</p>' +
      '<img class="gq-qr" src="' + d.qr + '" width="200" height="200" alt="QR code for ' + esc(d.name) + ' on the App Store">' +
      '<p class="gq-scan">Scan with your iPhone camera to get it free.</p>' +
      '<a class="gq-btn" href="' + a.href + '" target="_blank" rel="noopener">Open in the App Store</a></div>';
    veil.hidden = false;
    document.addEventListener("keydown", onKey);
    veil.querySelector(".gq-x").focus();
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest(".games .game");
    if (!a || phone() || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    open(a);
  });
})();
