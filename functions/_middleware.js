// Rooftop lock (Pat, 2026-12-23): the rooftop stays closed until launch.
// Locked paths redirect to the homepage's Roof section unless the visitor has the unlock cookie.
// Unlock a device: /roof?key=<key>  (sets a cookie for 1 year). Only the key's SHA-256 is stored here.
const KEY_HASH = "ce44d74b8495936dbdd836a8eb3c0d59abd1e05db4a66e228edb7baded3f1ed6";
const LOCKED = [/^\/roof(\.html)?\/?$/i, /^\/soundtest(\.html)?\/?$/i, /^\/games\//i];
// Rooftop-only files (scripts, art, video, extra audio): locked too, so they can't be opened directly. The homepage needs only the allowed ones.
const LOCKED_FILES = [/^\/wall-admin(\.html)?\/?$/i, /^\/js\/(?!home\.js$)/i, /^\/video\//i, /^\/audio\/(?!dont-mind-it\.mp3$)/i,
  /^\/img\/(?!home\/|smile-logo[^/]*$|og[^/]*$|favicon[^/]*$|icon-[^/]*$)/i];
async function sha(s) { const d = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)); return [...new Uint8Array(d)].map(b => b.toString(16).padStart(2, "0")).join(""); }
export async function onRequest(ctx) {
  const url = new URL(ctx.request.url);
  const page = LOCKED.some(r => r.test(url.pathname)), file = !page && LOCKED_FILES.some(r => r.test(url.pathname));
  if (!page && !file) return ctx.next();
  const q = url.searchParams.get("key");
  if (q && (await sha(q)) === KEY_HASH) {
    url.searchParams.delete("key");
    return new Response(null, { status: 302, headers: { Location: url.pathname + (url.search || "") + url.hash, "Set-Cookie": `ms_roof=${q}; Path=/; Max-Age=31536000; Secure; HttpOnly; SameSite=Lax`, "Cache-Control": "no-store" } });
  }
  const c = (ctx.request.headers.get("Cookie") || "").match(/(?:^|;\s*)ms_roof=([^;]+)/);
  if (c && (await sha(decodeURIComponent(c[1]))) === KEY_HASH) { const r = await ctx.next(); const h = new Headers(r.headers); h.set("Cache-Control", "no-store"); h.set("X-Robots-Tag", "noindex"); return new Response(r.body, { status: r.status, headers: h }); }
  if (file) return new Response("Not found", { status: 404, headers: { "Cache-Control": "no-store" } });
  return new Response(null, { status: 302, headers: { Location: "/#roof", "Cache-Control": "no-store" } });
}
