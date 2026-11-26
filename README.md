# Elektro Niš — лендинг электрика в Нишу

Одностраничный статический сайт на чистом HTML, CSS и JavaScript. Готов к деплою на Netlify, с формой, которая открывает WhatsApp и отправляет уведомление в Telegram через Netlify Function.

## Что внутри

- `index.html` — разметка, SEO-мета, Open Graph, schema.org `Electrician` и `FAQPage`.
- `styles.css` — адаптивная вёрстка, мобильный sticky-бар, дизайн-система.
- `script.js` — переключение RU/SR, конструктор цены, валидация, WhatsApp, Telegram, Plausible-события.
- `netlify/functions/telegram.js` — серверное уведомление в Telegram (токен не попадает в браузер).
- `assets/` — изображения и favicon.
- `netlify.toml`, `_headers`, `robots.txt`, `sitemap.xml`, `site.webmanifest`.

## Локальный запуск

```bash
cd /home/triton/repositories/serbStartup/electrichar
python3 -m http.server 8080
```

Откройте `http://localhost:8080`.

Для проверки Telegram-функции нужен Netlify CLI:

```bash
netlify dev
```

## Что заменить перед запуском

### 1. Телефон и WhatsApp

Сейчас используется демонстрационный номер `+381 60 123 4567`.

Замените его в:

- `index.html` — ссылки `tel:+381601234567` и `wa.me/381601234567`, а также schema.org;
- `script.js` — константы `WHATSAPP_NUMBER` и `PHONE_NUMBER`;
- `README.md` — если хотите, для документации.

Формат для WhatsApp — только цифры, без `+`: `3816XXXXXXX`.

### 2. Домен

Демонстрационный домен — `electrichar.rs`. Замените его в:

- `index.html` — canonical, Open Graph, Twitter, schema.org;
- `robots.txt`;
- `sitemap.xml`;
- `script.js` — домен Plausible указан в `index.html` (`data-domain="electrichar.rs"`).

### 3. Google Business Profile

Ссылка-плейсхолдер: `https://g.page/electrichar-nis`. Замените её в `index.html` (footer и schema.org `sameAs`) на реальный профиль.

### 4. Фотографии

В галерее сейчас стоят **оригинальные AI-плейсхолдеры**, потому что реальные фотографии объектов не были предоставлены. Перед запуском замените их на настоящие фото работ:

- `assets/hero-electrician.webp`
- `assets/work-panel.webp`
- `assets/work-boiler.webp`
- `assets/work-led.webp`
- `assets/work-sockets.webp`
- `assets/work-wiring.webp`

Можно сохранить те же имена файлов, тогда код менять не нужно. Рекомендуемый формат — WebP, ширина 1200–1600 px, вес до 250 КБ. Для hero лучше вертикальное фото, для галереи — горизонтальное 4:3.

### 5. Plausible

В `index.html` подключён Plausible:

```html
<script defer data-domain="electrichar.rs" src="https://plausible.io/js/script.js"></script>
```

Замените `data-domain` на свой домен. Если Plausible не нужен, удалите строку. События: `Lead`, `Service Select`, `Calculator Group`, `Calculator Work`, `Language Switch`, а также клики по кнопкам с `data-analytics`.

## Telegram-уведомления

1. Создайте бота через `@BotFather` и получите токен.
2. Напишите боту любое сообщение.
3. Получите `chat_id`:

```text
https://api.telegram.org/bot<TOKEN>/getUpdates
```

4. В Netlify откройте **Site configuration → Environment variables** и добавьте:

```text
TELEGRAM_BOT_TOKEN=123456:ABC...
TELEGRAM_CHAT_ID=123456789
```

5. Задеплойте сайт заново.

После отправки формы сайт:

- открывает WhatsApp с готовым сообщением;
- отправляет заявку в Telegram через `/.netlify/functions/telegram`;
- если Telegram не настроен, WhatsApp всё равно работает.

## Деплой на Netlify

Вариант 1 — через Git:

- Build command: оставить пустым;
- Publish directory: `.`;
- Functions directory: `netlify/functions` (уже указано в `netlify.toml`).

Вариант 2 — drag & drop:

- перетащите папку проекта в Netlify Drop;
- функции при drag & drop могут не подключиться, поэтому для Telegram лучше использовать Git-деплой или Netlify CLI.

## Языки

- По умолчанию сайт открывается на русском.
- Сербская версия — латиница.
- Переключатель RU/SR находится в шапке.
- Прямая ссылка на сербскую версию: `/?lang=sr`.
- Переключение меняет тексты, цены, подписи, FAQ, alt-тексты, title/description и сообщение WhatsApp.

## Проверка перед публикацией

- Заменить телефон, домен, Google Business Profile.
- Заменить AI-фото на реальные фото работ.
- Проверить, что Telegram-бот получает заявки.
- Проверить ссылку `wa.me` на телефоне.
- Проверить RU/SR переключение и отправку формы на мобильном.
- Убедиться, что Plausible-домен совпадает с реальным.
