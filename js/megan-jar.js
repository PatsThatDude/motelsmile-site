/* Megan's jar on the roof ledge (Pat, 2026-12-07): right of Grace's jar, in front of the binoculars.
   Same play as Jill's: 6 taps through her beats (s0 Unbothered → s5 All In), then the jar smashes and her free shots cycle.
   Sprites img/megan/ledge-<key>.webp are clean jars; the cracks are drawn here (Pat: cracks only on the site). */
(() => {
  const $ = id => document.getElementById(id);
  const jx = $("jx"), box = $("jx-box");
  if (!jx || !box) return;
  const V = "?v=1";
  const RM = matchMedia("(prefers-reduced-motion:reduce)").matches;
  const L = [
    [["s0-1", "Oh. Hi."], ["s0-2", "Take your time."], ["s0-3", "I'm not stuck. I'm waiting."], ["s0-4", "You gonna stare or help?"], ["s0-5", "Nice jar, right?"]],
    [["s1-1", "Huh. You did that?"], ["s1-2", "Okay… do it again."], ["s1-3", "Interesting."], ["s1-4", "Didn't think you had it in you."], ["s1-5", "Keep my attention."]],
    [["s2-1", "Is that all?"], ["s2-2", "Harder. I dare you."], ["s2-3", "It's giving a little."], ["s2-4", "Mm. Closer."], ["s2-5", "Don't get shy now."]],
    [["s3-1", "Wait. Is that safe?"], ["s3-2", "Careful with me."], ["s3-3", "Okay, now I'm nervous."], ["s3-4", "That one was loud."], ["s3-5", "Don't stop… I think."]],
    [["s4-1", "Fine. I need you."], ["s4-2", "Get me out, cutie."], ["s4-3", "You're kinda good at this."], ["s4-4", "One more like that."], ["s4-5", "I owe you one."]],
    [["s5-1", "Now! Break it!"], ["s5-2", "All of it!"], ["s5-3", "Like you mean it!"], ["s5-4", "Last one!"], ["s5-5", "Come on!"]],
    [["free-1", "Took you long enough."], ["free-2", "Free. Buy me a drink?"], ["free-3", "Lounge. Now."], ["free-4", "Miss me already?"], ["free-5", "Don't tell Grace I needed help."]],
    [["empty", ""]]
  ].map(s => s.map(([k, say]) => ({ src: "img/megan/ledge-" + k + ".webp" + V, say })));

  const css = `
  .jx .jx-mg{cursor:pointer;position:absolute;left:58.5%;top:12.93%;width:27.99%;height:65.4%;z-index:5;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
  .jx .jx-mg img{position:absolute;inset:0;width:100%;height:100%;object-fit:fill;pointer-events:none;transition:opacity .25s}
  .jx .jx-mg::after{content:"";position:absolute;left:14%;right:14%;bottom:1.5%;height:4%;border-radius:50%;background:radial-gradient(closest-side,rgba(0,0,0,.55),transparent);z-index:-1}
  .jx .jx-mg svg{position:absolute;left:8.7%;top:8.4%;width:82.6%;height:88.8%;pointer-events:none;overflow:visible}
  .jx .jx-mg svg path{fill:none;stroke:rgba(255,255,255,.85);stroke-width:.55;vector-effect:non-scaling-stroke;stroke-linecap:round;stroke-linejoin:round;filter:drop-shadow(0 0 1.5px rgba(160,220,255,.9))}
  .jx .jx-mg svg circle{fill:rgba(255,255,255,.35)}
  .jx .jx-mg.hit{animation:mgshake .25s}
  @keyframes mgshake{25%{transform:translate(-1.2%,0) rotate(-.6deg)}75%{transform:translate(1.2%,0) rotate(.6deg)}}
  .jx.other .jx-mg{display:none}
  .jx .jx-pan{z-index:7}
  .jx:not(.other) .jx-bn{left:84%;width:10%}   /* binoculars: only the part showing past Megan's jar is the "look through" hit area */
  .mg-say{position:absolute;z-index:6;transform:translate(-50%,-100%);background:#0d0b12;color:#fff;border:2px solid #9aa7ff;border-radius:14px;padding:7px 12px;font:600 15px/1.2 system-ui,sans-serif;white-space:nowrap;box-shadow:0 0 18px rgba(130,150,255,.45);pointer-events:none;opacity:0;transition:opacity .2s}
  .mg-say.on{opacity:1}
  .mg-shard{position:fixed;z-index:80;background:linear-gradient(135deg,rgba(255,255,255,.9),rgba(170,200,255,.35));clip-path:polygon(0 0,100% 30%,60% 100%);pointer-events:none;transition:transform 1.1s cubic-bezier(.2,.7,.3,1),opacity 1.1s}`;
  const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  const el = document.createElement("div");
  el.className = "jx-mg"; el.id = "jx-mg"; el.setAttribute("role", "button");
  el.setAttribute("aria-label", "A jar labeled MEGAN. Tap the glass to break her out");
  el.innerHTML = `<img id="mg-a" alt="Megan trapped in a glass jar"><img id="mg-b" alt="" aria-hidden="true" style="opacity:0"><svg id="mg-cr" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"></svg>`;
  const bn = $("jx-bn");
  box.insertBefore(el, bn || null);
  const cr = $("mg-cr"), A = [$("mg-a"), $("mg-b")];

  let free = false; try { free = localStorage.getItem("msMeganFree") === "1"; } catch (e) {}
  window.MSMeganIsFree = () => free;
  let taps = 0, busy = false, cyc = 0, cur = 0;
  const cache = {};
  const pre = s => (L[s] || []).forEach(f => { if (cache[f.src]) return; const i = new Image(); i.decoding = "async"; i.src = f.src; cache[f.src] = i; });
  function show(src) {
    const nx = A[1 - cur], old = A[cur];
    const go = () => { nx.style.zIndex = 1; old.style.zIndex = 0; nx.style.opacity = 1; cur = 1 - cur; setTimeout(() => { old.style.opacity = 0; }, 260); };
    nx.style.opacity = 0; nx.src = src; (nx.decode ? nx.decode() : Promise.resolve()).then(go, go);
  }
  function stage(s, talk) {
    clearInterval(cyc); pre(s); pre(s + 1);
    const f = L[s].slice().sort(() => Math.random() - .5); let i = 0;
    show(f[0].src); if (talk && f[0].say) say(f[0].say);
    if (f.length > 1 && !RM) cyc = setInterval(() => { i = (i + 1) % f.length; show(f[i].src); }, 900);
  }
  let sayEl = null, sayT = 0;
  function say(t) {
    const stg = box.parentElement;
    if (!sayEl) { sayEl = document.createElement("div"); sayEl.className = "mg-say"; stg.appendChild(sayEl); }
    const r = el.getBoundingClientRect(), p = stg.getBoundingClientRect();
    sayEl.textContent = t;
    sayEl.style.left = Math.min(p.width - 90, Math.max(90, r.left - p.left + r.width / 2)) + "px";
    sayEl.style.top = Math.max(40, r.top - p.top + r.height * .08) + "px";
    sayEl.classList.add("on"); clearTimeout(sayT); sayT = setTimeout(() => sayEl.classList.remove("on"), 1900);
  }
  function crack(x, y, n) {
    const NS = "http://www.w3.org/2000/svg", g = document.createElementNS(NS, "g");
    const rays = 4 + n;
    for (let k = 0; k < rays; k++) {
      let a = Math.random() * Math.PI * 2, px = x, py = y, d = `M${x} ${y}`;
      const len = 10 + n * 5 + Math.random() * 12;
      for (let s = 0; s < 4; s++) { a += (Math.random() - .5) * .9; px += Math.cos(a) * len / 4; py += Math.sin(a) * len / 4 * 1.1; d += ` L${px.toFixed(1)} ${py.toFixed(1)}`; }
      const p = document.createElementNS(NS, "path"); p.setAttribute("d", d); g.appendChild(p);
    }
    const c = document.createElementNS(NS, "circle"); c.setAttribute("cx", x); c.setAttribute("cy", y); c.setAttribute("r", 1.2); g.appendChild(c);
    cr.appendChild(g);
  }
  function shards() {
    if (RM) return;
    const r = el.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height * .55;
    for (let i = 0; i < 34; i++) {
      const s = document.createElement("i"), a = Math.random() * Math.PI * 2, d = 120 + Math.random() * Math.max(innerWidth, innerHeight) * .5, w = 8 + Math.random() * 18;
      s.className = "mg-shard"; s.style.cssText = `left:${cx + (Math.random() - .5) * r.width * .6}px;top:${cy + (Math.random() - .5) * r.height * .6}px;width:${w}px;height:${w * (.4 + .8 * Math.random())}px`;
      document.body.appendChild(s);
      requestAnimationFrame(() => { s.style.transform = `translate(${Math.cos(a) * d}px,${Math.sin(a) * d + 120}px) rotate(${900 * (Math.random() - .5)}deg)`; s.style.opacity = "0"; });
      setTimeout(() => s.remove(), 1300);
    }
  }
  const tip = t => { const e = $("jx-tip"); if (e) e.textContent = t; };
  const meter = f => { const e = $("jx-meter"); if (e) e.style.width = f * 100 + "%"; };
  function tap(x, y) {
    if (busy || free) return;
    const n = ++taps;
    crack(x, y, n);
    el.classList.remove("hit"); el.offsetWidth; el.classList.add("hit");
    meter(n / 6);
    if (navigator.vibrate) try { navigator.vibrate(n < 6 ? 18 : [30, 40, 60]); } catch (e) {}
    if (n < 6) { stage(n, true); tip(`Megan: ${6 - n} more`); return; }
    busy = true; tip("");
    setTimeout(() => {
      shards(); cr.innerHTML = "";
      stage(6, true);
      free = true; try { localStorage.setItem("msMeganFree", "1"); } catch (e) {}
      window.MSSecret && window.MSSecret("megan");
      setTimeout(() => { tip("Megan is free!"); meter(0); }, 900);
      setTimeout(() => { clearInterval(cyc); stage(7, false); busy = false; }, 9000);
    }, 120);
  }
  el.addEventListener("pointerdown", e => {
    if (jx.classList.contains("other")) return;
    e.preventDefault(); e.stopPropagation();
    if (jx.classList.contains("pushing") || free) return;
    const r = cr.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * 100, y = (e.clientY - r.top) / r.height * 100;
    if (x < 1 || x > 99 || y < 10 || y > 99) return;   // the glass, below the lid
    tap(Math.max(5, Math.min(95, x)), Math.max(14, Math.min(94, y)));
  });
  el.addEventListener("click", e => e.stopPropagation());
  // reset whenever the ledge view opens
  const reset = () => { taps = 0; busy = false; cr.innerHTML = ""; stage(free ? 7 : 0, false); };
  new MutationObserver(() => { if (!jx.hidden) reset(); }).observe(jx, { attributes: true, attributeFilter: ["hidden"] });
  if (!jx.hidden) reset();
})();
