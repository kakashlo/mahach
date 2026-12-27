/* Адрес онлайна и самой игры. Ключ веб-приложения не секрет: доступ ограничивают правила базы */
window.MAHACH_NET = { db: 'https://mahach-8d60f-default-rtdb.europe-west1.firebasedatabase.app', key: 'AIzaSyAKbywiMvGKcwFETvfYV9vwXlgwDdT0-HA' };
window.MAHACH_LINK = 'https://kakashlo.github.io/mahach/';
window.MAHACH_WEB = window.MAHACH_LINK; // сюда ведёт ссылка с прогрессом, откуда бы её ни отправили
window.MAHACH_STAT = 1; // общий счётчик посещений, см. app.js
window.MAHACH_CAME = /^#[dryk][=_]/.test(location.hash); // пришёл по ссылке друга
addEventListener('beforeinstallprompt', e => { e.preventDefault(); window.MAHACH_ASK = e; }); // браузер готов поставить значок: попросим, когда человек уже поиграл
