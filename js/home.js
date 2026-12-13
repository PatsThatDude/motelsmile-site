/* Motel Smile: plain band homepage (Pat, 2026-12-13).
   Every visit opens on a standard band website. The rooftop (edge intro, roof, lounge, jars, games) only starts
   when someone takes the stairs to the roof. Hero = the three of us as black-and-white cut-outs on a plain dark background. */
(() => {
  const root = document.documentElement;
  window.MSHomeOpen = true;
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const load = () => Promise.race([fetch("content.json", { cache: "no-cache" }).then(r => r.json()), new Promise(r => setTimeout(() => r({}), 3000))]).catch(() => ({}));
  load().then(C => build(C || {}));
  function build(C) {
  const band = C.band || {}, music = C.music || {}, feat = music.featured || {}, links = music.links || {};
  const today = new Date().toISOString().slice(0, 10);
  const shows = (C.shows || []).filter(s => s.date && s.date >= today).sort((a, b) => a.date < b.date ? -1 : 1);
  const socials = (C.socials || []).filter(s => s.url);
  const records = (C.records || []);
  const featRec = records.find(r => r.audio) || {};
  const email = (C.contact || {}).email || "";

  const f = document.createElement("link"); f.rel = "stylesheet";
  f.href = "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;800&family=Inter+Tight:wght@800;900&display=swap";
  document.head.appendChild(f);

  const css = `
  #home{position:fixed;inset:0;z-index:9000;overflow-y:auto;overflow-x:hidden;-webkit-overflow-scrolling:touch;background:#0b0b0d;color:#ececef;
    font:16px/1.55 Inter,system-ui,-apple-system,sans-serif;transition:opacity .7s}
  #home.hm-bye{opacity:0;pointer-events:none}
  #home *{box-sizing:border-box}#home ul,#home li{display:revert}#home a,#home li{border:0;background:none;padding:0;margin:0}
  #home a{color:inherit}
  #home .hm-wrap{max-width:1120px;margin:0 auto;padding:0 24px}
  #home nav{position:sticky;top:0;z-index:5;background:rgba(11,11,13,.9);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border-bottom:1px solid #1d1d22}
  #home nav .hm-wrap{display:flex;align-items:center;gap:28px;height:64px}
  #home .hm-brand{display:flex;align-items:center;gap:10px;font:900 17px "Inter Tight",Inter,sans-serif;letter-spacing:.06em;text-transform:uppercase;text-decoration:none}
  #home .hm-brand img{width:30px;height:30px}
  #home nav ul{display:flex;gap:24px;list-style:none;margin:0 0 0 auto;padding:0}
  #home nav ul a{text-decoration:none;font-size:14px;font-weight:500;color:#b9b9c2}
  #home nav ul a:hover{color:#fff}
  #home .hm-roofbtn{all:unset;cursor:pointer;font-size:13px;font-weight:600;padding:8px 14px;border:1px solid #3a3a44;border-radius:999px;color:#ececef;white-space:nowrap}
  #home .hm-roofbtn:hover{border-color:#fff}
  #home .hm-hero{position:relative;min-height:max(100vh,640px);display:flex;align-items:flex-end;overflow:hidden;
    background:#000}
  /* poster style (Pat): our three heads in a black void up top, the live video fading in from black toward the bottom */
  #home .hm-vid{position:absolute;left:0;right:0;bottom:0;width:100%;height:68%;object-fit:cover;object-position:50% 45%;pointer-events:none;
    -webkit-mask-image:linear-gradient(transparent 0%,rgba(0,0,0,.35) 30%,#000 70%);mask-image:linear-gradient(transparent 0%,rgba(0,0,0,.35) 30%,#000 70%)}
  #home .hm-heads{position:absolute;left:50%;top:4%;transform:translateX(-50%);width:min(980px,96%);height:62%;display:flex;justify-content:center;align-items:flex-start;pointer-events:none;z-index:1}
  #home .hm-heads img{width:34%;margin:0 -2.5%;aspect-ratio:4/5;object-fit:cover;mix-blend-mode:lighten;
    -webkit-mask-image:radial-gradient(60% 58% at 50% 38%,#000 55%,transparent 100%);mask-image:radial-gradient(60% 58% at 50% 38%,#000 55%,transparent 100%)}
  #home .hm-heads img{margin-top:6%}#home .hm-heads img.mid{margin-top:0;z-index:2}   /* Pat higher than Jordan and Jacob */
  #home .hm-grain{position:absolute;inset:-50%;z-index:1;pointer-events:none;opacity:.16;mix-blend-mode:overlay;
    background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .5 0 0 0 0 .5 0 0 0 0 .5 0 0 0 1.4 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
    animation:hmGrain .9s steps(4) infinite}
  @keyframes hmGrain{0%{transform:translate(0,0)}25%{transform:translate(-3%,2%)}50%{transform:translate(2%,-3%)}75%{transform:translate(-2%,-1%)}}
  @media (prefers-reduced-motion:reduce){#home .hm-grain{animation:none}}
  #home .hm-hero::after{content:"";position:absolute;inset:0;z-index:1;background:radial-gradient(100% 80% at 50% 60%,transparent 55%,rgba(0,0,0,.55) 100%),linear-gradient(transparent 70%,rgba(11,11,13,.7) 88%,#0b0b0d 100%);pointer-events:none}
  #home .hm-hero .hm-wrap{position:relative;z-index:2;width:100%;padding-bottom:7vh;text-align:center}
  #home .hm-hero .hm-btns{justify-content:center}#home .hm-hero .hm-lede{margin-left:auto;margin-right:auto;max-width:40ch}
  #home .hm-eyebrow{font-size:12px;font-weight:600;letter-spacing:.22em;text-transform:uppercase;color:#9a9aa5;margin:0 0 14px}
  #home h1{margin:0;font:900 clamp(56px,10vw,128px)/.88 "Inter Tight",Inter,sans-serif;letter-spacing:-.02em;text-transform:uppercase}
  #home .hm-lede{margin:18px 0 28px;font-size:18px;color:#c9c9d1;max-width:30ch}
  #home .hm-btns{display:flex;gap:12px;flex-wrap:wrap}
  #home .hm-btn{all:unset;cursor:pointer;display:inline-flex;align-items:center;gap:10px;font-weight:600;font-size:15px;padding:13px 22px;border-radius:999px;background:#fff;color:#0b0b0d}
  #home .hm-btn.hm-ghost{background:transparent;color:#fff;box-shadow:inset 0 0 0 1px #4a4a55}
  #home .hm-btn:hover{opacity:.88}
  #home section.hm-blk{padding:84px 0;border-top:1px solid #1a1a1f}
  #home h2{margin:0 0 28px;font:800 13px Inter,sans-serif;letter-spacing:.22em;text-transform:uppercase;color:#9a9aa5}
  #home .hm-rel{display:grid;grid-template-columns:minmax(0,220px) 1fr;gap:28px;align-items:center}
  #home .hm-cover{aspect-ratio:1;border-radius:6px;background:#141417 url(img/smile-logo-256.webp) 50%/55% no-repeat;border:1px solid #232329}
  #home .hm-rel h3{margin:0;font:800 clamp(30px,4vw,44px)/1.05 "Inter Tight",Inter,sans-serif}
  #home .hm-rel .hm-meta{color:#9a9aa5;margin:6px 0 20px;font-size:14px}
  #home .hm-player{display:flex;align-items:center;gap:14px;max-width:520px}
  #home .hm-pp{all:unset;cursor:pointer;width:48px;height:48px;border-radius:50%;background:#fff;color:#0b0b0d;display:grid;place-items:center;flex:none}
  #home .hm-pp svg{width:18px;height:18px}
  #home .hm-bar{flex:1;height:4px;border-radius:4px;background:#2a2a31;position:relative;cursor:pointer}
  #home .hm-bar i{position:absolute;left:0;top:0;bottom:0;border-radius:4px;background:#fff;width:0}
  #home .hm-time{font-size:13px;color:#9a9aa5;font-variant-numeric:tabular-nums;min-width:84px;text-align:right}
  #home .hm-stream{display:flex;gap:10px;flex-wrap:wrap;margin-top:22px}
  #home .hm-chip{font-size:13px;font-weight:500;padding:7px 14px;border-radius:999px;border:1px solid #2e2e36;text-decoration:none;color:#c9c9d1}
  #home .hm-chip.hm-soon{opacity:.5}
  #home .hm-songs{display:flex;flex-wrap:wrap;gap:8px;margin-top:40px}
  #home .hm-songs span{font-size:13px;color:#8a8a95;border:1px dashed #2e2e36;border-radius:999px;padding:6px 12px}
  #home .hm-songs b{font-weight:600;color:#c9c9d1}
  #home .hm-show{display:grid;grid-template-columns:120px 1fr auto;gap:20px;align-items:center;padding:20px 0;border-bottom:1px solid #1d1d22}
  #home .hm-show .hm-d{font:800 22px "Inter Tight",Inter,sans-serif}
  #home .hm-show .hm-d small{display:block;font:500 12px Inter,sans-serif;color:#9a9aa5;letter-spacing:.1em;text-transform:uppercase}
  #home .hm-show .hm-v b{display:block;font-size:18px}
  #home .hm-show .hm-v span{color:#9a9aa5;font-size:14px}
  #home .hm-empty{color:#9a9aa5;font-size:17px;margin:0}
  #home .hm-about{display:block}
  #home .hm-about p{font-size:20px;line-height:1.5;margin:0 0 36px;color:#dcdce2;max-width:48ch}
  #home .hm-mem{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
  #home .hm-mem figure{margin:0}
  #home .hm-mem img{width:100%;aspect-ratio:4/5;object-fit:cover;display:block;border-radius:4px;background:#000}
  #home .hm-mem figcaption{display:flex;justify-content:space-between;align-items:baseline;padding:12px 2px 0}
  #home .hm-mem figcaption b{font:800 20px "Inter Tight",Inter,sans-serif}
  #home .hm-mem figcaption span{color:#9a9aa5;font-size:14px}
  #home form{display:flex;gap:10px;flex-wrap:wrap;max-width:520px}
  #home input[type=email]{flex:1;min-width:220px;font:inherit;color:#fff;background:#141417;border:1px solid #2e2e36;border-radius:999px;padding:13px 18px}
  #home input[type=email]:focus{outline:2px solid #fff;outline-offset:2px}
  #home .hm-msg{margin:12px 0 0;font-size:14px;color:#9a9aa5;min-height:1.4em}
  #home .hm-nl p{color:#c9c9d1;margin:0 0 22px;max-width:46ch}
  #home footer{padding:56px 0 40px;border-top:1px solid #1a1a1f;color:#9a9aa5;font-size:14px}
  #home footer .hm-wrap{display:flex;flex-wrap:wrap;gap:24px;justify-content:space-between;align-items:center}
  #home footer .hm-soc{display:flex;gap:16px;flex-wrap:wrap}
  #home footer a{text-decoration:none}
  #home footer a:hover{color:#fff}
  #home .hm-stairs{all:unset;cursor:pointer;color:#ececef;font-weight:600}
  #home .hm-stairs:hover{text-decoration:underline}
  @media (max-width:760px){
    #home nav ul{display:none}
    #home nav .hm-roofbtn{margin-left:auto}
    #home .hm-hero{min-height:100svh}#home .hm-vid{height:58%;object-position:56% 40%}#home .hm-heads{top:3%;width:118%;height:46%}#home .hm-heads img{width:36%;margin:7% -4% 0}#home .hm-heads img.mid{margin-top:0}
    #home .hm-hero::after{background:linear-gradient(transparent 45%,rgba(11,11,13,.55) 70%,#0b0b0d 96%)}
    #home .hm-hero .hm-wrap{padding:4px 24px 44px}#home .hm-h1{font-size:64px}
    #home .hm-rel{grid-template-columns:1fr;gap:18px}#home .hm-cover{width:120px}
    #home .hm-mem{grid-template-columns:repeat(3,1fr);gap:8px}#home .hm-mem figcaption{display:block}#home .hm-mem figcaption b{display:block;font-size:16px}#home .hm-mem figcaption span{font-size:12px}
    #home .hm-show{grid-template-columns:84px 1fr}
    #home .hm-show .hm-t{grid-column:1/-1}
    #home section.hm-blk{padding:60px 0}
  }
  html.home-on,html.home-on body{overflow:hidden!important}`;
  const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  const fmt = d => { const t = new Date(d + "T12:00:00"); return { m: t.toLocaleString("en-US", { month: "short" }), d: t.getDate(), w: t.toLocaleString("en-US", { weekday: "short" }) }; };
  const linkChip = (k, label) => links[k] ? `<a class="hm-chip" href="${esc(links[k])}" target="_blank" rel="noopener">${label}</a>` : `<span class="hm-chip hm-soon">${label} · soon</span>`;
  const play = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l13-7.5z"/></svg>';
  const pause = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 4h4.5v16H6zM13.5 4H18v16h-4.5z"/></svg>';

  const el = document.createElement("div");
  el.id = "home"; el.setAttribute("role", "main");
  el.innerHTML = `
  <nav aria-label="Main"><div class="hm-wrap">
    <a class="hm-brand" href="#top" data-to="top"><img src="img/smile-logo-96.webp" alt="">Motel Smile</a>
    <ul><li><a href="#music" data-to="music">Music</a></li><li><a href="#shows" data-to="shows">Shows</a></li><li><a href="#about" data-to="about">About</a></li><li><a href="#list" data-to="list">Mailing list</a></li></ul>
    <button class="hm-roofbtn" data-roof>Go up to the roof ↗</button>
  </div></nav>
  <header class="hm-hero" id="h-top">
    <div class="hm-heads" aria-hidden="true"><img src="img/home/head-jordan.webp?v=2" alt=""><img class="mid" src="img/home/head-pat.webp?v=2" alt=""><img src="img/home/head-jacob.webp?v=2" alt=""></div><video class="hm-vid" src="video/live-bw.mp4?v=1" poster="img/home/live-poster.jpg?v=1" autoplay muted loop playsinline preload="auto" aria-hidden="true"></video><div class="hm-grain" aria-hidden="true"></div>
    <div class="hm-wrap">
      <p class="hm-eyebrow">${esc(band.from || "New York")} · Rock</p>
      <h1>Motel<br>Smile</h1>
      <p class="hm-lede">${esc(band.bio || "Three-piece rock band out of New York.")}</p>
      <div class="hm-btns"><button class="hm-btn" data-to="music">${play.replace('<svg','<svg width="14" height="14"')} Listen to “${esc(feat.title || featRec.title || "Don't Mind It")}”</button><button class="hm-btn hm-ghost" data-to="list">Get on the list</button></div>
    </div>
  </header>
  <section class="hm-blk" id="h-music"><div class="hm-wrap">
    <h2>Music</h2>
    <div class="hm-rel">
      <div class="hm-cover" role="img" aria-label="Motel Smile logo"></div>
      <div>
        <h3>${esc(feat.title || featRec.title || "Don't Mind It")}</h3>
        <div class="hm-meta">${esc(feat.status || "Out now")} · Single${feat.length ? " · " + esc(feat.length) : ""}</div>
        ${featRec.audio ? `<div class="hm-player"><button class="hm-pp" aria-label="Play">${play}</button><div class="hm-bar" role="slider" aria-label="Seek" tabindex="0"><i></i></div><span class="hm-time">0:00 / ${esc(feat.length || "0:00")}</span></div><audio preload="none" src="${esc(featRec.audio)}"></audio>` : ""}
        <div class="hm-stream">${linkChip("spotify", "Spotify")}${linkChip("apple", "Apple Music")}${linkChip("youtube", "YouTube")}${linkChip("bandcamp", "Bandcamp")}</div>
      </div>
    </div>
    ${records.filter(r => r.soon).length ? `<div class="hm-songs">${records.filter(r => r.soon).map(r => `<span><b>${esc(r.title)}</b> · coming soon</span>`).join("")}</div>` : ""}
  </div></section>
  <section class="hm-blk" id="h-shows"><div class="hm-wrap">
    <h2>Shows</h2>
    ${shows.length ? shows.map(s => { const d = fmt(s.date); return `<div class="hm-show"><div class="hm-d"><small>${d.w}</small>${d.m} ${d.d}</div><div class="hm-v"><b>${esc(s.venue)}</b><span>${esc(s.city || "")}${s.time ? " · " + esc(s.time) : ""}</span></div><div class="hm-t">${s.tickets ? `<a class="hm-btn hm-ghost" href="${esc(s.tickets)}" target="_blank" rel="noopener">Tickets</a>` : ""}</div></div>`; }).join("")
      : `<p class="hm-empty">No shows on the calendar right now. The list hears about new dates first.</p>`}
  </div></section>
  <section class="hm-blk" id="h-about"><div class="hm-wrap hm-about">
    <h2>The band</h2>
    <p>${esc(band.bio || "")} ${esc(band.tagline || "")}</p>
    <div class="hm-mem">${(band.members || []).map(m => `<figure><img src="img/home/${esc(m.name.toLowerCase())}.webp?v=1" alt="${esc(m.name)}" loading="lazy"><figcaption><b>${esc(m.name)}</b><span>${esc(m.role)}</span></figcaption></figure>`).join("")}</div>
  </div></section>
  <section class="hm-blk hm-nl" id="h-list"><div class="hm-wrap">
    <h2>Mailing list</h2>
    <p>${esc((C.newsletter || {}).text || "Band updates and new shows.")}</p>
    <form><input name="hp" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px;opacity:0"><input type="email" name="email" required placeholder="your@email.com" autocomplete="email" aria-label="Email address"><button class="hm-btn" type="submit">Sign up</button></form>
    <p class="hm-msg" role="status"></p>
  </div></section>
  <footer><div class="hm-wrap">
    <div class="hm-soc">${socials.map(s => `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.platform)}</a>`).join("")}${email ? `<a href="mailto:${esc(email)}">${esc(email)}</a>` : ""}</div>
    <button class="hm-stairs" data-roof>Take the stairs to the roof ↗</button>
  </div></footer>`;
  document.body.appendChild(el);
  root.classList.add("home-on");

  // hero: our real live footage from the old site (The Warehouse), black and white, muted loop
  const vid = el.querySelector(".hm-vid");
  if (vid) { const pl = () => { const p = vid.play(); p && p.catch(() => {}); }; vid.muted = true; pl(); }

  // in-page links scroll the homepage
  el.addEventListener("click", e => {
    const a = e.target.closest("[data-to]"); if (!a) return;
    e.preventDefault();
    const t = a.dataset.to === "top" ? el.querySelector("#h-top") : el.querySelector("#h-" + a.dataset.to);
    t && el.scrollTo({ top: a.dataset.to === "top" ? 0 : t.offsetTop - 64, behavior: "smooth" });
  });

  // player
  const au = el.querySelector("audio"), pp = el.querySelector(".hm-pp"), bar = el.querySelector(".hm-bar"), tm = el.querySelector(".hm-time");
  if (au) {
    const mmss = s => isFinite(s) ? Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0") : "0:00";
    pp.addEventListener("click", () => au.paused ? au.play() : au.pause());
    au.addEventListener("play", () => { pp.innerHTML = pause; pp.setAttribute("aria-label", "Pause"); });
    au.addEventListener("pause", () => { pp.innerHTML = play; pp.setAttribute("aria-label", "Play"); });
    au.addEventListener("timeupdate", () => { bar.firstChild.style.width = (au.currentTime / au.duration * 100 || 0) + "%"; tm.textContent = mmss(au.currentTime) + " / " + mmss(au.duration); });
    bar.addEventListener("click", e => { if (!au.duration) return; const r = bar.getBoundingClientRect(); au.currentTime = (e.clientX - r.left) / r.width * au.duration; });
  }

  // mailing list (same endpoint as the roof)
  const form = el.querySelector("form"), msg = el.querySelector(".hm-msg");
  form.addEventListener("submit", async e => {
    e.preventDefault(); msg.textContent = "Sending…";
    let o;
    try { const r = await fetch("/api/subscribe", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ email: form.email.value, hp: form.hp.value }) }); o = await r.json(); }
    catch (err) { o = { ok: false, error: "Couldn't reach the server. Try again." }; }
    msg.textContent = o.ok ? (o.already ? "You're already on the list." : "You're on the list.") : (o.error || "Try again.");
    if (o.ok) form.querySelector("button").disabled = true;
  });

  // up to the roof: the rooftop starts only now
  function toRoof() {
    if (au && !au.paused) au.pause();
    el.classList.add("hm-bye");
    root.classList.remove("home-on");
    window.MSHomeOpen = false;
    dispatchEvent(new Event("ms-home-close"));
    root.classList.add("home-done");
    setTimeout(() => { el.hidden = true; }, 750);
  }
  el.querySelectorAll("[data-roof]").forEach(b => b.addEventListener("click", toRoof));
  window.MSHome = { toRoof };
  }
})();
