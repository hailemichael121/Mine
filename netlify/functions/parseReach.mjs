const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/i;
const TELEGRAM_USER_RE = /^[a-zA-Z][a-zA-Z0-9_]{4,31}$/;
const TME_RE = /^(?:https?:\/\/)?(?:www\.)?t\.me\/([a-zA-Z0-9_]{5,32})\/?$/i;

/** @typedef {{ type: 'email'|'telegram'|'phone'; value: string; display: string }} ReachItem */

export function splitReachInput(raw) {
  return String(raw)
    .split(/[,/|]+/)
    .map((s) => s.trim())
    .filter(Boolean);
}

function normalizePhone(part) {
  const compact = part.replace(/[^\d+]/g, "");
  const digits = compact.replace(/\D/g, "");
  if (digits.length < 7 || digits.length > 15) return null;
  const value = compact.startsWith("+") ? `+${digits}` : `+${digits}`;
  const display = part.trim();
  return { type: "phone", value, display };
}

/**
 * @param {string} part
 * @returns {ReachItem | null}
 */
function classifyPart(part) {
  if (EMAIL_RE.test(part)) {
    return { type: "email", value: part.toLowerCase(), display: part };
  }

  const tme = part.match(TME_RE);
  if (tme) {
    const user = tme[1];
    return { type: "telegram", value: user, display: `@${user}` };
  }

  let tg = part.trim();
  if (tg.startsWith("@")) tg = tg.slice(1);
  if (TELEGRAM_USER_RE.test(tg)) {
    return { type: "telegram", value: tg, display: `@${tg}` };
  }

  const phoneish = /^[\d\s()+-]{7,}$/.test(part);
  if (phoneish) {
    return normalizePhone(part);
  }

  return null;
}

/**
 * @param {string} raw
 * @returns {{ ok: true; items: ReachItem[] } | { ok: false; reason: string }}
 */
export function parseReach(raw) {
  const parts = splitReachInput(raw);
  if (parts.length === 0) {
    return { ok: false, reason: "empty" };
  }

  const items = [];
  for (const part of parts) {
    const item = classifyPart(part);
    if (!item) {
      return { ok: false, reason: "invalid", part };
    }
    items.push(item);
  }

  return { ok: true, items };
}

export function formatReachForTelegram(items) {
  return items
    .map((item) => {
      if (item.type === "email") {
        return `✉️ <a href="mailto:${item.value}">${item.display}</a>`;
      }
      if (item.type === "telegram") {
        return `💬 <a href="https://t.me/${item.value}">${item.display}</a>`;
      }
      const tel = item.value.replace(/[<>"\s]/g, "");
      return `📞 <a href="tel:${tel}">${item.display}</a>`;
    })
    .join("\n");
}