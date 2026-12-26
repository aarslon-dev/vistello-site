/* Quick look menu (like the four-square button on Vistello itself) and click-to-enlarge for screens and clips. */
(function () {
  var PAGES = [
    { id: "weather", name: "Weather", href: "/weather/", icon: "weather" },
    { id: "transit", name: "Transit", href: "/transit/", icon: "subway" },
    { id: "flights", name: "Flights overhead", href: "/flights/", icon: "flights" },
    { id: "tides", name: "Tides", href: "/tides/", icon: "tide" },
    { id: "agents", name: "AI agents", href: "/agents/", icon: "agents" },
    { id: "cameras", name: "Cameras & doorbell", href: "/cameras/", icon: "cameras" },
    { id: "outdoors", name: "Outdoors", href: "/outdoors/", icon: "surf" },
    { id: "puzzles", name: "Daily puzzles", href: "/#games", icon: "puzzle-games", soon: true }
  ];
  var COMPARE = [
    { name: "Vistello vs Avioframe", note: "Flight displays", href: "/vs/avioframe/", icon: "flights" },
    { name: "Vistello vs Tidbyt", note: "A Tidbyt alternative", href: "/vs/tidbyt/", icon: "weather" },
    { name: "Vistello vs LEDABLE", note: "LED pixel displays", href: "/vs/ledable/", icon: "subway" },
    { name: "Vistello vs SlashVibe", note: "AI agent gadgets", href: "/vs/slashvibe/", icon: "agents" },
    { name: "Vistello vs Harness Pro", note: "AI agent screens", href: "/vs/harness-pro/", icon: "agents" }
  ];
  var css = "" +
    ".ql-row{display:flex;align-items:center;gap:12px;padding-top:22px}.ql-row+.fp-crumbs{padding-top:14px}.ql-row span{font:bold 11px/1.4 'Courier New',monospace;letter-spacing:.12em;color:#23483e;cursor:pointer}" +
    ".ql-btn{width:46px;height:46px;border-radius:12px;border:1.5px solid #c4dec7;background:#fff;display:grid;place-items:center;padding:0;cursor:pointer;flex-shrink:0}" +
    ".ql-btn:hover{border-color:#23483e}.ql-btn i{display:grid;grid-template-columns:8px 8px;gap:4px}.ql-btn b{width:8px;height:8px;border-radius:2px;background:#23483e;display:block}" +
    ".ql-veil,.lb-veil{position:fixed;inset:0;z-index:1000;background:rgba(18,30,26,.35);display:flex;align-items:flex-start;justify-content:center;padding:96px max(16px,env(safe-area-inset-left,0px)) 24px}.ql-veil{display:block;padding:0}" +
    ".ql-veil[hidden],.lb-veil[hidden]{display:none}" +
    ".ql-panel{position:absolute;background:#fafcf9;border-radius:20px;padding:22px 22px 18px;width:min(720px,calc(100vw - 32px));box-shadow:0 24px 60px rgba(0,0,0,.25)}" +
    ".ql-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;font:bold 12px/1.4 'Courier New',monospace;letter-spacing:.12em;color:#23483e}" +
    ".ql-x{border:0;background:none;font-size:28px;line-height:1;color:#23483e;width:44px;height:44px;cursor:pointer}" +
    ".ql-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}" +
    ".ql-tile{display:flex;flex-direction:column;align-items:center;gap:8px;padding:14px 8px 12px;border-radius:14px;border:1.5px solid #dbe8dd;background:#fff;text-align:center;font-size:.92rem;color:#192521;min-width:0}" +
    "a.ql-tile:hover{border-color:#23483e;transform:translateY(-2px)}a.ql-tile{transition:transform .15s,border-color .15s}" +
    ".ql-tile img{width:64px;height:64px}.ql-tile.here{border-color:#23483e;background:#eef5ef}" +
    ".ql-tile.soon{opacity:.55;cursor:default}.ql-tile.soon img{filter:grayscale(1)}" +
    ".ql-tile.soonlink{opacity:.55}.ql-tile.soonlink img{filter:grayscale(1)}" +
    ".ql-tile small{font:10px/1.3 'Courier New',monospace;letter-spacing:.08em;text-transform:uppercase;color:#6a7a71}" +
    ".ql-sub{font:bold 11px/1.4 'Courier New',monospace;letter-spacing:.12em;color:#5d6d64;margin:16px 0 8px}" +
    ".ql-cmps{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}" +
    ".ql-cmp{display:flex;align-items:center;gap:12px;padding:10px 12px;border-radius:14px;border:1.5px solid #dbe8dd;background:#fff;color:#192521;min-width:0;transition:transform .15s,border-color .15s}" +
    ".ql-cmp:hover{border-color:#23483e;transform:translateY(-2px)}.ql-cmp.here{border-color:#23483e;background:#eef5ef}" +
    ".ql-cmp b{flex-shrink:0;width:48px;height:48px;position:relative;display:grid;place-items:center}.ql-cmp b img{width:44px;height:44px}.ql-cmp b i{position:absolute;right:-6px;bottom:-4px;background:#23483e;color:#fff;border-radius:7px;padding:2px 5px;font:bold 10px/1.2 'Courier New',monospace;font-style:normal;letter-spacing:.06em}" +
    ".ql-cmp span{display:flex;flex-direction:column;font-size:.92rem;font-weight:600;min-width:0}.ql-cmp small{font-weight:400;font-size:.8rem;color:#6a7a71}" +
    "@media (max-width:560px){.ql-cmps{grid-template-columns:1fr}}" +
    ".ql-home{display:block;text-align:center;margin-top:14px;font-size:.9rem;text-decoration:underline;text-underline-offset:4px;color:#23483e}" +
    "@media (max-width:560px){.ql-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.ql-btn{width:42px;height:42px}.ql-row{padding-top:16px}}" +
    ".zoomable{cursor:zoom-in}" +
    ".lb-veil{align-items:center;padding:24px max(16px,env(safe-area-inset-left,0px));background:rgba(10,18,16,.86);flex-direction:column;gap:12px;cursor:zoom-out}" +
    ".lb-media{max-width:96vw;max-height:82vh;height:auto;border-radius:12px;box-shadow:0 20px 60px rgba(0,0,0,.4);background:#0b1a1f;object-fit:contain}" +
    ".lb-cap{color:#eef5ef;font-size:.95rem;text-align:center;max-width:60em}" +
    ".lb-x{position:fixed;top:max(12px,env(safe-area-inset-top,0px));right:max(12px,env(safe-area-inset-right,0px));border:0;background:rgba(255,255,255,.15);color:#fff;font-size:28px;width:48px;height:48px;border-radius:50%;cursor:pointer}";
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  function here() { var p = location.pathname; for (var i = 0; i < PAGES.length; i++) if (PAGES[i].href && p.indexOf(PAGES[i].href) === 0) return PAGES[i].id; return null; }

  /* ---- Quick look */
  var crumbs = document.querySelector(".fp-crumbs"), main = document.querySelector("main");
  var anchor = crumbs || (main && main.firstElementChild);
  if (anchor) {
    var row = document.createElement("div"); row.className = "wrap ql-row";
    var btn = document.createElement("button"); btn.type = "button"; btn.className = "ql-btn";
    btn.setAttribute("aria-label", "Quick look: every feature page"); btn.setAttribute("aria-expanded", "false");
    btn.innerHTML = "<i><b></b><b></b><b></b><b></b></i>";
    var lab = document.createElement("span"); lab.textContent = "QUICK LOOK"; lab.setAttribute("aria-hidden", "true");
    row.appendChild(btn); row.appendChild(lab); anchor.parentNode.insertBefore(row, anchor);
    var veil = document.createElement("div"); veil.className = "ql-veil"; veil.hidden = true;
    var cur = here(), tiles = "";
    PAGES.forEach(function (p) {
      var img = '<img src="/assets/quick/' + p.icon + '.webp" alt="" width="64" height="64">';
      if (p.href && p.soon) tiles += '<a class="ql-tile soonlink" href="' + p.href + '">' + img + "<span>" + p.name + "</span><small>Coming soon</small></a>";
      else if (p.href) tiles += '<a class="ql-tile' + (p.id === cur ? " here" : "") + '" href="' + p.href + '">' + img + "<span>" + p.name + "</span></a>";
      else tiles += '<div class="ql-tile soon" aria-disabled="true">' + img + "<span>" + p.name + "</span><small>Coming soon</small></div>";
    });
    var cmp = "";
    COMPARE.forEach(function (c) { cmp += '<a class="ql-cmp' + (location.pathname.indexOf(c.href) === 0 ? " here" : "") + '" href="' + c.href + '"><b><img src="/assets/quick/' + c.icon + '.webp" alt="" width="40" height="40"><i>VS</i></b><span>' + c.name + '<small>' + c.note + '</small></span></a>'; });
    veil.innerHTML = '<div class="ql-panel" role="dialog" aria-modal="true" aria-label="Quick look"><div class="ql-head"><span>QUICK LOOK</span><button type="button" class="ql-x" aria-label="Close">×</button></div><div class="ql-grid">' + tiles + '</div><div class="ql-sub">COMPARE</div><div class="ql-cmps">' + cmp + '</div><a class="ql-home" href="/">Back to the Vistello home page</a></div>';
    document.body.appendChild(veil);
    var panel = veil.querySelector(".ql-panel");
    var place = function () { var r = btn.getBoundingClientRect(), pw = panel.offsetWidth, ph = panel.offsetHeight;
      var x = Math.max(16, Math.min(r.left, window.innerWidth - pw - 16)), y = r.bottom + 10;
      if (y + ph > window.innerHeight - 16) y = Math.max(16, window.innerHeight - ph - 16);
      panel.style.left = x + "px"; panel.style.top = y + "px"; };
    var open = function () { veil.hidden = false; place(); btn.setAttribute("aria-expanded", "true"); var f = veil.querySelector("a.ql-tile"); if (f) f.focus(); };
    window.addEventListener("resize", function () { if (!veil.hidden) place(); });
    lab.addEventListener("click", function () { veil.hidden ? open() : close(); });
    var close = function () { veil.hidden = true; btn.setAttribute("aria-expanded", "false"); btn.focus(); };
    btn.addEventListener("click", function () { veil.hidden ? open() : close(); });
    veil.addEventListener("click", function (e) { if (e.target === veil || e.target.closest(".ql-x")) close(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !veil.hidden) close(); });
  }

  /* ---- Click to enlarge */
  var SKIP = ".mode-split,.place,.mini-window,.hero-art,.ql-veil,.lb-veil,.wordmark,.site-footer";
  var PICK = "video.clip,.fp-feat figure video,.fp-feat figure img,.fp-screen video,.stack-art img,.style-preview img,.home-notice img";
  function zoomable(el) { return el && el.matches && el.matches(PICK) && !el.closest(SKIP); }
  document.querySelectorAll(PICK).forEach(function (el) { if (zoomable(el)) el.classList.add("zoomable"); });
  var lb = document.createElement("div"); lb.className = "lb-veil"; lb.hidden = true;
  lb.setAttribute("role", "dialog"); lb.setAttribute("aria-modal", "true"); lb.setAttribute("aria-label", "Enlarged view");
  document.body.appendChild(lb);
  function srcOf(v) {
    if (v.currentSrc) return v.currentSrc;
    var s = v.querySelectorAll("source");
    for (var i = 0; i < s.length; i++) { var u = s[i].getAttribute("src") || s[i].getAttribute("data-src"); if (u && /\.mp4/.test(u)) return u; }
    return s.length ? (s[0].getAttribute("src") || s[0].getAttribute("data-src")) : "";
  }
  function caption(el) {
    var art = el.closest("article"), h = art && art.querySelector("h3"), loc = art && art.querySelector(".fp-loc");
    if (h) return h.textContent + (loc ? " · " + loc.textContent : "");
    var fig = el.closest("figure"), fc = fig && fig.querySelector("figcaption");
    if (fc) return fc.textContent;
    return el.getAttribute("aria-label") || el.getAttribute("alt") || "";
  }
  var lastFocus = null;
  function show(el) {
    lastFocus = document.activeElement;
    var m;
    if (el.tagName === "VIDEO") {
      m = document.createElement("video"); m.muted = true; m.loop = true; m.autoplay = true; m.playsInline = true;
      m.setAttribute("playsinline", ""); m.setAttribute("muted", ""); if (el.poster) m.poster = el.poster;
      m.src = srcOf(el); if (el.currentTime) { try { m.currentTime = el.currentTime; } catch (e) {} }
    } else { m = document.createElement("img"); m.src = el.currentSrc || el.src; m.alt = el.alt || ""; }
    m.className = "lb-media";
    var iw = el.videoWidth || el.naturalWidth || el.offsetWidth, ih = el.videoHeight || el.naturalHeight || el.offsetHeight;
    if (iw && ih) { var ar = iw / ih, maxW = Math.min(window.innerWidth * 0.96, window.innerHeight * 0.82 * ar, Math.max(iw * 2, 720));
      m.style.width = Math.round(maxW) + "px"; m.style.aspectRatio = iw + " / " + ih; }
    var cap = caption(el);
    lb.innerHTML = '<button type="button" class="lb-x" aria-label="Close">×</button>';
    lb.appendChild(m);
    if (cap) { var c = document.createElement("div"); c.className = "lb-cap"; c.textContent = cap; lb.appendChild(c); }
    lb.hidden = false; document.documentElement.style.overflow = "hidden";
    if (m.play) { var p = m.play(); if (p && p.catch) p.catch(function () {}); }
    lb.querySelector(".lb-x").focus();
  }
  function hide() { lb.hidden = true; lb.innerHTML = ""; document.documentElement.style.overflow = ""; if (lastFocus && lastFocus.focus) lastFocus.focus(); }
  document.addEventListener("click", function (e) {
    if (!lb.hidden) { hide(); return; }
    var t = e.target, el = t.closest && (t.closest(PICK) || (t.closest(".fp-feat figure") && t.closest(".fp-feat figure").querySelector("video,img")));
    if (el && zoomable(el)) { e.preventDefault(); show(el); }
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !lb.hidden) hide(); });
})();
