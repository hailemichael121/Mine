import { formatReachForTelegram, parseReach } from "./parseReach.mjs";

export function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export function buildGmailComposeUrl({ email, subject, body }) {
  const params = new URLSearchParams({
    view: "cm",
    fs: "1",
    to: email,
    su: subject,
    body: body ?? "",
  });
  return `https://mail.google.com/mail/?${params.toString()}`;
}

function formatSubmittedWhen(iso, tz) {
  try {
    return new Intl.DateTimeFormat("en-GB", {
      dateStyle: "medium",
      timeStyle: "short",
      timeZone: tz || "UTC",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

/**
 * @param {import('./parseReach.mjs').ReachItem} item
 * @param {{ name: string; subject: string }} ctx
 */
function actionButtonForReach(item, ctx) {
  const { name, subject } = ctx;
  if (item.type === "email") {
    return {
      text: "Send email",
      url: buildGmailComposeUrl({
        email: item.value,
        subject: `Re: ${subject}`,
        body: `Hi ${name},\n\n\n\n—\nYihun Shekuri`,
      }),
    };
  }
  if (item.type === "telegram") {
    return {
      text: "Telegram",
      url: `https://t.me/${item.value}`,
    };
  }
  const phone = encodeURIComponent(item.value);
  return {
    text: "Make call",
    url: `tg://resolve?phone=${phone}`,
  };
}

/** Chunk buttons into rows of at most `size`. */
function keyboardRows(buttons, size = 2) {
  const rows = [];
  for (let i = 0; i < buttons.length; i += size) {
    rows.push(buttons.slice(i, i + size));
  }
  return rows.length ? rows : undefined;
}

/**
 * @param {{ name: string; reach: string; subject: string; message: string; meta?: { page?: string; tz?: string } }} payload
 */
export function buildTelegramContactPayload(payload) {
  const { name, reach, subject, message, meta = {} } = payload;
  const parsed = parseReach(reach);
  if (!parsed.ok) {
    throw new Error("Invalid reach");
  }

  const submittedAt = new Date().toISOString();
  const page = meta.page ? String(meta.page) : "/contact";
  const tz = meta.tz ? String(meta.tz) : "UTC";
  const when = formatSubmittedWhen(submittedAt, tz);

  const safeName = escapeHtml(name);
  const safeSubject = escapeHtml(subject);
  const safeMessage = escapeHtml(message);
  const safePage = escapeHtml(page.replace(/^\//, "") || "contact");
  const reachBlock = formatReachForTelegram(parsed.items);

  const text = [
    "<b>New message</b>  ·  <i>Portfolio</i>",
    "────────────────",
    `<b>${safeName}</b>`,
    safeSubject,
    "",
    reachBlock,
    "",
    `<blockquote expandable>${safeMessage}</blockquote>`,
    "",
    `<i>${safePage} · ${escapeHtml(when)} · ${escapeHtml(tz)}</i>`,
  ].join("\n");

  const buttons = parsed.items.map((item) =>
    actionButtonForReach(item, { name, subject }),
  );

  return {
    text,
    parse_mode: "HTML",
    disable_web_page_preview: true,
    reply_markup: buttons.length
      ? { inline_keyboard: keyboardRows(buttons, 2) }
      : undefined,
  };
}