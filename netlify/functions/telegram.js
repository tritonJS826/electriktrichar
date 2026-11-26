const TELEGRAM_API = "https://api.telegram.org";

const json = (statusCode, body) => ({
  statusCode,
  headers: {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store"
  },
  body: JSON.stringify(body)
});

const escapeHtml = (value) => String(value)
  .replace(/&/g, "&amp;")
  .replace(/</g, "&lt;")
  .replace(/>/g, "&gt;")
  .replace(/"/g, "&quot;")
  .replace(/'/g, "&#39;");

const clean = (value, maxLength = 160) => String(value ?? "")
  .replace(/[\u0000-\u001F\u007F]/g, " ")
  .replace(/\s+/g, " ")
  .trim()
  .slice(0, maxLength);

exports.handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return json(405, { ok: false, error: "Method not allowed" });
  }

  const contentType = event.headers["content-type"] || event.headers["Content-Type"] || "";
  if (!contentType.includes("application/json")) {
    return json(415, { ok: false, error: "Unsupported content type" });
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    return json(503, { ok: false, error: "Telegram is not configured" });
  }

  let payload;
  try {
    payload = JSON.parse(event.body || "{}");
  } catch {
    return json(400, { ok: false, error: "Invalid JSON" });
  }

  if (clean(payload.website)) {
    return json(200, { ok: true });
  }

  const name = clean(payload.name, 80);
  const phone = clean(payload.phone, 40);
  const district = clean(payload.district, 80);
  const urgency = clean(payload.urgencyLabel || payload.urgency, 40);
  const service = clean(payload.service, 180);
  const price = clean(payload.price, 40);
  const lang = payload.lang === "sr" ? "SR" : "RU";
  const page = clean(payload.page, 300);

  if (!name || !phone || !district || !service || !urgency) {
    return json(400, { ok: false, error: "Missing required fields" });
  }

  const now = new Date().toLocaleString("ru-RU", {
    timeZone: "Europe/Belgrade",
    dateStyle: "short",
    timeStyle: "short"
  });

  const text = [
    "🔌 <b>Новая заявка с сайта</b>",
    "",
    `👤 <b>Имя:</b> ${escapeHtml(name)}`,
    `📞 <b>Телефон:</b> ${escapeHtml(phone)}`,
    `📍 <b>Район:</b> ${escapeHtml(district)}`,
    `⚡ <b>Услуга:</b> ${escapeHtml(service)}`,
    `💰 <b>Ориентир:</b> ${escapeHtml(price)}`,
    `⏱ <b>Срочность:</b> ${escapeHtml(urgency)}`,
    `🌐 <b>Язык:</b> ${lang}`,
    page ? `🔗 <b>Страница:</b> ${escapeHtml(page)}` : "",
    `🕒 <b>Время:</b> ${escapeHtml(now)}`
  ].filter(Boolean).join("\n");

  try {
    const response = await fetch(`${TELEGRAM_API}/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        parse_mode: "HTML",
        disable_web_page_preview: true
      }),
      signal: AbortSignal.timeout(10000)
    });

    if (!response.ok) {
      return json(502, { ok: false, error: "Telegram delivery failed" });
    }

    return json(200, { ok: true });
  } catch {
    return json(502, { ok: false, error: "Telegram delivery failed" });
  }
};
