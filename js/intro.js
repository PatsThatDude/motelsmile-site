/* Motel Smile: band close-up intro (test). Opens tight on the band like a classic band homepage,
   then pulls back to the full roof on "Step onto the roof", scroll/swipe/keys, or a 20 s countdown on the button.
   Returning visitors skip it (localStorage ms-intro-seen); ?intro forces it; the Motel Smile logo (top left) replays it. */
(() => {
  const st = document.getElementById("stage"), play = document.getElementById("play");
  if (!st || !play) return;
  const q = new URLSearchParams(location.search);
  if (q.has("nointro")) return;
  let seen = false;
  // shows on every visit (Pat, 2026-11-25); the old once-per-browser skip is off
  const force = q.has("intro");

  const css = `
  body.ms-in #stage>:not(#play):not(.ph-ext):not(.sky){opacity:0!important;pointer-events:none!important;transition:opacity .5s}
  body.ms-in #pill-listen,body.ms-in #tags,body.ms-in #play .pill,body.ms-in .bn-tag,body.ms-in #jar-help{opacity:0!important;pointer-events:none!important;transition:opacity .5s}
  body.ms-out #stage>:not(#play):not(.ph-ext):not(.sky){transition:opacity .9s .9s}
  #stage{transform-origin:0 0}
  html.ms-lock,html.ms-lock body{overflow:clip!important;overscroll-behavior:none}
  #stage.ms-cam{transition:scale 2.2s cubic-bezier(.65,0,.25,1),translate 2.2s cubic-bezier(.65,0,.25,1)}
  #ms-in{position:fixed;inset:0;z-index:60;display:flex;flex-direction:column;justify-content:flex-end;align-items:flex-start;
    padding:0 max(28px,5vw) max(34px,5vh);box-sizing:border-box;color:#f6f3ff;font-family:var(--mono);
    background:linear-gradient(rgba(5,6,10,.85),rgba(5,6,10,.35) 12%,transparent 24%),radial-gradient(120% 90% at 50% 40%,transparent 45%,rgba(5,6,10,.55) 100%),linear-gradient(transparent 52%,rgba(5,6,10,.82));
    transition:opacity .8s;animation:msFade 1.2s both}
  #ms-in.bye{opacity:0;pointer-events:none}
  @keyframes msFade{from{opacity:0}}
  #ms-in h1{margin:0;font-family:var(--script);font-weight:400;font-size:clamp(54px,8vw,112px);line-height:.9;
    color:#fff;text-shadow:0 0 6px #ff3d7f,0 0 22px #ff3d7f,0 0 44px rgba(255,61,127,.6)}
  #ms-in .tag{margin:6px 0 18px 4px;font-size:12px;letter-spacing:.32em;text-transform:uppercase;color:#d6f0ff;opacity:.85}
  #ms-in .show{all:unset;cursor:pointer;display:block;margin:0 0 20px 4px;font-family:var(--tube);font-size:20px;color:#3ce6ff;text-shadow:0 0 10px rgba(60,230,255,.7)}
  #ms-in .show small{display:block;font-family:var(--mono);font-size:11px;letter-spacing:.24em;color:#b3bccd;text-shadow:none;margin-bottom:3px}
  #ms-in .row{display:flex;flex-wrap:wrap;gap:12px;align-items:center}
  #ms-in .row .pill{font-size:17px}
  #ms-in .go{all:unset;cursor:pointer;position:relative;font-family:var(--tube);font-size:17px;
    padding:6px 7px 6px 20px;border-radius:40px;border:2.5px solid rgba(255,178,61,.28);color:#fff;background:rgba(5,6,10,.6);
    box-shadow:0 0 14px rgba(255,178,61,.45);text-shadow:0 0 8px #ffb23d;animation:msPulse 2.4s 2s infinite;display:inline-flex;align-items:center;gap:10px}
  #ms-in .go svg{position:absolute;left:-2.5px;top:-2.5px;overflow:visible;pointer-events:none}
  #ms-in .go rect{fill:none;stroke:#ffb23d;stroke-width:3px;stroke-linecap:round;filter:drop-shadow(0 0 5px #ffb23d)}
  #ms-in .go .cd{width:2.2em;height:2.2em;border-radius:50%;flex:none;filter:drop-shadow(0 0 6px rgba(255,61,127,.7));animation:msSmile 9s linear infinite}
  @keyframes msSmile{to{transform:rotate(360deg)}}
  @media (prefers-reduced-motion:reduce){#ms-in .go .cd{animation:none}}
  #ms-in .go i{font-style:normal;display:inline-block;margin-left:-2px;animation:msNudge 1.2s infinite}
  @keyframes msPulse{50%{box-shadow:0 0 26px rgba(255,178,61,.7),0 0 4px #fff}}
  @keyframes msNudge{50%{transform:translate(4px,-3px)}}
  .ms-poi{animation:msPoi 1.6s ease-out 2}
  @keyframes msPoi{0%,100%{filter:none}40%{filter:drop-shadow(0 0 10px #ffe27a) drop-shadow(0 0 22px #ffb23d) brightness(1.35)}}
  @media (max-width:700px){
    #ms-in{align-items:center;text-align:center;padding:0 18px calc(26px + env(safe-area-inset-bottom))}
    #ms-in .tag{margin:6px 0 12px}#ms-in .show{margin:0 0 16px}
    #ms-in .row{justify-content:center}
  }
  @media (max-height:500px) and (orientation:landscape){
    body.ms-barup #bar{zoom:.6}
    #ms-in{align-items:flex-start;text-align:left}#ms-in .row{justify-content:flex-start}
    #ms-in{padding:0 max(20px,env(safe-area-inset-right)) 16px max(20px,env(safe-area-inset-left));
      background:linear-gradient(90deg,rgba(5,6,10,.8),rgba(5,6,10,.25) 45%,rgba(5,6,10,.25) 62%,rgba(5,6,10,.85)),linear-gradient(transparent 55%,rgba(5,6,10,.85))}
    #ms-in h1{font-size:46px}#ms-in .tag{margin:2px 0 8px 2px;font-size:10px}
    #ms-in .show{font-size:15px;margin:0 0 10px 2px}#ms-in .show small{font-size:9px}
    #ms-in .row{gap:8px}#ms-in .row .pill{font-size:13px;padding:6px 12px}
    #ms-in .go{font-size:13px;padding:4px 5px 4px 13px}

  }
  body.ms-barup #ms-in.hasbar{padding-bottom:0!important}
  body.ms-barup #ms-in.hasbar>#bar{position:relative!important;left:auto!important;right:auto!important;top:auto!important;bottom:auto!important;transform:none!important;flex:none;align-self:stretch;width:auto!important;margin:16px -18px 0;text-align:left;animation:none}
  #ms-in.lwon>#bar{opacity:1}
  #sheet-follow.ms-sheet{position:fixed!important;z-index:75!important;left:0;right:0}
  /* Play on the close-up opens the site's own Listen window (#lw), moved above the intro, with no band peek */
  body.ms-in #lw{z-index:80!important}
  body.ms-in.lw-on #play,body.ms-in.lw-on #play *{animation-play-state:running!important}
  #ms-in.lwon>*{opacity:.18;transition:opacity .3s}
  body.ms-barup #bar{position:fixed!important;left:0!important;right:0!important;bottom:0!important;top:auto!important;z-index:66!important;opacity:1!important;pointer-events:auto!important;transform:none!important}
  body.ms-barup #bar [data-open=shows],body.ms-barup #bar [data-open=list]{display:none!important}
  body.ms-barup:not(.ph) #bar{grid-template-columns:7fr 2fr!important}
  body.ms-barup:not(.ph) #bar [data-open=follow]{grid-column:2!important;grid-row:1!important}
  body.ms-barup.ph #bar{grid-template-columns:1.15fr 1fr!important}
  body.ms-barup.ph #bar [data-open=follow]{grid-column:2!important;grid-row:1/-1!important;align-self:stretch!important;height:auto!important;min-height:0!important}
  body.ms-in #lw{z-index:80!important}
  /* the roof's big neon sign sits above the band layer; during the close-up it crossed their faces (and doubled the title) */
  .sky .sign{transition:opacity .8s}
  body.ms-in .sky .sign{opacity:0!important}
  body.ms-standon #play .bm-kit{visibility:hidden!important}
  body.ms-pull #stage{overflow:visible!important}body.ms-pull{background:#04050a!important}
  #ms-spot{position:fixed;inset:0;z-index:59;pointer-events:none;opacity:0;transition:opacity 1s}
  #ms-spot.on{opacity:1}#ms-spot svg{position:absolute;inset:0;display:block}
  body.ms-standon #play .bm:has(img.r[src*="band/jb"]){visibility:hidden!important}
`;
  const s = document.createElement("style"); s.textContent = css; document.head.appendChild(s);

  const txt = id => (document.getElementById(id) || {}).textContent || "";
  const W = () => innerWidth, H = () => innerHeight, phone = () => innerWidth <= 700;

  // camera: frame the band (sprites + kit) tight, faces in the upper third
  function cam() {
    // measure in un-zoomed screen space (undo the current camera if one is applied)
    const k = cur || { z: 1, tx: 0, ty: 0 };
    const els = [...play.querySelectorAll(".bm,.bm-kit")].map(e => e.getBoundingClientRect())
      .filter(r => r.width > 20 * k.z)
      .map(r => ({ left: (r.left - k.tx) / k.z, right: (r.right - k.tx) / k.z, top: (r.top - k.ty) / k.z, bottom: (r.bottom - k.ty) / k.z }));
    if (!els.length) return null;
    const x0 = Math.min(...els.map(r => r.left)), x1 = Math.max(...els.map(r => r.right));
    const y0 = Math.min(...els.map(r => r.top)), y1 = Math.max(...els.map(r => r.bottom));
    const bw = x1 - x0, bh = y1 - y0;
    let z, cx = (x0 + x1) / 2, cy, ty, ox = W() / 2;
    if (H() <= 500 && W() > H()) { const av = H() * .8; z = Math.min(2.2, .9 * av / bh, .62 * W() / bw); cy = y0 + bh * .5; ty = av * .5; ox = W() * .62; }   // phone on its side (band above the small bar)
    else if (phone()) { z = Math.min(1.75, 1.08 * W() / bw); cy = y0 + bh * .42; ty = H() * .36; }   // waist-up
    else { z = Math.min(2.2, .78 * H() / bh, .9 * W() / bw); cy = y0 + bh * .47; ty = H() * .44; }
    // never zoom out past the edge of the roof picture (the pulled-forward band asks for a wide shot)
    const sr = st.getBoundingClientRect(), sw = sr.width / k.z, sh = sr.height / k.z;
    z = Math.max(PULL > 1 ? Math.max(W() / sw, H() / sh) * .62 : 1.15, z);
    return { z, tx: ox - z * cx, ty: ty - z * cy };
  }
  let cur = null;
  const setCam = c => { cur = c; st.style.scale = c ? String(c.z) : ""; st.style.translate = c ? `${c.tx}px ${c.ty}px` : ""; if (c && !st.classList.contains("ms-cam")) requestAnimationFrame(placeSpot); };

  // overhead spotlight (Pat, 2026-11-26): the roof goes dark, a soft cone from above lands on the band, light pool on the floor
  let spotEl = null;
  const SPOT = /[?&]spot\b/.test(location.search);   // preview flag until Pat okays it
  function placeSpot() {
    if (!SPOT || !document.body.classList.contains("ms-in")) return;
    // the lit people: their sprite images, so only the band (and the pool at their feet) comes out of the dark
    const imgs = [...play.querySelectorAll(".bm")].filter(e => e.offsetWidth > 20 && getComputedStyle(e).visibility !== "hidden").map(e => e.querySelector("img.r")).concat([...document.querySelectorAll("img.ms-stand")]).filter(Boolean);
    if (!imgs.length) return;
    const rs = imgs.map(e => e.getBoundingClientRect());
    const x0 = Math.min(...rs.map(r => r.left)), x1 = Math.max(...rs.map(r => r.right)), y0 = Math.min(...rs.map(r => r.top)), y1 = Math.max(...rs.map(r => r.bottom));
    const bw = x1 - x0, bh = y1 - y0, cx = (x0 + x1) / 2, W_ = innerWidth, H_ = innerHeight;
    const wt = bw * .3, wh = bw * 1.0, yh = y0 - bh * .03, wb = bw * 1.12, py = y1 - bh * .015, pr = wb * .56, prY = Math.max(14, bh * .075);
    const cone = `${cx - wt / 2},-40 ${cx + wt / 2},-40 ${cx + wh / 2},${yh} ${cx + wb / 2},${py} ${cx - wb / 2},${py} ${cx - wh / 2},${yh}`;
    const sil = f => imgs.map((im, k) => `<image href="${im.currentSrc || im.src}" x="${rs[k].left}" y="${rs[k].top}" width="${rs[k].width}" height="${rs[k].height}" preserveAspectRatio="none" filter="url(#${f})"/>`).join("");
    if (!spotEl) { spotEl = document.createElement("div"); spotEl.id = "ms-spot"; document.body.appendChild(spotEl); }
    spotEl.innerHTML = `<svg width="${W_}" height="${H_}" viewBox="0 0 ${W_} ${H_}" aria-hidden="true">
      <defs>
        <filter id="msK" color-interpolation-filters="sRGB"><feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0"/><feGaussianBlur stdDeviation=".6"/></filter>
        <filter id="msW" color-interpolation-filters="sRGB"><feColorMatrix values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 1 0"/></filter>
        <filter id="msB" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="${Math.max(10, bw * .025)}"/></filter>
        <filter id="msB3" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="${Math.max(16, bh * .05)}"/></filter>
        <mask id="msM"><rect width="100%" height="100%" fill="#fff"/>${sil("msK")}<ellipse cx="${cx}" cy="${py}" rx="${pr}" ry="${prY}" fill="#000" fill-opacity=".6" filter="url(#msB3)"/></mask>
        <mask id="msH"><rect width="100%" height="100%" fill="#fff"/>${sil("msK")}</mask>
        <mask id="msS"><rect width="100%" height="100%" fill="#000"/>${sil("msW")}</mask>
        <linearGradient id="msHz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff4e0" stop-opacity=".26"/><stop offset=".5" stop-color="#fff4e0" stop-opacity=".07"/><stop offset="1" stop-color="#fff4e0" stop-opacity=".03"/></linearGradient>
        <linearGradient id="msTop" gradientUnits="userSpaceOnUse" x1="0" y1="${y0}" x2="0" y2="${y1}"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".3" stop-color="#fff" stop-opacity="0"/></linearGradient>
        <linearGradient id="msLow" gradientUnits="userSpaceOnUse" x1="0" y1="${y0}" x2="0" y2="${y1}"><stop offset=".35" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".5"/></linearGradient>
        <radialGradient id="msVg" gradientUnits="userSpaceOnUse" cx="${cx}" cy="${(y0 + y1) / 2}" r="${Math.max(bw * .95, bh * .85)}"><stop offset=".45" stop-color="#04050a" stop-opacity="0"/><stop offset="1" stop-color="#04050a" stop-opacity="1"/></radialGradient>
        <radialGradient id="msPl"><stop offset="0" stop-color="#fff3df" stop-opacity=".45"/><stop offset="1" stop-color="#fff3df" stop-opacity="0"/></radialGradient>
      </defs>
      <rect width="100%" height="100%" fill="rgb(2,3,6)" fill-opacity=".86" mask="url(#msM)"/>
      <rect width="100%" height="100%" fill="url(#msVg)"/>
      <g mask="url(#msS)"><rect x="${x0}" y="${y0}" width="${bw}" height="${bh}" fill="url(#msLow)"/></g>
      <g style="mix-blend-mode:screen">
        <g mask="url(#msH)"><polygon points="${cone}" fill="url(#msHz)" filter="url(#msB)"/></g>
        <g mask="url(#msS)"><rect x="${x0}" y="${y0}" width="${bw}" height="${bh}" fill="url(#msTop)"/></g>
        <ellipse cx="${cx}" cy="${py}" rx="${pr}" ry="${prY}" fill="url(#msPl)"/>
        <ellipse cx="${cx}" cy="-10" rx="${Math.max(50, bw * .12)}" ry="${Math.max(36, bh * .08)}" fill="url(#msPl)"/>
      </g></svg>`;
    spotEl.classList.add("on");
  }
  const spotOff = () => { if (spotEl) spotEl.classList.remove("on"); };

  let ui, bv, timer, idle = 20000, live = false;

  // the roof's own Now playing + Follow cards sit under the close-up (same cards, lifted out of the zoomed roof); Shows stays as the text line
  let barHome = null, barHooked = false;
  function liftBar() {
    const bar = document.getElementById("bar"); if (!bar || !ui) return;
    if (!barHome) barHome = { p: bar.parentNode, n: bar.nextSibling };
    document.body.classList.add("ms-barup");
    // phone: the cards are the last item in the close-up's own column, so the button can never sit under them (Pat, option 1)
    if (phone()) { ui.appendChild(bar); ui.classList.add("hasbar"); ui.style.paddingBottom = ""; }
    else document.body.appendChild(bar);
    const fit = () => { if (ui && !ui.classList.contains("hasbar")) ui.style.paddingBottom = (bar.getBoundingClientRect().height + 16) + "px"; };
    fit(); requestAnimationFrame(fit); setTimeout(fit, 400); setTimeout(fit, 1200);
    if (document.fonts) document.fonts.ready.then(fit);
    if (window.ResizeObserver && !bar._msRO) { bar._msRO = new ResizeObserver(() => { if (document.body.classList.contains("ms-barup")) fit(); }); bar._msRO.observe(bar); addEventListener("resize", () => { if (document.body.classList.contains("ms-barup")) fit(); }); }   // the cards grow after fonts/content load (Pat: button sat under them on first load)
    if (!barHooked) {
      barHooked = true;
      bar.addEventListener("click", e => {
        if (!live) return;
        if (e.target.closest("#bar-np") && !e.target.closest("#np-pp")) { e.stopPropagation(); e.preventDefault(); openPlayer(); return; }   // Pat: tap anywhere on Now playing opens the player (play button excepted)
        const fo = e.target.closest('[data-open="follow"]');
        if (fo) { e.stopPropagation(); e.preventDefault(); followBox(); bump(60000); return; }   // Pat: Follow opens its box right here on the landing
        if (e.target.closest("#np-pp")) bump(30000);
      }, true);
    }
  }
  // Follow box over the close-up: the roof's own Follow sheet, lifted out of the (hidden, zoomed) roof while the intro is up
  let sheetHome = null;
  function followBox() {
    const sh = document.getElementById("sheet-follow"), bar = document.getElementById("bar"); if (!sh) return;
    if (!sheetHome) { sheetHome = { p: sh.parentNode, n: sh.nextSibling }; document.body.appendChild(sh); sh.classList.add("ms-sheet"); }
    sh.style.bottom = (bar ? innerHeight - bar.getBoundingClientRect().top : 0) + "px";
    const open = !sh.classList.contains("open");
    document.querySelectorAll(".sheet").forEach(x => x.classList.remove("open"));
    sh.classList.toggle("open", open);
    document.querySelectorAll('.tile[data-open="follow"]').forEach(t => t.setAttribute("aria-expanded", String(open)));
  }
  function followHome() {
    const sh = document.getElementById("sheet-follow"); if (!sh || !sheetHome) return;
    sh.classList.remove("open", "ms-sheet"); sh.style.bottom = "";
    sheetHome.p.insertBefore(sh, sheetHome.n && sheetHome.n.parentNode === sheetHome.p ? sheetHome.n : null); sheetHome = null;
    document.querySelectorAll('.tile[data-open="follow"]').forEach(t => t.setAttribute("aria-expanded", "false"));
  }
  function dropBar() {
    followHome();
    const bar = document.getElementById("bar"); document.body.classList.remove("ms-barup");
    if (bar && barHome) barHome.p.insertBefore(bar, barHome.n && barHome.n.parentNode === barHome.p ? barHome.n : null);
  }
  function build() {
    ui = document.createElement("div"); ui.id = "ms-in";
    const when = txt("ss-a").trim(), cnt = txt("ss-b").trim();
    ui.innerHTML = `<h1>Motel Smile</h1><div class="tag">New York Rock</div>
      ${when ? `<button class="show" data-k="shows"><small>Next show</small>${when}${cnt ? " · " + cnt : ""}</button>` : ""}
      <div class="row"><button class="go" data-k="go"><svg><rect pathLength="100"/></svg>Step onto the roof<i>↗</i><img class="cd" src="img/smile-logo-96.webp" alt=""></button></div>`;
    document.body.appendChild(ui);
    liftBar();
    ui.addEventListener("click", e => {
      const k = (e.target.closest("[data-k]") || {}).dataset?.k;
      if (k === "play") { openPlayer(); return; }
      if (k === "follow" || k === "shows") { reveal(() => { const t = document.querySelector(`#bar [data-open="${k}"]`); t && t.click(); }); return; }
      if (k === "go") reveal();   // taps elsewhere don't leave the close-up
    });
  }
  // countdown: seconds in the badge, ring around the button drains as the time runs out
  let raf = 0;
  function bump(ms) {
    clearTimeout(timer); cancelAnimationFrame(raf);
    const go = ui && ui.querySelector(".go"); if (!go) return;
    const svg = go.querySelector("svg"), r = svg.querySelector("rect"), cd = go.querySelector(".cd");
    let fw = 0, fh = 0;
    const fit = () => { const w = go.offsetWidth, h = go.offsetHeight; fw = w; fh = h;
      svg.setAttribute("width", w); svg.setAttribute("height", h);
      r.setAttribute("x", 1.25); r.setAttribute("y", 1.25); r.setAttribute("width", w - 2.5); r.setAttribute("height", h - 2.5);
      r.setAttribute("rx", (h - 2.5) / 2); r.style.strokeDasharray = "100 100"; };
    fit();
    // no auto-leave any more (Pat): the ring just drains and refills on a loop
    const t0 = performance.now(), cyc = 6000;
    const tick = now => {
      if (!ui) return;
      if (go.offsetWidth !== fw || go.offsetHeight !== fh) fit();   // the button changes size on rotate / resize
      const f = ((now - t0) % cyc) / cyc;
      r.style.strokeDashoffset = String(-100 * f);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
  }

  // ---------- Play: the site's own player (Listen window), no band animations ----------
  const lw = () => document.getElementById("lw");
  const lwOpen = () => { const e = lw(); return !!e && (e.classList.contains("open") || e.classList.contains("drop")); };
  let plOn = false, lwHome = null, lwObs = null;
  const au = document.getElementById("lg-audio");
  function openPlayer() {
    const e = lw(); if (!ui || !e || !window.MSListenOpen) return;
    if (!lwHome) lwHome = { p: e.parentNode, n: e.nextSibling };
    document.body.appendChild(e);                  // out of the zoomed roof so it shows at its normal size
    plOn = true; ui.classList.add("lwon");
    clearTimeout(timer); cancelAnimationFrame(raf);  // the countdown waits while the player is open
    window.MSListenOpen();
    if (au && au.paused && window.MSLgToggle) window.MSLgToggle();
    if (lwObs) lwObs.disconnect();
    lwObs = new MutationObserver(() => { if (!lwOpen()) closed(); });
    lwObs.observe(e, { attributes: true, attributeFilter: ["class"] });
  }
  function closed() {
    if (lwObs) { lwObs.disconnect(); lwObs = null; }
    const e = lw(); if (e && lwHome) lwHome.p.insertBefore(e, lwHome.n && lwHome.n.parentNode === lwHome.p ? lwHome.n : null);
    if (!plOn) return; plOn = false;
    if (ui) { ui.classList.remove("lwon"); const lab = ui.querySelector(".pl"); if (lab && au && !au.paused) lab.textContent = "Now playing"; }
    if (ui && live) bump(idle);
  }
  function closePlayer() { const x = document.querySelector("#lw .lw-x"); if (x && lwOpen()) x.click(); }
  const onWheel = () => { if (!plOn) reveal(); };
  let ty0 = null;
  const onTs = e => { ty0 = e.touches[0].clientY; };
  const onTm = e => { if (!plOn && ty0 != null && Math.abs(e.touches[0].clientY - ty0) > 30) reveal(); };
  const onKey = e => { if (plOn) return; if (["ArrowDown", "ArrowUp", "ArrowLeft", "ArrowRight", " ", "PageDown", "Enter", "Escape"].includes(e.key)) reveal(); };
  // re-frame on resize/rotate: measure with the camera off (a stale transform mid-rotation threw the band off screen), then again once the roof has re-laid out
  let rzT = 0;
  const reframe = () => { if (!live || st.classList.contains("ms-cam")) return; setCam(null); void st.offsetWidth; const c = cam(); if (c) setCam(c); };
  const onResize = () => { reframe(); clearTimeout(rzT); rzT = setTimeout(reframe, 450); };

  // keep the band where the camera framed them: no director scenes or wandering during the close-up
  let held = false;
  const hold = on => {
    if (on === held) return; held = on;
    try { const d = window.MSDir; if (d) on ? d.start() : d.end(); } catch (e) {}
  };
  const away0 = window.MSAway;
  window.MSAway = () => (document.body.classList.contains("ms-in") || (away0 ? away0() : false));
  // Jacob stands between Pat and Jordan for the close-up (hero shot), half a step back; back on his kit after the pull-back
  let standEl = null;
  let standTry = 0;
  const who = e => { const m = ((e.querySelector("img.r") || {}).getAttribute?.("src") || "").match(/band\/(jj|jd|jb|p)/); return m ? (m[1] === "jd" ? "jj" : m[1]) : ""; };
  function standIn(on) {
    if (on) {
      if (standEl) return;
      // find Pat and Jordan by their sprites (not by position: Jacob can be off the kit, wandering, and would be picked up)
      const bms = [...play.querySelectorAll(".bm")].filter(e => e.offsetWidth > 20);
      const pat = bms.find(e => who(e) === "p"), jor = bms.find(e => who(e) === "jj");
      if (!pat || !jor) {   // band not on stage yet: try again shortly, then re-frame
        if (standTry++ < 40) setTimeout(() => { if (live || document.body.classList.contains("ms-in")) { standIn(true); if (standEl) reframe(); } }, 150);
        return;
      }
      standTry = 0;
      const g = e => ({ l: parseFloat(e.style.left), t: parseFloat(e.style.top), w: parseFloat(e.style.width), h: parseFloat(e.style.height) });
      const a = g(pat), b = g(jor);
      const h = b.h * .92 * .96, w0 = h * 166 / 520, w = h * 153 / 520, cx = (a.l + a.w / 2 + b.l + b.w / 2) / 2, feet = Math.max(a.t + a.h, b.t + b.h) - 14 * (b.h / 520) - .045 * b.h * .92;   // a step behind Pat and Jordan
      standEl = document.createElement("img"); standEl.src = "img/band/jbh2-real.webp?v=1"; standEl.alt = ""; standEl.className = "ms-stand";
      Object.assign(standEl.style, { position: "absolute", left: cx - w0 / 2 + w0 * .125 + "px", top: feet - h + "px", width: w + "px", height: h + "px", zIndex: 80, pointerEvents: "none", transition: "opacity .6s" });
      pat.parentNode.appendChild(standEl);
      // Jacob's kit seat and his walking sprite stay hidden for the whole close-up, even if he sits down / walks on after this
      document.body.classList.add("ms-standon");
      jordanIn(jor);
      shadow(standEl, 79, .9, .985); shadow(jor, 82, .95, .955);
      pull([pat, jor, standEl, ...document.querySelectorAll(".ms-shad")], true);
    } else {
      standTry = 99;
      if (standEl) { const s = standEl; standEl = null; s.style.opacity = 0; setTimeout(() => s.remove(), 700); }
      document.body.classList.remove("ms-standon");
      pull([...play.querySelectorAll(".bm"), ...document.querySelectorAll("img.ms-stand,.ms-shad")], false);
      jordanOut();
      document.querySelectorAll(".ms-shad").forEach(e => { e.style.opacity = 0; setTimeout(() => e.remove(), 700); });
      setTimeout(() => { standTry = 0; }, 0);
    }
  }
  // pull the band toward the camera (Pat, 2026-11-26: "zoom out on everything except the characters"):
  // they are scaled up about their shared feet point, so cam() frames them at the same size and the roof behind shrinks
  const PULL = /[?&]spot\b/.test(location.search) ? 1.7 : 1;
  function pull(els, on) {
    els = els.filter(Boolean);
    if (!on) { setTimeout(() => document.body.classList.remove("ms-pull"), 2100); els.forEach(e => { if (e.style.transform) { e.style.transition = "transform 2s cubic-bezier(.3,.1,.2,1)"; e.style.transform = ""; setTimeout(() => { e.style.transition = ""; e.style.transformOrigin = ""; }, 2100); } }); return; }
    if (PULL === 1) return;
    document.body.classList.add("ms-pull");
    const g = e => ({ l: parseFloat(e.style.left), t: parseFloat(e.style.top), w: parseFloat(e.style.width), h: parseFloat(e.style.height) });
    const bs = els.filter(e => !e.classList.contains("ms-shad")).map(g);
    const fx = (Math.min(...bs.map(b => b.l)) + Math.max(...bs.map(b => b.l + b.w))) / 2, fy = Math.max(...bs.map(b => b.t + b.h));
    els.forEach(e => { const b = g(e); e.style.transformOrigin = `${fx - b.l}px ${fy - b.t}px`; e.style.transform = `scale(${PULL})`; });
  }
  // soft contact shadow under a band member's feet so the line-up sits on the floor
  function shadow(el, z, wf, yf) {
    const l = parseFloat(el.style.left), t = parseFloat(el.style.top), w = parseFloat(el.style.width), h = parseFloat(el.style.height);
    const d = document.createElement("div"); d.className = "ms-shad";
    Object.assign(d.style, { position: "absolute", left: l + w * (.5 - wf / 2) + "px", top: t + h * yf - h * .025 + "px", width: w * wf + "px", height: h * .05 + "px",
      borderRadius: "50%", background: "radial-gradient(closest-side,rgba(0,0,0,.75),rgba(0,0,0,0))", zIndex: z, pointerEvents: "none", transition: "opacity .6s" });
    el.parentNode.appendChild(d);
  }
  // Jordan's close-up pose: standing with the Les Paul in front of him, hands on the headstock (intro only)
  let jd = null;
  function jordanIn(j) {
    if (jd || !j) return;
    const r = j.querySelector("img.r"), n = j.querySelector("img.n"); if (!r) return;
    jd = { j, r, n, src: r.src, left: j.style.left, width: j.style.width, top: j.style.top, height: j.style.height, z: j.style.zIndex, nd: n ? n.style.display : "" };
    const l = parseFloat(j.style.left), w = parseFloat(j.style.width), t = parseFloat(j.style.top), h0 = parseFloat(j.style.height);
    const h = h0 * 1.04, nw = h * 223 / 520, feet = t + h0 + .03 * h0;   // front row: a step closer to camera
    r.src = "img/band/jdh3b-real.webp?v=1"; if (n) n.style.display = "none";
    j.style.left = l + w / 2 - nw / 2 + "px"; j.style.width = nw + "px"; j.style.top = feet - h + "px"; j.style.height = h + "px"; j.style.zIndex = 83;
  }
  function jordanOut() {
    if (!jd) return; const d = jd; jd = null;
    d.r.src = d.src; if (d.n) d.n.style.display = d.nd; d.j.style.left = d.left; d.j.style.width = d.width; d.j.style.top = d.top; d.j.style.height = d.height; d.j.style.zIndex = d.z;
  }
  function start() {
    hold(true); standIn(true);
    const c = cam(); if (!c) { standIn(false); hold(false); return; }
    live = true;
    document.documentElement.classList.add("ms-lock");
    document.body.classList.add("ms-in");
    st.classList.remove("ms-cam"); setCam(c);
    build(); bump(idle);
    requestAnimationFrame(() => document.documentElement.classList.remove("ms-pre"));
    addEventListener("wheel", onWheel, { passive: true });
    addEventListener("touchstart", onTs, { passive: true });
    addEventListener("touchmove", onTm, { passive: true });
    addEventListener("keydown", onKey);
    addEventListener("resize", onResize);
  }

  function reveal(after) {
    if (!live) return; live = false; hold(false); standIn(false); clearTimeout(timer); cancelAnimationFrame(raf); if (plOn) closePlayer();
    removeEventListener("wheel", onWheel); removeEventListener("touchstart", onTs);
    removeEventListener("touchmove", onTm); removeEventListener("keydown", onKey); removeEventListener("resize", onResize);
    try { localStorage.setItem("ms-intro-seen", "1"); } catch (e) {}
    followHome();
    { const b = document.getElementById("bar"); if (b && b.parentNode === ui) document.body.appendChild(b); }   // cards stay put while the close-up fades
    ui.classList.add("bye"); spotOff();
    document.body.classList.add("ms-out");
    st.classList.add("ms-cam"); void st.offsetWidth;
    requestAnimationFrame(() => setCam(null));
    document.body.classList.remove("ms-in");
    // light up the things worth tapping while the camera pulls back
    ["pk-jar", "pk-jill", "binoc", "lng-sign", "pk-arcade", "pk-crate"].forEach((id, i) => {
      const e = document.getElementById(id); if (!e) return;
      setTimeout(() => { e.classList.add("ms-poi"); setTimeout(() => e.classList.remove("ms-poi"), 3300); }, 900 + i * 380);
    });
    setTimeout(() => {
      dropBar(); ui.remove(); ui = null; st.classList.remove("ms-cam"); document.body.classList.remove("ms-out");
      document.documentElement.classList.remove("ms-lock"); scrollTo(0, 0);
      bandBtn(); after && after();
    }, 2300);
  }

  // the Motel Smile logo (top left) takes you back to the band close-up
  function bandBtn() {
    if (bv) return;
    bv = document.querySelector("header.top > div"); if (!bv) return;
    bv.setAttribute("role", "button"); bv.setAttribute("tabindex", "0"); bv.setAttribute("aria-label", "Motel Smile: band view");
    bv.style.cursor = "pointer";
    const busy = () => live || st.classList.contains("ms-cam") || document.querySelector(".sheet.open, .lounge.open, .arcade.open, #lw.open")
      || /\b(in-room|dk-on|jx-on|jx-zoom|gg-on|gm-on|lw-on|gr-big)\b/.test(document.body.className);
    const goBand = () => { if (!busy()) replay(); };
    // on phones the logo box collapses, so listen on the whole header and ignore its right-hand buttons
    bv.closest("header").addEventListener("click", e => { if (e.clientX < 230 && !e.target.closest("header.top > span, button, a")) goBand(); });
    bv.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); goBand(); } });
  }
  function replay() {
    hold(true); standIn(true);
    const c = cam(); if (!c) { standIn(false); hold(false); return; }
    document.documentElement.classList.add("ms-lock");
    st.classList.add("ms-cam"); document.body.classList.add("ms-in");
    void st.offsetWidth; setCam(c);
    setTimeout(() => { st.classList.remove("ms-cam"); live = true; placeSpot(); build(); bump(idle);
      addEventListener("wheel", onWheel, { passive: true }); addEventListener("touchstart", onTs, { passive: true });
      addEventListener("touchmove", onTm, { passive: true }); addEventListener("keydown", onKey); addEventListener("resize", onResize);
    }, 2200);
  }

  window.MSIntro = { start, reveal, replay };
  const go = () => {
    // start as soon as the band is laid out and holding still (no waiting for every image on the page)
    let n = 0, last = "";
    const t = setInterval(() => {
      const c = cam(), key = c ? [c.z, c.tx, c.ty].map(v => Math.round(v)).join() : "";
      const ready = c && key === last;
      last = key;
      if (ready || ++n > 60) {
        clearInterval(t);
        const begin = () => { if (seen && !force) bandBtn(); else start(); };
        // the plain homepage covers the site first; the roof intro waits until someone goes up (Pat, 2026-12-13)
        if (window.MSHomeOpen) addEventListener("ms-home-close", begin, { once: true }); else begin();
        document.documentElement.classList.remove("ms-pre");
        // re-frame once everything has loaded, in case the roof fit shifted
        const refit = () => { if (live && !st.classList.contains("ms-cam")) setCam(cam()); };
        if (document.readyState === "complete") refit(); else addEventListener("load", () => setTimeout(refit, 50));
      }
    }, 50);
  };
  const unpre = () => document.documentElement.classList.remove("ms-pre");
  setTimeout(unpre, 6000);   // never leave the page blank
  window.__msUnpre = unpre;
  if (document.readyState !== "loading") go(); else addEventListener("DOMContentLoaded", go);
})();
