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
  #home section.hm-blk{padding:52px 0;border-top:1px solid #1a1a1f}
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
  #home .hm-mem img{width:100%;height:auto;aspect-ratio:720/765;object-fit:cover;display:block;border-radius:4px;background:#000}
  #home .hm-mem figcaption{display:flex;justify-content:flex-start;gap:10px;align-items:baseline;padding:12px 2px 0}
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
    #home nav ul{gap:13px}#home nav ul a{font-size:13px;white-space:nowrap}#home nav .hm-wrap{gap:10px;padding:0 16px}#home .hm-brand{white-space:nowrap;font-size:14px}#home .hm-brand img{width:26px;height:26px}
    #home .hm-hero{min-height:0;align-items:flex-start}#home .hm-vid{width:100%;height:62%;top:auto;bottom:0;object-position:56% 40%;-webkit-mask-image:linear-gradient(transparent,rgba(0,0,0,.6) 30%,#000 60%);mask-image:linear-gradient(transparent,rgba(0,0,0,.6) 30%,#000 60%)}#home .hm-hero .hm-wrap{padding-top:8px}#home .hm-heads{width:100%;margin-left:-10px;justify-content:center;top:-12px}#home .hm-band{width:calc(100% + 48px);margin:-10px 0 -40px -24px}
    #home .hm-hero::after{background:linear-gradient(transparent 45%,rgba(11,11,13,.55) 70%,#0b0b0d 96%)}
    #home .hm-hero .hm-wrap{padding:4px 24px 44px}#home h1.hm-neon{font-size:clamp(58px,17vw,84px)}
    #home .hm-rel{grid-template-columns:1fr;gap:18px}#home .hm-cover{width:120px}
    #home .hm-mem{grid-template-columns:repeat(3,1fr);gap:8px}#home .hm-mem figcaption{display:block}#home .hm-mem figcaption b{display:block;font-size:16px}#home .hm-mem figcaption span{font-size:12px}
    #home .hm-show{grid-template-columns:84px 1fr}
    #home .hm-show .hm-t{grid-column:1/-1}
    #home section.hm-blk{padding:36px 0}
  }
  html.home-on,html.home-on body{overflow:hidden!important}
  @media (max-width:760px){#home .hm-photo img{height:auto;aspect-ratio:1800/1000;object-position:50% 100%;-webkit-mask-image:linear-gradient(#000 70%,transparent);mask-image:linear-gradient(#000 70%,transparent)}#home .hm-hero .hm-wrap{margin-top:-30px;padding:0 24px 24px}#home section#h-about{padding-top:20px}#home .hm-hero h1{font-size:clamp(52px,15vw,72px)}}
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
  #home .hm-hbar{align-items:start}
  #home .hm-np{display:block;padding:0}
  #home .hm-np .hm-row{display:flex;align-items:center;gap:14px;padding:0 16px;height:68px;box-sizing:border-box;cursor:pointer}
  #home .hm-np .hm-xbtn{all:unset;cursor:pointer;flex:none;width:34px;height:34px;display:grid;place-items:center;border-radius:50%;color:#c9c9d1;border:1px solid #33333b;transition:transform .35s}
  #home .hm-np .hm-xbtn:hover{color:#fff;border-color:var(--c)}
  #home .hm-np.open .hm-xbtn{transform:rotate(180deg)}
  #home .hm-np .hm-xp{display:grid;grid-template-rows:0fr;transition:grid-template-rows .4s cubic-bezier(.2,.8,.2,1)}
  #home .hm-np.open .hm-xp{grid-template-rows:1fr}
  #home .hm-np .hm-xpin{overflow:hidden;min-height:0;display:grid;grid-template-columns:250px 1fr;gap:30px;padding:0 16px;opacity:0;transition:opacity .3s,padding .4s}
  #home .hm-np.open .hm-xpin{padding:18px 16px 18px;border-top:1px solid #26262d;opacity:1}
  
  #home .hm-socrow{align-items:center}
  #home .hm-join{display:flex;align-items:center;gap:10px;flex-wrap:wrap;flex-basis:100%;margin-top:6px}
  #home .hm-join span{font-size:13px;color:#c9c9d1}
  #home .hm-join form{flex:1;max-width:420px;gap:8px}
  #home .hm-join input[type=email]{padding:8px 14px;font-size:14px;min-width:180px}
  #home .hm-join .hm-btn{padding:8px 16px;font-size:13px}
  #home .hm-join .hm-msg{margin:0;flex-basis:100%;min-height:0}
  #home .hm-fol{display:block;padding:0;width:300px;flex:none}
  #home .hm-fol .hm-row{display:flex;align-items:center;justify-content:space-between;gap:14px;padding:0 16px;height:68px;box-sizing:border-box;cursor:pointer}
  #home .hm-fol .hm-cl b{font-size:19px}
  #home .hm-fol .hm-xbtn{all:unset;flex:none;width:34px;height:34px;display:grid;place-items:center;border-radius:50%;color:#c9c9d1;border:1px solid #33333b;transition:transform .35s}
  #home .hm-fol.open .hm-xbtn{transform:rotate(180deg)}
  #home .hm-fol .hm-xp{display:grid;grid-template-rows:0fr;transition:grid-template-rows .4s cubic-bezier(.2,.8,.2,1)}
  #home .hm-fol.open .hm-xp{grid-template-rows:1fr}
  #home .hm-fol .hm-xpin{overflow:hidden;min-height:0;padding:0 16px;opacity:0;transition:opacity .3s,padding .4s}
  #home .hm-fol.open .hm-xpin{padding:16px;border-top:1px solid #26262d;opacity:1}
  #home .hm-fol .hm-socrow{margin:0}
  #home .hm-fol .hm-join{margin-top:14px}
  #home .hm-fol .hm-join form{max-width:none}
  #home .hm-fol .hm-join input[type=email]{min-width:0}
  @media (max-width:760px){#home .hm-fol{width:auto}}
  #home .hm-np .hm-side{display:flex;flex-direction:column;gap:18px;min-width:0}
  #home .hm-np .hm-main{all:unset;cursor:pointer;display:grid;grid-template-columns:22px 1fr auto;align-items:center;gap:12px;padding:14px 16px;border-radius:10px;background:rgba(255,61,127,.08);border:1px solid rgba(255,61,127,.3)}
  #home .hm-np .hm-main:hover{background:rgba(255,61,127,.14)}
  #home .hm-np .hm-main b{font:700 18px Inter,sans-serif;color:#fff}
  #home .hm-np .hm-main .hm-tl{font-size:13px;color:#9a9aa5;font-variant-numeric:tabular-nums}
  #home .hm-np .hm-eq{display:flex;align-items:flex-end;gap:3px;height:16px}
  #home .hm-np .hm-eq i{width:4px;height:30%;background:var(--c);border-radius:1px}
  #home .hm-np.playing .hm-eq i{animation:hmeq .9s ease-in-out infinite}
  #home .hm-np.playing .hm-eq i:nth-child(2){animation-delay:-.3s}#home .hm-np.playing .hm-eq i:nth-child(3){animation-delay:-.6s}
  @keyframes hmeq{0%,100%{height:25%}50%{height:100%}}
  #home .hm-np .hm-xpin{align-items:center}
  #home .hm-deck{position:relative;width:260px;height:170px}
  #home .hm-sleeve{position:absolute;left:0;top:0;width:170px;height:170px;border-radius:6px;background:#141417 url(img/smile-logo-256.webp) 50%/70% no-repeat;border:1px solid #2a2a31;box-shadow:6px 10px 30px rgba(0,0,0,.65);z-index:2}
  #home .hm-vinyl{position:absolute;left:0;top:5px;width:160px;height:160px;transition:left .8s cubic-bezier(.2,.8,.2,1) .15s;z-index:1;touch-action:none;cursor:grab}
  #home .hm-np.open .hm-vinyl{left:96px}
  #home .hm-vinyl:active{cursor:grabbing}
  #home .hm-vspin{width:100%;height:100%;border-radius:50%;background:repeating-radial-gradient(circle,#0b0b0d 0 2px,#16161a 2px 3px);box-shadow:0 0 0 1px #000,inset 0 0 0 6px #0b0b0d,0 10px 30px rgba(0,0,0,.6);position:relative}
  #home .hm-vspin::after{content:"";position:absolute;inset:0;border-radius:50%;background:conic-gradient(from 30deg,transparent 0 40deg,rgba(255,255,255,.09) 55deg,transparent 70deg 210deg,rgba(255,255,255,.06) 225deg,transparent 240deg)}
  #home .hm-label{position:absolute;inset:33%;border-radius:50%;background:#ff3d7f url(img/smile-logo-96.webp) 50%/78% no-repeat;box-shadow:0 0 0 2px #0b0b0d}
  #home .hm-label::after{content:"";position:absolute;left:50%;top:50%;width:6px;height:6px;margin:-3px;border-radius:50%;background:#0b0b0d}
  #home .hm-wave{position:relative;height:64px;cursor:pointer;touch-action:none}
  #home .hm-wave canvas{width:100%;height:100%;display:block}
  #home .hm-crate small{display:flex;justify-content:space-between;font:600 10px Inter,sans-serif;letter-spacing:.2em;text-transform:uppercase;color:#7a7a85;margin-bottom:10px}
  #home .hm-crate small em{font-style:normal;letter-spacing:.08em;text-transform:none;color:#5e5e69}
  #home .hm-crow{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;padding:8px 4px 14px;scrollbar-width:none}
  #home .hm-crow::-webkit-scrollbar{display:none}
  #home .hm-slv{scroll-snap-align:start;flex:none;width:112px;height:112px;margin-right:8px;border-radius:5px;padding:10px;box-sizing:border-box;display:flex;flex-direction:column;justify-content:flex-end;position:relative;transform:rotate(var(--r));transition:transform .25s,margin .25s;background:linear-gradient(150deg,hsl(var(--h) 45% 22%),#0e0e12 75%);border:1px solid rgba(255,255,255,.08);box-shadow:-6px 6px 18px rgba(0,0,0,.6)}
  #home .hm-slv:hover,#home .hm-slv:focus{transform:translateY(-10px) rotate(0);margin-right:4px;z-index:3}
  #home .hm-slv b{font:700 13px/1.15 Inter,sans-serif;color:#fff}
  #home .hm-slv span{position:absolute;top:8px;right:8px;transform:rotate(8deg);font:700 8px Inter,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#0b0b0d;background:#ffb23d;padding:3px 6px;border-radius:2px}
  #home .hm-np{--pulse:0}
  #home .hm-np.playing{box-shadow:0 0 calc(14px + var(--pulse) * 40px) color-mix(in srgb,var(--c) calc(35% + var(--pulse) * 50%),transparent);border-color:color-mix(in srgb,var(--c) calc(70% + var(--pulse) * 30%),#fff)}
  #home .hm-photo img{filter:brightness(calc(1 + var(--pulse,0) * .18)) saturate(calc(1 + var(--pulse,0) * .25))}
  @media (max-width:760px){#home .hm-deck{width:250px;height:160px;margin:0 auto}#home .hm-sleeve{width:160px;height:160px}#home .hm-vinyl{width:150px;height:150px;top:5px}#home .hm-np.open .hm-vinyl{left:96px}#home .hm-np .hm-main .hm-tl{display:none}#home .hm-np .hm-xpin{grid-template-columns:1fr}}
  #home .hm-rf{display:grid;grid-template-columns:1.35fr 1fr;gap:36px;align-items:center}
  #home .hm-rimg{position:relative;border-radius:12px;overflow:hidden;border:1px solid #26262d;box-shadow:0 20px 50px rgba(0,0,0,.5)}
  #home .hm-rimg img{display:block;width:100%;height:auto;aspect-ratio:1600/770;object-fit:cover;filter:saturate(.9) brightness(.85)}
  #home .hm-rimg::after{content:"";position:absolute;inset:0;background:linear-gradient(transparent 55%,rgba(11,11,13,.55))}
  #home .hm-sticker{position:absolute;z-index:2;top:18px;right:18px;transform:rotate(6deg);font:800 13px Inter,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#0b0b0d;background:#ffb23d;padding:8px 14px;border-radius:3px;box-shadow:0 6px 18px rgba(0,0,0,.45)}
  #home .hm-rtxt h3{margin:0 0 10px;font:800 clamp(26px,3vw,36px)/1.1 "Inter Tight",Inter,sans-serif;color:#fff}
  #home .hm-rtxt>p{margin:0 0 20px;color:#c9c9d1;font-size:16px;max-width:42ch}
  #home .hm-rtxt ul{list-style:none;margin:0 0 18px;padding:0;display:grid;grid-template-columns:1fr 1fr;gap:14px 20px}
  #home .hm-rtxt li{display:flex;flex-direction:column;padding-left:16px;border-left:2px solid #ff3d7f}
  #home .hm-rtxt li:nth-child(6n+2){border-color:#5dff9e}#home .hm-rtxt li:nth-child(6n+3){border-color:#3ca8ff}#home .hm-rtxt li:nth-child(6n+4){border-color:#ffb23d}#home .hm-rtxt li:nth-child(6n+5){border-color:#b26bff}#home .hm-rtxt li:nth-child(6n){border-color:#3ce6ff}
  #home .hm-rtxt li b{font-weight:600;color:#fff}#home .hm-rtxt li span{font-size:14px;color:#9a9aa5}
  #home .hm-rtxt .hm-rnote{margin:0;font-size:14px;color:#9a9aa5}
  @media (max-width:760px){#home .hm-rf{grid-template-columns:1fr;gap:24px}#home .hm-rimg img{height:auto}#home .hm-sticker{top:12px;right:12px;font-size:11px}}
  #home .hm-rsoc{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}
  @media (max-width:760px){
    #home .hm-mem{transition:grid-template-columns 1.1s cubic-bezier(.65,0,.35,1),gap 1.1s}
    #home .hm-mem figure{min-width:0;overflow:hidden;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:opacity .4s}
    #home .hm-mem img{height:530px;object-position:50% 45%;transition:height .55s cubic-bezier(.2,.8,.2,1)}
    #home .hm-mem.f0{grid-template-columns:4fr 1fr 1fr}#home .hm-mem.f1{grid-template-columns:1fr 4fr 1fr}#home .hm-mem.f2{grid-template-columns:1fr 1fr 4fr}
    #home .hm-mem figure.on figcaption{display:flex;gap:10px;align-items:baseline}
    #home .hm-mem figcaption{white-space:nowrap;overflow:hidden;text-overflow:clip}
    #home .hm-mem figure:nth-child(1) img,#home .hm-mem figure:nth-child(3) img{transform:scale(1.05);transform-origin:50% 44.7%;transition:height 1.1s cubic-bezier(.65,0,.35,1),transform 1.1s cubic-bezier(.65,0,.35,1)}
    #home .hm-mem figure.on img{transform:none}
  }
  #home .hm-rec,#home .hm-hfol{display:none}
  #home .hm-slv.hm-art{background-size:cover;background-position:center}
  #home .hm-slv.hm-art b{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
  #home .hm-disc span.hm-dart{overflow:hidden;width:74%!important;height:74%!important;background:#000}
  #home .hm-disc span.hm-dart img{width:100%!important;height:100%!important;object-fit:cover}
  @media (max-width:760px){
    #home .hm-hbar{display:block}
    #home .hm-rec{display:flex;align-items:center;gap:18px}
    #home .hm-recbtn{all:unset;cursor:pointer;flex:none;position:relative;width:88px;height:88px;border-radius:50%}
    #home .hm-disc{position:absolute;inset:0;border-radius:50%;background:repeating-radial-gradient(circle,#0d0d10 0 1.5px,#1d1d24 1.5px 3px);border:1.5px solid rgba(255,61,127,.7);box-shadow:0 0 20px rgba(255,61,127,.33);display:grid;place-items:center;animation:hmspin 3.2s linear infinite;animation-play-state:paused}
    #home .hm-rec.playing .hm-disc{animation-play-state:running}
    #home .hm-disc span{width:38px;height:38px;border-radius:50%;background:#ff3d7f;display:grid;place-items:center}
    #home .hm-disc img{width:32px;height:32px}
    #home .hm-badge{position:absolute;right:-4px;bottom:-4px;width:32px;height:32px;border-radius:50%;background:#0e0e12;border:2px solid #ff3d7f;display:grid;place-items:center;color:#fff}
    #home .hm-badge svg{width:12px;height:12px}
    #home .hm-rinfo{min-width:0}
    #home .hm-rinfo small{display:block;font:600 10px Inter,sans-serif;letter-spacing:.18em;text-transform:uppercase;color:#ff3d7f}
    #home .hm-rtitle{all:unset;cursor:pointer;display:flex;align-items:center;gap:6px;font:600 19px Inter,sans-serif;color:#fff;white-space:nowrap;margin:3px 0 10px}
    #home .hm-rtitle svg{flex:none;color:#ff3d7f;transition:transform .35s}
    #home .hm-np.open~.hm-rec .hm-rtitle svg,#home .hm-rec.pl-open .hm-rtitle svg{transform:rotate(180deg)}
    #home .hm-ttl{display:flex;align-items:flex-end;justify-content:space-between;gap:12px}
    #home .hm-hfol{all:unset;cursor:pointer;display:block;flex:none;text-align:right;margin-bottom:1.5px;padding-left:12px;border-left:2px solid #3aa0ff;white-space:nowrap}
    #home .hm-hfol small{display:block;font:600 10px Inter,sans-serif;letter-spacing:.2em;text-transform:uppercase;color:#3aa0ff}
    #home .hm-hfol b{display:block;font:600 15px Inter,sans-serif;color:#fff;margin-top:3px}
    #home .hm-hfol b svg{width:12px;height:12px;margin-left:5px;color:#3aa0ff;vertical-align:0}
    #home .hm-hfol[aria-expanded=true] b{color:#3aa0ff}
    #home .hm-rtitle{margin-bottom:0}
    #home .hm-rinfo{flex:1}
    #home .hm-rec{flex-wrap:wrap;gap:14px;row-gap:18px}
    #home .hm-rtitle{font-size:17px}
    #home .hm-unext{all:unset;cursor:pointer;flex:none;display:block}
    #home .hm-uslv{width:88px;height:88px;border-radius:8px;box-sizing:border-box;padding:8px 9px;display:flex;flex-direction:column;background:linear-gradient(150deg,hsl(10 55% 28%),#121216 80%);border:1px solid rgba(255,255,255,.1);box-shadow:0 4px 14px rgba(0,0,0,.5)}
    #home .hm-uslv small{font:600 8px Inter,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:rgba(255,255,255,.6)}
    #home .hm-uslv b{margin-top:auto;font:700 12px/1.15 Inter,sans-serif;color:#fff}
    #home .hm-uslv em{font:700 8px Inter,sans-serif;font-style:normal;letter-spacing:.14em;text-transform:uppercase;color:#ffb23d;margin-top:3px}
    #home .hm-rprog{flex:1 1 100%;display:flex;align-items:center;gap:14px}
    #home .hm-rtimes{flex:none;width:88px;text-align:center;font:500 11px Inter,sans-serif;color:#8b8b95;font-variant-numeric:tabular-nums;white-space:nowrap}
    #home .hm-rbar{flex:1;height:22px;display:flex;align-items:center;cursor:pointer;touch-action:none;position:relative}
    #home .hm-rbar:before{content:"";position:absolute;left:0;right:0;height:4px;border-radius:2px;background:#2c2c34}
    #home .hm-rbar i{position:relative;height:4px;border-radius:2px;background:#ff3d7f;width:0;box-shadow:0 0 8px rgba(255,61,127,.5)}
    #home .hm-rcur,#home .hm-rdur{font:500 11px Inter,sans-serif;color:#8b8b95;font-variant-numeric:tabular-nums}
    #home .hm-np .hm-deck,#home .hm-np .hm-main,#home .hm-np .hm-wave{display:none}
    #home .hm-np .hm-side{gap:0}
    #home .hm-crate .hm-swipe{display:none}
    #home .hm-crow{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px 8px;overflow:visible;padding:4px 0 2px}
    #home .hm-slv{width:auto;height:auto;aspect-ratio:1;margin:0;padding:7px}
    #home .hm-slv:hover,#home .hm-slv:focus{margin:0}
    #home .hm-slv{min-width:0;transform:none}
    #home .hm-slv b{font-size:10px;line-height:1.15;white-space:normal;overflow-wrap:break-word}
    #home .hm-slv span{display:none}
    #home .hm-hbar>.hm-card{display:block;width:auto;padding:0;border:0;background:none;box-shadow:none;margin:0}
    #home .hm-hbar>.hm-card>.hm-row{display:none}
    #home .hm-hbar>.hm-card.open{margin-top:16px;border:1.5px solid color-mix(in srgb,var(--c) 70%,transparent);background:rgba(14,14,18,.85);box-shadow:0 0 14px color-mix(in srgb,var(--c) 35%,transparent);border-radius:12px}
    #home .hm-hbar>.hm-card.open .hm-xpin{border-top:0}
  }
  @keyframes hmspin{to{transform:rotate(360deg)}}
  #home .hm-sheet{position:fixed;inset:0;z-index:200;pointer-events:none}
  #home.hm-locked,html.hm-locked,html.hm-locked body{overflow:hidden!important}
  #home .hm-sbg{touch-action:none}
  #home .hm-sheet,#home .hm-spanel{overscroll-behavior:contain}
  #home .hm-sheet.open .hm-spanel{touch-action:pan-y}
  #home .hm-sbg{position:absolute;inset:0;background:rgba(0,0,0,.6);opacity:0;transition:opacity .3s}
  #home .hm-spanel{position:absolute;left:0;right:0;bottom:0;box-sizing:border-box;background:#0e0e12;border-top:1.5px solid rgba(58,160,255,.7);border-radius:20px 20px 0 0;padding:10px 24px calc(26px + env(safe-area-inset-bottom));box-shadow:0 -10px 40px rgba(0,0,0,.6),0 -2px 18px rgba(58,160,255,.18);transform:translateY(105%);transition:transform .38s cubic-bezier(.2,.8,.2,1)}
  #home .hm-sheet.open{pointer-events:auto}
  #home .hm-sheet.open .hm-sbg{opacity:1}
  #home .hm-sheet.open .hm-spanel{transform:translateY(var(--dy,0))}
  #home .hm-sheet.drag .hm-spanel{transition:none}
  #home .hm-sgrab{all:unset;display:block;width:40px;height:4px;border-radius:2px;background:#3a3a43;margin:2px auto 18px;cursor:pointer}
  #home .hm-shead{display:flex;align-items:center;gap:12px;margin-bottom:18px}
  #home .hm-shead img{width:44px;height:44px}
  #home .hm-shead b{display:block;font:800 19px Inter,sans-serif;color:#fff}
  #home .hm-shead span{display:block;font:13px Inter,sans-serif;color:#8b8b95;margin-top:2px}
  #home .hm-sgrid{display:grid;grid-template-columns:1fr 1fr;gap:10px}
  #home .hm-stile{display:flex;align-items:center;justify-content:space-between;height:52px;padding:0 14px;border-radius:12px;background:#17171c;border:1px solid #26262d;font:600 15px Inter,sans-serif;color:#fff;text-decoration:none}
  #home .hm-stile:active{background:#1f1f26;border-color:rgba(58,160,255,.6)}
  #home .hm-stile svg{color:#7b7b86}
  #home .hm-sheet .hm-join{margin-top:16px}
  #home .hm-sheet .hm-join span{display:none}
  #home .hm-sheet .hm-join form{max-width:none}
  #home .hm-sheet .hm-join input[type=email]{min-width:0;padding:12px 16px;font-size:15px}
  #home .hm-sheet .hm-join .hm-btn{padding:12px 20px;font-size:14px}
  #home .hm-sheet.hm-pink .hm-spanel{border-top-color:rgba(255,61,127,.7);box-shadow:0 -10px 40px rgba(0,0,0,.6),0 -2px 18px rgba(255,61,127,.2);max-height:82vh;overflow-y:auto;padding-left:20px;padding-right:20px}
  #home .hm-pink .hm-smini{flex:none;width:46px;height:46px;border-radius:50%;background:repeating-radial-gradient(circle,#0d0d10 0 1.5px,#1d1d24 1.5px 3px);border:1.5px solid rgba(255,61,127,.7);display:grid;place-items:center}
  #home .hm-pink .hm-smini span{width:20px;height:20px;border-radius:50%;background:#ff3d7f;display:grid;place-items:center}
  #home .hm-pink .hm-smini img{width:17px;height:17px}
  #home .hm-pink .hm-crate>small{display:none}
  #home .hm-bigp{display:flex;flex-direction:column;align-items:center;padding:4px 0 22px;margin-bottom:18px;border-bottom:1px solid #1f1f25}
  #home .hm-bigrec{all:unset;cursor:pointer;position:relative;width:min(190px,52vw);aspect-ratio:1}
  #home .hm-bigrec .hm-disc{box-shadow:0 0 30px rgba(255,61,127,.3)}
  #home .hm-bigrec .hm-disc span{width:42%;height:42%}
  #home .hm-bigrec .hm-disc img{width:86%;height:86%}
  #home .hm-pink.playing .hm-disc{animation-play-state:running}
  #home .hm-bigp small{font:600 10px Inter,sans-serif;letter-spacing:.2em;text-transform:uppercase;color:#ff3d7f;margin-top:18px}
  #home .hm-bigp b{font:800 24px Inter,sans-serif;color:#fff;margin:4px 0 12px}
  #home .hm-bbar{width:100%;flex:none}
  #home .hm-btimes{width:100%;display:flex;justify-content:space-between;font:500 11px Inter,sans-serif;color:#8b8b95;font-variant-numeric:tabular-nums;margin-top:2px}
  #home .hm-bctl{display:flex;align-items:center;gap:36px;margin-top:8px}
  #home .hm-bskip{all:unset;cursor:pointer;width:40px;height:40px;display:grid;place-items:center;color:#8b8b95}
  #home .hm-bskip svg{width:22px;height:22px}
  #home .hm-bplay{all:unset;cursor:pointer;width:62px;height:62px;border-radius:50%;background:#ff3d7f;color:#fff;display:grid;place-items:center;box-shadow:0 0 18px rgba(255,61,127,.45)}
  #home .hm-bplay svg{width:22px;height:22px}
  #home .hm-ssoon{margin:14px 0 0;font:12px Inter,sans-serif;color:#6d6d77;text-align:center}
  @media (max-width:385px){#home nav ul{gap:9px}#home nav ul a{font-size:11.5px}#home .hm-brand{font-size:12px;gap:7px}#home .hm-brand img{width:22px;height:22px}#home nav .hm-wrap{gap:6px;padding:0 10px}#home .hm-rec{gap:10px;row-gap:16px}#home .hm-recbtn{width:72px;height:72px}#home .hm-disc span{width:32px;height:32px}#home .hm-disc img{width:28px;height:28px}#home .hm-badge{width:26px;height:26px}#home .hm-rtitle{font-size:14px;gap:4px}#home .hm-rinfo small{font-size:9px;letter-spacing:.12em}#home .hm-uslv{width:72px;height:72px;padding:6px 7px}#home .hm-rtimes{width:72px;font-size:10px}#home .hm-rprog{gap:10px}#home .hm-uslv b{font-size:10px}#home .hm-uslv small,#home .hm-uslv em{font-size:7px}#home .hm-hfol{padding-left:6px}#home .hm-hfol b{font-size:11.5px}#home .hm-hfol b svg{width:10px;height:10px;margin-left:3px}#home .hm-hfol small{font-size:8px;letter-spacing:.1em}#home .hm-crow{grid-template-columns:repeat(3,minmax(0,1fr))}#home .hm-ttl{gap:4px}}
`;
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
    <ul><li><a href="#music" data-to="music">Music</a></li><li><a href="#about" data-to="about">The Band</a></li><li><a href="#roof" data-to="roof">The Future</a></li></ul>
  </div></nav>
  <header class="hm-hero" id="h-top">
    <picture class="hm-photo"><img src="img/home/band-stage.webp?v=3" alt="Motel Smile live: Jordan, Jacob and Pat"></picture>
    <div class="hm-wrap">
      
      <p class="hm-eyebrow">${esc(band.from || "New York")} · Rock</p>
      <div class="hm-ttl"><h1>Motel Smile</h1><button class="hm-hfol" aria-expanded="false"><small>Tap to follow</small><b>@motelsmile<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M9 6l6 6-6 6"/></svg></b></button></div>
      <div class="hm-hbar">
        <div class="hm-rec">
          <button class="hm-recbtn" aria-label="Play Don't Mind It"><span class="hm-disc"><span${featRec.disc ? ' class="hm-dart"' : ""}><img src="${featRec.disc ? esc(featRec.disc) : "img/smile-logo-96.webp"}" alt=""></span></span><span class="hm-badge"><svg viewBox="0 0 24 24"><path d="M6 3l15 9-15 9z" fill="currentColor"/></svg></span></button>
          <div class="hm-rinfo"><small>Now playing</small><div class="hm-rtop2"><button class="hm-rtitle" aria-expanded="false">Don't Mind It<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M6 9l6 6 6-6"/></svg></button></div></div>${(() => { const n = records.find(r => r.soon); return n ? `<button class="hm-unext" aria-label="Up next: ${esc(n.title)}, coming soon"><span class="hm-uslv"><small>Up next</small><b>${esc(n.title)}</b><em>Soon</em></span></button>` : ""; })()}<div class="hm-rprog"><div class="hm-rbar" role="slider" aria-label="Seek" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" aria-valuetext="0:00" tabindex="0"><i></i></div><span class="hm-rtimes"><span class="hm-rcur">0:00</span> / <span class="hm-rdur"></span></span></div>
        </div>
        <div class="hm-card hm-np" id="h-music" style="--c:#ff3d7f">
          <div class="hm-row">
            <div class="hm-cl"><small>Now playing</small><b>${esc(feat.title || featRec.title || "Don't Mind It")}</b></div>
            ${featRec.audio ? `<button class="hm-pp" aria-label="Play">${play}</button><div class="hm-bar" role="slider" aria-label="Seek" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" aria-valuetext="0:00" tabindex="0"><i></i></div><span class="hm-time">0:00 / ${esc(feat.length || "0:00")}</span><audio preload="none" src="${esc(featRec.audio)}"></audio>` : ""}
            <button class="hm-xbtn" aria-expanded="false" aria-label="Open player"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 15l6-6 6 6"/></svg></button>
          </div>
          <div class="hm-xp"><div class="hm-xpin">
            <div class="hm-deck">
              <div class="hm-vinyl" aria-hidden="true"><div class="hm-vspin"><div class="hm-label"></div></div></div>
              <div class="hm-sleeve" aria-hidden="true"></div>
            </div>
            <div class="hm-side">
              <button class="hm-main" aria-label="Play ${esc(feat.title || "Don't Mind It")}"><span class="hm-eq" aria-hidden="true"><i></i><i></i><i></i></span><b>${esc(feat.title || featRec.title || "Don't Mind It")}</b><span class="hm-tl">Single · ${esc(feat.status || "Out now")} · ${esc(feat.length || "")}</span></button>
              <div class="hm-wave" role="slider" aria-label="Seek" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" aria-valuetext="0:00" tabindex="0"><canvas></canvas></div>
              ${(() => { const soon = records.filter(r => r.soon); if (!soon.length) return ""; return `<div class="hm-crate"><small>Coming soon <em>${soon.length} songs<i class="hm-swipe"> · swipe</i></em></small><div class="hm-crow" tabindex="0" aria-label="Coming soon songs">${soon.map((r, i) => `<div class="hm-slv${r.cover ? " hm-art" : ""}" style="--r:${((i * 37) % 7) - 3}deg;--h:${(i * 47) % 360}${r.cover ? `;background-image:url(${esc(r.cover)})` : ""}"><b>${esc(r.title)}</b><span>Coming soon</span></div>`).join("")}</div></div>`; })()}
            </div>
          </div></div>
        </div>
        <div class="hm-card hm-fol" style="--c:#3ca8ff">
          <div class="hm-row" role="button" tabindex="0" aria-expanded="false"><div class="hm-cl"><small>Follow</small><b>@motelsmile</b></div><span class="hm-xbtn" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 15l6-6 6 6"/></svg></span></div>
          <div class="hm-xp"><div class="hm-xpin"><div class="hm-socrow">${(C.socials || []).map(x => x.url ? `<a class="hm-chip" href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.platform)}</a>` : `<span class="hm-chip hm-soon">${esc(x.platform)} · soon</span>`).join("")}<div class="hm-join"><span>Get new songs first</span><form><input name="hp" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px;opacity:0"><input type="email" name="email" required placeholder="your@email.com" autocomplete="email" aria-label="Email address"><button class="hm-btn" type="submit">Join</button></form><p class="hm-msg" role="status"></p></div></div></div></div>
        </div>
      </div>

    </div>
  </header>
  <section class="hm-blk" id="h-about"><div class="hm-wrap hm-about">
    <div class="hm-mem">${(band.members || []).map(m => `<figure><img src="img/home/${esc(m.name.toLowerCase())}.webp?v=22" width="720" height="765" alt="${esc(m.name)}" loading="lazy"><figcaption><b>${esc(m.name)}</b><span>${esc(m.role)}</span></figcaption></figure>`).join("")}</div>
  </div></section>
  <section class="hm-blk hm-roof" id="h-roof"><div class="hm-wrap">
    <div class="hm-rf">
      <div class="hm-rimg"><img src="img/home/roof-preview.webp?v=1" width="1600" height="770" alt="The Motel Smile rooftop: the band on a wet New York rooftop at night" loading="lazy"></div>
      <div class="hm-rtxt">
        <h3>The world of Motel Smile is coming to life.</h3>
        <p>Every song we write has a story. Up on the roof, that world opens up: a night above the city with the band and the characters from our songs and videos, packed with interactive games, stories, easter eggs, music videos, sneak peeks and more.</p>
        <ul>
          <li><b>Interactive games</b><span>Step into the songs and play alongside the band and the characters from our videos.</span></li>
          <li><b>Stories</b><span>Follow the people behind each song, one night at a time.</span></li>
          <li><b>Easter eggs</b><span>Hidden all over the roof.</span></li>
          <li><b>Music videos</b><span>Watch them first, up top.</span></li>
          <li><b>Sneak peeks</b><span>New songs before they're out.</span></li>
          <li><b>The Smile Lounge</b><span>Spin our records on the turntable.</span></li>
        </ul>
      </div>
    </div>
  </div></section>
  <footer><div class="hm-wrap">
    <div class="hm-soc">${socials.map(s => `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.platform)}</a>`).join("")}${email ? `<a href="mailto:${esc(email)}">${esc(email)}</a>` : ""}</div>
    <button class="hm-stairs" data-to="roof">The future is coming soon</button>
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
    if (a.dataset.to === "music") { setX(true); el.scrollTo({ top: Math.max(0, el.scrollTop + np.getBoundingClientRect().top - 160), behavior: "smooth" }); return; }
    const t = a.dataset.to === "top" ? el.querySelector("#h-top") : el.querySelector("#h-" + a.dataset.to);
    t && el.scrollTo({ top: a.dataset.to === "top" ? 0 : t.offsetTop - 64, behavior: "smooth" });
  });

  // player
  const au = el.querySelector("audio"), pps = el.querySelectorAll(".hm-pp"), bars = el.querySelectorAll(".hm-bar"), tms = el.querySelectorAll(".hm-time");
  if (au) {
    const mmss = s => isFinite(s) ? Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0") : "0:00";
    pps.forEach(pp => pp.addEventListener("click", () => au.paused ? au.play() : au.pause()));
    const mainB = el.querySelector(".hm-main"); mainB && mainB.addEventListener("click", () => au.paused ? au.play() : au.pause());
    au.addEventListener("play", () => el.querySelector(".hm-np").classList.add("playing"));
    au.addEventListener("pause", () => el.querySelector(".hm-np").classList.remove("playing"));
    au.addEventListener("play", () => pps.forEach(pp => { pp.innerHTML = pause; pp.setAttribute("aria-label", "Pause"); }));
    au.addEventListener("pause", () => pps.forEach(pp => { pp.innerHTML = play; pp.setAttribute("aria-label", "Play"); }));
    au.addEventListener("timeupdate", () => { bars.forEach(bar => bar.firstChild.style.width = (au.currentTime / au.duration * 100 || 0) + "%"); tms.forEach(tm => tm.textContent = mmss(au.currentTime) + " / " + mmss(au.duration)); });
    bars.forEach(bar => bar.addEventListener("click", e => { if (!au.duration) return; const r = bar.getBoundingClientRect(); au.currentTime = (e.clientX - r.left) / r.width * au.duration; }));
  }

  const np = el.querySelector(".hm-np"), xb = el.querySelector(".hm-xbtn");
  const phoneOnly = () => matchMedia("(max-width:760px)").matches;
  const setX = o => { if (o && phoneOnly() && el._openP) { el._openP(); return; } if (o && phoneOnly()) { const f = el.querySelector(".hm-fol"); f && f.classList.contains("open") && f.querySelector(".hm-row").click(); } np.classList.toggle("open", o); xb.setAttribute("aria-expanded", o); xb.setAttribute("aria-label", o ? "Close player" : "Open player"); };
  xb.addEventListener("click", () => setX(!np.classList.contains("open")));
  np.querySelector(".hm-row").addEventListener("click", e => { if (!e.target.closest("button,.hm-bar,a")) setX(!np.classList.contains("open")); });
  // phone: tap a band strip to reveal the whole photo, tap again to go back
  const mem = el.querySelector(".hm-mem");
  mem && mem.addEventListener("click", e => {
    if (!matchMedia("(max-width:760px)").matches) return;
    const f = e.target.closest("figure"); if (!f) return;
    const i = [...mem.children].indexOf(f), on = f.classList.contains("on");
    mem.classList.remove("f0", "f1", "f2"); [...mem.children].forEach(c => c.classList.remove("on"));
    if (!on) { mem.classList.add("f" + i); f.classList.add("on"); }
    userAt = Date.now();
  });
  // phone: every 5 s the strips glide to the next of us on their own, like someone tapping through
  let userAt = 0, step = 0, inView = false;
  const setFocus = i => { mem.classList.remove("f0", "f1", "f2"); [...mem.children].forEach((c, k) => c.classList.toggle("on", k === i)); if (i >= 0) mem.classList.add("f" + i); };
  mem && new IntersectionObserver(([en]) => { inView = en.isIntersecting; }, { root: el, threshold: 0.4 }).observe(mem);
  if (mem && matchMedia("(max-width:760px)").matches) setFocus(0);   // page opens on Pat
  mem && setInterval(() => {
    if (!matchMedia("(max-width:760px)").matches || document.hidden || Date.now() - userAt < 12000) return;
    step = (step + 1) % 3;                    // Pat → Jordan → Jacob → back to Pat
    setFocus(step);
  }, 5000);
  const fol = el.querySelector(".hm-fol"), frow = fol.querySelector(".hm-row");
  const togF = () => { const o = !fol.classList.contains("open"); if (o && phoneOnly() && np.classList.contains("open")) setX(false); fol.classList.toggle("open", o); frow.setAttribute("aria-expanded", o); };
  // phone: record player
  const rec = el.querySelector(".hm-rec");
  if (rec) {
    const rb = rec.querySelector(".hm-recbtn"), badge = rec.querySelector(".hm-badge"), rt = rec.querySelector(".hm-rtitle"), rf = el.querySelector(".hm-hfol");
    const sync = () => { const po = np.classList.contains("open") || !!el.querySelector(".hm-pink.open"); rec.classList.toggle("pl-open", po); rec.classList.toggle("fo-open", fol.classList.contains("open")); rt.setAttribute("aria-expanded", po); };
    new MutationObserver(sync).observe(np, { attributes: true, attributeFilter: ["class"] });
    new MutationObserver(sync).observe(fol, { attributes: true, attributeFilter: ["class"] });
    rb.addEventListener("click", () => { if (au) au.paused ? au.play() : au.pause(); });
    if (au) {
      const pI = '<svg viewBox="0 0 24 24"><path d="M6 3l15 9-15 9z" fill="currentColor"/></svg>', zI = '<svg viewBox="0 0 24 24"><path d="M6 4h4v16H6zM14 4h4v16h-4z" fill="currentColor"/></svg>';
      au.addEventListener("play", () => { rec.classList.add("playing"); badge.innerHTML = zI; rb.setAttribute("aria-label", "Pause"); });
      au.addEventListener("pause", () => { rec.classList.remove("playing"); badge.innerHTML = pI; rb.setAttribute("aria-label", "Play Don't Mind It"); });
    }
    rt.addEventListener("click", () => setX(!np.classList.contains("open")));
    const rcur = rec.querySelector(".hm-rcur"), rdur = rec.querySelector(".hm-rdur"), rbar = rec.querySelector(".hm-rbar"), rfill = rbar.firstChild, mm = t => isFinite(t) ? Math.floor(t / 60) + ":" + String(Math.floor(t % 60)).padStart(2, "0") : "0:00";
    rec.querySelector(".hm-unext")?.addEventListener("click", () => setX(true));
    const aria = b => { const v = au && au.duration ? Math.round(au.currentTime / au.duration * 100) : 0; b.setAttribute("aria-valuenow", v); b.setAttribute("aria-valuetext", mm(au ? au.currentTime || 0 : 0) + (au && isFinite(au.duration) ? " of " + mm(au.duration) : "")); };
    el._aria = aria;
    if (au) {
      const up = () => { rcur.textContent = mm(au.currentTime || 0); rdur.textContent = isFinite(au.duration) ? mm(au.duration) : ""; rfill.style.width = (au.duration ? au.currentTime / au.duration * 100 : 0) + "%"; aria(rbar); };
      ["timeupdate", "loadedmetadata", "durationchange"].forEach(ev => au.addEventListener(ev, up)); up();
      const sk = e => { const r = rbar.getBoundingClientRect(), f = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)); if (!au.duration) { au.addEventListener("loadedmetadata", () => { au.currentTime = f * au.duration; }, { once: true }); return; } au.currentTime = f * au.duration; up(); };
      let bd = false; rbar.addEventListener("pointerdown", e => { bd = true; rbar.setPointerCapture(e.pointerId); if (au.paused) au.play(); sk(e); });
      rbar.addEventListener("pointermove", e => bd && sk(e)); rbar.addEventListener("pointerup", () => bd = false);
    }
    // lock the page behind open sheets
    let locks = 0; const lockScroll = on => { locks = Math.max(0, locks + (on ? 1 : -1)); el.classList.toggle("hm-locked", locks > 0); document.documentElement.classList.toggle("hm-locked", locks > 0); };
    // phone: Follow opens a bottom sheet
    const arr = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M7 17L17 7M8 7h9v9"/></svg>';
    const links = [...fol.querySelectorAll("a.hm-chip")].map(a => { let u = a.href; if (/youtube\.com/.test(u)) u += (u.includes("?") ? "&" : "?") + "sub_confirmation=1"; return `<a class="hm-stile" href="${u}" target="_blank" rel="noopener">${a.textContent}${arr}</a>`; }).join("");
    const soon = [...fol.querySelectorAll(".hm-soon")].map(x => x.textContent.replace(" · soon", "")).join(", ");
    const sh = document.createElement("div"); sh.className = "hm-sheet"; sh.setAttribute("aria-hidden", "true");
    sh.innerHTML = `<div class="hm-sbg"></div><div class="hm-spanel" role="dialog" aria-label="Follow Motel Smile"><button class="hm-sgrab" aria-label="Close"></button><div class="hm-shead"><img src="img/smile-logo-96.webp" alt=""><div><b>Follow Motel Smile</b><span>@motelsmile everywhere</span></div></div><div class="hm-sgrid">${links}</div><div class="hm-sjoin"></div>${soon ? `<p class="hm-ssoon">${soon} coming soon</p>` : ""}</div>`;
    el.appendChild(sh);
    const join = fol.querySelector(".hm-join"), joinHome = join && join.parentNode, slot = sh.querySelector(".hm-sjoin"), pan = sh.querySelector(".hm-spanel");
    const openS = () => { if (sh.classList.contains("open")) return; lockScroll(true); if (join) slot.appendChild(join); sh.classList.add("open"); sh.setAttribute("aria-hidden", "false"); rf.setAttribute("aria-expanded", "true"); };
    const closeS = () => { if (!sh.classList.contains("open")) return; lockScroll(false); sh.classList.remove("open"); sh.style.removeProperty("--dy"); sh.setAttribute("aria-hidden", "true"); rf.setAttribute("aria-expanded", "false"); setTimeout(() => { if (join && !sh.classList.contains("open")) joinHome.appendChild(join); }, 400); };
    rf.addEventListener("click", e => { e.stopPropagation(); phoneOnly() ? openS() : togF(); });
    sh.querySelector(".hm-sbg").addEventListener("click", closeS);
    sh.querySelector(".hm-sgrab").addEventListener("click", closeS);
    document.addEventListener("keydown", e => { if (e.key === "Escape" && sh.classList.contains("open")) closeS(); });
    let y0 = null;
    pan.addEventListener("touchstart", e => { if (e.target.closest("input,button,a")) return; y0 = e.touches[0].clientY; sh.classList.add("drag"); }, { passive: true });
    pan.addEventListener("touchmove", e => { if (y0 == null) return; sh.style.setProperty("--dy", Math.max(0, e.touches[0].clientY - y0) + "px"); }, { passive: true });
    pan.addEventListener("touchend", e => { if (y0 == null) return; const d = e.changedTouches[0].clientY - y0; y0 = null; sh.classList.remove("drag"); d > 80 ? closeS() : sh.style.removeProperty("--dy"); });
    // phone: player's expanded view as a pink bottom sheet
    const crate = np.querySelector(".hm-crate");
    if (crate) {
      const n = np.querySelectorAll(".hm-slv").length;
      const ps = document.createElement("div"); ps.className = "hm-sheet hm-pink"; ps.setAttribute("aria-hidden", "true");
      ps.innerHTML = `<div class="hm-sbg"></div><div class="hm-spanel" role="dialog" aria-label="Coming soon"><button class="hm-sgrab" aria-label="Close"></button><div class="hm-bigp"><button class="hm-bigrec" aria-label="Play or pause"><span class="hm-disc"><span${featRec.disc ? ' class="hm-dart"' : ""}><img src="${featRec.disc ? esc(featRec.disc) : "img/smile-logo-96.webp"}" alt=""></span></span></button><small>Now playing</small><b>${esc(rt.firstChild.textContent.trim())}</b><div class="hm-rbar hm-bbar" role="slider" aria-label="Seek" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" aria-valuetext="0:00" tabindex="0"><i></i></div><div class="hm-btimes"><span class="hm-bcur">0:00</span><span class="hm-bdur"></span></div><div class="hm-bctl"><button class="hm-bskip" data-s="-15" aria-label="Back 15 seconds"><svg viewBox="0 0 24 24"><path d="M11 6v12l-8-6zM20 6v12l-8-6z" fill="currentColor"/></svg></button><button class="hm-bplay" aria-label="Play"></button><button class="hm-bskip" data-s="15" aria-label="Forward 15 seconds"><svg viewBox="0 0 24 24"><path d="M13 6v12l8-6zM4 6v12l8-6z" fill="currentColor"/></svg></button></div></div><div class="hm-sbody"></div></div>`;
      el.appendChild(ps);
      const body = ps.querySelector(".hm-sbody"), crateHome = crate.parentNode, pp = ps.querySelector(".hm-spanel");
      const openP = () => { if (ps.classList.contains("open")) return; lockScroll(true); body.appendChild(crate); ps.classList.add("open"); ps.setAttribute("aria-hidden", "false"); rt.setAttribute("aria-expanded", "true"); rec.classList.add("pl-open"); };
      const closeP = () => { if (!ps.classList.contains("open")) return; lockScroll(false); ps.classList.remove("open"); ps.style.removeProperty("--dy"); ps.setAttribute("aria-hidden", "true"); rt.setAttribute("aria-expanded", "false"); rec.classList.remove("pl-open"); setTimeout(() => { if (!ps.classList.contains("open")) crateHome.appendChild(crate); }, 400); };
      el._openP = openP;
      const bigrec = ps.querySelector(".hm-bigrec"), bplay = ps.querySelector(".hm-bplay"), bbar = ps.querySelector(".hm-bbar"), bfill = bbar.firstChild, bcur = ps.querySelector(".hm-bcur"), bdur = ps.querySelector(".hm-bdur");
      const pI = '<svg viewBox="0 0 24 24"><path d="M7 4l13 8-13 8z" fill="currentColor"/></svg>', zI = '<svg viewBox="0 0 24 24"><path d="M6 4h4v16H6zM14 4h4v16h-4z" fill="currentColor"/></svg>';
      const tog = () => { if (au) au.paused ? au.play() : au.pause(); };
      bigrec.addEventListener("click", tog); bplay.addEventListener("click", tog);
      ps.querySelectorAll(".hm-bskip").forEach(b => b.addEventListener("click", () => { if (!au || !au.duration) return; au.currentTime = Math.max(0, Math.min(au.duration - 0.5, au.currentTime + +b.dataset.s)); }));
      if (au) {
        const bu = () => { bcur.textContent = mm(au.currentTime || 0); bdur.textContent = isFinite(au.duration) ? mm(au.duration) : ""; bfill.style.width = (au.duration ? au.currentTime / au.duration * 100 : 0) + "%"; aria(bbar); };
        const bs = () => { const on = !au.paused; ps.classList.toggle("playing", on); bplay.innerHTML = on ? zI : pI; bplay.setAttribute("aria-label", on ? "Pause" : "Play"); };
        ["timeupdate", "loadedmetadata", "durationchange"].forEach(ev => au.addEventListener(ev, bu)); au.addEventListener("play", bs); au.addEventListener("pause", bs); bu(); bs();
        const sk = e => { const r = bbar.getBoundingClientRect(), f = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)); if (!au.duration) { au.addEventListener("loadedmetadata", () => { au.currentTime = f * au.duration; }, { once: true }); return; } au.currentTime = f * au.duration; bu(); };
        let bd = false; bbar.addEventListener("pointerdown", e => { e.stopPropagation(); bd = true; bbar.setPointerCapture(e.pointerId); if (au.paused) au.play(); sk(e); });
        bbar.addEventListener("pointermove", e => bd && sk(e)); bbar.addEventListener("pointerup", () => bd = false);
      }
      ps.querySelector(".hm-sbg").addEventListener("click", closeP); ps.querySelector(".hm-sgrab").addEventListener("click", closeP);
      document.addEventListener("keydown", e => { if (e.key === "Escape" && ps.classList.contains("open")) closeP(); });
      let py = null;
      pp.addEventListener("touchstart", e => { if (pp.scrollTop > 0 || e.target.closest("button,.hm-rbar")) return; py = e.touches[0].clientY; ps.classList.add("drag"); }, { passive: true });
      pp.addEventListener("touchmove", e => { if (py == null) return; ps.style.setProperty("--dy", Math.max(0, e.touches[0].clientY - py) + "px"); }, { passive: true });
      pp.addEventListener("touchend", e => { if (py == null) return; const d = e.changedTouches[0].clientY - py; py = null; ps.classList.remove("drag"); d > 80 ? closeP() : ps.style.removeProperty("--dy"); });
    }
  }
  frow.addEventListener("click", togF); frow.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); togF(); } });

  // open player: waveform, record, pulse
  if (au) {
    const np2 = el.querySelector(".hm-np"), wave = el.querySelector(".hm-wave"), cv = wave.querySelector("canvas"), g = cv.getContext("2d");
    let peaks = []; fetch("img/home/dmi-peaks.json").then(r => r.json()).then(p => { peaks = p; draw(); }).catch(() => {});
    function draw() {
      const w = cv.clientWidth, h = cv.clientHeight; if (!w) return;
      const dpr = devicePixelRatio || 1; if (cv.width !== w * dpr) { cv.width = w * dpr; cv.height = h * dpr; }
      g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, w, h);
      const n = peaks.length || 1, bw = w / n, prog = au.duration ? au.currentTime / au.duration : 0;
      for (let i = 0; i < n; i++) { const v = Math.max(.06, peaks[i] || 0), bh = v * h * .92, x = i * bw; g.fillStyle = i / n < prog ? "#ff3d7f" : "#3a3a44"; g.fillRect(x + bw * .18, (h - bh) / 2, Math.max(1, bw * .64), bh); }
      if (prog) { g.fillStyle = "#fff"; g.fillRect(prog * w - 1, 0, 2, h); }
      wave.setAttribute("aria-valuenow", Math.round(prog * 100));
    }
    au.addEventListener("timeupdate", draw); addEventListener("resize", draw);
    new MutationObserver(() => setTimeout(draw, 420)).observe(np2, { attributes: true, attributeFilter: ["class"] });
    const seekTo = e => { const r = wave.getBoundingClientRect(), f = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)); if (!au.duration) { au.addEventListener("loadedmetadata", () => { au.currentTime = f * au.duration; draw(); }, { once: true }); return; } au.currentTime = f * au.duration; draw(); };
    let wd = false; wave.addEventListener("pointerdown", e => { wd = true; wave.setPointerCapture(e.pointerId); if (au.paused) au.play(); seekTo(e); });
    wave.addEventListener("pointermove", e => wd && seekTo(e)); wave.addEventListener("pointerup", () => wd = false);
    // record: spins at 33 rpm while playing, drag to scratch
    const vin = el.querySelector(".hm-vinyl"), spin = el.querySelector(".hm-vspin"); let ang = 0, last = 0, drag = null;
    (function tick(t) { const dt = last ? (t - last) / 1000 : 0; last = t; if (!au.paused && !drag) ang += dt * 200; spin.style.transform = `rotate(${ang}deg)`; requestAnimationFrame(tick); })(0);
    const angOf = e => { const r = vin.getBoundingClientRect(); return Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2)) * 180 / Math.PI; };
    vin.addEventListener("pointerdown", e => { drag = { a: angOf(e), playing: !au.paused }; vin.setPointerCapture(e.pointerId); });
    vin.addEventListener("pointermove", e => { if (!drag) return; let a = angOf(e), d = a - drag.a; if (d > 180) d -= 360; if (d < -180) d += 360; drag.a = a; ang += d; if (au.duration) au.currentTime = Math.max(0, Math.min(au.duration, au.currentTime + d / 200)); draw(); });
    vin.addEventListener("pointerup", () => { drag = null; });
    // pulse with the music
    let ctx, an, buf;
    au.addEventListener("play", () => {
      try { if (!ctx) { ctx = new (window.AudioContext || window.webkitAudioContext)(); const src = ctx.createMediaElementSource(au); an = ctx.createAnalyser(); an.fftSize = 256; src.connect(an); an.connect(ctx.destination); buf = new Uint8Array(an.frequencyBinCount); (function beat() { if (!au.paused) { an.getByteFrequencyData(buf); let b = 0; for (let i = 1; i < 10; i++) b += buf[i]; const v = Math.max(0, (b / 9 - 120) / 135); el.style.setProperty("--pulse", v.toFixed(3)); np2.style.setProperty("--pulse", v.toFixed(3)); } else { el.style.setProperty("--pulse", 0); np2.style.setProperty("--pulse", 0); } requestAnimationFrame(beat); })(); } ctx.resume && ctx.resume(); } catch (err) {}
    });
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
    setTimeout(() => { location.href = "/roof"; }, 450);
  }
  el.querySelectorAll("[data-roof]").forEach(b => b.addEventListener("click", toRoof));
  window.MSHome = { toRoof };
  if (location.hash === "#roof") { const go = () => { const t = el.querySelector("#h-roof"); t && el.scrollTo({ top: t.offsetTop - 64 }); }; setTimeout(go, 300); addEventListener("load", () => setTimeout(go, 100), { once: true }); }
  }
})();
