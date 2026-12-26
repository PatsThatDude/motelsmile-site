// Small abuse guards shared by the API (KV-backed, writes only when something is attempted).
// tooMany(env, key, max, secs) -> true when this key has been used max times in the window, else counts one use.
export async function tooMany(env, key, max, secs) {
  const k = "rl:" + key, n = +(await env.LIST.get(k) || 0);
  if (n >= max) return true;
  await env.LIST.put(k, String(n + 1), { expirationTtl: Math.max(60, secs) });
  return false;
}
export const ipOf = request => request.headers.get("cf-connecting-ip") || "x";
// Admin keys: after 5 wrong guesses from one address, lock that address out for 15 minutes.
export async function adminBlocked(env, request) { return +(await env.LIST.get("rl:adm:" + ipOf(request)) || 0) >= 5; }
export async function adminFailed(env, request) { const k = "rl:adm:" + ipOf(request), n = +(await env.LIST.get(k) || 0); await env.LIST.put(k, String(n + 1), { expirationTtl: 900 }); }
