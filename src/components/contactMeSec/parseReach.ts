export type ReachItem = {
  type: "email" | "telegram" | "phone";
  value: string;
  display: string;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/i;
const TELEGRAM_USER_RE = /^[a-zA-Z][a-zA-Z0-9_]{4,31}$/;
const TME_RE = /^(?:https?:\/\/)?(?:www\.)?t\.me\/([a-zA-Z0-9_]{5,32})\/?$/i;

export function splitReachInput(raw: string): string[] {
  return raw
    .split(/[,/|]+/)
    .map((s) => s.trim())
    .filter(Boolean);
}

function normalizePhone(part: string): ReachItem | null {
  const compact = part.replace(/[^\d+]/g, "");
  const digits = compact.replace(/\D/g, "");
  if (digits.length < 7 || digits.length > 15) return null;
  const value = compact.startsWith("+") ? `+${digits}` : `+${digits}`;
  return { type: "phone", value, display: part.trim() };
}

function classifyPart(part: string): ReachItem | null {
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

  if (/^[\d\s()+-]{7,}$/.test(part)) {
    return normalizePhone(part);
  }

  return null;
}

export function parseReach(
  raw: string,
): { ok: true; items: ReachItem[] } | { ok: false } {
  const parts = splitReachInput(raw);
  if (parts.length === 0) return { ok: false };

  const items: ReachItem[] = [];
  for (const part of parts) {
    const item = classifyPart(part);
    if (!item) return { ok: false };
    items.push(item);
  }
  return { ok: true, items };
}

export function isReachValid(raw: string): boolean {
  return parseReach(raw).ok;
}