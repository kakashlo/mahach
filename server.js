/* Адрес онлайна и самой игры. Ключ веб-приложения не секрет: доступ ограничивают правила базы */
window.MAHACH_NET = { db: 'https://mahach-8d60f-default-rtdb.europe-west1.firebasedatabase.app', key: 'AIzaSyAKbywiMvGKcwFETvfYV9vwXlgwDdT0-HA' };
window.MAHACH_LINK = 'https://kakashlo.github.io/mahach/';
window.MAHACH_WEB = window.MAHACH_LINK; // сюда ведёт ссылка с прогрессом, откуда бы её ни отправили
window.MAHACH_STAT = 1; // общий счётчик посещений, см. app.js
window.MAHACH_GO = 1; // новичок сразу попадает в первую драку, без меню. Меню нужно для проверки: ?menu=1
window.MAHACH_CAME = /^#[dryk][=_]/.test(location.hash); // пришёл по ссылке друга
addEventListener('beforeinstallprompt', e => { e.preventDefault(); window.MAHACH_ASK = e; }); // браузер готов поставить значок: попросим, когда человек уже поиграл
/* заход до загрузки игры: если таких заметно больше, чем открытий (open), люди не дожидаются загрузки. Кто это был, не пишет */
{
  let a = {}; try { a = JSON.parse(localStorage.getItem('mahach.me')) || {}; } catch (e) { /* память закрыта */ }
  const N = window.MAHACH_NET, u = { '.sv': { increment: 1 } }, t = /musical_ly|Bytedance|TikTok|trill/i.test(navigator.userAgent) || /tiktok|musically/.test(document.referrer);
  if (location.hash !== '#stat' && navigator.doNotTrack !== '1' && !navigator.globalPrivacyControl && !(a.set && a.set.net === false)) fetch(`${N.db}/s/${Math.floor(Date.now() / 864e5)}.json?print=silent&x-http-method-override=PATCH${N.ns ? '&ns=' + N.ns : ''}`, { method: 'POST', body: JSON.stringify(t ? { hit: u, hit_tt: u } : { hit: u }), keepalive: true }).catch(() => 0);
}
