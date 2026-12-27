/* Игра внутри Телеграма (мини-приложение): во весь экран, кнопка «назад», отклик на удары, «Поделиться» через чаты Телеграма */
{
  const T = window.Telegram && window.Telegram.WebApp, HOME = window.MAHACH_TG ? 'https://t.me/' + window.MAHACH_TG + (window.MAHACH_TG.includes('/') ? '' : '?startapp') : 'https://t.me/kakashlo_m'; // пока у игры нет своей ссылки t.me/бот/имя, «Поделиться» ведёт на канал
  if (T && T.initData !== undefined && T.platform !== 'unknown') {
    const can = v => !T.isVersionAtLeast || T.isVersionAtLeast(v), go = (f, ...a) => { try { return f && f.apply(T, a); } catch (e) { /* старый Телеграм */ } };
    go(T.ready); go(T.expand); if (can('7.7')) go(T.disableVerticalSwipes); if (can('6.9')) { go(T.setHeaderColor, '#1C4FE0'); go(T.setBackgroundColor, '#1C4FE0'); }
    if (can('6.1') && T.BackButton) { let on = null; T.BackButton.onClick(() => { if (!UI.back()) T.close(); }); setInterval(() => { const w = document.querySelector('#title').hidden || !document.querySelector('#sheet').hidden; if (w !== on) { on = w; w ? T.BackButton.show() : T.BackButton.hide(); } }, 300); }
    if (can('6.1') && T.HapticFeedback && !navigator.vibrate) try { Object.defineProperty(navigator, 'vibrate', { configurable: true, value: ms => { T.HapticFeedback.impactOccurred(ms > 40 ? 'heavy' : 'light'); return true; } }); } catch (e) { /* без отклика */ }
    UI.share = text => { const m = text.match(/https?:\/\/\S+/), l = m ? m[0] : HOME; go(T.openTelegramLink, 'https://t.me/share/url?url=' + encodeURIComponent(l) + '&text=' + encodeURIComponent(text.replace(l, '').trim())); }; // ссылка на бой едет отдельно, текст рядом
  }
}
