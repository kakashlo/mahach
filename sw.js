/* Игра без сети: страница, скрипт, шрифты и значки лежат в памяти браузера, голоса докладываются по мере игры */
const V = 'mahach-ea2e202696', VO = 'mahach-voice-2e42cc3a52', CORE = ["./", "fonts.css", "app.webmanifest", "i48.png", "i192.png", "server.js?7d429cc2", "game.js?a923b88f", "app.js?ba5d219c"];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(CORE.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('mahach-') && x !== V && x !== VO).map(x => caches.delete(x)))).then(() => self.clients.claim())));
async function page(q) { // сначала сеть, чтобы игра была свежей; нет сети или она спит – берём свою копию
  const hit = await (await caches.open(V)).match('./'); try { const r = await (hit ? Promise.race([fetch(q), new Promise((_, no) => setTimeout(no, 3000))]) : fetch(q)); return r.ok || !hit ? r : hit; } catch (e) { return hit || Response.error(); }
}
async function voice(q) { const c = await caches.open(VO), hit = await c.match(q, { ignoreVary: true }); if (hit) return hit; const r = await fetch(q); if (r.status === 200) c.put(q, r.clone()).catch(() => 0); return r; }
self.addEventListener('fetch', e => {
  const q = e.request, u = new URL(q.url); if (q.method !== 'GET' || u.origin !== location.origin) return; if (q.mode === 'navigate') { if (/\/(index\.html)?$/.test(u.pathname) && !u.pathname.endsWith('/tg/')) e.respondWith(page(q)); return; } if (q.headers.has('range')) return;
  if (u.pathname.includes('/voice/')) return e.respondWith(voice(q)); e.respondWith(caches.open(V).then(c => c.match(q, { ignoreVary: true })).then(r => r || fetch(q)));
});
