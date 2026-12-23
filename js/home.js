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
  #home .hm-hero{position:relative;min-height:min(820px,92vh);display:flex;align-items:center;overflow:hidden;
    background:#000}
  /* layout 1 (Pat): text on the left with our three heads above MOTEL SMILE; the live video fills the empty right side, fading in from the left */
  #home .hm-vid{position:absolute;right:0;top:0;bottom:0;width:62%;height:100%;object-fit:cover;object-position:50% 45%;pointer-events:none;
    -webkit-mask-image:linear-gradient(90deg,transparent 0%,rgba(0,0,0,.5) 22%,#000 48%);mask-image:linear-gradient(90deg,transparent 0%,rgba(0,0,0,.5) 22%,#000 48%)}
  #home .hm-heads{display:flex;align-items:flex-start;width:min(520px,100%);margin:0 0 -48px -6px;pointer-events:none;justify-content:flex-start;position:relative;top:-40px}   /* heads slid up; text stays put */
  #home .hm-heads img{width:40%;margin:9% -8% 0;aspect-ratio:4/5;object-fit:cover}
  #home .hm-heads img.mid{margin-top:0;z-index:2}   /* Pat higher than Jordan and Jacob */
  #home .hm-band{display:block;width:min(760px,62vw);height:auto;margin:-40px 0 -70px calc(50% - 50vw);pointer-events:none;-webkit-mask-image:radial-gradient(62% 70% at 46% 42%,#000 30%,rgba(0,0,0,.55) 58%,transparent 88%);mask-image:radial-gradient(62% 70% at 46% 42%,#000 30%,rgba(0,0,0,.55) 58%,transparent 88%)}
  #home .hm-grain{position:absolute;inset:-50%;z-index:1;pointer-events:none;opacity:.16;mix-blend-mode:overlay;
    background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .5 0 0 0 0 .5 0 0 0 0 .5 0 0 0 1.4 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
    animation:hmGrain .9s steps(4) infinite}
  @keyframes hmGrain{0%{transform:translate(0,0)}25%{transform:translate(-3%,2%)}50%{transform:translate(2%,-3%)}75%{transform:translate(-2%,-1%)}}
  @media (prefers-reduced-motion:reduce){#home .hm-grain{animation:none}}
  #home .hm-hero::after{content:"";position:absolute;inset:0;z-index:1;background:radial-gradient(100% 80% at 50% 60%,transparent 55%,rgba(0,0,0,.55) 100%),linear-gradient(transparent 70%,rgba(11,11,13,.7) 88%,#0b0b0d 100%);pointer-events:none}
  #home .hm-hero .hm-wrap{position:relative;z-index:2;width:100%;padding:28px 24px 48px}
  #home .hm-eyebrow{font-size:12px;font-weight:600;letter-spacing:.22em;text-transform:uppercase;color:#9a9aa5;margin:0 0 14px}
  #home h1{margin:0;font:900 clamp(56px,10vw,128px)/.88 "Inter Tight",Inter,sans-serif;letter-spacing:-.02em;text-transform:uppercase}
  #home .hm-lede{margin:18px 0 28px;font-size:18px;color:#c9c9d1;max-width:30ch}
  /* left side in the roof's style (Pat): pink neon script sign, mono tag line, neon-tube pills */
  #home h1.hm-neon{font:400 clamp(72px,9.5vw,138px)/.95 Yellowtail,"Brush Script MT",cursive;text-transform:none;letter-spacing:0;color:#fff;white-space:nowrap;
    text-shadow:0 0 6px #ff3d7f,0 0 22px #ff3d7f,0 0 44px rgba(255,61,127,.6);transform:rotate(-4deg);transform-origin:0 60%;margin:6px 0 4px;animation:hmBuzz 7s infinite}
  @keyframes hmBuzz{0%,91%,100%{opacity:1}92%{opacity:.55}93%{opacity:1}95%{opacity:.7}96%{opacity:1}}
  @media (prefers-reduced-motion:reduce){#home h1.hm-neon{animation:none}}
  #home .hm-hero .hm-eyebrow{font:400 12px "IBM Plex Mono",ui-monospace,monospace;letter-spacing:.32em;color:#d6f0ff;opacity:.85}
  #home .hm-hero .hm-lede{font-family:"IBM Plex Mono",ui-monospace,monospace;font-size:15px;color:#b3bccd;letter-spacing:.02em}
  #home .hm-btn.hm-pill{background:rgba(5,6,10,.55);color:#fff;font:400 18px "Tilt Neon",system-ui,sans-serif;padding:10px 20px;border:2.5px solid var(--c);box-shadow:0 0 12px var(--c),inset 0 0 8px rgba(255,255,255,.04);text-shadow:0 0 8px var(--c)}
  #home .hm-btn.hm-pill svg{filter:drop-shadow(0 0 4px var(--c))}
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

  /* photo hero (Pat, 2026-12-22): one real band photo on top, plain text underneath */
  #home .hm-hero{display:block;min-height:0;background:#0b0b0d}
  #home .hm-photo{display:block;position:relative}
  #home .hm-photo img{display:block;width:100%;height:min(64vh,62.5vw);object-fit:cover;object-position:50% 46%;
    -webkit-mask-image:linear-gradient(#000 70%,transparent 100%);mask-image:linear-gradient(#000 70%,transparent 100%)}
  #home .hm-hero::after{display:none}
  #home .hm-hero .hm-wrap{position:relative;z-index:2;padding:0 24px 72px;margin-top:-40px;max-width:1120px;margin-left:auto;margin-right:auto}
  #home .hm-hero h1{font-size:clamp(52px,7vw,104px)}
  #home .hm-hero .hm-eyebrow{font:600 12px Inter,sans-serif;letter-spacing:.22em;color:#d0d0d8;opacity:1}
  #home .hm-hero .hm-lede{font:400 18px Inter,sans-serif;color:#dadae0;letter-spacing:0}
  @media (max-width:760px){
    #home nav ul{display:none}
    #home nav .hm-roofbtn{margin-left:auto}
    #home .hm-hero{min-height:0;align-items:flex-start}#home .hm-vid{width:100%;height:62%;top:auto;bottom:0;object-position:56% 40%;-webkit-mask-image:linear-gradient(transparent,rgba(0,0,0,.6) 30%,#000 60%);mask-image:linear-gradient(transparent,rgba(0,0,0,.6) 30%,#000 60%)}#home .hm-hero .hm-wrap{padding-top:8px}#home .hm-heads{width:100%;margin-left:-10px;justify-content:center;top:-12px}#home .hm-band{width:calc(100% + 48px);margin:-10px 0 -40px -24px}
    #home .hm-hero::after{background:linear-gradient(transparent 45%,rgba(11,11,13,.55) 70%,#0b0b0d 96%)}
    #home .hm-hero .hm-wrap{padding:4px 24px 44px}#home h1.hm-neon{font-size:clamp(58px,17vw,84px)}
    #home .hm-rel{grid-template-columns:1fr;gap:18px}#home .hm-cover{width:120px}
    #home .hm-mem{grid-template-columns:repeat(3,1fr);gap:8px}#home .hm-mem figcaption{display:block}#home .hm-mem figcaption b{display:block;font-size:16px}#home .hm-mem figcaption span{font-size:12px}
    #home .hm-show{grid-template-columns:84px 1fr}
    #home .hm-show .hm-t{grid-column:1/-1}
    #home section.hm-blk{padding:60px 0}
  }
  html.home-on,html.home-on body{overflow:hidden!important}
  @media (max-width:760px){#home .hm-photo img{height:auto;aspect-ratio:1000/1194}#home .hm-hero .hm-wrap{margin-top:-28px;padding:0 24px 48px}#home .hm-hero h1{font-size:clamp(52px,15vw,72px)}}
  #home .hm-hbar{display:grid;grid-template-columns:1fr auto;gap:12px;margin-top:22px}
  #home .hm-card{all:unset;box-sizing:border-box;display:flex;align-items:center;gap:14px;padding:12px 16px;border-radius:12px;background:rgba(14,14,18,.75);border:1.5px solid color-mix(in srgb,var(--c) 70%,transparent);box-shadow:0 0 14px color-mix(in srgb,var(--c) 35%,transparent);min-width:0}
  #home button.hm-card{cursor:pointer;min-width:200px}
  #home .hm-card .hm-cl{display:flex;flex-direction:column;min-width:0}
  #home .hm-card small{font:600 10px Inter,sans-serif;letter-spacing:.2em;text-transform:uppercase;color:var(--c)}
  #home .hm-card b{font:600 17px Inter,sans-serif;color:#fff;white-space:nowrap}
  #home .hm-card em{font-style:normal;font-size:12px;color:#9a9aa5}
  #home .hm-np .hm-pp{width:40px;height:40px;background:transparent;color:#fff;border:2px solid var(--c)}
  #home .hm-np .hm-bar i{background:var(--c)}
  #home .hm-socrow{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}
  #home .hm-socrow[hidden]{display:none}
  @media (max-width:760px){#home .hm-hbar{grid-template-columns:1fr}#home .hm-np .hm-time{display:none}}
  #home .hm-np .hm-xbtn,#home .hm-mini .hm-xbtn{all:unset;cursor:pointer;flex:none;width:34px;height:34px;display:grid;place-items:center;border-radius:50%;color:#c9c9d1;border:1px solid #33333b}
  #home .hm-xbtn:hover{color:#fff;border-color:var(--c)}
  #home .hm-mini{position:fixed;left:12px;right:12px;bottom:12px;z-index:20;max-width:720px;margin:0 auto;display:flex;align-items:center;gap:12px;padding:10px 12px 10px 10px;border-radius:14px;background:rgba(16,16,20,.92);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border:1.5px solid color-mix(in srgb,var(--c) 60%,transparent);box-shadow:0 0 18px color-mix(in srgb,var(--c) 30%,transparent),0 10px 30px rgba(0,0,0,.5);transform:translateY(140%);transition:transform .35s;overflow:hidden}
  #home .hm-mini.on{transform:none}
  #home .hm-mbar{position:absolute;left:0;right:0;top:0;height:2px;background:#2a2a31}#home .hm-mbar i{display:block;height:100%;width:0;background:var(--c)}
  #home .hm-mopen{all:unset;cursor:pointer;flex:1;display:flex;align-items:center;gap:12px;min-width:0}
  #home .hm-mart,#home .hm-sart{display:block;flex:none;border-radius:8px;background:#141417 url(img/smile-logo-256.webp) 50%/62% no-repeat;border:1px solid #2a2a31}
  #home .hm-mart{width:42px;height:42px}
  #home .hm-mini small{font:600 10px Inter,sans-serif;letter-spacing:.2em;text-transform:uppercase;color:var(--c)}
  #home .hm-mini b{display:block;font:600 15px Inter,sans-serif;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  #home .hm-mini .hm-pp{width:40px;height:40px;background:transparent;color:#fff;border:2px solid var(--c)}
  #home .hm-sheet{position:fixed;inset:0;z-index:30;display:grid;place-items:center}
  #home .hm-sheet[hidden]{display:none}
  #home .hm-sbg{position:absolute;inset:0;background:rgba(0,0,0,.6);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);animation:hmfade .3s}
  #home .hm-spanel{position:relative;width:min(460px,92vw);max-height:90vh;overflow:auto;padding:28px 28px 20px;border-radius:20px;background:linear-gradient(180deg,#1a1320,#0e0e12 45%);border:1px solid #2a2a31;box-shadow:0 0 40px color-mix(in srgb,var(--c) 25%,transparent);animation:hmup .35s cubic-bezier(.2,.8,.2,1)}
  @keyframes hmup{from{transform:translateY(40px);opacity:0}}@keyframes hmfade{from{opacity:0}}
  #home .hm-sclose{all:unset;cursor:pointer;position:absolute;top:14px;right:14px;width:36px;height:36px;display:grid;place-items:center;border-radius:50%;color:#c9c9d1;background:rgba(255,255,255,.06)}
  #home .hm-sart{width:min(260px,60vw);aspect-ratio:1;margin:8px auto 22px;box-shadow:0 20px 50px rgba(0,0,0,.6)}
  #home .hm-shead small{font:600 10px Inter,sans-serif;letter-spacing:.2em;text-transform:uppercase;color:var(--c)}
  #home .hm-shead h3{margin:4px 0 2px;font:800 30px/1.1 "Inter Tight",Inter,sans-serif;color:#fff}
  #home .hm-shead span{font-size:14px;color:#9a9aa5}
  #home .hm-sbar{margin-top:20px;height:5px}#home .hm-sbar i{background:var(--c)}
  #home .hm-stimes{display:flex;justify-content:space-between;font-size:12px;color:#9a9aa5;margin-top:8px;font-variant-numeric:tabular-nums}
  #home .hm-sctl{display:flex;justify-content:center;margin:10px 0 18px}
  #home .hm-bigpp{width:68px;height:68px;background:#fff;color:#0b0b0d}#home .hm-bigpp svg{width:24px;height:24px}
  #home .hm-sicons{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin-bottom:18px}
  #home .hm-tracks{list-style:none;margin:0;padding:12px 0 0;border-top:1px solid #23232a}
  #home .hm-tracks li{display:grid;grid-template-columns:34px 1fr auto;align-items:center;gap:8px;padding:10px 4px;border-bottom:1px solid #18181d;font-size:15px}
  #home .hm-tracks .hm-tn{font-size:12px;color:#6a6a75;font-variant-numeric:tabular-nums}
  #home .hm-tracks b{font-weight:500;color:#dcdce2}
  #home .hm-tracks .hm-tl{font-size:12px;color:#6a6a75}
  #home .hm-tracks li.on b,#home .hm-tracks li.on .hm-tn{color:var(--c)}
  #home .hm-tracks li.soon{opacity:.55}
  @media (max-width:760px){#home .hm-sheet{place-items:end stretch}#home .hm-spanel{width:100%;max-height:100%;height:100%;border-radius:0;padding:max(20px,env(safe-area-inset-top)) 22px 30px}#home .hm-sart{width:min(300px,74vw);margin-top:36px}#home .hm-mini{left:8px;right:8px;bottom:max(8px,env(safe-area-inset-bottom))}}
`;
  const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  const fmt = d => { const t = new Date(d + "T12:00:00"); return { m: t.toLocaleString("en-US", { month: "short" }), d: t.getDate(), w: t.toLocaleString("en-US", { weekday: "short" }) }; };
  const linkChip = (k, label) => links[k] ? `<a class="hm-chip" href="${esc(links[k])}" target="_blank" rel="noopener">${label}</a>` : `<span class="hm-chip hm-soon">${label} · soon</span>`;
  const play = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l13-7.5z"/></svg>';
  const upArrow = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 15l6-6 6 6"/></svg>';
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
    <picture class="hm-photo"><source media="(max-width:760px)" srcset="img/home/band-stage-tall.webp?v=3"><img src="img/home/band-stage.webp?v=3" alt="Motel Smile live: Jordan, Jacob and Pat"></picture>
    <div class="hm-wrap">
      
      <p class="hm-eyebrow">${esc(band.from || "New York")} · Rock</p>
      <h1>Motel Smile</h1>
      <div class="hm-hbar">
        <div class="hm-card hm-np" id="h-music" style="--c:#ff3d7f">
          <div class="hm-cl"><small>Now playing</small><b>${esc(feat.title || featRec.title || "Don't Mind It")}</b></div>
          ${featRec.audio ? `<button class="hm-pp" aria-label="Play">${play}</button><div class="hm-bar" role="slider" aria-label="Seek" tabindex="0"><i></i></div><span class="hm-time">0:00 / ${esc(feat.length || "0:00")}</span><audio preload="none" src="${esc(featRec.audio)}"></audio>` : ""}
          <button class="hm-xbtn" data-open-player aria-label="Open player">${upArrow}</button>
        </div>
        <button class="hm-card hm-fol" style="--c:#3ca8ff" aria-expanded="false"><div class="hm-cl"><small>Follow</small><b>@motelsmile</b><em>Socials</em></div></button>
      </div>
      <div class="hm-socrow" hidden>${(C.socials || []).map(x => x.url ? `<a class="hm-chip" href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.platform)}</a>` : `<span class="hm-chip hm-soon">${esc(x.platform)} · soon</span>`).join("")}</div>
    </div>
  </header>
  <section class="hm-blk" id="h-shows"><div class="hm-wrap">
    <h2>Shows</h2>
    ${shows.length ? shows.map(s => { const d = fmt(s.date); return `<div class="hm-show"><div class="hm-d"><small>${d.w}</small>${d.m} ${d.d}</div><div class="hm-v"><b>${esc(s.venue)}</b><span>${esc(s.city || "")}${s.time ? " · " + esc(s.time) : ""}</span></div><div class="hm-t">${s.tickets ? `<a class="hm-btn hm-ghost" href="${esc(s.tickets)}" target="_blank" rel="noopener">Tickets</a>` : ""}</div></div>`; }).join("")
      : `<p class="hm-empty">No shows on the calendar right now. The list hears about new dates first.</p>`}
  </div></section>
  <section class="hm-blk" id="h-about"><div class="hm-wrap hm-about">
    <h2>The band</h2>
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
  </div></footer>
  <div class="hm-mini" style="--c:#ff3d7f" aria-hidden="true">
    <div class="hm-mbar"><i></i></div>
    <button class="hm-mopen" data-open-player aria-label="Open player"><span class="hm-mart"></span><span class="hm-cl"><small>Now playing</small><b>${esc(feat.title || featRec.title || "Don't Mind It")}</b></span></button>
    <button class="hm-pp" aria-label="Play">${play}</button>
    <button class="hm-xbtn" data-open-player aria-label="Open player">${upArrow}</button>
  </div>
  <div class="hm-sheet" role="dialog" aria-modal="true" aria-label="Player" hidden style="--c:#ff3d7f">
    <div class="hm-sbg" data-close-player></div>
    <div class="hm-spanel">
      <button class="hm-sclose" data-close-player aria-label="Close player"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 9l6 6 6-6"/></svg></button>
      <div class="hm-sart"></div>
      <div class="hm-shead"><small>Now playing</small><h3>${esc(feat.title || featRec.title || "Don't Mind It")}</h3><span>Motel Smile · ${esc(feat.status || "Out now")}</span></div>
      <div class="hm-sbar hm-bar" role="slider" aria-label="Seek" tabindex="0"><i></i></div>
      <div class="hm-stimes"><span class="hm-tcur">0:00</span><span class="hm-tdur">${esc(feat.length || "0:00")}</span></div>
      <div class="hm-sctl"><button class="hm-pp hm-bigpp" aria-label="Play">${play}</button></div>
      ${Object.values(links).some(Boolean) ? `<div class="hm-sicons">${linkChip("spotify", "Spotify")}${linkChip("apple", "Apple Music")}${linkChip("youtube", "YouTube")}${linkChip("bandcamp", "Bandcamp")}</div>` : ""}
      <ol class="hm-tracks">
        <li class="on"><span class="hm-tn">01</span><b>${esc(feat.title || featRec.title || "Don't Mind It")}</b><span class="hm-tl">${esc(feat.length || "")}</span></li>
        ${records.filter(r => r.soon).map((r, i) => `<li class="soon"><span class="hm-tn">${String(i + 2).padStart(2, "0")}</span><b>${esc(r.title)}</b><span class="hm-tl">Coming soon</span></li>`).join("")}
      </ol>
    </div>
  </div>`;
  document.body.appendChild(el);
  root.classList.add("home-on");

  // hero: our real live footage from the old site (The Warehouse), black and white, muted loop
  const vid = el.querySelector(".hm-vid");
  if (vid) { const pl = () => { const p = vid.play(); p && p.catch(() => {}); }; vid.muted = true; pl(); }

  // in-page links scroll the homepage
  el.addEventListener("click", e => {
    const a = e.target.closest("[data-to]"); if (!a) return;
    e.preventDefault();
    if (a.dataset.to === "music") { openP(); return; }
    const t = a.dataset.to === "top" ? el.querySelector("#h-top") : el.querySelector("#h-" + a.dataset.to);
    t && el.scrollTo({ top: a.dataset.to === "top" ? 0 : t.offsetTop - 64, behavior: "smooth" });
  });

  // player
  const au = el.querySelector("audio"), pps = el.querySelectorAll(".hm-pp"), bars = el.querySelectorAll(".hm-bar"), tms = el.querySelectorAll(".hm-time");
  if (au) {
    const mmss = s => isFinite(s) ? Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0") : "0:00";
    pps.forEach(pp => pp.addEventListener("click", () => au.paused ? au.play() : au.pause()));
    au.addEventListener("play", () => pps.forEach(pp => { pp.innerHTML = pause; pp.setAttribute("aria-label", "Pause"); }));
    au.addEventListener("pause", () => pps.forEach(pp => { pp.innerHTML = play; pp.setAttribute("aria-label", "Play"); }));
    au.addEventListener("timeupdate", () => { bars.forEach(bar => bar.firstChild.style.width = (au.currentTime / au.duration * 100 || 0) + "%"); tms.forEach(tm => tm.textContent = mmss(au.currentTime) + " / " + mmss(au.duration)); el.querySelector(".hm-mbar i").style.width = (au.currentTime / au.duration * 100 || 0) + "%"; el.querySelector(".hm-tcur").textContent = mmss(au.currentTime); if (isFinite(au.duration)) el.querySelector(".hm-tdur").textContent = mmss(au.duration); });
    bars.forEach(bar => bar.addEventListener("click", e => { if (!au.duration) return; const r = bar.getBoundingClientRect(); au.currentTime = (e.clientX - r.left) / r.width * au.duration; }));
  }

  const sheet = el.querySelector(".hm-sheet"), mini = el.querySelector(".hm-mini"), np = el.querySelector(".hm-np");
  const openP = () => { sheet.hidden = false; };
  const closeP = () => { sheet.hidden = true; };
  el.querySelectorAll("[data-open-player]").forEach(b => b.addEventListener("click", openP));
  el.querySelectorAll("[data-close-player]").forEach(b => b.addEventListener("click", closeP));
  np.addEventListener("click", e => { if (!e.target.closest("button,.hm-bar,a")) openP(); });
  addEventListener("keydown", e => { if (e.key === "Escape" && !sheet.hidden) closeP(); });
  new IntersectionObserver(([en]) => { const on = !en.isIntersecting && en.boundingClientRect.top < 0; mini.classList.toggle("on", on); mini.setAttribute("aria-hidden", !on); }, { root: el }).observe(np);
  const fol = el.querySelector(".hm-fol"), srow = el.querySelector(".hm-socrow");
  fol && fol.addEventListener("click", () => { const o = srow.hidden; srow.hidden = !o; fol.setAttribute("aria-expanded", o); });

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
