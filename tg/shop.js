/* Телеграм: покупки за звёзды и ролики AdsGram. Грузится до самой игры и прикидывается магазином, как в приложении для Android.
   Адреса берутся из tgcfg.js: MAHACH_TG – имя_бота/имя_игры, MAHACH_STARS – адрес сервера покупок, MAHACH_ADSGRAM и MAHACH_ADSGRAM_MID – номера блоков рекламы */
{
  const T = window.Telegram && window.Telegram.WebApp, API = String(window.MAHACH_STARS || '').replace(/\/+$/, ''), FOREVER = ['turbo', 'pass1', 'fighters', 'starter', 'dbl', 'fund', 'all'];
  if (T && T.initData && API && T.openInvoice && (!T.isVersionAtLeast || T.isVersionAtLeast('6.1'))) {
    let ok = false; const ask = (p, q) => fetch(/\/exec$/.test(API) ? `${API}?p=${p}` : `${API}/${p}`, { method: 'POST', headers: { 'content-type': 'text/plain' }, body: JSON.stringify(Object.assign({ i: T.initData }, q)) }).then(r => (r.ok ? r.json() : Promise.reject(new Error(r.status)))).then(j => (j && j.e ? Promise.reject(new Error(j.e)) : j)); // адрес на /exec – сервер в Google, у него одна дверь на всё
    const sync = async (id, again) => { const r = await ask('own', { again }), price = {}, val = {}; ok = true; for (const k in r.price) { price[k] = r.price[k] + ' ★'; val[k] = r.price[k] * 2; } const L = r.L, own = [...new Set(L.filter(x => FOREVER.includes(x[0])).map(x => x[0]))], add = L.filter(x => !FOREVER.includes(x[0]) && !x[2]).map(x => [x[0], x[1]]); UI.paid({ price, val, own, add }); return !id || L.some(x => x[0] === id && !x[2]); };
    // чек приходит серверу от Телеграма отдельно, обычно за секунду-две: спрашиваем, пока не появится
    const wait = async (id, n = 0) => { const again = n > 1 ? 1 : 0; try { const was = FOREVER.includes(id) ? await sync(id, again) : (await ask('own', { again })).L.some(x => x[0] === id && !x[2]) && await sync(id); if (was) return; } catch (e) { /* сеть моргнула */ } if (n < 14) setTimeout(() => wait(id, n + 1), n < 5 ? 1000 : 3000); else UI.paid({ err: 'pending', id }); };
    window.SHOP = {
      stars: 1, canPay: () => ok, restore: () => sync().catch(() => {}), used: t => ask('used', { t }).catch(() => {}),
      buy: id => ask('inv', { id }).then(r => T.openInvoice(r.url, s => { if (s === 'paid') wait(id); else UI.paid({ err: s === 'pending' ? 'pending' : s === 'cancelled' ? 'cancel' : 'fail', id }); })).catch(() => UI.paid({ err: 'net', id }))
    };
    const start = n => { if (typeof UI === 'undefined' || !UI.paid) return setTimeout(() => start(n), 200); sync().catch(() => { if (n < 6) setTimeout(() => start(n + 1), 4000 * (n + 1)); }); }; start(0); document.addEventListener('visibilitychange', () => { if (!document.hidden && typeof UI !== 'undefined' && UI.paid) sync().catch(() => {}); });
  }
  // ролики: у AdsGram свой скрипт, он грузится только если номер блока указан
  if (T && T.initData && window.MAHACH_ADSGRAM) { const s = document.createElement('script'); s.src = 'https://sad.adsgram.ai/js/sad.min.js'; s.async = true; s.onload = () => { try { window.ADSG = { big: window.Adsgram.init({ blockId: String(window.MAHACH_ADSGRAM) }), mid: window.MAHACH_ADSGRAM_MID ? window.Adsgram.init({ blockId: String(window.MAHACH_ADSGRAM_MID) }) : null }; } catch (e) { /* реклама не поднялась – кнопок не будет */ } }; document.head.append(s); }
}
